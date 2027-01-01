export type ClassLevel = 'JSS1' | 'JSS2' | 'JSS3' | 'SS1' | 'SS2' | 'SS3';

export type Term = 'First Term' | 'Second Term' | 'Third Term';

export type SubjectId =
  | 'mathematics'
  | 'english'
  | 'biology'
  | 'chemistry'
  | 'physics'
  | 'basic-science';

export type LearningLevelId =
  | 'jss'
  | 'sss'
  | 'bece'
  | 'jamb';

export interface DefinitionItem {
  term: string;
  meaning: string;
}

export interface FormulaItem {
  label: string;
  expression: string;
  notes?: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface PracticeQuestion {
  question: string;
  options?: string[];
  answer: string;
  explanation?: string;
}

export interface DiagramText {
  title: string;
  ascii?: string;
  description: string;
}

export interface TextbookSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TextbookTypeItem {
  name: string;
  description: string;
  example?: string;
}

export interface TextbookTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TextbookContentFields {
  introduction?: string;
  sections?: TextbookSection[];
  typesList?: TextbookTypeItem[];
  characteristics?: string[];
  advantages?: string[];
  disadvantages?: string[];
  causes?: string[];
  effects?: string[];
  table?: TextbookTable;
  tables?: TextbookTable[];
  moralLessons?: string[];
  keyPoints?: string[];
  topicSummary?: string;
  isOutlineOnly?: boolean;
}

export interface LessonTopic extends TextbookContentFields {
  id: string;
  classLevel: ClassLevel;
  term: Term;
  subject: SubjectId;
  order: number;
  title: string;
  summary: string;
  readMinutes: number;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  notes: string[];
  workedExamples: WorkedExample[];
  diagram: DiagramText;
  practiceQuestions: PracticeQuestion[];
}

export type ExtraIconName =
  | 'alphabet'
  | 'numbers'
  | 'palette'
  | 'paw'
  | 'book'
  | 'calculator'
  | 'shapes'
  | 'heart'
  | 'flask'
  | 'globe'
  | 'atom'
  | 'leaf'
  | 'laptop'
  | 'shield'
  | 'file-text'
  | 'table'
  | 'briefcase'
  | 'cpu';

export interface ExtraSubjectMeta {
  id: string;
  levelId: LearningLevelId;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  iconBg: string;
  iconColor: string;
  buttonBg: string;
  iconName: ExtraIconName;
}

export interface ExtraSubjectTopic extends TextbookContentFields {
  id: string;
  levelId: LearningLevelId;
  subjectId: string;
  term?: Term;
  order: number;
  title: string;
  summary: string;
  readMinutes: number;
  definitions: DefinitionItem[];
  formulas?: FormulaItem[];
  notes: string[];
  workedExamples: WorkedExample[];
  diagram?: DiagramText;
  practiceQuestions: PracticeQuestion[];
}

export interface ExtraQuizQuestion {
  id: string;
  levelId: LearningLevelId;
  subjectId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QuizRecord {
  bestScore: number;
  total: number;
  percentage: number;
  attempts: number;
  lastTaken: string;
}

export interface ProgressState {
  selectedClass: ClassLevel | null;
  completedLessons: string[];
  quizRecords: Record<string, QuizRecord>;
  recentTopics: string[];
  lastStudyDate: string | null;
  dailyStreak: number;
}

export type AppRoute =
  | {name: 'home'}
  | {name: 'level'; levelId: LearningLevelId}
  | {name: 'topics'; classLevel: ClassLevel; subject: SubjectId; fromLevel?: LearningLevelId}
  | {name: 'lesson'; topicId: string; fromLevel?: LearningLevelId}
  | {name: 'extra-topics'; levelId: LearningLevelId; subjectId: string}
  | {name: 'extra-lesson'; topicId: string; fromLevel?: LearningLevelId}
  | {name: 'extra-quiz'; levelId: LearningLevelId; subjectId: string}
  | {name: 'quiz'; classLevel?: ClassLevel; subject?: SubjectId}
  | {name: 'tutor'}
  | {name: 'search'}
  | {name: 'progress'}
  | {name: 'about'}
  | {name: 'privacy'}
  | {name: 'terms'}
  | {name: 'biographies'}
  | {name: 'biography'; bioId: string};
