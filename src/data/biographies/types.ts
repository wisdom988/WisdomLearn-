export type BiographyCategory = 'Nigeria' | 'Africa' | 'Anambra' | 'Education';

export interface BiographyKeyFacts {
  born: string;
  origin: string;
  field: string;
  knownFor: string;
}

export interface BiographyTimelineItem {
  year: string;
  event: string;
}

export interface BiographyQuizQuestion {
  question: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface BiographyEntry {
  id: string;
  name: string;
  title: string;
  region: 'Nigeria' | 'Africa';
  categories: BiographyCategory[];
  isLiving: boolean;
  /** Shown as bold intro: "Meet [Name] - [title]..." */
  intro: string;
  /** Paragraphs for "My Story" (early life in story style, strictly third person) */
  myStory: string[];
  education: string[];
  careerAchievements: string[];
  challenges: string[];
  givingBackLegacy: string[];
  lessonsForStudents: string[];
  keyFacts: BiographyKeyFacts;
  timeline: BiographyTimelineItem[];
  quiz: BiographyQuizQuestion[];
  /** Optional custom headings for Note tab and Read Aloud. */
  sectionHeadings?: {
    education?: string;
    careerAchievements?: string;
    challenges?: string;
    givingBackLegacy?: string;
  };
  /** Optional alternate names or terms matched by biography search. */
  searchKeywords?: string[];
  /** Verified Wikimedia Commons portrait thumbnail URL (never guessed). */
  portraitUrl?: string;
  /** Short Wikimedia Commons attribution/license credit shown under large portrait. */
  portraitCredit?: string;
}
