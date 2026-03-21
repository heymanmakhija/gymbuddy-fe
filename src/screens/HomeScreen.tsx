import { motion } from 'motion/react';
import { ArrowRight, CloudUpload, FileEdit, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { PreferenceSnapshot } from '../types';
import LogoIcon from '../components/LogoIcon';

interface HomeScreenProps {
  userName: string;
  preferences: PreferenceSnapshot | null;
  onEditPreferences: () => void;
  onViewAnalysis: () => void;
}

export default function HomeScreen({
  userName,
  preferences,
  onEditPreferences,
  onViewAnalysis,
}: HomeScreenProps) {
  const defaultWeight = 75;
  const defaultBodyFat = 12;
  const [weight, setWeight] = useState(defaultWeight);
  const [bodyFat, setBodyFat] = useState(defaultBodyFat);
  const [customGoal, setCustomGoal] = useState('');
  const durationOptions = ['Next month', 'Next 3 months', 'Next 6 months', 'Next year'];
  const durationMonths = [1, 3, 6, 12];
  const defaultDurationIndex = 0;
  const [targetDuration, setTargetDuration] = useState(defaultDurationIndex);
  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + durationMonths[targetDuration]);
  const targetLabel = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(
    targetDate
  );
  const [manualWeight, setManualWeight] = useState(78.4);
  const [manualHeight, setManualHeight] = useState(178);
  const [manualFat, setManualFat] = useState(14.2);

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32">
      {/* Welcome Header */}
      <header className="py-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-3">
            <LogoIcon size={32} />
            <h2 className="text-4xl font-headline font-bold tracking-tight text-on-surface">
              Good day, {userName}
            </h2>
          </div>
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

          {preferences && (
            <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm text-on-surface">
              <p className="font-semibold text-on-surface">
                You prefer {preferences.activityLevel.replace(/-/g, ' ')} energy.
              </p>
              <p>Dietary focus: {preferences.dietary.join(', ')}.</p>
              <button
                onClick={onEditPreferences}
                className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-bold text-primary"
              >
                Adjust preferences <ArrowRight size={14} />
              </button>
            </div>
          )}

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
            <div className="flex flex-col p-6 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-primary/5 pointer-events-none"></div>
              <div className="relative z-10 flex items-center mb-4 gap-3">
                <div className="w-12 h-12 bg-secondary-container text-secondary rounded-full flex items-center justify-center shadow-inner">
                  <FileEdit size={22} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-on-surface-variant font-label">Manual Entry</p>
                  <p className="text-lg font-headline font-bold text-on-surface mt-1">Quick log</p>
                </div>
              </div>
              <div className="space-y-3 relative z-10">
                <StyledInput label="Weight" unit="kg" value={manualWeight} onChange={setManualWeight} min={40} max={160} />
                <StyledInput label="Height" unit="cm" value={manualHeight} onChange={setManualHeight} min={140} max={210} />
                <StyledInput label="Body Fat" unit="%" value={manualFat} onChange={setManualFat} min={2} max={40} />
              </div>
              <button
                className="relative z-10 mt-6 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary py-3 text-sm font-semibold shadow-lg shadow-primary/30 hover:opacity-90 transition"
                type="button"
              >
                Save manual entry
              </button>
            </div>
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
              <span className="text-primary font-bold text-sm">Target: {targetLabel}</span>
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

          {/* Target Timeline Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-headline font-bold text-on-surface-variant uppercase text-xs tracking-widest">Target Timeline</label>
              <span className="text-sm font-bold text-primary">{durationOptions[targetDuration]}</span>
            </div>
            <div className="relative pt-2">
              <input
                type="range"
                min={0}
                max={durationOptions.length - 1}
                step={1}
                value={targetDuration}
                onChange={(e) => setTargetDuration(Number(e.target.value))}
                className="w-full h-2 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant mt-2 uppercase tracking-[0.3em]">
                {['1M', '3M', '6M', '1Y'].map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex gap-4">
            <button
              className="flex-1 bg-surface-container-highest text-on-surface font-headline font-bold py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2"
              type="button"
              onClick={() => {
                setWeight(defaultWeight);
                setBodyFat(defaultBodyFat);
                setTargetDuration(defaultDurationIndex);
              }}
            >
              <RotateCcw size={18} />
              Reset
            </button>
            <button className="flex-[2] bg-primary text-on-primary font-headline font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-transform">
              Save Goals
            </button>
          </div>
        </div>
      </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl p-6 shadow-[0_4px_40px_rgba(44,47,48,0.04)] border border-outline-variant/10"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-headline font-bold text-on-surface">Capture a Goal</h3>
            <span className="text-xs uppercase tracking-[0.32em] text-on-surface-variant font-label">
              Prompt
            </span>
          </div>

          <p className="text-sm text-on-surface-variant">
            Describe the next milestone you want to chase—your diet, training focus, or lifestyle comment.
          </p>

          <textarea
            value={customGoal}
            onChange={(e) => setCustomGoal(e.target.value)}
            placeholder="e.g., Drop 2% body fat while maintaining strength; warm-up mobility focus for shoulders."
            className="w-full min-h-[120px] resize-none rounded-2xl border border-outline-variant/40 bg-surface-container-highest/70 p-4 text-sm font-body leading-6 focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={onEditPreferences}
              className="sm:text-sm text-xs uppercase tracking-[0.35em] font-semibold text-on-surface-variant hover:text-primary transition"
            >
              Update preferences
            </button>
            <button
              className="px-5 py-3 bg-primary text-on-primary font-headline font-bold rounded-2xl shadow-lg shadow-primary/30 hover:bg-primary/90 transition"
              type="button"
            >
              Lock this goal
            </button>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl p-6 shadow-[0_4px_40px_rgba(44,47,48,0.04)] border border-outline-variant/10 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-headline font-bold text-on-surface">Analysis & AI</h3>
            <span className="text-xs uppercase tracking-[0.32em] text-on-surface-variant font-label">Preview</span>
          </div>
          <p className="text-sm text-on-surface-variant">
            Run the planner to see a graph of how your metrics are tracking and the latest AI recommendations.
          </p>
          <button
            type="button"
            className="flex items-center justify-between rounded-2xl border border-outline-variant/60 px-5 py-4 w-full text-sm font-semibold text-on-surface transition hover:border-primary/80"
            onClick={onViewAnalysis}
          >
            <span>View analysis report</span>
            <ArrowRight size={16} />
          </button>
        </motion.section>
      </div>
    </div>
  );
}

interface StyledInputProps {
  label: string;
  unit: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
}

function StyledInput({ label, unit, value, onChange, min, max, step = 0.1 }: StyledInputProps) {
  return (
    <div className="bg-surface-container-high/70 rounded-2xl border border-outline-variant/30 px-4 py-3 shadow-sm flex items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant font-label">{label}</p>
        <p className="text-xl font-headline font-bold text-on-surface">
          {value.toFixed(1)} <span className="text-sm text-on-surface-variant">{unit}</span>
        </p>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-36 accent-primary"
      />
    </div>
  );
}
