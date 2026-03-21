export type Tab = 'home' | 'profile';

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';

export interface PreferenceSnapshot {
  activityLevel: ActivityLevel;
  dietary: string[];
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
