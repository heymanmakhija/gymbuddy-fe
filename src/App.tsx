import { useEffect, useState } from 'react';
import { AnalysisResponseData, LastScanSnapshot, PreferenceSnapshot } from './types';
import TopAppBar from './components/TopAppBar';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import PreferencesScreen from './screens/PreferencesScreen';
import PerformanceDashboard from './screens/PerformanceDashboard';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_RENDER_BACKEND_URL = 'http://localhost:8083';
const renderBackendUrl = (() => {
  const raw = import.meta.env.VITE_RENDER_BACKEND_URL?.trim();
  if (raw) {
    return raw.replace(/\/+$/, '');
  }
  return DEFAULT_RENDER_BACKEND_URL;
})();

const buildRenderBackendUrl = (path: string) => {
  const normalizedPath = path.replace(/^\/+/, '');
  return `${renderBackendUrl}/${normalizedPath}`;
};

type Theme = 'light' | 'dark';

interface CreateUserResponse {
  status: string;
  data: {
    id: number;
    name: string;
    preferencesConfigured?: boolean;
    latestInput?: {
      weight: number;
      bodyFat: number;
      muscleMass: number;
    };
    hasAnalysis?: boolean;
  };
}

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [stage, setStage] = useState<'preferences' | 'upload' | 'analysis'>('preferences');
  const [preferences, setPreferences] = useState<PreferenceSnapshot | null>(null);
  const [userAge] = useState(28);
  const [userHeight] = useState(178);
  const [userId, setUserId] = useState<string | null>(null);
  const [lastScan, setLastScan] = useState<LastScanSnapshot | null>(null);
  const [hasAnalysis, setHasAnalysis] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }

    const storedTheme = window.localStorage.getItem('gymbuddy-theme');
    return storedTheme === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('gymbuddy-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [createUserError, setCreateUserError] = useState<string | null>(null);
  const [isSavingPreferences, setIsSavingPreferences] = useState(false);
  const [preferencesSaveError, setPreferencesSaveError] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisResponseData | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleStart = (name: string) => {
    const trimmedName = name.trim();
    const payloadName = trimmedName;

    setIsCreatingUser(true);
    setCreateUserError(null);

    fetch(buildRenderBackendUrl('/gb/users'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: payloadName }),
    })
      .then(async (res) => {
        if (!res.ok) {
          let serverMessage: string | undefined;
          try {
            const errorPayload = await res.json();
            if (typeof errorPayload?.message === 'string') {
              serverMessage = errorPayload.message;
            }
          } catch {
            serverMessage = undefined;
          }

          let fallbackMessage: string;
          if (res.status === 409) {
            fallbackMessage = 'That name already exists; please pick another.';
          } else if (res.status === 400) {
            fallbackMessage = 'Please enter a valid name.';
          } else {
            fallbackMessage = `Server responded with ${res.status}.`;
          }

          throw new Error(serverMessage ?? fallbackMessage);
        }

        return res.json() as Promise<CreateUserResponse>;
      })
      .then((body) => {
    setUserId(String(body.data.id));
        setUserName(body.data.name ?? payloadName);
        if (body.data.latestInput) {
          setLastScan({
            weight: body.data.latestInput.weight,
            bodyFat: body.data.latestInput.bodyFat,
            smm: body.data.latestInput.muscleMass,
            date: new Date().toISOString(),
            status: 'LATEST',
          });
        } else {
          setLastScan(null);
        }
        setHasAnalysis(Boolean(body.data.hasAnalysis));
        setIsStarted(true);
        if (body.data.preferencesConfigured) {
          setStage('upload');
        } else {
          setStage('preferences');
        }
      })
      .catch((err) => {
        console.error(err);
        setCreateUserError(err instanceof Error ? err.message : 'Unable to reach the server.');
      })
      .finally(() => {
        setIsCreatingUser(false);
      });
  };

  if (!isStarted) {
    return (
      <WelcomeScreen
        onStart={handleStart}
        theme={theme}
        onToggleTheme={toggleTheme}
        isCreatingUser={isCreatingUser}
        error={createUserError}
      />
    );
  }

  const handlePreferencesSave = (snapshot: PreferenceSnapshot) => {
    if (!userId) {
      setPreferencesSaveError('Please complete the welcome step first.');
      return;
    }

    setIsSavingPreferences(true);
    setPreferencesSaveError(null);

    fetch(buildRenderBackendUrl('/gb/preferences/activity'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        activityLevel: snapshot.activityLevel,
        dietaryFocus: snapshot.dietary,
        gender: snapshot.gender,
        age: snapshot.age,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          let payload;
          try {
            payload = await res.json();
          } catch {
            payload = null;
          }

          const message =
            payload?.message ?? `Server responded with ${res.status}.`;
          throw new Error(message);
        }

        return res.json();
      })
      .then(() => {
        setPreferences(snapshot);
        setStage('upload');
      })
      .catch((err) => {
        console.error(err);
        setPreferencesSaveError(err instanceof Error ? err.message : 'Unable to save preferences.');
      })
      .finally(() => {
        setIsSavingPreferences(false);
      });
  };

  const goToUpload = () => {
    setStage('upload');
  };

  const enterPreferences = () => setStage('preferences');
  const viewLastAnalysis = () => {
    if (!userId) {
      setAnalysisError('Please finish the welcome step first.');
      return;
    }
    if (isAnalyzing) {
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError(null);

    fetch(buildRenderBackendUrl(`/gb/analyse/last/${encodeURIComponent(userId)}`), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          let errorPayload;
          try {
            errorPayload = await res.json();
          } catch {
            errorPayload = null;
          }
          const message = errorPayload?.message ?? `Server responded with ${res.status}.`;
          throw new Error(message);
        }
        return res.json();
      })
      .then((body) => {
        setAnalysisData(body.data);
        setHasAnalysis(true);
        setStage('analysis');
      })
      .catch((err) => {
        console.error(err);
        setAnalysisError(err instanceof Error ? err.message : 'Unable to load analysis.');
      })
      .finally(() => {
        setIsAnalyzing(false);
      });
  };
  const handleRunAnalysis = (payload: {
    weight: number;
    height: number;
    bodyFat: number;
    targetWeight: number;
    targetBodyFat: number;
    targetTimelineMonths: number;
    customGoal: string;
  }) => {
    if (!userId) {
      setAnalysisError('Please finish the welcome step first.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError(null);

    fetch(buildRenderBackendUrl('/gb/analyse'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        ...payload,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          let errorPayload;
          try {
            errorPayload = await res.json();
          } catch {
            errorPayload = null;
          }

          const message = errorPayload?.message ?? `Server responded with ${res.status}.`;
          throw new Error(message);
        }

        return res.json();
      })
      .then((body) => {
        setAnalysisData(body.data);
        setHasAnalysis(true);
        setStage('analysis');
      })
      .catch((err) => {
        console.error(err);
        setAnalysisError(err instanceof Error ? err.message : 'Analysis failed.');
      })
      .finally(() => {
        setIsAnalyzing(false);
      });
  };

  return (
    <div className="min-h-screen pb-20">
      <TopAppBar theme={theme} onToggleTheme={toggleTheme} />
      
      <main className="pt-24">
        <AnimatePresence mode="wait">
          {stage === 'preferences' && (
            <motion.div
              key="preferences"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <PreferencesScreen
                initialPreferences={preferences ?? undefined}
                onSave={handlePreferencesSave}
                isSaving={isSavingPreferences}
                error={preferencesSaveError}
              />
            </motion.div>
          )}

          {stage === 'upload' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HomeScreen
                userName={userName}
                preferences={preferences}
                lastScan={lastScan}
                userHeight={userHeight}
                onEditPreferences={enterPreferences}
                onRunAnalysis={handleRunAnalysis}
                isAnalyzing={isAnalyzing}
                analysisError={analysisError}
                onViewLastAnalysis={viewLastAnalysis}
                hasPreviousAnalysis={hasAnalysis}
              />
            </motion.div>
          )}

          {stage === 'analysis' && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PerformanceDashboard
                onReturn={goToUpload}
                data={analysisData}
                isLoading={isAnalyzing}
                error={analysisError}
                theme={theme}
                userName={userName}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

    </div>
  );
}
