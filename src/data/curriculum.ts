import type {ClassLevel, LessonTopic, SubjectId, Term} from '../types';
import {ENGLISH_BASIC_AND_JSS_TOPICS} from './englishAndBasic';
import {SS_BIOLOGY_TOPICS} from './ssBiology';
import {SS_CHEMISTRY_TOPICS} from './ssChemistry';
import {SS_MATH_TOPICS} from './ssMath';
import {SS_PHYSICS_TOPICS} from './ssPhysics';

export const ALL_TOPICS: LessonTopic[] = [
  ...SS_MATH_TOPICS,
  ...SS_PHYSICS_TOPICS,
  ...SS_CHEMISTRY_TOPICS,
  ...SS_BIOLOGY_TOPICS,
  ...ENGLISH_BASIC_AND_JSS_TOPICS,
];

export function getTopicById(id: string): LessonTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getTopicsFor(classLevel: ClassLevel, subject: SubjectId): LessonTopic[] {
  const exact = ALL_TOPICS.filter((t) => t.classLevel === classLevel && t.subject === subject);
  if (exact.length > 0) {
    return exact.sort((a, b) => a.order - b.order);
  }
  return [];
}

export function groupTopicsByTerm(topics: LessonTopic[]): Array<{term: Term; items: LessonTopic[]}> {
  const terms: Term[] = ['First Term', 'Second Term', 'Third Term'];
  return terms
    .map((term) => ({
      term,
      items: topics.filter((t) => t.term === term),
    }))
    .filter((group) => group.items.length > 0);
}

export function searchTopics(
  query: string,
  classFilter?: ClassLevel | 'ALL',
  subjectFilter?: SubjectId | 'ALL'
): LessonTopic[] {
  const q = query.trim().toLowerCase();
  return ALL_TOPICS.filter((t) => {
    if (classFilter && classFilter !== 'ALL' && t.classLevel !== classFilter) {
      return false;
    }
    if (subjectFilter && subjectFilter !== 'ALL' && t.subject !== subjectFilter) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      t.title,
      t.summary,
      t.classLevel,
      t.term,
      t.subject,
      ...t.definitions.map((d) => `${d.term} ${d.meaning}`),
      ...t.formulas.map((f) => `${f.label} ${f.expression}`),
      ...t.notes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getTotalTopicsCount(classLevel: ClassLevel): number {
  return ALL_TOPICS.filter((t) => t.classLevel === classLevel).length;
}
