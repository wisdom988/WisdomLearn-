import type {
  ClassLevel,
  ExtraSubjectTopic,
  LearningLevelId,
  LessonTopic,
  SubjectId,
  Term,
} from '../../types';

export interface SyllabusSpec {
  title: string;
  focus: string;
}

export type TermSyllabusTuple = [SyllabusSpec[], SyllabusSpec[], SyllabusSpec[]];

export function buildExtraSyllabusTopic(
  id: string,
  levelId: LearningLevelId,
  subjectId: string,
  _subjectName: string,
  term: Term,
  order: number,
  spec: SyllabusSpec
): ExtraSubjectTopic {
  const focusClean = spec.focus.endsWith('.') ? spec.focus : `${spec.focus}.`;
  return {
    id,
    levelId,
    subjectId,
    term,
    order,
    title: spec.title,
    summary: focusClean,
    readMinutes: 10,
    definitions: [],
    formulas: [],
    notes: [],
    workedExamples: [],
    practiceQuestions: [],
    isOutlineOnly: true,
  };
}

export function buildCoreSyllabusTopic(
  id: string,
  classLevel: ClassLevel,
  subject: SubjectId,
  _subjectName: string,
  term: Term,
  order: number,
  spec: SyllabusSpec
): LessonTopic {
  const focusClean = spec.focus.endsWith('.') ? spec.focus : `${spec.focus}.`;
  return {
    id,
    classLevel,
    term,
    subject,
    order,
    title: spec.title,
    summary: focusClean,
    readMinutes: 10,
    definitions: [],
    formulas: [],
    notes: [],
    workedExamples: [],
    diagram: {
      title: '',
      description: '',
    },
    practiceQuestions: [],
    isOutlineOnly: true,
  };
}
