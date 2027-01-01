import type {ExtraQuizQuestion} from '../types';

export const EXTRA_QUIZ_BANK: ExtraQuizQuestion[] = [];

export function getExtraQuizQuestions(levelId: string, subjectId: string): ExtraQuizQuestion[] {
  return EXTRA_QUIZ_BANK.filter((q) => q.levelId === levelId && q.subjectId === subjectId);
}
