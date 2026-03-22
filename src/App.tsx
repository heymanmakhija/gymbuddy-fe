import { useState } from 'react';
import { Tab, PreferenceSnapshot } from './types';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import PreferencesScreen from './screens/PreferencesScreen';
import WelcomeBackScreen from './screens/WelcomeBackScreen';
import AnalysisScreen from './screens/AnalysisScreen';
import ProfileScreen from './screens/ProfileScreen';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [stage, setStage] = useState<'preferences' | 'welcomeBack' | 'upload' | 'analysis'>('preferences');
  const [preferences, setPreferences] = useState<PreferenceSnapshot | null>(null);
  const [userAge] = useState(28);
  const [userHeight] = useState(178);

  const handleStart = (name: string) => {
    setUserName(name || 'Alex');
    setIsStarted(true);
    setStage('preferences');
  };

  if (!isStarted) {
    return <WelcomeScreen onStart={handleStart} />;
  }

  const handlePreferencesSave = (snapshot: PreferenceSnapshot) => {
    setPreferences(snapshot);
    setStage('welcomeBack');
  };

  const goToUpload = () => {
    setStage('upload');
    setActiveTab('home');
  };

  const enterPreferences = () => setStage('preferences');
  const openAnalysis = () => setStage('analysis');

  return (
    <div className="min-h-screen pb-20">
      <TopAppBar />
      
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

          {stage === 'welcomeBack' && (
            <motion.div
              key="welcome-back"
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
            >
              <WelcomeBackScreen onContinue={goToUpload} />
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
              <AnalysisScreen onReturn={goToUpload} />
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
