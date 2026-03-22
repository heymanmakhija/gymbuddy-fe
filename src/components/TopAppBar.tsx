import { Moon, SunMedium } from 'lucide-react';
import LogoIcon from './LogoIcon';

interface TopAppBarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function TopAppBar({ theme, onToggleTheme }: TopAppBarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/10 shadow-[0_12px_40px_rgba(15,23,42,0.08)]">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <LogoIcon />
          <h1 className="text-2xl font-black tracking-tighter text-primary font-headline">GYMBUDDY</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-lowest/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-on-surface transition hover:border-primary/50 hover:text-primary"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={16} /> : <SunMedium size={16} />}
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container shadow-sm">
            <img 
              alt="User" 
              src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
