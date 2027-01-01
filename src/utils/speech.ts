import {isNativeCapacitorApp} from './capacitor';

export interface SpeechSegment {
  sectionId: string;
  sectionLabel: string;
  text: string;
}

export interface SpeechPreferences {
  voiceKey: string; // 'auto' or voiceURI / name
  rate: number;
}

export const DEFAULT_SPEECH_RATE = 0.9;
export const DEFAULT_SPEECH_PITCH = 1.05;
export const SPEECH_RATE_OPTIONS = [0.75, 0.9, 1, 1.15, 1.3] as const;

const SPEECH_PREFS_KEY = 'wisdomlearn_speech_prefs_v1';
export const SPEECH_PREFS_EVENT = 'wisdomlearn:speech-prefs-changed';

const FEMALE_VOICE_PATTERNS = [
  'female',
  'woman',
  'girl',
  'ezinne', // Microsoft Nigerian English female
  'libby',
  'sonia',
  'maisie',
  'jenny',
  'aria',
  'ava',
  'emma',
  'sara',
  'michelle',
  'ana',
  'monica',
  'clara',
  'serena',
  'kate',
  'martha',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'fiona',
  'veena',
  'zira',
  'hazel',
  'susan',
  'nicky',
  'allison',
  'zoe',
  'catherine',
  'natasha',
  'helena',
  'joanna',
  'salli',
  'kendra',
  'kimberly',
  'ivy',
  'amy',
  'ruth',
  'en-ng-x-tfn',
  'en-gb-x-gba',
  'en-gb-x-gbb',
  'en-gb-x-gbc',
  'en-gb-x-gbg',
  'en-us-x-sfg',
  'en-us-x-tpf',
  'en-us-x-iob',
  'en-us-x-iog',
];

const MALE_VOICE_PATTERNS = [
  'male',
  'man',
  'boy',
  'abeo', // Microsoft Nigerian English male
  'daniel',
  'david',
  'mark',
  'george',
  'ryan',
  'guy',
  'arthur',
  'oliver',
  'christopher',
  'andrew',
  'brian',
  'eric',
  'steffan',
  'thomas',
  'liam',
  'connor',
  'aaron',
  'alex',
  'fred',
  'rishi',
  'james',
  'peter',
  'john',
  'matthew',
  'joey',
  'justin',
  'stephen',
  'gregory',
  'en-gb-x-rjs',
  'en-gb-x-gbd',
  'en-us-x-iom',
  'en-us-x-iol',
];

function normalizeLang(lang: string): string {
  return (lang || '').trim().toLowerCase().replace(/_/g, '-');
}

function voiceSearchBlob(voice: SpeechSynthesisVoice): string {
  return `${voice.name || ''} ${voice.voiceURI || ''}`.toLowerCase();
}

export function isExplicitMaleVoice(voice: SpeechSynthesisVoice): boolean {
  const blob = voiceSearchBlob(voice);
  // Check whole tokens or known IDs carefully so 'female' doesn't match 'male'
  const withoutFemale = blob.replace(/female/g, '');
  return MALE_VOICE_PATTERNS.some((pat) => {
    const escaped = pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i').test(withoutFemale);
  });
}

export function isLikelyFemaleVoice(voice: SpeechSynthesisVoice): boolean {
  if (isExplicitMaleVoice(voice)) {
    return false;
  }
  const blob = voiceSearchBlob(voice);
  return FEMALE_VOICE_PATTERNS.some((pat) => {
    const escaped = pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i').test(blob);
  });
}

export function getVoiceKey(voice: SpeechSynthesisVoice): string {
  return voice.voiceURI || voice.name;
}

export function pickPreferredEnglishVoice(
  voices: SpeechSynthesisVoice[],
  savedVoiceKey: string = 'auto'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (savedVoiceKey && savedVoiceKey !== 'auto') {
    const matched = voices.find(
      (v) => v.voiceURI === savedVoiceKey || v.name === savedVoiceKey
    );
    if (matched) return matched;
  }

  const isNg = (v: SpeechSynthesisVoice) => normalizeLang(v.lang) === 'en-ng';
  const isGb = (v: SpeechSynthesisVoice) => {
    const l = normalizeLang(v.lang);
    return l === 'en-gb' || l.startsWith('en-gb-');
  };
  const isUs = (v: SpeechSynthesisVoice) => {
    const l = normalizeLang(v.lang);
    return l === 'en-us' || l.startsWith('en-us-');
  };
  const isEn = (v: SpeechSynthesisVoice) => {
    const l = normalizeLang(v.lang);
    return l === 'en' || l.startsWith('en-');
  };

  return (
    // 1. Nigerian English female voice first
    voices.find((v) => isNg(v) && isLikelyFemaleVoice(v)) ??
    // 2. Nigerian English non-male voice
    voices.find((v) => isNg(v) && !isExplicitMaleVoice(v)) ??
    // 3. British English female voice
    voices.find((v) => isGb(v) && isLikelyFemaleVoice(v)) ??
    // 4. US English female voice
    voices.find((v) => isUs(v) && isLikelyFemaleVoice(v)) ??
    // 5. Any English female voice
    voices.find((v) => isEn(v) && isLikelyFemaleVoice(v)) ??
    // 6. Regional English fallbacks
    voices.find((v) => isNg(v)) ??
    voices.find((v) => isGb(v)) ??
    voices.find((v) => isUs(v)) ??
    voices.find((v) => isEn(v)) ??
    voices.find((v) => v.default) ??
    voices[0] ??
    null
  );
}

export function getSelectableVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const rank = (v: SpeechSynthesisVoice): number => {
    const l = normalizeLang(v.lang);
    const femBonus = isLikelyFemaleVoice(v) ? 0 : isExplicitMaleVoice(v) ? 2 : 1;
    if (l === 'en-ng') return 10 + femBonus;
    if (l === 'en-gb' || l.startsWith('en-gb-')) return 20 + femBonus;
    if (l === 'en-us' || l.startsWith('en-us-')) return 30 + femBonus;
    if (l === 'en' || l.startsWith('en-')) return 40 + femBonus;
    return 90;
  };

  const englishOnly = voices.filter((v) => {
    const l = normalizeLang(v.lang);
    return l === 'en' || l.startsWith('en-');
  });
  const pool = englishOnly.length > 0 ? englishOnly : voices;
  return [...pool].sort((a, b) => {
    const diff = rank(a) - rank(b);
    if (diff !== 0) return diff;
    return (a.name || '').localeCompare(b.name || '');
  });
}

export function formatVoiceLabel(voice: SpeechSynthesisVoice | null): string {
  if (!voice) return 'Device Default Voice';
  const name = (voice.name || 'Device Voice').trim();
  const lang = (voice.lang || '').trim();
  if (!lang || name.toLowerCase().includes(lang.toLowerCase())) {
    return name;
  }
  return `${name} (${lang})`;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    isNativeCapacitorApp() ||
    (typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance !== 'undefined')
  );
}

export function getDeviceVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported() || isNativeCapacitorApp()) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch {
    return [];
  }
}

export function subscribeSpeechVoices(onVoicesChanged: () => void): () => void {
  if (!isSpeechSynthesisSupported() || isNativeCapacitorApp()) {
    return () => {};
  }
  const synth = window.speechSynthesis;
  const handler = () => onVoicesChanged();
  try {
    synth.addEventListener?.('voiceschanged', handler);
  } catch {
    // Fallback for browsers where addEventListener is unavailable on speechSynthesis
  }
  const prevOnVoicesChanged = synth.onvoiceschanged;
  synth.onvoiceschanged = () => {
    if (typeof prevOnVoicesChanged === 'function') {
      try {
        prevOnVoicesChanged.call(synth, new Event('voiceschanged'));
      } catch {
        // Ignore
      }
    }
    handler();
  };
  return () => {
    try {
      synth.removeEventListener?.('voiceschanged', handler);
    } catch {
      // Ignore
    }
  };
}

export function loadSpeechPreferences(): SpeechPreferences {
  const fallback: SpeechPreferences = {
    voiceKey: 'auto',
    rate: DEFAULT_SPEECH_RATE,
  };
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(SPEECH_PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return fallback;
    }
    const obj = parsed as Record<string, unknown>;
    const voiceKey =
      typeof obj.voiceKey === 'string' && obj.voiceKey.trim().length > 0
        ? obj.voiceKey.trim()
        : 'auto';
    const rate =
      typeof obj.rate === 'number' && Number.isFinite(obj.rate) && obj.rate >= 0.5 && obj.rate <= 2
        ? obj.rate
        : DEFAULT_SPEECH_RATE;
    return {voiceKey, rate};
  } catch {
    return fallback;
  }
}

export function saveSpeechPreferences(prefs: SpeechPreferences): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const clean: SpeechPreferences = {
      voiceKey: prefs.voiceKey && prefs.voiceKey.trim() ? prefs.voiceKey.trim() : 'auto',
      rate:
        Number.isFinite(prefs.rate) && prefs.rate >= 0.5 && prefs.rate <= 2
          ? prefs.rate
          : DEFAULT_SPEECH_RATE,
    };
    window.localStorage.setItem(SPEECH_PREFS_KEY, JSON.stringify(clean));
    window.dispatchEvent(new CustomEvent(SPEECH_PREFS_EVENT, {detail: clean}));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
