export type Tab = 'home' | 'analysis' | 'profile';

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
