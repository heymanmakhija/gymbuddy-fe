import { motion } from 'motion/react';
import { BarChart3, Sparkles } from 'lucide-react';

interface AnalysisScreenProps {
  onReturn: () => void;
}

export default function AnalysisScreen({ onReturn }: AnalysisScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[70vh] flex items-center justify-center px-6 pb-20"
    >
      <div className="w-full max-w-4xl bg-surface-container-low/80 backdrop-blur-sm rounded-3xl p-8 shadow-[0_25px_80px_rgba(15,23,42,0.45)] border border-outline-variant/20 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 size={28} />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-on-surface-variant">Analysis Report</p>
              <h2 className="text-3xl font-headline font-bold text-on-surface">Graphs & AI recommendations</h2>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-primary font-bold">
            <Sparkles size={16} />
            AI tuned
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-primary/90 to-secondary/80 text-on-primary p-6 space-y-4">
          <div className="text-sm font-semibold uppercase tracking-[0.4em] text-on-primary/80">Body Fat Trend</div>
          <div className="h-36 bg-white/20 rounded-2xl flex items-center justify-center">
            <span className="text-xs uppercase tracking-[0.5em] text-on-primary/70">Graph placeholder</span>
          </div>
          <p className="text-sm leading-relaxed">
            Your AI coach sees strong momentum toward your goal; adjust calorie timing or rest days to keep the slope steady.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: 'Diet check',
              body: 'Prioritize 30g of protein within 45 minutes of training and keep the last meal lighter.',
            },
            {
              title: 'Training cue',
              body: 'Rotate through high-intensity tempo sets twice this week to feed recovery while keeping focus on mobility.',
            },
            {
              title: 'YouTube cue',
              body: 'Watch the “Strength Primer” and “Mobility Reset” routines after each sesh for better sequencing.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-outline-variant/40 bg-surface-container-high py-5 px-6">
              <h3 className="text-sm font-headline font-bold uppercase tracking-[0.3em] text-on-surface-variant">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-4">
          <button
            className="text-xs uppercase tracking-[0.4em] text-on-surface-variant"
            type="button"
            onClick={onReturn}
          >
            Back to uploads
          </button>
          <button
            className="rounded-2xl bg-primary text-on-primary px-6 py-3 text-sm font-semibold shadow-lg shadow-primary/20 transition hover:opacity-90"
            type="button"
            onClick={onReturn}
          >
            Close report
          </button>
        </div>
      </div>
    </motion.section>
  );
}
