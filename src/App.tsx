import { useEffect, useState } from 'react';
import { Tab, PreferenceSnapshot } from './types';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import PreferencesScreen from './screens/PreferencesScreen';
import PerformanceDashboard from './screens/PerformanceDashboard';
import ProfileScreen from './screens/ProfileScreen';
import { motion, AnimatePresence } from 'motion/react';

type Theme = 'light' | 'dark';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [stage, setStage] = useState<'preferences' | 'upload' | 'analysis'>('preferences');
  const [preferences, setPreferences] = useState<PreferenceSnapshot | null>(null);
  const [userAge] = useState(28);
  const [userHeight] = useState(178);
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

  const handleStart = (name: string) => {
    setUserName(name || 'Alex');
    setIsStarted(true);
    setStage('preferences');
  };

  if (!isStarted) {
    return <WelcomeScreen onStart={handleStart} theme={theme} onToggleTheme={toggleTheme} />;
  }

  const handlePreferencesSave = (snapshot: PreferenceSnapshot) => {
    setPreferences(snapshot);
    setStage('upload');
  };

  const goToUpload = () => {
    setStage('upload');
    setActiveTab('home');
  };

  const enterPreferences = () => setStage('preferences');
  const openAnalysis = () => setStage('analysis');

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
              />
            </motion.div>
          )}

          {stage === 'upload' && activeTab === 'home' && (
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
                onEditPreferences={enterPreferences}
                onViewAnalysis={openAnalysis}
              />
            </motion.div>
          )}

          {stage === 'upload' && activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <ProfileScreen
                userName={userName}
                userAge={userAge}
                userHeight={userHeight}
                preferences={preferences}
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
              <PerformanceDashboard onReturn={goToUpload} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {stage === 'upload' && (
        <BottomNavBar activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}
