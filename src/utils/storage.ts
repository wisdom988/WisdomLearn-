import type {ClassLevel, ProgressState, QuizRecord, SubjectId} from '../types';

const STORAGE_KEY = 'wisdomlearn_progress_v1';

const DEFAULT_STATE: ProgressState = {
  selectedClass: null,
  completedLessons: [],
  quizRecords: {},
  recentTopics: [],
  coins: 0,
  rewardedLessons: [],
  rewardedWords: [],
  unlockedRewards: [],
  coinHistory: [],
  lastDailyClaim: null,
  dailyStreak: 0,
};

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const prev = new Date();
  prev.setDate(prev.getDate() - 1);
  const y = prev.getFullYear();
  const m = String(prev.getMonth() + 1).padStart(2, '0');
  const d = String(prev.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      selectedClass: parsed.selectedClass ?? null,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizRecords: parsed.quizRecords && typeof parsed.quizRecords === 'object' ? parsed.quizRecords : {},
      recentTopics: Array.isArray(parsed.recentTopics) ? parsed.recentTopics : [],
      coins: typeof parsed.coins === 'number' && Number.isFinite(parsed.coins) ? parsed.coins : 0,
      rewardedLessons: Array.isArray(parsed.rewardedLessons) ? parsed.rewardedLessons : [],
      rewardedWords: Array.isArray(parsed.rewardedWords) ? parsed.rewardedWords : [],
      unlockedRewards: Array.isArray(parsed.unlockedRewards) ? parsed.unlockedRewards : [],
      coinHistory: Array.isArray(parsed.coinHistory) ? parsed.coinHistory : [],
      lastDailyClaim: typeof parsed.lastDailyClaim === 'string' ? parsed.lastDailyClaim : null,
      dailyStreak: typeof parsed.dailyStreak === 'number' ? parsed.dailyStreak : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function makeQuizKey(classLevel: ClassLevel, subject: SubjectId): string {
  return `${classLevel}__${subject}`;
}

export function getBestQuizRecord(
  records: Record<string, QuizRecord>,
  classLevel: ClassLevel,
  subject: SubjectId
): QuizRecord | undefined {
  return records[makeQuizKey(classLevel, subject)];
}
