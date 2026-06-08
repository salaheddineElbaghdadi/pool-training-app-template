import { SkillAssessmentQuestion, SkillLevel } from '../types';

export const assessmentQuestions: SkillAssessmentQuestion[] = [
  {
    id: 'q1',
    question: 'How do you properly hold a cue stick?',
    options: [
      { label: 'Firm grip with fingers, no wrist movement', points: 1 },
      { label: 'Tight grip with palm, wrist locked', points: 0 },
      { label: 'Loose grip, wrist moves freely', points: 0 },
      { label: 'Grab with thumb and pinky only', points: 0 }
    ]
  },
  {
    id: 'q2',
    question: 'What is the proper stance for a pool shot?',
    options: [
      { label: 'Feet shoulder-width apart, knees bent, balanced', points: 1 },
      { label: 'Feet together, standing completely straight', points: 0 },
      { label: 'One foot forward, hips twisted', points: 0 },
      { label: 'Standing behind the table without facing the shot', points: 0 }
    ]
  },
  {
    id: 'q3',
    question: 'Which bridge style should you use for precise shots?',
    options: [
      { label: 'Closed bridge with thumb and fingers', points: 1 },
      { label: 'Open bridge with just three fingers', points: 1 },
      { label: 'No bridge, just hold the cue', points: 0 },
      { label: 'Half bridge with only index finger', points: 1 }
    ]
  },
  {
    id: 'q4',
    question: 'What is the ghost ball method for aiming?',
    options: [
      { label: 'Visualize where the cue ball will be after contact', points: 1 },
      { label: 'Imagine the object ball is a ghost', points: 0 },
      { label: 'Focus on the pocket only', points: 0 },
      { label: 'Use a chalk mark on the table', points: 0 }
    ]
  },
  {
    id: 'q5',
    question: 'What should you do during your backswing?',
    options: [
      { label: 'Stop completely, then push forward smoothly', points: 1 },
      { label: 'Quick backswing with jerky forward motion', points: 0 },
      { label: 'Move hand back and forth randomly', points: 0 },
      { label: 'Hold the cue still and push only forward', points: 0 }
    ]
  }
];

export interface AssessmentResult {
  totalScore: number;
  assignedLevel: 1 | 2 | 3 | 4 | 5 | 6;
  description: string;
}

export const getSkillLevel = (score: number): AssessmentResult => {
  const maxPoints = 5;
  const percentage = score / maxPoints;

  if (percentage >= 0.8) {
    return {
      totalScore: score,
      assignedLevel: 6,
      description: 'Expert level. You demonstrate masterful technique with excellent control of fundamentals and advanced mechanics.'
    };
  } else if (percentage >= 0.6) {
    return {
      totalScore: score,
      assignedLevel: 5,
      description: 'Advanced level. You have strong fundamentals and can execute most techniques correctly.'
    };
  } else if (percentage >= 0.4) {
    return {
      totalScore: score,
      assignedLevel: 4,
      description: 'Intermediate level. You understand basic mechanics but need practice with consistent technique.'
    };
  } else if (percentage >= 0.2) {
    return {
      totalScore: score,
      assignedLevel: 3,
      description: 'Beginner-Intermediate level. You\'re learning proper fundamentals and need more practice with basic techniques.'
    };
  } else {
    return {
      totalScore: score,
      assignedLevel: 1,
      description: 'Beginner level. Focus on learning the basics: stance, grip, bridge, and stroke mechanics.'
    };
  }
};

export const getFeedbackForLevel = (level: 1 | 2 | 3 | 4 | 5 | 6): string => {
  const feedback: Record<SkillLevel, string> = {
    1: 'Good start! Focus on practicing each drill\'s steps systematically. Your consistency will improve with regular practice.',
    2: 'Great progress! You\'re building a solid foundation. Continue focusing on smooth strokes and consistent follow-through.',
    3: 'You\'re showing good technique. Now focus on adding position control and variety to your shots.',
    4: 'Excellent work! You\'re executing shots well. Continue refining your advanced techniques and developing your own style.',
    5: 'Very impressive skill level! You demonstrate advanced understanding and control. Keep pushing your limits.',
    6: 'Expert level achieved! You have mastered all fundamental and advanced techniques. Consider competing or coaching to share your knowledge.'
  };
  return feedback[level];
};
