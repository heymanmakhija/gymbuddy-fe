import { motion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import type { FC } from 'react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Sparkles } from 'lucide-react';
import type {
  AnalysisMetric,
  AnalysisResponseData,
  AnalysisResource,
  AnalysisTargetGoal,
  DietPlanMealKey,
  DietPlanMeals,
} from '../types';
import { PDFDownloadLink, Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';

const RECOMMENDATION_ICONS: Record<string, string> = {
  nutrition: '🍽️',
  dietPlan: '🥗',
  training: '🏋️',
  recovery: '😴',
  progressCheck: '📊',
};

const RECOMMENDATION_ORDER = [
  'nutrition',
  'dietPlan',
  'training',
  'recovery',
  'progressCheck',
];

const RECOMMENDATION_LABELS: Record<string, string> = {
  nutrition: 'Nutrition (Daily Basics)',
  dietPlan: 'Diet Plan',
  training: 'Training',
  recovery: 'Recovery',
  progressCheck: 'Progress Check',
};

const DIET_PLAN_MEAL_ORDER: DietPlanMealKey[] = ['breakfast', 'lunch', 'dinner'];
const DIET_PLAN_MEAL_LABELS: Record<DietPlanMealKey, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

const isDietPlanCategory = (category: string) => category === 'dietPlan';

const toTitleCase = (value: string) =>
  value
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

const padTwoDigits = (value: number) => value.toString().padStart(2, '0');

const buildReportFileName = (userName: string | undefined, timestamp: Date) => {
  const cleanedName = (userName ?? 'user')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');
  const finalName = cleanedName || 'user';
  const day = padTwoDigits(timestamp.getDate());
  const month = padTwoDigits(timestamp.getMonth() + 1);
  const year = timestamp.getFullYear();
  const hour = padTwoDigits(timestamp.getHours());
  const minute = padTwoDigits(timestamp.getMinutes());
  return `${finalName}_recommendations_report_${day}_${month}_${year}_${hour}_${minute}`;
};

interface RecommendationSection {
  category: string;
  label: string;
  icon: string;
  points: string[];
}

interface DietPlanMeal {
  key: DietPlanMealKey;
  label: string;
  content: string;
}

const buildRecommendationSectionsFromArray = (items: string[] = []): RecommendationSection[] => {
  const grouped = new Map<string, string[]>();

  items.forEach((item) => {
    const trimmed = item.trim();
    if (!trimmed) {
      return;
    }

    const match = trimmed.match(/^([^:]+):\s*(.*)$/);
    let category = 'general';
    let detail = trimmed;

    if (match) {
      category = match[1].trim().toLowerCase();
      detail = match[2].trim();
      if (detail.toLowerCase().startsWith(`${category}:`)) {
        detail = detail.slice(category.length + 1).trim();
      }
    }

    if (!detail) {
      return;
    }

    if (!grouped.has(category)) {
      grouped.set(category, []);
    }
    grouped.get(category)!.push(detail);
  });

  const createSection = (category: string) => ({
    category,
    label: RECOMMENDATION_LABELS[category] ?? toTitleCase(category),
    icon: RECOMMENDATION_ICONS[category] ?? '💡',
    points: grouped.get(category) ?? [],
  });

  const orderedSections: RecommendationSection[] = [];
  RECOMMENDATION_ORDER.forEach((key) => {
    if (grouped.has(key)) {
      orderedSections.push(createSection(key));
    }
  });

  const extras = Array.from(grouped.keys())
    .filter((key) => !RECOMMENDATION_ORDER.includes(key))
    .map(createSection);

  return [...orderedSections, ...extras];
};

const getStringArray = (value: unknown): string[] | undefined => {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const points = value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);
  return points.length ? points : undefined;
};

const buildRecommendationSectionsFromObject = (input: Record<string, unknown>): RecommendationSection[] => {
  const createSection = (category: string, points: string[]): RecommendationSection => ({
    category,
    label: RECOMMENDATION_LABELS[category] ?? toTitleCase(category),
    icon: RECOMMENDATION_ICONS[category] ?? '💡',
    points,
  });

  const seen = new Set<string>();
  const orderedSections: RecommendationSection[] = [];

  RECOMMENDATION_ORDER.forEach((key) => {
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    if (isDietPlanCategory(key)) {
      return;
    }
    const points = getStringArray(input[key]);
    if (points) {
      orderedSections.push(createSection(key, points));
    }
  });

  const extras = Object.keys(input)
    .filter((key) => !seen.has(key) && !isDietPlanCategory(key))
    .map((key) => {
      const points = getStringArray(input[key]);
      if (!points) {
        return null;
      }
      seen.add(key);
      return createSection(key, points);
    })
    .filter((section): section is RecommendationSection => section !== null);

  return [...orderedSections, ...extras];
};

const buildRecommendationSectionsFromInput = (
  input?: AnalysisResponseData['recommendations']
): RecommendationSection[] => {
  if (!input) {
    return [];
  }
  if (Array.isArray(input)) {
    return buildRecommendationSectionsFromArray(input);
  }
  return buildRecommendationSectionsFromObject(input);
};

const parseLegacyDietPlanString = (value: string): DietPlanMeals => {
  const normalized: DietPlanMeals = {};
  const regex = /(Breakfast|Lunch|Evening|Dinner)\s*([\s\S]*?)(?=(Breakfast|Lunch|Evening|Dinner)|$)/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(value))) {
    const heading = match[1]?.toLowerCase() as DietPlanMealKey | undefined;
    const detail = match[2]?.trim();
    if (!heading || !detail) {
      continue;
    }
    if (!DIET_PLAN_MEAL_ORDER.includes(heading)) {
      continue;
    }
    normalized[heading] = detail;
  }

  return normalized;
};

const buildDietPlanMealsFromInput = (
  input?: AnalysisResponseData['recommendations']
): DietPlanMeal[] => {
  if (!input || Array.isArray(input)) {
    return [];
  }

  const rawDietPlan = input.dietPlan;
  if (!rawDietPlan) {
    return [];
  }

  const normalized: DietPlanMeals = {};

  if (typeof rawDietPlan === 'string') {
    Object.assign(normalized, parseLegacyDietPlanString(rawDietPlan));
  } else if (Array.isArray(rawDietPlan)) {
    Object.assign(normalized, parseLegacyDietPlanString(rawDietPlan.join('\n\n')));
  } else {
    Object.entries(rawDietPlan).forEach(([key, value]) => {
      if (!value || typeof value !== 'string') {
        return;
      }
      const normalizedKey = key.toLowerCase();
      if (!DIET_PLAN_MEAL_ORDER.includes(normalizedKey as DietPlanMealKey)) {
        return;
      }
      normalized[normalizedKey as DietPlanMealKey] = value.trim();
    });
  }

  return DIET_PLAN_MEAL_ORDER.map((key) => {
    const content = normalized[key];
    if (!content) {
      return null;
    }
    return {
      key,
      label: DIET_PLAN_MEAL_LABELS[key],
      content: content.replace(
        /^(breakfast|lunch|evening|dinner)\s*[:\-–—]*\s*/i,
        ''
      ).trim(),
    };
  }).filter((meal): meal is DietPlanMeal => Boolean(meal));
};

const formatRecommendationPoint = (point: string) => {
  const [maybeLabel, ...rest] = point.split(':');
  if (!rest.length) {
    return { label: undefined, detail: point.trim() };
  }
  const detail = rest.join(':').trim();
  return { label: maybeLabel.trim(), detail };
};
type Theme = 'light' | 'dark';

const themePalette = {
  light: {
    background: '#f7f7f9',
    card: '#ffffff',
    text: '#111827',
    muted: '#6b7280',
    accent: '#006571',
    sectionTitle: '#15803d',
  },
  dark: {
    background: '#0b0f13',
    card: '#111827',
    text: '#f8fafc',
    muted: '#94a3b8',
    accent: '#5eead4',
    sectionTitle: '#cbd5f5',
  },
} as const;

const createPdfStyles = (theme: Theme) =>
  StyleSheet.create({
    page: {
      padding: 24,
      fontFamily: 'Helvetica',
      backgroundColor: themePalette[theme].background,
      color: themePalette[theme].text,
    },
    header: {
      marginBottom: 16,
    },
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      color: themePalette[theme].text,
      marginBottom: 6,
    },
    subTitle: {
      fontSize: 12,
      color: themePalette[theme].muted,
      marginBottom: 2,
    },
    generated: {
      fontSize: 10,
      color: themePalette[theme].muted,
      marginBottom: 16,
    },
    section: {
      marginBottom: 20,
    },
     sectionTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 8,
      color: themePalette[theme].sectionTitle,
    },
      paragraph: {
        fontSize: 11,
        lineHeight: 1.5,
        marginBottom: 4,
        color: themePalette[theme].text,
      },
    metricGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    metricCard: {
      width: '48%',
      backgroundColor: themePalette[theme].card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      borderColor: theme === 'dark' ? '#1f2937' : '#e5e7eb',
      borderWidth: 1,
    },
    metricTitle: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      color: themePalette[theme].muted,
      marginBottom: 4,
    },
    metricValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: themePalette[theme].text,
      marginBottom: 2,
    },
    metricTrend: {
      fontSize: 10,
      color: themePalette[theme].accent,
      marginBottom: 6,
    },
    resourceCard: {
      marginBottom: 12,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: theme === 'dark' ? '#1e293b' : '#e5e7eb',
    },
    resourceTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      color: themePalette[theme].text,
      marginBottom: 2,
    },
    resourceTag: {
      fontSize: 10,
      color: themePalette[theme].muted,
      marginBottom: 4,
    },
    resourceDetails: {
      fontSize: 10,
      color: themePalette[theme].text,
      marginBottom: 2,
    },
    link: {
      fontSize: 10,
      color: themePalette[theme].accent,
      textDecoration: 'underline',
    },
  });

interface PerformanceReportDocumentProps {
  userName: string;
  targetGoal?: AnalysisTargetGoal;
  metrics: AnalysisMetric[];
  insights: string[];
  recommendationSections: RecommendationSection[];
  dietPlanMeals: DietPlanMeal[];
  resources: AnalysisResource[];
  pdfStyles: ReturnType<typeof createPdfStyles>;
  generatedAt: Date;
}

const PerformanceReportDocument: FC<PerformanceReportDocumentProps> = ({
  userName,
  targetGoal,
  metrics,
  insights,
  recommendationSections,
  dietPlanMeals,
  resources,
  pdfStyles,
  generatedAt,
}) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.header}>
        <Text style={pdfStyles.title}>Performance Dashboard</Text>
        <Text style={pdfStyles.subTitle}>{userName ? `${userName}'s insights` : 'Performance highlights'}</Text>
        <Text style={pdfStyles.generated}>Generated {generatedAt.toLocaleString()}</Text>
      </View>
      {targetGoal && (
        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>Physique Goal</Text>
          <Text style={pdfStyles.paragraph}>
            {targetGoal.targetWeight} kg · {targetGoal.targetBodyFat}% BF over {targetGoal.targetTimelineMonths} months
          </Text>
          {targetGoal.customGoal && <Text style={pdfStyles.paragraph}>{targetGoal.customGoal}</Text>}
        </View>
      )}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Metrics</Text>
        <View style={pdfStyles.metricGrid}>
          {metrics.map((metric) => (
            <View key={metric.title} style={pdfStyles.metricCard}>
              <Text style={pdfStyles.metricTitle}>{metric.title}</Text>
              <Text style={pdfStyles.metricValue}>
                {metric.value}
                {metric.unit ? ` ${metric.unit}` : ''}
              </Text>
              <Text style={pdfStyles.metricTrend}>{metric.change}</Text>
              <Text style={pdfStyles.paragraph}>
                {metric.trend.map((point) => `${point.month}: ${point.value}`).join(', ')}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>AI Trainer Insights</Text>
        {insights.map((insight, index) => (
          <Text key={`insight-${index}`} style={pdfStyles.paragraph}>
            {index + 1}. {insight}
          </Text>
        ))}
      </View>
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Recommendations</Text>
        {recommendationSections.length === 0 ? (
          <Text style={pdfStyles.paragraph}>Recommendations will appear once the analysis completes.</Text>
        ) : (
          recommendationSections.map((section) => (
            <View key={`rec-section-${section.category}`} style={{ marginBottom: 6 }}>
              <Text style={{ ...pdfStyles.paragraph, fontWeight: '700', marginBottom: 2 }}>
                {section.label}
              </Text>
              {section.points.map((point, pointIndex) => {
                const { label, detail } = formatRecommendationPoint(point);
                const content = detail || point;
                return (
                  <Text key={`pdf-point-${section.category}-${pointIndex}`} style={pdfStyles.paragraph}>
                    • {label ? `${label}: ` : ''}
                    {content}
                  </Text>
                );
              })}
            </View>
          ))
        )}
      </View>
      {dietPlanMeals.length > 0 && (
        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>Diet Plan</Text>
          {dietPlanMeals.map((meal) => (
            <View key={`diet-plan-${meal.key}`} style={{ marginBottom: 6 }}>
              <Text style={pdfStyles.metricTitle}>{meal.label}</Text>
              <Text style={pdfStyles.paragraph}>{meal.content}</Text>
            </View>
          ))}
        </View>
      )}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Recommended Resources</Text>
        {resources.map((resource) => (
          <View key={resource.title} style={pdfStyles.resourceCard}>
            <Text style={pdfStyles.resourceTitle}>{resource.title}</Text>
            <Text style={pdfStyles.resourceTag}>{resource.tag}</Text>
            {resource.details.map((detail, idx) => (
              <Text key={`${resource.title}-${idx}`} style={pdfStyles.resourceDetails}>
                {detail}
              </Text>
            ))}
            <Link style={pdfStyles.link} src={resource.url}>
              Open resource
            </Link>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  change: string;
  trend: { month: string; value: number }[];
  color?: string;
}

const MetricCard: FC<MetricCardProps & { trend: { month: string; value: number }[] }> = ({
  title,
  value,
  unit,
  change,
  trend,
  color = '#0e666a',
}) => (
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

const ResourceCard: FC<ResourceCardProps> = ({ title, image, tag, url, details }) => (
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
        <h4 className="font-headline text-2xl font-bold text-on-surface">{title}</h4>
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

interface DietPlanCardProps {
  label: string;
  content: string;
}

const DietPlanCard: FC<DietPlanCardProps> = ({ label, content }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="h-full rounded-2xl border border-outline-variant/20 bg-surface-container-lowest/80 p-5 shadow-[0_16px_35px_rgba(15,23,42,0.08)] transition-transform"
  >
    <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">{label}</p>
    <p className="mt-3 text-sm leading-relaxed text-on-surface whitespace-pre-line">{content}</p>
  </motion.div>
);

interface PerformanceDashboardProps {
  onReturn: () => void;
  data: AnalysisResponseData | null;
  isLoading: boolean;
  error?: string | null;
  theme: Theme;
  userName: string;
  insightsLoading: boolean;
  recommendationsLoading: boolean;
  resourcesLoading: boolean;
  metricsLoading: boolean;
}

export default function PerformanceDashboard({
  onReturn,
  data,
  isLoading,
  error,
  theme,
  userName,
  insightsLoading,
  recommendationsLoading,
  resourcesLoading,
  metricsLoading,
}: PerformanceDashboardProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    headerRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, []);

  const metrics = data?.metrics ?? [];
  const insights = data?.insights ?? [];
  const rawRecommendations = data?.recommendations;
  const resources = data?.resources ?? [];
  const targetGoal = data?.targetGoal;
  const recommendationSections = useMemo(
    () => buildRecommendationSectionsFromInput(rawRecommendations),
    [rawRecommendations]
  );
  const dietPlanMeals = useMemo(() => buildDietPlanMealsFromInput(rawRecommendations), [rawRecommendations]);
  const reportGeneratedAt = useMemo(() => new Date(), []);
  const reportFileName = useMemo(() => buildReportFileName(userName, reportGeneratedAt), [
    userName,
    reportGeneratedAt,
  ]);
  const reportDoc = useMemo(
    () => (
      <PerformanceReportDocument
        userName={userName}
        targetGoal={targetGoal}
        metrics={metrics}
        insights={insights}
        recommendationSections={recommendationSections}
        dietPlanMeals={dietPlanMeals}
        resources={resources}
        pdfStyles={createPdfStyles(theme)}
        generatedAt={reportGeneratedAt}
      />
    ),
    [metrics, insights, recommendationSections, resources, targetGoal, theme, userName, reportGeneratedAt, dietPlanMeals]
  );
  const hasInsightsPayload = Boolean(data?.insights?.length);
  const hasResourcesPayload = Boolean(data?.resources?.length);
  const recommendationsInput = data?.recommendations;
  const hasRecommendationsPayload =
    Boolean(recommendationsInput) &&
    (typeof recommendationsInput === 'string'
      ? recommendationsInput.trim().length > 0
      : Array.isArray(recommendationsInput)
      ? recommendationsInput.length > 0
      : Object.keys(recommendationsInput).length > 0);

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

      <div className="relative z-10 max-w-6xl mx-auto">
        <header
          ref={headerRef}
          className="relative z-10 border-b border-outline-variant/20 bg-surface/80 backdrop-blur-md mb-8"
        >
          <div className="px-6 py-4">
              <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Performance Dashboard</p>
              <h1 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Analysis</h1>
              <p className="mt-1 text-sm text-on-surface-variant">
                {userName ? `${userName}'s dashboard` : 'Performance insights'}
              </p>
            </div>
        </header>

        <div className="px-6 pb-12 space-y-8">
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
                    {targetGoal.targetWeight} kg · {targetGoal.targetBodyFat}% body fat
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

          {metrics.length === 0 ? (
            metricsLoading ? (
              <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-lowest/80 px-6 py-5 text-sm text-on-surface-variant">
                Please wait while we load your projections.
              </div>
            ) : (
              <div className="rounded-3xl border border-outline-variant/10 bg-surface-container-lowest/80 px-6 py-5 text-sm text-on-surface-variant">
                Metrics will appear after the analysis finishes.
              </div>
            )
          ) : (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {metrics.map((metric, index) => (
                <MetricCard
                  key={metric.title}
                  {...metric}
                  color={index % 2 === 1 ? '#006571' : undefined}
                />
              ))}
            </section>
          )}

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-primary" />
              <h2 className="font-headline text-2xl font-bold">AI Trainer Insights</h2>
            </div>
            <div className="space-y-3 rounded-3xl border border-outline-variant/10 bg-surface-container-lowest/80 p-6 text-sm text-on-surface-variant">
              {!hasInsightsPayload ? (
                insightsLoading ? (
                  <p className="text-sm text-on-surface-variant">Please wait while we prepare your insights.</p>
                ) : (
                  <p>Insights will appear once the analysis completes.</p>
                )
              ) : (
                <div className="space-y-2">
                  {insights.map((insight, idx) => (
                    <div key={`insight-${idx}`} className="flex gap-2 text-sm leading-relaxed text-on-surface-variant">
                      <span className="text-primary font-semibold">•</span>
                      <p>{insight}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="font-headline text-2xl font-bold text-on-surface">Recommendations</h2>
              <span className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Actionable steps</span>
            </div>
            <div className="rounded-3xl border border-outline-variant/10 bg-gradient-to-br from-surface-container-lowest/80 via-surface-container-low/70 to-primary/5 p-6 text-sm text-on-surface-variant shadow-[0_25px_60px_rgba(0,0,0,0.4)] backdrop-blur-lg">
              {recommendationSections.length === 0 ? (
                !hasRecommendationsPayload && recommendationsLoading ? (
                  <p className="text-sm text-on-surface-variant">
                    Please wait while we tailor your recommendations.
                  </p>
                ) : (
                  <p className="text-sm text-on-surface-variant">
                    We’re still generating your personalised plan. Check back once the analysis finishes.
                  </p>
                )
              ) : (
                <div className="space-y-5">
                  {recommendationSections.map((section) => (
                    <div
                      key={`rec-section-${section.category}`}
                      className="space-y-3 border-b border-outline-variant/20 pb-4 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                        <span className="text-lg">{section.icon}</span>
                        {section.label}
                      </div>
                      <div className="space-y-2 pl-3">
                        {section.points.map((point, pointIndex) => {
                          const { label, detail } = formatRecommendationPoint(point);
                          const content = detail || point;
                          return (
                            <div
                              key={`point-${section.category}-${pointIndex}`}
                              className="flex gap-2 text-sm leading-relaxed text-on-surface-variant"
                            >
                              <span className="text-primary font-semibold">•</span>
                              <p>
                                {label ? (
                                  <>
                                    <span className="font-semibold">{label}:</span> {content}
                                  </>
                                ) : (
                                  content
                                )}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {dietPlanMeals.length > 0 && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant">Sample Diet Plan</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {dietPlanMeals.map((meal) => (
                      <DietPlanCard key={`diet-plan-${meal.key}`} label={meal.label} content={meal.content} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-headline text-2xl font-bold">Recommended Resources</h2>
            {hasResourcesPayload ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {resources.map((resource) => (
                  <ResourceCard key={resource.title} {...resource} />
                ))}
              </div>
            ) : resourcesLoading ? (
              <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-lowest/80 p-6 text-sm text-on-surface-variant shadow-[0_25px_60px_rgba(0,0,0,0.4)]">
                Gathering curated resources… this may take a few seconds.
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">
                Resources will appear once the analysis completes.
              </p>
            )}
          </section>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              className="relative overflow-hidden flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary px-8 py-4 text-sm font-semibold shadow-lg shadow-primary/30 transition hover:opacity-90"
              onClick={onReturn}
            >
              <span className="shine-overlay" aria-hidden="true"></span>
              <span className="relative z-10">Close report</span>
            </button>
            <PDFDownloadLink document={reportDoc} fileName={reportFileName} style={{ textDecoration: 'none' }}>
              {({ loading }) => (
                <span
                  className={`relative inline-flex items-center justify-center rounded-2xl border border-outline-variant/40 bg-surface-container-lowest/90 px-6 py-3 text-sm font-semibold text-on-surface shadow-sm transition hover:border-primary hover:text-primary ${
                    loading ? 'cursor-wait opacity-70' : ''
                  }`}
                  aria-busy={loading}
                >
                  <span className="relative z-10">{loading ? 'Preparing PDF…' : 'Download report'}</span>
                </span>
              )}
            </PDFDownloadLink>
          </div>
        </div>
      </div>
    </div>
  );
}
