import type {ProgressState} from '../types';

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  category: 'Badge' | 'Title' | 'Certificate';
  target: number;
  unit: string;
  getCurrent: (progress: ProgressState, readBiographiesCount: number) => number;
}

export interface EvaluatedAchievement {
  id: string;
  title: string;
  description: string;
  category: 'Badge' | 'Title' | 'Certificate';
  current: number;
  target: number;
  unit: string;
  progressLabel: string;
  percent: number;
  unlocked: boolean;
}

export function getTotalQuizAttempts(progress: ProgressState): number {
  return Object.values(progress.quizRecords).reduce(
    (sum, record) => sum + (Number.isFinite(record.attempts) ? record.attempts : 1),
    0
  );
}

function getScienceLessonsCompleted(progress: ProgressState): number {
  return progress.completedLessons.filter(
    (id) =>
      id.includes('biology') ||
      id.includes('chemistry') ||
      id.includes('physics') ||
      id.includes('basic-science') ||
      id.includes('-bio-') ||
      id.includes('-chem-') ||
      id.includes('-phy-')
  ).length;
}

export const ACHIEVEMENTS_CATALOG: AchievementDefinition[] = [
  {
    id: 'rising-scholar',
    title: 'Rising Scholar',
    description: 'Complete 5 lessons to build a strong study habit.',
    category: 'Badge',
    target: 5,
    unit: 'lessons',
    getCurrent: (progress) => progress.completedLessons.length,
  },
  {
    id: 'quiz-champion',
    title: 'Quiz Champion',
    description: 'Finish 10 practice quizzes across your subjects.',
    category: 'Title',
    target: 10,
    unit: 'quizzes',
    getCurrent: (progress) => getTotalQuizAttempts(progress),
  },
  {
    id: 'story-reader',
    title: 'History Reader',
    description: 'Read 5 inspiring stories in Daily Biography.',
    category: 'Badge',
    target: 5,
    unit: 'biographies',
    getCurrent: (_progress, readBiographiesCount) => readBiographiesCount,
  },
  {
    id: 'science-star',
    title: 'Science Star',
    description: 'Complete 10 lessons in Biology, Chemistry, Physics, or Basic Science.',
    category: 'Badge',
    target: 10,
    unit: 'science lessons',
    getCurrent: (progress) => getScienceLessonsCompleted(progress),
  },
  {
    id: 'steady-streak',
    title: '7-Day Streak',
    description: 'Keep studying for 7 consecutive days.',
    category: 'Badge',
    target: 7,
    unit: 'days',
    getCurrent: (progress) => progress.dailyStreak,
  },
  {
    id: 'waec-warrior',
    title: 'WAEC Warrior',
    description: 'Complete 25 lessons toward strong exam readiness.',
    category: 'Certificate',
    target: 25,
    unit: 'lessons',
    getCurrent: (progress) => progress.completedLessons.length,
  },
  {
    id: 'wisdom-legend',
    title: 'WisdomLearn Legend',
    description: 'Top milestone for completing 50 lessons offline.',
    category: 'Title',
    target: 50,
    unit: 'lessons',
    getCurrent: (progress) => progress.completedLessons.length,
  },
];

export function evaluateAchievements(
  progress: ProgressState,
  readBiographiesCount: number
): EvaluatedAchievement[] {
  return ACHIEVEMENTS_CATALOG.map((item) => {
    const rawCurrent = Math.max(0, item.getCurrent(progress, readBiographiesCount));
    const current = Math.min(rawCurrent, item.target);
    const unlocked = rawCurrent >= item.target;
    const percent = Math.min(100, Math.round((current / item.target) * 100));
    return {
      id: item.id,
      title: item.title,
      description: item.description,
      category: item.category,
      current,
      target: item.target,
      unit: item.unit,
      progressLabel: `${current}/${item.target} ${item.unit}`,
      percent,
      unlocked,
    };
  });
}
