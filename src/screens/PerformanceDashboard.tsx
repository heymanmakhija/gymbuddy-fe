import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Sparkles,
  PlayCircle,
  Bell,
  Settings,
  Calendar,
  Zap,
  Dumbbell,
  Utensils,
} from 'lucide-react';

const WEIGHT_DATA = [
  { month: 'JAN', value: 76.5 },
  { month: 'FEB', value: 77.2 },
  { month: 'MAR', value: 77.8 },
  { month: 'APR', value: 78.1 },
  { month: 'MAY', value: 78.3 },
  { month: 'JUN', value: 78.4 },
];

const BMI_DATA = [
  { month: 'JAN', value: 23.5 },
  { month: 'FEB', value: 23.6 },
  { month: 'MAR', value: 23.7 },
  { month: 'APR', value: 23.7 },
  { month: 'MAY', value: 23.8 },
  { month: 'JUN', value: 23.8 },
];

const FAT_DATA = [
  { month: 'JAN', value: 16.2 },
  { month: 'FEB', value: 15.8 },
  { month: 'MAR', value: 15.4 },
  { month: 'APR', value: 15.1 },
  { month: 'MAY', value: 14.9 },
  { month: 'JUN', value: 14.8 },
];

const MUSCLE_DATA = [
  { month: 'JAN', value: 32.5 },
  { month: 'FEB', value: 33.1 },
  { month: 'MAR', value: 33.5 },
  { month: 'APR', value: 33.8 },
  { month: 'MAY', value: 34.0 },
  { month: 'JUN', value: 34.2 },
];

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  change: string;
  data: { month: string; value: number }[];
  color?: string;
}

const MetricCard = ({
  title,
  value,
  unit,
  change,
  data,
  color = '#0e666a',
}: MetricCardProps) => (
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
        <LineChart data={data}>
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
  tagColor: string;
  details: { icon: ReactNode; label: string }[];
}

const ResourceCard = ({ title, image, tag, tagColor, details }: ResourceCardProps) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-surface-container-lowest rounded-2xl shadow-[0_20px_45px_rgba(15,23,42,0.08)] border border-outline-variant/10 overflow-hidden flex flex-col"
  >
    <div className="h-52 relative">
      <img className="w-full h-full object-cover" src={image} alt={title} referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <span
        className={`absolute top-4 left-4 text-on-primary font-label text-[10px] font-bold px-3 py-1 rounded-full uppercase ${tagColor}`}
      >
        {tag}
      </span>
    </div>
    <div className="p-6 flex flex-col gap-4">
      <div>
        <h4 className="font-headline text-2xl font-bold">{title}</h4>
        <div className="flex flex-wrap gap-4 mt-3 font-label text-sm text-on-surface-variant">
          {details.map((detail, idx) => (
            <span key={idx} className="flex items-center gap-2">
              {detail.icon}
              {detail.label}
            </span>
          ))}
        </div>
      </div>
      <button className="relative overflow-hidden w-full py-3 bg-primary text-on-primary font-headline font-bold rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
        <span className="shine-overlay" aria-hidden="true"></span>
        <span className="relative z-10 flex items-center gap-2">
          <PlayCircle className="w-5 h-5" />
          WATCH VIDEO
        </span>
      </button>
    </div>
  </motion.div>
);

interface PerformanceDashboardProps {
  onReturn: () => void;
}

export default function PerformanceDashboard({ onReturn }: PerformanceDashboardProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    headerRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, []);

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

      <div className="relative z-10 px-6 pb-12 space-y-12 max-w-6xl mx-auto">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MetricCard title="Body Weight" value="78.4" unit="kg" change="+0.2%" data={WEIGHT_DATA} />
          <MetricCard title="Body Mass Index" value="23.8" change="Optimal" data={BMI_DATA} color="#006571" />
          <MetricCard title="Body Fat %" value="14.8" unit="%" change="-1.4%" data={FAT_DATA} />
          <MetricCard title="Muscle Mass" value="34.2" unit="kg" change="+2.1%" data={MUSCLE_DATA} color="#006571" />
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="font-headline text-2xl font-bold">AI Trainer Recommendations</h2>
          </div>
          <div className="bg-primary-container/20 border-l-4 border-primary p-8 rounded-xl">
            <p className="font-body text-lg text-on-surface leading-relaxed">
              Based on your current progress, the program is shifting toward a lean-gain phase. Expect steady muscle definition improvements while stabilizing your body fat percentage.
            </p>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="font-headline text-2xl font-bold">Recommended Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResourceCard
              title="Lean Hypertrophy Diet"
              image="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop"
              tag="Nutrition Phase"
              tagColor="bg-primary"
              details={[
                { icon: <Utensils className="w-4 h-4" />, label: '2,850 kcal' },
                { icon: <Dumbbell className="w-4 h-4" />, label: '185g Protein' },
              ]}
            />
            <ResourceCard
              title="Power-Building Split"
              image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
              tag="Training Cycle"
              tagColor="bg-secondary"
              details={[
                { icon: <Calendar className="w-4 h-4" />, label: '4x Week' },
                { icon: <Zap className="w-4 h-4" />, label: 'Strength Focus' },
              ]}
            />
          </div>
        </section>

        <div className="flex justify-center">
          <button
            type="button"
            className="relative overflow-hidden flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary px-8 py-4 text-sm font-semibold shadow-lg shadow-primary/30 transition hover:opacity-90"
            onClick={onReturn}
          >
            <span className="shine-overlay" aria-hidden="true"></span>
            <span className="relative z-10">Close Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
