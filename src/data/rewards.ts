export interface RewardItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: 'Badge' | 'Title' | 'Certificate';
}

export const COIN_RATES = {
  dailyCheckIn: 20,
  completeLesson: 15,
  completeQuizBase: 10,
  perCorrectAnswer: 5,
  saveDictionaryWord: 5,
} as const;

export const REWARDS_CATALOG: RewardItem[] = [
  {
    id: 'rising-scholar',
    title: 'Rising Scholar Badge',
    description: 'Awarded to dedicated learners starting their daily study habit.',
    cost: 40,
    category: 'Badge',
  },
  {
    id: 'word-explorer',
    title: 'Word Explorer Badge',
    description: 'Celebrates mastering key WAEC & JAMB science and English vocabulary.',
    cost: 60,
    category: 'Badge',
  },
  {
    id: 'quiz-champion',
    title: 'Quiz Champion Title',
    description: 'Show off your strong exam practice across Math and Sciences.',
    cost: 100,
    category: 'Title',
  },
  {
    id: 'science-star',
    title: 'Science Star Badge',
    description: 'Honors consistent study in Biology, Chemistry, and Physics.',
    cost: 150,
    category: 'Badge',
  },
  {
    id: 'waec-warrior',
    title: 'WAEC Warrior Certificate',
    description: 'Digital milestone certificate recognizing serious exam readiness.',
    cost: 250,
    category: 'Certificate',
  },
  {
    id: 'wisdom-legend',
    title: 'WisdomLearn Legend Title',
    description: 'Top achievement unlocked by committed students.',
    cost: 400,
    category: 'Title',
  },
];
