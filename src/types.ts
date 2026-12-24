export type ClassLevel = 'JSS1' | 'JSS2' | 'JSS3' | 'SS1' | 'SS2' | 'SS3';

export type Term = 'First Term' | 'Second Term' | 'Third Term';

export type SubjectId =
  | 'mathematics'
  | 'english'
  | 'biology'
  | 'chemistry'
  | 'physics'
  | 'basic-science';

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
  answer: string;
  explanation?: string;
}

export interface DiagramText {
  title: string;
  ascii?: string;
  description: string;
}

export interface LessonTopic {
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

export interface CoinTransaction {
  id: string;
  label: string;
  amount: number;
  date: string;
}

export interface ProgressState {
  selectedClass: ClassLevel | null;
  completedLessons: string[];
  quizRecords: Record<string, QuizRecord>;
  recentTopics: string[];
  coins: number;
  rewardedLessons: string[];
  rewardedWords: string[];
  unlockedRewards: string[];
  coinHistory: CoinTransaction[];
  lastDailyClaim: string | null;
  dailyStreak: number;
}

export interface DictionaryEntry {
  word: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
  category?: string;
  source?: 'builtin' | 'online-cached';
}

export type AppRoute =
  | {name: 'home'}
  | {name: 'topics'; classLevel: ClassLevel; subject: SubjectId}
  | {name: 'lesson'; topicId: string}
  | {name: 'quiz'; classLevel?: ClassLevel; subject?: SubjectId}
  | {name: 'tutor'}
  | {name: 'search'}
  | {name: 'dictionary'}
  | {name: 'coins'}
  | {name: 'about'};
