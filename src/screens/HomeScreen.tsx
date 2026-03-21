import { motion } from 'motion/react';
import { ArrowRight, CloudUpload, FileEdit, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface HomeScreenProps {
  userName: string;
}

export default function HomeScreen({ userName }: HomeScreenProps) {
  const [weight, setWeight] = useState(75);
  const [bodyFat, setBodyFat] = useState(12);

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32">
      {/* Welcome Header */}
      <header className="py-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-2"
        >
          <h2 className="text-4xl font-headline font-bold tracking-tight text-on-surface">
            Good morning, {userName}
          </h2>
          <p className="text-on-surface-variant font-medium">
            Ready to crush your physique goals today?
          </p>
        </motion.div>
      </header>

      <div className="space-y-10">
        {/* Last Scan Result Card */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-container-lowest/90 backdrop-blur-sm rounded-3xl p-6 shadow-[0_4px_40px_rgba(44,47,48,0.06)] border border-outline-variant/10"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Last Scan Result</span>
              <h3 className="text-2xl font-headline font-bold mt-1">October 12, 2023</h3>
            </div>
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold font-label">
              OPTIMAL
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-outline-variant/5">
            <div className="space-y-1">
              <span className="text-xs text-on-surface-variant font-label">Weight</span>
              <p className="text-xl font-headline font-bold">78.4 <span className="text-sm font-normal">kg</span></p>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-on-surface-variant font-label">Body Fat</span>
              <p className="text-xl font-headline font-bold">14.2 <span className="text-sm font-normal">%</span></p>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-on-surface-variant font-label">SMM</span>
              <p className="text-xl font-headline font-bold">39.1 <span className="text-sm font-normal">kg</span></p>
            </div>
          </div>

          <button className="mt-6 text-primary font-bold text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
            Full analysis <ArrowRight size={16} />
          </button>
        </motion.section>

        {/* Log Body Stats */}
        <section className="space-y-4">
          <h3 className="text-xl font-headline font-bold text-on-surface">Log Body Stats</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Upload Card */}
            <button className="flex flex-col items-center justify-center p-8 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl border-2 border-dashed border-outline-variant/30 hover:border-primary/50 hover:bg-primary/5 transition-all group">
              <div className="w-14 h-14 bg-primary-container text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CloudUpload size={24} />
              </div>
              <span className="font-headline font-bold text-lg">Upload InBody Reports</span>
              <p className="text-xs text-on-surface-variant mt-2 text-center max-w-[200px]">
                JPG, PNG or PDF files accepted. Select multiple files to upload at once.
              </p>
            </button>

            {/* Manual Entry Card */}
            <button className="flex flex-col items-center justify-center p-8 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all group">
              <div className="w-14 h-14 bg-secondary-container text-secondary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileEdit size={24} />
              </div>
              <span className="font-headline font-bold text-lg">Manual Entry</span>
              <p className="text-xs text-on-surface-variant mt-2 text-center px-4">
                Log weight, height, & fat %
              </p>
            </button>
          </div>
        </section>

        {/* Set Physique Goals */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-headline font-bold text-on-surface">Set Physique Goals</h3>
            <span className="text-primary font-bold text-sm">Target: Dec 2023</span>
          </div>

          <div className="bg-surface-container-low/80 backdrop-blur-sm rounded-3xl p-8 space-y-10 shadow-sm border border-outline-variant/10">
            {/* Weight Goal Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-headline font-bold text-on-surface-variant uppercase text-xs tracking-widest">Target Weight (kg)</label>
                <span className="text-2xl font-headline font-bold text-primary">{weight.toFixed(1)}</span>
              </div>
              <div className="relative pt-2">
                <input 
                  type="range" 
                  min="50" 
                  max="120" 
                  step="0.5"
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value))}
                  className="w-full h-2 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>

            {/* Body Fat Goal Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-headline font-bold text-on-surface-variant uppercase text-xs tracking-widest">Target Body Fat (%)</label>
                <span className="text-2xl font-headline font-bold text-secondary">{bodyFat.toFixed(1)}</span>
              </div>
              <div className="relative pt-2">
                <input 
                  type="range" 
                  min="5" 
                  max="30" 
                  step="0.5"
                  value={bodyFat}
                  onChange={(e) => setBodyFat(parseFloat(e.target.value))}
                  className="w-full h-2 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-secondary"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex gap-4">
              <button className="flex-1 bg-surface-container-highest text-on-surface font-headline font-bold py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2">
                <RotateCcw size={18} />
                Reset
              </button>
              <button className="flex-[2] bg-primary text-on-primary font-headline font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-transform">
                Save Goals
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
