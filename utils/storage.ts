import AsyncStorage from '@react-native-async-storage/async-storage';
import { Drill, DrillSession, UserProgress, SkillLevel, DrillCategory } from '../types';
import { drills as sampleDrills } from '../data/drills';

const DRILLS_KEY = 'pool_training_drills';
const SESSIONS_KEY = 'pool_training_sessions';
const PROGRESS_KEY = 'pool_training_progress';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const storage = {
  async initialize(): Promise<void> {
    try {
      const storedDrills = await AsyncStorage.getItem(DRILLS_KEY);
      if (!storedDrills) {
        await AsyncStorage.setItem(DRILLS_KEY, JSON.stringify(sampleDrills));
      }
    } catch (error) {
      console.error('Error initializing storage:', error);
    }
  },

  async getDrills(): Promise<Drill[]> {
    try {
      const stored = await AsyncStorage.getItem(DRILLS_KEY);
      return stored ? JSON.parse(stored) : sampleDrills;
    } catch (error) {
      console.error('Error getting drills:', error);
      return sampleDrills;
    }
  },

  async getDrillById(id: string): Promise<Drill | undefined> {
    const drills = await this.getDrills();
    return drills.find(drill => drill.id === id);
  },

  async getDrillsByCategory(category: DrillCategory): Promise<Drill[]> {
    const drills = await this.getDrills();
    return drills.filter(drill => drill.category === category);
  },

  async saveSession(session: DrillSession): Promise<void> {
    try {
      const sessions = await this.getSessions();
      sessions.unshift(session);
      await AsyncStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    } catch (error) {
      console.error('Error saving session:', error);
    }
  },

  async getSessions(): Promise<DrillSession[]> {
    try {
      const stored = await AsyncStorage.getItem(SESSIONS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting sessions:', error);
      return [];
    }
  },

  async getRecentSessions(days: number = 7): Promise<DrillSession[]> {
    const sessions = await this.getSessions();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return sessions.filter(session => {
      return new Date(session.startTime) >= cutoffDate;
    });
  },

  async calculateProgress(): Promise<UserProgress> {
    try {
      const sessions = await this.getSessions();
      
      if (sessions.length === 0) {
        return {
          skillLevel: 1,
          totalSessions: 0,
          totalMadeShots: 0,
          totalShots: 0,
          accuracy: 0,
          bestStreak: 0,
          recentSessions: [],
          unlockedDrills: [],
          achievements: []
        };
      }

      const totalMadeShots = sessions.reduce((sum, session) => sum + session.madeShots, 0);
      const totalShots = sessions.reduce((sum, session) => sum + session.totalShots, 0);
      const accuracy = totalShots > 0 ? (totalMadeShots / totalShots) * 100 : 0;

      const bestStreak = sessions.reduce((max, session) => 
        Math.max(max, session.bestStreak), 0
      );

      const skillLevel = this.calculateSkillLevel(accuracy, sessions.length, bestStreak);
      const unlockedDrills = this.calculateUnlockedDrills(skillLevel);
      const achievements = this.calculateAchievements(totalMadeShots, bestStreak, sessions.length, accuracy);

      return {
        skillLevel,
        totalSessions: sessions.length,
        totalMadeShots,
        totalShots,
        accuracy: Math.round(accuracy * 10) / 10,
        bestStreak,
        recentSessions: sessions.slice(0, 10),
        unlockedDrills,
        achievements
      };
    } catch (error) {
      console.error('Error calculating progress:', error);
      return {
        skillLevel: 1,
        totalSessions: 0,
        totalMadeShots: 0,
        totalShots: 0,
        accuracy: 0,
        bestStreak: 0,
        recentSessions: [],
        unlockedDrills: [],
        achievements: []
      };
    }
  },

  async saveProgress(progress: UserProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  },

  async loadProgress(): Promise<UserProgress | null> {
    try {
      const stored = await AsyncStorage.getItem(PROGRESS_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Error loading progress:', error);
      return null;
    }
  },

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([DRILLS_KEY, SESSIONS_KEY, PROGRESS_KEY]);
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  },

  calculateSkillLevel(accuracy: number, sessionCount: number, bestStreak: number): SkillLevel {
    const accuracyScore = accuracy / 100;
    const sessionScore = Math.min(sessionCount / 20, 1);
    const streakScore = Math.min(bestStreak / 10, 1);

    const totalScore = accuracyScore * 0.4 + sessionScore * 0.3 + streakScore * 0.3;

    if (totalScore >= 0.8) return 6;
    if (totalScore >= 0.6) return 5;
    if (totalScore >= 0.4) return 4;
    if (totalScore >= 0.2) return 3;
    return 1;
  },

  calculateUnlockedDrills(skillLevel: SkillLevel): string[] {
    const drills = sampleDrills;
    return drills
      .filter(drill => drill.skillLevel <= skillLevel)
      .map(drill => drill.id);
  },

  calculateAchievements(madeShots: number, bestStreak: number, sessions: number, accuracy: number): string[] {
    const achievements: string[] = [];

    if (madeShots >= 100) achievements.push('first_100');
    if (madeShots >= 500) achievements.push('century_maker');
    if (bestStreak >= 10) achievements.push('streak_10');
    if (bestStreak >= 20) achievements.push('streak_20');
    if (sessions >= 10) achievements.push('dedicated_player');
    if (sessions >= 50) achievements.push('regular_player');
    if (accuracy >= 70) achievements.push('sharpshooter');
    if (accuracy >= 80) achievements.push('marksman');
    if (accuracy >= 90) achievements.push('sniper');

    return achievements;
  },

  validateDrillStep(step: any): boolean {
    return (
      step &&
      typeof step.step === 'number' &&
      typeof step.description === 'string' &&
      (step.visual === undefined || typeof step.visual === 'string')
    );
  },

  validateDrill(drill: any): boolean {
    return (
      drill &&
      typeof drill.id === 'string' &&
      typeof drill.title === 'string' &&
      typeof drill.description === 'string' &&
      drill.category &&
      ['fundamentals', 'aiming', 'position', 'pattern', 'safety', 'advanced'].includes(drill.category) &&
      drill.difficulty &&
      ['easy', 'medium', 'hard', 'expert'].includes(drill.difficulty) &&
      typeof drill.skillLevel === 'number' &&
      drill.skillLevel >= 1 && drill.skillLevel <= 6 &&
      typeof drill.estimatedTime === 'number' &&
      typeof drill.shots === 'number' &&
      Array.isArray(drill.steps) &&
      drill.steps.every((s: any) => this.validateDrillStep(s))
    );
  },

  validateSession(session: any): boolean {
    return (
      session &&
      typeof session.drillId === 'string' &&
      typeof session.drillTitle === 'string' &&
      typeof session.startTime === 'string' &&
      (session.endTime === undefined || typeof session.endTime === 'string') &&
      typeof session.madeShots === 'number' &&
      typeof session.totalShots === 'number' &&
      typeof session.accuracy === 'number' &&
      typeof session.bestStreak === 'number' &&
      Array.isArray(session.streaks) &&
      session.streaks.every((s: any) => 
        typeof s.made === 'number' && typeof s.missed === 'number'
      )
    );
  }
};
