import {AFRICA_BIOGRAPHIES_A} from './africaA';
import {AFRICA_BIOGRAPHIES_B} from './africaB';
import {NIGERIA_BIOGRAPHIES_A} from './nigeriaA';
import {NIGERIA_BIOGRAPHIES_B} from './nigeriaB';
import {BIOGRAPHY_PORTRAITS} from './portraits';
import type {BiographyCategory, BiographyEntry} from './types';
import {splitIntoSpeechSentences} from '../../utils/richText';
import type {SpeechSegment} from '../../utils/speech';

export type {
  BiographyCategory,
  BiographyEntry,
  BiographyKeyFacts,
  BiographyQuizQuestion,
  BiographyTimelineItem,
} from './types';

/** Ordered list of all 62 offline biographies (32 Nigeria + 30 Africa). */
export const ALL_BIOGRAPHIES: BiographyEntry[] = [
  ...NIGERIA_BIOGRAPHIES_A,
  ...NIGERIA_BIOGRAPHIES_B,
  ...AFRICA_BIOGRAPHIES_A,
  ...AFRICA_BIOGRAPHIES_B,
].map((bio) => {
  const portrait = BIOGRAPHY_PORTRAITS[bio.id];
  return portrait
    ? {
        ...bio,
        portraitUrl: portrait.imageUrl,
        portraitCredit: portrait.credit,
      }
    : bio;
});

export const BIOGRAPHY_FILTERS: ('All' | BiographyCategory)[] = [
  'All',
  'Nigeria',
  'Africa',
  'Anambra',
  'Education',
];

export const TOTAL_BIOGRAPHIES = ALL_BIOGRAPHIES.length;
export const TOTAL_NIGERIA_BIOGRAPHIES = ALL_BIOGRAPHIES.filter(
  (b) => b.region === 'Nigeria'
).length;
export const TOTAL_AFRICA_BIOGRAPHIES = ALL_BIOGRAPHIES.filter(
  (b) => b.region === 'Africa'
).length;

export function getBiographyById(id: string): BiographyEntry | undefined {
  return ALL_BIOGRAPHIES.find((b) => b.id === id);
}

function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/** Calculate total word count across a biography's reading sections. */
export function getBiographyWordCount(bio: BiographyEntry): number {
  const parts = [
    bio.intro,
    ...bio.myStory,
    ...bio.education,
    ...bio.careerAchievements,
    ...bio.challenges,
    ...bio.givingBackLegacy,
    ...bio.lessonsForStudents,
    bio.keyFacts.born,
    bio.keyFacts.origin,
    bio.keyFacts.field,
    bio.keyFacts.knownFor,
    ...bio.timeline.map((t) => `${t.year} ${t.event}`),
  ];
  return parts.reduce((sum, part) => sum + countWords(part), 0);
}

/** Calculate reading time in minutes from actual biography word count (~180 wpm). */
export function calculateReadMinutes(bio: BiographyEntry): number {
  const words = getBiographyWordCount(bio);
  return Math.max(1, Math.round(words / 180));
}

/**
 * Deterministic daily selection based on local calendar date (YYYY-MM-DD),
 * so "Biography of the Day" changes once each day.
 */
export function getBiographyOfTheDay(date: Date = new Date()): BiographyEntry {
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const diffDays = Math.floor(
    (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
  );
  // Mix year + day index so the cycle stays fresh across years
  const daySeed = date.getFullYear() * 366 + Math.max(0, diffDays);
  const idx = ((daySeed % ALL_BIOGRAPHIES.length) + ALL_BIOGRAPHIES.length) % ALL_BIOGRAPHIES.length;
  return ALL_BIOGRAPHIES[idx];
}

/** Build ordered, sentence-by-sentence speech segments for offline Read Aloud. */
export function buildBiographySpeechSegments(bio: BiographyEntry): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  const push = (sectionId: string, sectionLabel: string, raw?: string) => {
    if (!raw) return;
    for (const sentence of splitIntoSpeechSentences(raw)) {
      segments.push({sectionId, sectionLabel, text: sentence});
    }
  };

  push('bio-intro', 'Introduction', bio.name);
  push('bio-intro', 'Introduction', bio.intro);

  push('bio-story', 'My Story', 'My Story');
  bio.myStory.forEach((p) => push('bio-story', 'My Story', p));

  const eduTitle = bio.sectionHeadings?.education ?? 'Education';
  push('bio-education', eduTitle, eduTitle);
  bio.education.forEach((p) => push('bio-education', eduTitle, p));

  const careerTitle = (
    bio.sectionHeadings?.careerAchievements ?? 'Career and Achievements'
  ).replace('/', 'and');
  push('bio-career', careerTitle, careerTitle);
  bio.careerAchievements.forEach((p) => push('bio-career', careerTitle, p));

  const challTitle = bio.sectionHeadings?.challenges ?? 'Challenges';
  push('bio-challenges', challTitle, challTitle);
  bio.challenges.forEach((p) => push('bio-challenges', challTitle, p));

  const legacyTitle = (
    bio.sectionHeadings?.givingBackLegacy ?? 'Giving Back and Legacy'
  ).replace('/', 'and');
  push('bio-legacy', legacyTitle, legacyTitle);
  bio.givingBackLegacy.forEach((p) => push('bio-legacy', legacyTitle, p));

  push('bio-lessons', 'Lessons for Students', 'Lessons for Students');
  bio.lessonsForStudents.forEach((l) => push('bio-lessons', 'Lessons for Students', l));

  push('bio-facts', 'Key Facts', 'Key Facts');
  push('bio-facts', 'Key Facts', `Born: ${bio.keyFacts.born}.`);
  push('bio-facts', 'Key Facts', `Origin: ${bio.keyFacts.origin}.`);
  push('bio-facts', 'Key Facts', `Field: ${bio.keyFacts.field}.`);
  push('bio-facts', 'Key Facts', `Known for: ${bio.keyFacts.knownFor}.`);

  push('bio-timeline', 'Timeline', 'Timeline');
  bio.timeline.forEach((item) =>
    push('bio-timeline', 'Timeline', `${item.year}: ${item.event}`)
  );

  return segments;
}

const READ_BIOS_KEY = 'wisdomlearn_read_biographies_v1';

export function loadReadBiographies(): string[] {
  try {
    const raw = window.localStorage.getItem(READ_BIOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveReadBiographies(ids: string[]): void {
  try {
    window.localStorage.setItem(READ_BIOS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
