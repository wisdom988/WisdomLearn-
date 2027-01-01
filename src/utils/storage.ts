import type {ClassLevel, ProgressState, QuizRecord, SubjectId} from '../types';

const STORAGE_KEY = 'wisdomlearn_progress_v1';

const DEFAULT_STATE: ProgressState = {
  selectedClass: null,
  completedLessons: [],
  quizRecords: {},
  recentTopics: [],
  lastStudyDate: null,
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

/** Update daily study streak safely when a user completes a real study action. */
export function advanceStudyStreak(
  lastStudyDate: string | null,
  dailyStreak: number
): {lastStudyDate: string; dailyStreak: number} {
  const today = getTodayKey();
  if (lastStudyDate === today) {
    return {lastStudyDate: today, dailyStreak: Math.max(1, dailyStreak)};
  }
  const yesterday = getYesterdayKey();
  const nextStreak = lastStudyDate === yesterday ? dailyStreak + 1 : 1;
  return {lastStudyDate: today, dailyStreak: nextStreak};
}

export function loadProgress(): ProgressState {
  try {
    try {
      window.localStorage.removeItem('wisdomlearn_dictionary_cache_v1');
    } catch {
      // Ignore storage errors
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATE;
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const lastStudyDate =
      typeof parsed.lastStudyDate === 'string'
        ? parsed.lastStudyDate
        : typeof parsed.lastDailyClaim === 'string'
          ? parsed.lastDailyClaim
          : null;

    const clean: ProgressState = {
      selectedClass:
        typeof parsed.selectedClass === 'string'
          ? (parsed.selectedClass as ClassLevel)
          : null,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id): id is string => typeof id === 'string')
        : [],
      quizRecords:
        parsed.quizRecords && typeof parsed.quizRecords === 'object'
          ? (parsed.quizRecords as Record<string, QuizRecord>)
          : {},
      recentTopics: Array.isArray(parsed.recentTopics)
        ? parsed.recentTopics.filter((id): id is string => typeof id === 'string')
        : [],
      lastStudyDate,
      dailyStreak: typeof parsed.dailyStreak === 'number' && Number.isFinite(parsed.dailyStreak) ? parsed.dailyStreak : 0,
    };

    // Safely strip legacy coin/dictionary fields from localStorage without touching learning progress
    const hasLegacyFields =
      'coins' in parsed ||
      'rewardedLessons' in parsed ||
      'rewardedWords' in parsed ||
      'savedWords' in parsed ||
      'unlockedRewards' in parsed ||
      'coinHistory' in parsed ||
      'lastDailyClaim' in parsed;
    if (hasLegacyFields) {
      saveProgress(clean);
    }

    return clean;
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

export function makeExtraQuizKey(levelId: string, subjectId: string): string {
  return `level__${levelId}__${subjectId}`;
}

export function getExtraQuizRecord(
  records: Record<string, QuizRecord>,
  levelId: string,
  subjectId: string
): QuizRecord | undefined {
  return records[makeExtraQuizKey(levelId, subjectId)];
}
