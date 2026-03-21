import { useState } from 'react';
import { Tab } from './types';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import WelcomeScreen from './screens/WelcomeScreen';
import HomeScreen from './screens/HomeScreen';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const handleStart = (name: string) => {
    setUserName(name || 'Alex');
    setIsStarted(true);
  };

  if (!isStarted) {
    return <WelcomeScreen onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen pb-20">
      <TopAppBar />
      
      <main className="pt-24">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HomeScreen userName={userName} />
            </motion.div>
          )}
          
          {activeTab === 'analysis' && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-6 py-12 text-center"
            >
              <h2 className="text-2xl font-headline font-bold">Analysis Coming Soon</h2>
              <p className="text-on-surface-variant mt-2">We're building deep AI insights for you.</p>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-6 py-12 text-center"
            >
              <h2 className="text-2xl font-headline font-bold">Your Profile</h2>
              <p className="text-on-surface-variant mt-2">Manage your settings and subscription.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNavBar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
    </div>
  );
}
