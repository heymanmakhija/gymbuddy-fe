import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Sparkles } from 'lucide-react';
import type { AnalysisMetric, AnalysisResponseData, AnalysisResource } from '../types';

const DEFAULT_METRICS: AnalysisMetric[] = [
  {
    title: 'Body Weight',
    value: '78.4',
    unit: 'kg',
    change: '+0.2%',
    trend: [
      { month: 'JAN', value: 76.5 },
      { month: 'FEB', value: 77.2 },
      { month: 'MAR', value: 77.8 },
      { month: 'APR', value: 78.1 },
      { month: 'MAY', value: 78.3 },
      { month: 'JUN', value: 78.4 },
    ],
  },
  {
    title: 'Body Mass Index',
    value: '23.8',
    unit: 'kg/m²',
    change: '+0.1',
    trend: [
      { month: 'JAN', value: 23.5 },
      { month: 'FEB', value: 23.6 },
      { month: 'MAR', value: 23.7 },
      { month: 'APR', value: 23.7 },
      { month: 'MAY', value: 23.8 },
      { month: 'JUN', value: 23.8 },
    ],
  },
  {
    title: 'Body Fat %',
    value: '14.8',
    unit: '%',
    change: '-1.4%',
    trend: [
      { month: 'JAN', value: 16.2 },
      { month: 'FEB', value: 15.8 },
      { month: 'MAR', value: 15.4 },
      { month: 'APR', value: 15.1 },
      { month: 'MAY', value: 14.9 },
      { month: 'JUN', value: 14.8 },
    ],
  },
  {
    title: 'Muscle Mass',
    value: '34.2',
    unit: 'kg',
    change: '+2.1%',
    trend: [
      { month: 'JAN', value: 32.5 },
      { month: 'FEB', value: 33.1 },
      { month: 'MAR', value: 33.5 },
      { month: 'APR', value: 33.8 },
      { month: 'MAY', value: 34.0 },
      { month: 'JUN', value: 34.2 },
    ],
  },
];

const DEFAULT_INSIGHTS = [
  'Current: 78.4 kg, 14.8% BF → fat mass 11.6 kg and lean mass 58.1 kg.',
  'Target: 78.4 kg, 12.0% BF → target fat mass 9.4 kg and lean mass 59.0 kg (small recomposition).',
];

const DEFAULT_RECOMMENDATIONS = [
  'Maintain protein intake at 1.6–2.2 g/kg to preserve muscle while trimming body fat.',
  'Keep weekly resistance training volume at 12–16 hard weekly sets per muscle group.',
];

const DEFAULT_RESOURCES: AnalysisResource[] = [
  {
    title: 'Lean Hypertrophy Diet',
    tag: 'Nutrition',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop',
    url: '#',
    details: ['Focus on 6–8 week recomposition macro split.'],
  },
  {
    title: 'Power-Building Split',
    tag: 'Training',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    url: '#',
    details: ['4-day split emphasizing compound lifts + accessories.'],
  },
];

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  change: string;
  trend: { month: string; value: number }[];
  color?: string;
}

const MetricCard = ({
  title,
  value,
  unit,
  change,
  trend,
  color = '#0e666a',
}: MetricCardProps & { trend: { month: string; value: number }[] }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-surface-container-lowest p-8 rounded-2xl rounded-br-[40px] rounded-tr-[40px] border border-outline-variant/10 shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
  >
    <div className="flex justify-between items-start mb-6">
      <div>
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1 font-bold">
          {title}
        </p>
        <h3 className="font-headline text-4xl font-bold">
          {value} {unit && <span className="text-sm font-body text-on-surface-variant">{unit}</span>}
        </h3>
      </div>
      <span className="font-bold text-sm text-primary">{change}</span>
    </div>

    <div className="h-24 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend}>
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={3} dot={false} animationDuration={1500} />
          <XAxis dataKey="month" hide />
          <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid rgba(117,119,120,0.18)',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.18)',
              backgroundColor: 'var(--color-surface-container-lowest)',
              color: 'var(--color-on-surface)',
            }}
            labelStyle={{ fontWeight: 'bold', color: 'var(--color-on-surface)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="flex justify-between font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-4">
      <span>JAN</span>
      <span>MAR</span>
      <span>JUN</span>
    </div>
  </motion.div>
);

interface ResourceCardProps {
  title: string;
  image: string;
  tag: string;
  url: string;
  details: string[];
}

const ResourceCard = ({ title, image, tag, url, details }: ResourceCardProps) => (
  <motion.a
    whileHover={{ y: -5 }}
    href={url}
    target="_blank"
    rel="noreferrer"
    className="bg-surface-container-lowest rounded-2xl shadow-[0_20px_45px_rgba(15,23,42,0.08)] border border-outline-variant/10 overflow-hidden flex flex-col hover:-translate-y-1 transition-transform"
  >
    <div className="h-52 relative">
      <img className="w-full h-full object-cover" src={image || 'https://images.unsplash.com/photo-1514388612243-4c1c9b18ede1?q=80&w=2070&auto=format&fit=crop'} alt={title} referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <span className="absolute top-4 left-4 text-white font-label text-[10px] font-bold px-3 py-1 rounded-full uppercase bg-primary/90">
        {tag}
      </span>
    </div>
    <div className="p-6 flex flex-col gap-4">
      <div>
        <h4 className="font-headline text-2xl font-bold">{title}</h4>
        <div className="mt-3 space-y-2 text-sm text-on-surface-variant">
          {details.map((detail, idx) => (
            <p key={`${title}-${idx}`} className="leading-relaxed">
              {detail}
            </p>
          ))}
        </div>
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.4em] text-on-surface-variant">Open resource</span>
    </div>
  </motion.a>
);

interface PerformanceDashboardProps {
  onReturn: () => void;
  data: AnalysisResponseData | null;
  isLoading: boolean;
  error?: string | null;
}

export default function PerformanceDashboard({ onReturn, data, isLoading, error }: PerformanceDashboardProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    headerRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, []);

  const metrics = data?.metrics ?? DEFAULT_METRICS;
  const insights = data?.insights ?? DEFAULT_INSIGHTS;
  const recommendations = data?.recommendations ?? DEFAULT_RECOMMENDATIONS;
  const resources = data?.resources ?? DEFAULT_RESOURCES;
  const targetGoal = data?.targetGoal;

  return (
    <div className="min-h-[80vh] relative">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym background"
          className="w-full h-full object-cover opacity-10 blur-3xl"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/80 to-surface" />
      </div>

      <header
        ref={headerRef}
        className="relative z-10 border-b border-outline-variant/20 bg-surface/80 backdrop-blur-md mb-8"
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Performance Dashboard</p>
          <h1 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Analysis</h1>
        </div>
      </header>

      <div className="relative z-10 px-6 pb-12 space-y-8 max-w-6xl mx-auto">
        {isLoading && (
          <div className="rounded-2xl border border-primary/20 bg-surface-container-high/70 px-6 py-4 text-sm text-on-surface-variant">
            Gathering the latest analysis... this may take a few seconds.
          </div>
        )}
        {error && !isLoading && (
          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-6 py-4 text-sm text-red-400">
            {error}
          </div>
        )}
        {targetGoal && (
          <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-lowest/80 px-6 py-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Physique Goal</p>
                <h3 className="text-2xl font-headline font-bold text-on-surface mt-1">
                  {targetGoal.targetWeight} kg · {targetGoal.targetBodyFat}% BF
                </h3>
              </div>
              <span className="rounded-full bg-primary/10 px-4 py-1 text-xs font-bold text-primary uppercase tracking-[0.3em]">
                {targetGoal.targetTimelineMonths} months
              </span>
            </div>
            {targetGoal.customGoal && (
              <p className="text-sm text-on-surface-variant mt-3">{targetGoal.customGoal}</p>
            )}
          </div>
        )}

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.title}
              {...metric}
              color={index % 2 === 1 ? '#006571' : undefined}
            />
          ))}
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="font-headline text-2xl font-bold">AI Trainer Insights</h2>
          </div>
          <div className="space-y-3 rounded-3xl border border-outline-variant/10 bg-surface-container-lowest/80 p-6 text-sm text-on-surface-variant">
            {insights.map((insight, idx) => (
              <p key={`insight-${idx}`}>{insight}</p>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold">Recommendations</h2>
          <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-low/80 p-6 space-y-3 text-sm text-on-surface-variant">
            {recommendations.map((item, idx) => (
              <p key={`rec-${idx}`}>{item}</p>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-headline text-2xl font-bold">Recommended Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <button
            type="button"
            className="relative overflow-hidden flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary px-8 py-4 text-sm font-semibold shadow-lg shadow-primary/30 transition hover:opacity-90"
            onClick={onReturn}
          >
            <span className="shine-overlay" aria-hidden="true"></span>
            <span className="relative z-10">Close report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
