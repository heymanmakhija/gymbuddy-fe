import { motion } from 'motion/react';
import { ArrowRight, CloudUpload, FileEdit, RotateCcw } from 'lucide-react';
import { useEffect, useState, type FC } from 'react';
import type { AnalysisMetric, LastScanSnapshot, PreferenceSnapshot } from '../types';
import LogoIcon from '../components/LogoIcon';

interface HomeScreenProps {
  userName: string;
  preferences: PreferenceSnapshot | null;
  onEditPreferences: () => void;
  onRunAnalysis: (payload: {
    weight: number;
    height: number;
    bodyFat: number;
    targetWeight: number;
    targetBodyFat: number;
    targetTimelineMonths: number;
    customGoal: string;
  }) => void;
  isAnalyzing: boolean;
  analysisError?: string | null;
  lastScan?: LastScanSnapshot | null;
  onViewLastAnalysis: () => void;
  hasPreviousAnalysis: boolean;
  userHeight: number;
}

const StepNumberBadge: FC<{ number: number }> = ({ number }) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F766E] text-lg font-bold text-white shadow-[0_12px_24px_rgba(15,118,110,0.35)]">
    {number}
  </span>
);

const MANUAL_ENTRY_DEFAULTS = {
  weight: 70,
  height: 165,
  fat: 20,
};

interface ReuseStatsToggleRowProps {
  checked: boolean;
  onToggle: (value: boolean) => void;
  disabled?: boolean;
  dateText?: string;
  statsText?: string;
}

const ReuseStatsToggleRow: FC<ReuseStatsToggleRowProps> = ({
  checked,
  onToggle,
  disabled,
  dateText,
  statsText,
}) => (
  <div className="rounded-2xl border border-outline-variant/20 bg-surface-container-highest/70 p-4 space-y-3">
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-container-low/60">
          <RotateCcw size={18} />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-on-surface">Reuse stats from last scan</p>
          {dateText ? (
            <p className="text-xs text-on-surface-variant leading-relaxed">{dateText}</p>
          ) : null}
          {statsText ? (
            <p className="text-xs text-on-surface text-[0.78rem] leading-relaxed tracking-wide">
              {statsText}
            </p>
          ) : null}
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={(event) => onToggle(event.target.checked)}
          disabled={disabled}
        />
        <div className="w-12 h-6 rounded-full bg-on-surface-variant/20 transition peer-focus:ring-2 peer-focus:ring-primary peer-checked:bg-primary peer-disabled:opacity-40"></div>
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-6 peer-disabled:opacity-40"></span>
      </label>
    </div>
  </div>
);

export default function HomeScreen({
  userName,
  preferences,
  onEditPreferences,
  onRunAnalysis,
  isAnalyzing,
  analysisError,
  lastScan,
  onViewLastAnalysis,
  hasPreviousAnalysis,
  userHeight,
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
  const [manualWeight, setManualWeight] = useState(MANUAL_ENTRY_DEFAULTS.weight);
  const [manualHeight, setManualHeight] = useState(MANUAL_ENTRY_DEFAULTS.height);
  const [manualFat, setManualFat] = useState(MANUAL_ENTRY_DEFAULTS.fat);
  const scanLabel = lastScan?.date
    ? new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(
        new Date(lastScan.date)
      )
    : '';
  const lastScanHeight = lastScan?.height ?? userHeight;
  const manualEntryDateText = lastScan ? scanLabel : undefined;
  const manualEntryStatsText = lastScan
    ? `${lastScan.weight.toFixed(1)} kg · ${lastScan.bodyFat.toFixed(1)}% body fat · ${Math.round(lastScanHeight)} cm`
    : undefined;

  const [reuseLastScanStats, setReuseLastScanStats] = useState(false);

  useEffect(() => {
    if (reuseLastScanStats && lastScan) {
      setWeight(lastScan.weight);
      setBodyFat(lastScan.bodyFat);
      setManualWeight(lastScan.weight);
      setManualFat(lastScan.bodyFat);
      setManualHeight(lastScan.height ?? userHeight);
      return;
    }
    setWeight(defaultWeight);
    setBodyFat(defaultBodyFat);
    setManualWeight(MANUAL_ENTRY_DEFAULTS.weight);
    setManualHeight(MANUAL_ENTRY_DEFAULTS.height);
    setManualFat(MANUAL_ENTRY_DEFAULTS.fat);
  }, [reuseLastScanStats, lastScan, userHeight, defaultWeight, defaultBodyFat]);

  useEffect(() => {
    if (!lastScan) {
      setReuseLastScanStats(false);
    }
  }, [lastScan]);

  const reuseToggleDisabled = !lastScan;

  const formatGenderLabel = (gender: PreferenceSnapshot['gender']) =>
    gender.charAt(0).toUpperCase() + gender.slice(1);

  const formatAgeLabel = (age: PreferenceSnapshot['age']) =>
    age != null ? `${age} years old` : 'Not provided yet';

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
            Plan your workouts and meals to reach your goals faster.
          </p>
        </motion.div>
      </header>

      <div className="space-y-10">
        {lastScan && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-surface-container-lowest/90 backdrop-blur-sm rounded-3xl p-6 shadow-[0_4px_40px_rgba(44,47,48,0.06)] border border-outline-variant/10"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                  Last Scan Result
                </span>
                <h3 className="text-2xl font-headline font-bold mt-1">{scanLabel}</h3>
              </div>
              <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold font-label">
                {lastScan.status ?? 'LATEST'}
              </span>
            </div>

            {preferences && (
              <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm text-on-surface">
                <p className="font-semibold text-on-surface">
                  You prefer {preferences.activityLevel.replace(/-/g, ' ')} energy.
                </p>
                <p>Dietary focus: {preferences.dietary.join(', ')}.</p>
                <p>Gender: {formatGenderLabel(preferences.gender)}.</p>
                <p>Age: {formatAgeLabel(preferences.age)}.</p>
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
                <p className="text-xl font-headline font-bold">
                  {lastScan.weight.toFixed(1)} <span className="text-sm font-normal">kg</span>
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-on-surface-variant font-label">Body Fat</span>
                <p className="text-xl font-headline font-bold">
                  {lastScan.bodyFat.toFixed(1)} <span className="text-sm font-normal">%</span>
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-on-surface-variant font-label">SMM</span>
                <p className="text-xl font-headline font-bold">
                  {lastScan.smm.toFixed(1)} <span className="text-sm font-normal">kg</span>
                </p>
              </div>
            </div>
            {hasPreviousAnalysis && (
              <div className="flex items-center justify-start mt-6 px-2">
                <button
                  type="button"
                  onClick={onViewLastAnalysis}
                  disabled={isAnalyzing}
                  className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.4em] transition ${
                    isAnalyzing
                      ? 'text-on-surface-variant/60 cursor-not-allowed'
                      : 'text-secondary hover:text-secondary/80 cursor-pointer'
                  }`}
                >
                  Last full analysis
                  <ArrowRight size={12} />
                </button>
              </div>
            )}
          </motion.section>
        )}

        {/* Log Body Stats */}
        <section className="space-y-4">
          <div className="flex items-center gap-4">
            <StepNumberBadge number={1} />
            <h3 className="text-xl font-headline font-bold text-on-surface">Log Body Stats</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Upload Card */}
            <div className="flex flex-col items-center justify-center p-8 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl border-2 border-dashed border-outline-variant/30">
              <div className="w-14 h-14 bg-primary-container text-primary rounded-full flex items-center justify-center mb-4">
                <CloudUpload size={24} />
              </div>
              <span className="font-headline font-bold text-lg">Upload InBody Reports</span>
              <p className="text-xs text-on-surface-variant mt-2 text-center max-w-[200px]">
                JPG, PNG or PDF files accepted. Select multiple files to upload at once.
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-on-surface-variant">Coming soon</p>
            </div>

            {/* Manual Entry Card */}
            <div className="flex flex-col p-6 bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl border border-outline-variant/10 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-primary/5 pointer-events-none"></div>
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary-container text-secondary rounded-full flex items-center justify-center shadow-inner">
                    <FileEdit size={22} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-on-surface-variant font-label">Manual Entry</p>
                    <p className="text-lg font-headline font-bold text-on-surface mt-1">Quick log</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3 relative z-10">
                {lastScan && (
                  <ReuseStatsToggleRow
                    checked={reuseLastScanStats}
                    onToggle={(value) => setReuseLastScanStats(value)}
                    disabled={reuseToggleDisabled}
                    dateText={manualEntryDateText}
                    statsText={manualEntryStatsText}
                  />
                )}
                <StyledInput label="Weight" unit="kg" value={manualWeight} onChange={setManualWeight} min={40} max={160} step={0.5} />
                <StyledInput label="Height" unit="cm" value={manualHeight} onChange={setManualHeight} min={140} max={210} step={1} />
                <StyledInput label="Body Fat" unit="%" value={manualFat} onChange={setManualFat} min={2} max={40} step={0.5} />
              </div>
              <button
                type="button"
                onClick={() => {
                  setManualWeight(MANUAL_ENTRY_DEFAULTS.weight);
                  setManualHeight(MANUAL_ENTRY_DEFAULTS.height);
                  setManualFat(MANUAL_ENTRY_DEFAULTS.fat);
                }}
                className="relative z-10 mt-4 w-full px-4 py-2 rounded-2xl border border-outline-variant/50 text-xs font-semibold uppercase tracking-[0.3em] text-on-surface-variant hover:border-primary hover:text-primary transition"
              >
                Reset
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <StepNumberBadge number={2} />
              <h3 className="text-xl font-headline font-bold text-on-surface">Set Physique Goals</h3>
            </div>
            <span className="text-primary font-bold text-sm">Target: {targetLabel}</span>
          </div>

          <div className="bg-surface-container-low/80 backdrop-blur-sm rounded-3xl p-8 space-y-10 shadow-sm border border-outline-variant/10">
            {/* Weight Goal Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-headline font-bold text-on-surface-variant uppercase text-xs tracking-widest">Target Weight</label>
                <span className="text-2xl font-headline font-bold text-primary">
                  {weight.toFixed(1)} <span className="text-xs font-semibold uppercase tracking-[0.3em] text-on-surface-variant">kg</span>
                </span>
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
                <label className="font-headline font-bold text-on-surface-variant uppercase text-xs tracking-widest">Target Body Fat</label>
                <span className="text-2xl font-headline font-bold text-secondary">
                  {bodyFat.toFixed(1)} <span className="text-xs font-semibold uppercase tracking-[0.3em] text-on-surface-variant">%</span>
                </span>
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
            <div className="flex justify-end">
              <button
                className="relative z-10 w-full max-w-[220px] px-4 py-2 rounded-2xl border border-outline-variant/50 text-xs font-semibold uppercase tracking-[0.3em] text-on-surface-variant hover:border-primary hover:text-primary transition flex items-center gap-2 justify-center"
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
            </div>
          </div>

        </div>
      </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <StepNumberBadge number={3} />
            <h3 className="text-xl font-headline font-bold text-on-surface">Capture a Goal</h3>
          </div>
          <div className="space-y-4 bg-surface-container-low/80 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-outline-variant/10">
            <p className="text-sm text-on-surface-variant">
              Write the next milestone you are aiming for—your diet, training, or lifestyle comment.
            </p>
            <textarea
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              placeholder="e.g., Drop 2% body fat, maintain strength levels; warm-up mobility focus: shoulders."
              className="w-full min-h-[150px] resize-none rounded-2xl border border-outline-variant/40 bg-surface-container-highest/70 p-4 text-sm font-body leading-6 focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
            />
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-4"
        >
          <div className="bg-surface-container-lowest/80 backdrop-blur-sm rounded-3xl p-6 shadow-[0_4px_40px_rgba(44,47,48,0.04)] border border-outline-variant/10 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-headline font-bold text-on-surface">Analysis & AI</h3>
            </div>
            <p className="text-sm text-on-surface-variant min-h-[48px]">
              {isAnalyzing
                ? 'Please wait - we are building a detailed report and creating recommendations.'
                : 'Tap “View analysis report” below to generate your next insights.'}
            </p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              disabled={isAnalyzing}
              aria-busy={isAnalyzing}
              className="relative overflow-hidden flex items-center justify-between rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary px-5 py-4 w-full text-sm font-semibold shadow-lg shadow-primary/30 transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={() =>
                onRunAnalysis({
                  weight: manualWeight,
                  height: manualHeight,
                  bodyFat: manualFat,
                  targetWeight: weight,
                  targetBodyFat: bodyFat,
                  targetTimelineMonths: durationMonths[targetDuration],
                  customGoal,
                })
              }
            >
              <span className="shine-overlay" aria-hidden="true"></span>
              <span className="relative z-10 flex items-center justify-between w-full">
                <span>{isAnalyzing ? 'Preparing your report…' : 'View analysis report'}</span>
                <ArrowRight size={16} />
              </span>
            </button>
            {isAnalyzing && (
              <p className="text-xs text-left text-on-surface-variant animate-pulse">
                The report takes about 10 seconds — sit tight while we summarize weights, goals, and training suggestions.
              </p>
            )}
            {analysisError && (
              <p className="text-xs text-right text-red-400">{analysisError}</p>
            )}
          </div>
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
