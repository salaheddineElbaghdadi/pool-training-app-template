import { Drill, DrillCategory, Difficulty, SkillLevel } from '../types';

export const drills: Drill[] = [
  {
    id: 'drill-1',
    title: 'Stance Alignment',
    description: 'Practice proper stance and body alignment before each shot. Ensure feet shoulder-width apart, knees slightly bent, and balanced.',
    category: 'fundamentals',
    difficulty: 'easy',
    skillLevel: 1,
    estimatedTime: 10,
    shots: 20,
    steps: [
      { step: 1, description: 'Stand behind the ball, feet shoulder-width apart' },
      { step: 2, description: 'Place cue stick horizontally on table for reference' },
      { step: 3, description: 'Practice maintaining balance without moving' },
      { step: 4, description: 'Repeat 5 times per position before shooting' }
    ]
  },
  {
    id: 'drill-2',
    title: 'Grip and Forearm Stability',
    description: 'Develop consistent grip pressure and forearm stability for controlled strokes. No balls hit, just practice the mechanics.',
    category: 'fundamentals',
    difficulty: 'easy',
    skillLevel: 1,
    estimatedTime: 15,
    shots: 0,
    steps: [
      { step: 1, description: 'Place cue in hand, grip with fingers only, no wrist movement' },
      { step: 2, description: 'Hold cue at various positions to test stability' },
      { step: 3, description: 'Practice forward and back motion without breaking wrist' },
      { step: 4, description: 'Focus on smooth, consistent backswing and follow-through' }
    ]
  },
  {
    id: 'drill-3',
    title: 'Bridge Hand Formation',
    description: 'Master the proper bridge hand placement. The bridge should be stable and create a consistent pivot point.',
    category: 'fundamentals',
    difficulty: 'easy',
    skillLevel: 1,
    estimatedTime: 10,
    shots: 20,
    steps: [
      { step: 1, description: 'Form open bridge with three fingers on table' },
      { step: 2, description: 'Place cue in bridge with consistent height' },
      { step: 3, description: 'Practice rolling cue forward and back without moving bridge' },
      { step: 4, description: 'Switch to closed bridge on cue ball position' }
    ]
  },
  {
    id: 'drill-4',
    title: 'Straight Line Stroke',
    description: 'Master the basic straight stroke. Hit the cue ball straight down the table to practice pure accuracy without spin.',
    category: 'fundamentals',
    difficulty: 'medium',
    skillLevel: 2,
    estimatedTime: 15,
    shots: 30,
    steps: [
      { step: 1, description: 'Place cue ball on foot spot' },
      { step: 2, description: 'Line up directly with pocket at far end' },
      { step: 3, description: 'Practice smooth stroke, follow through completely' },
      { step: 4, description: 'Focus on keeping cue stick level throughout stroke' }
    ]
  },
  {
    id: 'drill-5',
    title: 'Basic Aiming Technique',
    description: 'Learn to use the ghost ball method for basic aiming. Practice hitting object balls into pockets from various positions.',
    category: 'fundamentals',
    difficulty: 'medium',
    skillLevel: 2,
    estimatedTime: 20,
    shots: 40,
    steps: [
      { step: 1, description: 'Place cue ball and object ball, practice ghost ball visualization' },
      { step: 2, description: 'Shoot object ball into corner pocket' },
      { step: 3, description: 'Move ball to different positions, maintaining focus on ghost ball' },
      { step: 4, description: 'Repeat until consistently sinking balls into 4 corners' }
    ]
  },
  {
    id: 'drill-6',
    title: 'Slow Motion Stroke',
    description: 'Practice slow, controlled strokes to improve accuracy. Take time between shots to review your technique.',
    category: 'fundamentals',
    difficulty: 'easy',
    skillLevel: 2,
    estimatedTime: 20,
    shots: 20,
    steps: [
      { step: 1, description: 'Move cue ball slowly forward and back without hitting anything' },
      { step: 2, description: 'Practice complete stop and start rhythm' },
      { step: 3, description: 'Gradually increase speed while maintaining control' },
      { step: 4, description: 'Spend 3-5 seconds between each shot to assess stroke quality' }
    ]
  },
  {
    id: 'drill-7',
    title: 'Positional Play - First Rail',
    description: 'Practice controlling the cue ball after hitting the first rail. Learn to send the ball to desired position.',
    category: 'position',
    difficulty: 'medium',
    skillLevel: 3,
    estimatedTime: 25,
    shots: 35,
    steps: [
      { step: 1, description: 'Set up ball to hit a specific rail position' },
      { step: 2, description: 'Control the angle of first contact with rail' },
      { step: 3, description: 'Send cue ball to designated target area' },
      { step: 4, description: 'Progress to multiple rail positions with increasing difficulty' }
    ]
  },
  {
    id: 'drill-8',
    title: 'Angle Shots Practice',
    description: 'Practice hitting angled shots at various degrees. Build confidence with balls that don\'t sit straight for the pocket.',
    category: 'position',
    difficulty: 'medium',
    skillLevel: 3,
    estimatedTime: 20,
    shots: 30,
    steps: [
      { step: 1, description: 'Set up balls at 45-degree angle to pocket' },
      { step: 2, description: 'Visualize the path before each shot' },
      { step: 3, description: 'Execute clean shots, avoid excessive spin' },
      { step: 4, description: 'Increase difficulty with tighter angles' }
    ]
  },
  {
    id: 'drill-9',
    title: 'Bank Shot Fundamentals',
    description: 'Learn proper bank shot mechanics. Hit balls off rails to sink them into opposite corners.',
    category: 'position',
    difficulty: 'hard',
    skillLevel: 4,
    estimatedTime: 30,
    shots: 40,
    steps: [
      { step: 1, description: 'Practice hitting balls into middle rail first' },
      { step: 2, description: 'Target pockets at opposite end of table' },
      { step: 3, description: 'Control speed to allow proper angle on second rail' },
      { step: 4, description: 'Increase complexity with side rails and different angles' }
    ]
  },
  {
    id: 'drill-10',
    title: 'Positional Control - Side Pockets',
    description: 'Master controlling cue ball for side pocket shots. Learn to position cue ball exactly where needed.',
    category: 'position',
    difficulty: 'hard',
    skillLevel: 4,
    estimatedTime: 25,
    shots: 35,
    steps: [
      { step: 1, description: 'Focus on side pocket approach angles' },
      { step: 2, description: 'Position cue ball behind ball to be shot' },
      { step: 3, description: 'Control English to avoid scratching' },
      { step: 4, description: 'Practice transitioning between side and corner pockets' }
    ]
  },
  {
    id: 'drill-11',
    title: 'Pattern Play - Diamond System',
    description: 'Learn to use the diamond system for position control. Practice rail-to-rail shots based on diamond positions.',
    category: 'pattern',
    difficulty: 'medium',
    skillLevel: 3,
    estimatedTime: 30,
    shots: 45,
    steps: [
      { step: 1, description: 'Identify diamond positions on each rail' },
      { step: 2, description: 'Plan shots using diamond system calculations' },
      { step: 3, description: 'Execute shots, maintaining position control' },
      { step: 4, description: 'Progress to more complex multi-ball patterns' }
    ]
  },
  {
    id: 'drill-12',
    title: 'Rail-to-Rail Patterns',
    description: 'Practice systematic ball movement across the table. Build muscle memory for consistent positioning.',
    category: 'pattern',
    difficulty: 'medium',
    skillLevel: 3,
    estimatedTime: 25,
    shots: 40,
    steps: [
      { step: 1, description: 'Set up line of balls from one rail to another' },
      { step: 2, description: 'Move each ball to opposite side rail' },
      { step: 3, description: 'Maintain control while working through entire line' },
      { step: 4, description: 'Increase difficulty with tighter spacing' }
    ]
  },
  {
    id: 'drill-13',
    title: 'Safety Shot Practice',
    description: 'Learn defensive play to leave opponent in difficult positions. Practice safe positioning and block shots.',
    category: 'safety',
    difficulty: 'hard',
    skillLevel: 4,
    estimatedTime: 35,
    shots: 50,
    steps: [
      { step: 1, description: 'Practice leaving balls behind a cushion' },
      { step: 2, description: 'Block opponent\'s clear path to pocket' },
      { step: 3, description: 'Control speed to keep ball in play' },
      { step: 4, description: 'Combine safety play with object ball movement' }
    ]
  },
  {
    id: 'drill-14',
    title: 'Combination Shots',
    description: 'Master hitting object balls into other balls to sink them in pockets. Learn to control carom paths.',
    category: 'advanced',
    difficulty: 'hard',
    skillLevel: 5,
    estimatedTime: 30,
    shots: 35,
    steps: [
      { step: 1, description: 'Practice two-ball combinations with easy angles' },
      { step: 2, description: 'Increase difficulty with tighter angles' },
      { step: 3, description: 'Control speed for accurate contact point' },
      { step: 4, description: 'Progress to complex combinations requiring precise positioning' }
    ]
  },
  {
    id: 'drill-15',
    title: 'Jump and Spin Mastery',
    description: 'Advanced techniques including jump shots and spin control. Execute complex shots with precision.',
    category: 'advanced',
    difficulty: 'expert',
    skillLevel: 6,
    estimatedTime: 40,
    shots: 40,
    steps: [
      { step: 1, description: 'Practice jump shot mechanics and timing' },
      { step: 2, description: 'Execute controlled backspin and topspin shots' },
      { step: 3, description: 'Combine spin with jump shots' },
      { step: 4, description: 'Perform full range of advanced techniques in sequence' }
    ]
  }
];
