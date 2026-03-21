import { Home, BarChart2, User } from 'lucide-react';
import { Tab } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BottomNavBarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNavBar({ activeTab, onTabChange }: BottomNavBarProps) {
  const tabs = [
    { id: 'home' as Tab, label: 'Home', icon: Home },
    { id: 'analysis' as Tab, label: 'Analysis', icon: BarChart2 },
    { id: 'profile' as Tab, label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl shadow-[0_-4px_40px_rgba(44,47,48,0.06)] border-t border-outline-variant/15">
      <div className="flex justify-around items-center px-4 pb-8 pt-3 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center px-5 py-1 transition-all duration-200 ease-in-out active:scale-90",
                isActive 
                  ? "bg-primary-container text-primary rounded-full" 
                  : "text-on-surface-variant hover:text-primary"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="font-body text-[10px] font-medium uppercase tracking-widest mt-1">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
