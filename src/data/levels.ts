import type {ClassLevel, LearningLevelId} from '../types';

export type LevelIconKey =
  | 'compass'
  | 'graduation-cap'
  | 'clipboard-check'
  | 'target';

export interface LearningLevelMeta {
  id: LearningLevelId;
  title: string;
  subtitle: string;
  description: string;
  boxClass: string;
  bannerClass: string;
  accentHex: string;
  iconKey: LevelIconKey;
  mode: 'core-classes';
  availableClasses?: ClassLevel[];
  defaultClass?: ClassLevel;
}

export const LEARNING_LEVELS: LearningLevelMeta[] = [
  {
    id: 'jss',
    title: 'JSS',
    subtitle: 'JSS 1, 2 & 3',
    description: 'Junior Secondary School notes and quizzes made easy to read offline.',
    boxClass: 'bg-teal-700 hover:bg-teal-800 text-white',
    bannerClass: 'bg-teal-700 text-white',
    accentHex: '#0F766E',
    iconKey: 'compass',
    mode: 'core-classes',
    availableClasses: ['JSS1', 'JSS2', 'JSS3'],
    defaultClass: 'JSS1',
  },
  {
    id: 'sss',
    title: 'SSS',
    subtitle: 'SS 1, 2 & 3',
    description: 'Full Senior Secondary notes for Maths, Physics, Chemistry, Biology, English, and more.',
    boxClass: 'bg-green-700 hover:bg-green-800 text-white',
    bannerClass: 'bg-green-700 text-white',
    accentHex: '#15803D',
    iconKey: 'graduation-cap',
    mode: 'core-classes',
    availableClasses: ['SS1', 'SS2', 'SS3'],
    defaultClass: 'SS1',
  },
  {
    id: 'bece',
    title: 'BECE',
    subtitle: 'JSS 3 exam prep',
    description: 'Prepare for BECE with JSS 1 to 3 Maths, English, Basic Science, and JSS subjects.',
    boxClass: 'bg-cyan-700 hover:bg-cyan-800 text-white',
    bannerClass: 'bg-cyan-700 text-white',
    accentHex: '#0E7490',
    iconKey: 'clipboard-check',
    mode: 'core-classes',
    availableClasses: ['JSS1', 'JSS2', 'JSS3'],
    defaultClass: 'JSS3',
  },
  {
    id: 'jamb',
    title: 'JAMB',
    subtitle: 'UTME revision',
    description: 'Fast revision notes and offline practice quizzes for JAMB UTME subjects.',
    boxClass: 'bg-blue-700 hover:bg-blue-800 text-white',
    bannerClass: 'bg-blue-700 text-white',
    accentHex: '#1D4ED8',
    iconKey: 'target',
    mode: 'core-classes',
    availableClasses: ['SS1', 'SS2', 'SS3'],
    defaultClass: 'SS3',
  },
];

export function getLevelMeta(id: LearningLevelId): LearningLevelMeta {
  return LEARNING_LEVELS.find((lvl) => lvl.id === id) ?? LEARNING_LEVELS[0];
}
