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

export interface AnalysisResponseData {
  targetGoal: AnalysisTargetGoal;
  metrics: AnalysisMetric[];
  insights: string[];
  recommendations: string[];
  resources: AnalysisResource[];
}
