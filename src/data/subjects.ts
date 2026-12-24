import type {ClassLevel, SubjectId, Term} from '../types';

export interface ClassMeta {
  id: ClassLevel;
  label: string;
  stage: 'Junior Secondary' | 'Senior Secondary';
  examFocus: string;
  colorClass: string;
  activeBg: string;
}

export const CLASSES: ClassMeta[] = [
  {
    id: 'JSS1',
    label: 'JSS 1',
    stage: 'Junior Secondary',
    examFocus: 'Foundations',
    colorClass: 'text-teal-800 border-teal-200 bg-teal-50/70 hover:bg-teal-50',
    activeBg: 'bg-teal-700 text-white border-teal-700',
  },
  {
    id: 'JSS2',
    label: 'JSS 2',
    stage: 'Junior Secondary',
    examFocus: 'Core Skills',
    colorClass: 'text-sky-800 border-sky-200 bg-sky-50/70 hover:bg-sky-50',
    activeBg: 'bg-sky-700 text-white border-sky-700',
  },
  {
    id: 'JSS3',
    label: 'JSS 3',
    stage: 'Junior Secondary',
    examFocus: 'BECE Prep',
    colorClass: 'text-indigo-800 border-indigo-200 bg-indigo-50/70 hover:bg-indigo-50',
    activeBg: 'bg-indigo-700 text-white border-indigo-700',
  },
  {
    id: 'SS1',
    label: 'SS 1',
    stage: 'Senior Secondary',
    examFocus: 'WAEC Year 1',
    colorClass: 'text-emerald-800 border-emerald-200 bg-emerald-50/70 hover:bg-emerald-50',
    activeBg: 'bg-emerald-700 text-white border-emerald-700',
  },
  {
    id: 'SS2',
    label: 'SS 2',
    stage: 'Senior Secondary',
    examFocus: 'WAEC Year 2',
    colorClass: 'text-amber-800 border-amber-200 bg-amber-50/70 hover:bg-amber-50',
    activeBg: 'bg-amber-700 text-white border-amber-700',
  },
  {
    id: 'SS3',
    label: 'SS 3',
    stage: 'Senior Secondary',
    examFocus: 'WAEC & NECO',
    colorClass: 'text-rose-800 border-rose-200 bg-rose-50/70 hover:bg-rose-50',
    activeBg: 'bg-rose-700 text-white border-rose-700',
  },
];

export const TERMS: Term[] = ['First Term', 'Second Term', 'Third Term'];

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  textbookStyle: string;
  description: string;
  accentHex: string;
  cardBg: string;
  iconBg: string;
  iconColor: string;
  buttonBg: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    shortName: 'Math',
    textbookStyle: 'Essential Mathematics order',
    description: 'Number bases, algebra, geometry, trigonometry, calculus, and statistics.',
    accentHex: '#3730A3',
    cardBg: 'bg-white border-slate-200 hover:border-indigo-300',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-800',
    buttonBg: 'bg-indigo-700 hover:bg-indigo-800 text-white',
  },
  {
    id: 'english',
    name: 'English Language',
    shortName: 'English',
    textbookStyle: 'WAEC English Language syllabus',
    description: 'Comprehension, summary, essay writing, lexis, structure, and oral English.',
    accentHex: '#BE123C',
    cardBg: 'bg-white border-slate-200 hover:border-rose-300',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-800',
    buttonBg: 'bg-rose-700 hover:bg-rose-800 text-white',
  },
  {
    id: 'biology',
    name: 'Biology',
    shortName: 'Biology',
    textbookStyle: 'Modern Biology order',
    description: 'Cell biology, ecology, systems, reproduction, genetics, and evolution.',
    accentHex: '#047857',
    cardBg: 'bg-white border-slate-200 hover:border-emerald-300',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-800',
    buttonBg: 'bg-emerald-700 hover:bg-emerald-800 text-white',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    shortName: 'Chemistry',
    textbookStyle: 'Essential Chemistry order',
    description: 'Atomic structure, bonding, stoichiometry, rates, redox, and organic chemistry.',
    accentHex: '#B45309',
    cardBg: 'bg-white border-slate-200 hover:border-amber-300',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-800',
    buttonBg: 'bg-amber-700 hover:bg-amber-800 text-white',
  },
  {
    id: 'physics',
    name: 'Physics',
    shortName: 'Physics',
    textbookStyle: 'Essential Physics order',
    description: 'Mechanics, heat, waves, optics, electricity, magnetism, and modern physics.',
    accentHex: '#0369A1',
    cardBg: 'bg-white border-slate-200 hover:border-sky-300',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-800',
    buttonBg: 'bg-sky-700 hover:bg-sky-800 text-white',
  },
  {
    id: 'basic-science',
    name: 'Basic Science',
    shortName: 'Basic Sci.',
    textbookStyle: 'NERDC Basic Science curriculum',
    description: 'Living things, energy, matter, forces, environment, and scientific method.',
    accentHex: '#0F766E',
    cardBg: 'bg-white border-slate-200 hover:border-teal-300',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-800',
    buttonBg: 'bg-teal-700 hover:bg-teal-800 text-white',
  },
];

export function getSubjectMeta(id: SubjectId): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}

export function getClassMeta(id: ClassLevel): ClassMeta {
  return CLASSES.find((c) => c.id === id) ?? CLASSES[3];
}
