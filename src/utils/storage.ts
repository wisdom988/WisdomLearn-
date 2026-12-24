import type {ClassLevel, ProgressState, QuizRecord, SubjectId} from '../types';

const STORAGE_KEY = 'wisdomlearn_progress_v1';

const DEFAULT_STATE: ProgressState = {
  selectedClass: null,
  completedLessons: [],
  quizRecords: {},
  recentTopics: [],
};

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
