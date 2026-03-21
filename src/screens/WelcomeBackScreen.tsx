import { motion } from 'motion/react';
import { useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';

interface WelcomeBackScreenProps {
  onContinue: () => void;
}

export default function WelcomeBackScreen({ onContinue }: WelcomeBackScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onContinue, 3200);
    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-[60vh] flex flex-col items-center justify-center px-6"
    >
      <div className="w-full max-w-2xl bg-gradient-to-br from-primary/80 to-secondary/80 text-on-primary rounded-3xl p-10 shadow-[0_20px_60px_rgba(15,23,42,0.35)] border border-white/30 space-y-6">
        <div className="flex items-center justify-center space-x-3">
          <Check size={26} strokeWidth={2.5} />
          <h2 className="text-3xl font-headline font-bold tracking-tight">Welcome back</h2>
        </div>
        <p className="text-center text-sm font-medium leading-relaxed">
          Your preferences are locked in, and the planner will now queue recommendations aligned with your energy levels.
          We will take you back to the dashboard with fresh instincts in a moment.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] text-on-primary/80">
          <Sparkles size={16} />
          <span>AI recalibrating</span>
          <Sparkles size={16} />
        </div>
        <div className="flex justify-center">
          <button
            className="px-6 py-3 rounded-2xl border border-white/70 bg-white/10 text-on-primary font-headline font-semibold hover:bg-white/20 transition"
            type="button"
            onClick={onContinue}
          >
            Take me back early
          </button>
        </div>
      </div>
    </motion.section>
  );
}
