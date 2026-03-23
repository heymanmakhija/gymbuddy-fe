import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Moon, ShieldCheck, Sparkles, SunMedium, User as UserIcon } from 'lucide-react';
import LogoIcon from '../components/LogoIcon';

interface WelcomeScreenProps {
  onStart: (name: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  isCreatingUser: boolean;
  error: string | null;
}

export default function WelcomeScreen({
  onStart,
  theme,
  onToggleTheme,
  isCreatingUser,
  error,
}: WelcomeScreenProps) {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    onStart(name);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover"
          alt="Gym Background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/20 to-background/60"></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-xl px-8 py-12 flex flex-col items-center"
      >
        <div className="mb-6 w-full flex justify-end">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center justify-center rounded-full border border-outline-variant/30 bg-surface-container-lowest/75 p-2 text-on-surface transition hover:border-primary/50 hover:text-primary"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={16} /> : <SunMedium size={16} />}
          </button>
        </div>

        {/* Logo */}
        <header className="mb-12 glass-panel px-6 py-3 rounded-full border border-outline-variant/20 shadow-xl">
          <div className="flex items-center justify-center gap-3">
            <LogoIcon />
            <span className="font-headline font-bold tracking-tighter text-2xl text-on-surface">GYMBUDDY</span>
          </div>
        </header>

        {/* Glass Card */}
        <div className="w-full kinetic-frost rounded-3xl p-8 shadow-2xl space-y-10">
          <section className="text-center space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-on-surface leading-tight">
              Plan your workouts & meals<br /> <span className="text-primary">for faster results</span>
            </h1>
            <p className="text-on-surface font-body leading-relaxed max-w-xs mx-auto opacity-80">
              Tell us your goals and we’ll help you follow a simple plan to stay on track.
            </p>
          </section>

          <div className="w-full space-y-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-on-surface-variant group-focus-within:text-primary transition-colors">
                <UserIcon size={20} />
              </div>
              <input 
                className="w-full bg-surface-container-lowest/90 text-on-surface placeholder:text-on-surface-variant/70 border-2 border-transparent rounded-2xl py-4 pl-14 pr-6 focus:border-primary/40 focus:bg-surface-container-lowest focus:ring-0 transition-all text-lg font-medium outline-none shadow-sm"
                placeholder="Enter your name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <button 
              onClick={handleSubmit}
              disabled={isCreatingUser}
              aria-busy={isCreatingUser}
              className="relative overflow-hidden w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary font-headline font-semibold text-lg tracking-wide shadow-xl shadow-primary/40 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
            >
              <span className="shine-overlay" aria-hidden="true"></span>
              <span className="relative z-10 flex items-center gap-3">
                <span>Get Started</span>
                <ArrowRight size={20} />
              </span>
            </button>
            {error && (
              <p className="text-sm text-center text-red-400">{error}</p>
            )}
          </div>
        </div>

        {/* Footer badges */}
        <footer className="mt-12 w-full flex items-center justify-center space-x-4">
          <div className="flex items-center space-x-2 text-on-surface text-xs font-bold bg-surface-container-lowest/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-outline-variant/20 shadow-sm">
            <ShieldCheck size={14} />
            <span>Privacy First</span>
          </div>
          <div className="flex items-center space-x-2 text-on-surface text-xs font-bold bg-surface-container-lowest/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-outline-variant/20 shadow-sm">
            <Sparkles size={14} />
            <span>AI Coaching</span>
          </div>
        </footer>
      </motion.main>
    </div>
  );
}
