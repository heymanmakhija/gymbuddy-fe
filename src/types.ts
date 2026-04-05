export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';

export type Gender = 'female' | 'male';

export interface PreferenceSnapshot {
  activityLevel: ActivityLevel;
  dietary: string[];
  gender: Gender;
  age: number | null;
}

export interface UserStats {
  weight: number;
  bodyFat: number;
  smm: number;
  lastScanDate: string;
}

export interface PhysiqueGoals {
  targetWeight: number;
  targetBodyFat: number;
  targetDate: string;
}

export interface LastScanSnapshot {
  weight: number;
  bodyFat: number;
  smm: number;
  height: number;
  date: string;
  status?: string;
}

export interface TrendPoint {
  month: string;
  value: number;
}

export interface AnalysisMetric {
  title: string;
  value: string;
  unit: string;
  change: string;
  trend: TrendPoint[];
}

export interface AnalysisResource {
  title: string;
  tag: string;
  image: string;
  url: string;
  details: string[];
}

export interface AnalysisTargetGoal {
  targetWeight: number;
  targetBodyFat: number;
  targetTimelineMonths: number;
  customGoal?: string;
}

export type DietPlanMealKey = 'breakfast' | 'lunch' | 'dinner';

export interface DietPlanMeals {
  breakfast?: string;
  lunch?: string;
  dinner?: string;
  [key: string]: string | undefined;
}

export interface RecommendationsPayload {
  nutrition?: string[];
  dietPlan?: DietPlanMeals | string[] | string;
  training?: string[];
  recovery?: string[];
  progressCheck?: string[];
  [key: string]: string[] | DietPlanMeals | string | undefined;
}

export interface InsightsResponseData {
  targetGoal?: AnalysisTargetGoal;
  metrics?: AnalysisMetric[];
  insights?: string[];
}

export interface RecommendationsResponseData {
  recommendations?: RecommendationsPayload | string[];
}

export interface ResourcesResponseData {
  resources?: AnalysisResource[];
}

export interface AnalysisResponseData {
  targetGoal: AnalysisTargetGoal;
  metrics: AnalysisMetric[];
  insights: string[];
  recommendations: RecommendationsPayload | string[];
  resources: AnalysisResource[];
}

export interface MetricsResponseData {
  targetGoal?: AnalysisTargetGoal;
  metrics?: AnalysisMetric[];
}
