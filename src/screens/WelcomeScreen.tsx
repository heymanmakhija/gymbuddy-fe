import { motion } from 'motion/react';
import { Bolt, ArrowRight, ShieldCheck, Sparkles, User as UserIcon } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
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
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/40"></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-xl px-8 py-12 flex flex-col items-center"
      >
        {/* Logo */}
        <header className="mb-12 bg-white/80 backdrop-blur-xl px-6 py-3 rounded-full border border-white/60 shadow-xl">
          <div className="flex items-center justify-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
              <Bolt className="text-on-primary fill-current" size={24} />
            </div>
            <span className="font-headline font-bold tracking-tighter text-2xl text-on-surface">GYMBUDDY</span>
          </div>
        </header>

        {/* Glass Card */}
        <div className="w-full kinetic-frost rounded-3xl p-8 shadow-2xl space-y-10">
          <section className="text-center space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-on-surface leading-tight">
              Experience <br /> <span className="text-primary">Elite Performance</span>
            </h1>
            <p className="text-on-surface font-body leading-relaxed max-w-xs mx-auto opacity-80">
              Your boutique AI-powered journey to a professional physique starts here.
            </p>
          </section>

          <div className="w-full space-y-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-on-surface-variant group-focus-within:text-primary transition-colors">
                <UserIcon size={20} />
              </div>
              <input 
                className="w-full bg-white/90 text-on-surface placeholder:text-on-surface-variant/70 border-2 border-transparent rounded-2xl py-4 pl-14 pr-6 focus:border-primary/40 focus:bg-white focus:ring-0 transition-all text-lg font-medium outline-none shadow-sm"
                placeholder="Enter your name"
                type="text"
                defaultValue="Alex"
              />
            </div>

            <button 
              onClick={() => onStart('Alex')}
              className="w-full py-4 px-8 rounded-2xl bg-primary text-on-primary font-headline font-semibold text-lg tracking-wide shadow-xl shadow-primary/40 hover:bg-primary/95 active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
            >
              <span>Get Started</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Footer badges */}
        <footer className="mt-12 w-full flex flex-col items-center">
          <div className="bg-white/70 backdrop-blur-md px-4 py-1.5 rounded-full mb-6 border border-white/50 shadow-sm">
            <p className="text-on-surface font-label text-[10px] uppercase tracking-[0.25em] font-bold">
              Powered by Kinetic Performance Engine
            </p>
          </div>
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2 text-on-surface text-xs font-bold bg-white/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 shadow-sm">
              <ShieldCheck size={14} />
              <span>Privacy First</span>
            </div>
            <div className="flex items-center space-x-2 text-on-surface text-xs font-bold bg-white/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 shadow-sm">
              <Sparkles size={14} />
              <span>AI Coaching</span>
            </div>
          </div>
        </footer>
      </motion.main>
    </div>
  );
}
