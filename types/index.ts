export type SkillLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type DrillCategory =
  | "fundamentals"
  | "aiming"
  | "position"
  | "pattern"
  | "safety"
  | "advanced";

export type Difficulty = "easy" | "medium" | "hard" | "expert";

export interface Drill {
  id: string;
  title: string;
  description: string;
  category: DrillCategory;
  difficulty: Difficulty;
  skillLevel: SkillLevel;
  estimatedTime: number;
  shots: number;
  steps: DrillStep[];
  diagram?: string;
}

export interface DrillStep {
  step: number;
  description: string;
  visual?: string;
}

export interface DrillSession {
  drillId: string;
  drillTitle: string;
  startTime: string;
  endTime?: string;
  shots: number;
  madeShots: number;
  totalShots: number;
  accuracy: number;
  bestStreak: number;
  streaks: { made: number; missed: number }[];
}

export interface UserProgress {
  skillLevel: SkillLevel;
  totalSessions: number;
  totalMadeShots: number;
  totalShots: number;
  accuracy: number;
  bestStreak: number;
  recentSessions: DrillSession[];
  unlockedDrills: string[];
  achievements: string[];
}

export interface SkillAssessmentQuestion {
  id: string;
  question: string;
  options: { label: string; points: number }[];
}

export interface SkillAssessmentResult {
  totalScore: number;
  assignedLevel: SkillLevel;
  description: string;
}

export type Theme = 'light' | 'dark' | 'system';
