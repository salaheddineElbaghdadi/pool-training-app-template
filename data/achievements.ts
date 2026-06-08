import { SkillLevel } from '../types';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
  reward: string;
  skillLevel: SkillLevel;
}

export const achievements: Achievement[] = [
  {
    id: 'first_100',
    title: 'First Century',
    description: 'Sink 100 balls successfully',
    icon: '🎯',
    requirement: 'Total made shots: 100',
    reward: 'Unlocks "Sharpshooter" achievement',
    skillLevel: 2
  },
  {
    id: 'century_maker',
    title: 'Century Maker',
    description: 'Sink 500 balls successfully',
    icon: '🏆',
    requirement: 'Total made shots: 500',
    reward: 'Unlocks "Dedicated Player" achievement',
    skillLevel: 4
  },
  {
    id: 'streak_10',
    title: 'Ten in a Row',
    description: 'Achieve a 10-ball consecutive streak',
    icon: '🔥',
    requirement: 'Best streak: 10',
    reward: 'Unlocks "Marksman" achievement',
    skillLevel: 3
  },
  {
    id: 'streak_20',
    title: 'Twenty in a Row',
    description: 'Achieve a 20-ball consecutive streak',
    icon: '⚡',
    requirement: 'Best streak: 20',
    reward: 'Unlocks "Sniper" achievement',
    skillLevel: 5
  },
  {
    id: 'dedicated_player',
    title: 'Dedicated Player',
    description: 'Complete 10 training sessions',
    icon: '📚',
    requirement: 'Total sessions: 10',
    reward: 'Unlock 5 new drills',
    skillLevel: 3
  },
  {
    id: 'regular_player',
    title: 'Regular Player',
    description: 'Complete 50 training sessions',
    icon: '💪',
    requirement: 'Total sessions: 50',
    reward: 'Unlock 10 new drills',
    skillLevel: 5
  },
  {
    id: 'sharpshooter',
    title: 'Sharpshooter',
    description: 'Achieve 70% accuracy in a session',
    icon: '🔫',
    requirement: 'Session accuracy: 70%',
    reward: 'Unlock "Marksman" achievement',
    skillLevel: 3
  },
  {
    id: 'marksman',
    title: 'Marksman',
    description: 'Achieve 80% accuracy in a session',
    icon: '🦅',
    requirement: 'Session accuracy: 80%',
    reward: 'Unlock "Sniper" achievement',
    skillLevel: 4
  },
  {
    id: 'sniper',
    title: 'Sniper',
    description: 'Achieve 90% accuracy in a session',
    icon: '🎯',
    requirement: 'Session accuracy: 90%',
    reward: 'Unlocks "Expert" status',
    skillLevel: 5
  },
  {
    id: 'pattern_master',
    title: 'Pattern Master',
    description: 'Complete 20 pattern drills',
    icon: '🔮',
    requirement: 'Complete 20 pattern drills',
    reward: 'Unlock advanced positioning techniques',
    skillLevel: 4
  }
];

export const getAchievementById = (id: string): Achievement | undefined => {
  return achievements.find(a => a.id === id);
};

export const getAchievementsBySkillLevel = (skillLevel: SkillLevel): Achievement[] => {
  return achievements.filter(a => a.skillLevel <= skillLevel);
};

export const getAchievementProgress = (achievedIds: string[], totalMadesShots: number, bestStreak: number, sessions: number, accuracy: number): Record<string, number> => {
  const progress: Record<string, number> = {};
  
  achievements.forEach(achievement => {
    switch (achievement.id) {
      case 'first_100':
        progress[achievement.id] = Math.min(totalMadesShots / 100, 1);
        break;
      case 'century_maker':
        progress[achievement.id] = Math.min(totalMadesShots / 500, 1);
        break;
      case 'streak_10':
        progress[achievement.id] = Math.min(bestStreak / 10, 1);
        break;
      case 'streak_20':
        progress[achievement.id] = Math.min(bestStreak / 20, 1);
        break;
      case 'dedicated_player':
        progress[achievement.id] = Math.min(sessions / 10, 1);
        break;
      case 'regular_player':
        progress[achievement.id] = Math.min(sessions / 50, 1);
        break;
      case 'sharpshooter':
        progress[achievement.id] = Math.min(accuracy / 70, 1);
        break;
      case 'marksman':
        progress[achievement.id] = Math.min(accuracy / 80, 1);
        break;
      case 'sniper':
        progress[achievement.id] = Math.min(accuracy / 90, 1);
        break;
      case 'pattern_master':
        progress[achievement.id] = Math.min(0.5, 1);
        break;
      default:
        progress[achievement.id] = 0;
    }
  });

  return progress;
};
