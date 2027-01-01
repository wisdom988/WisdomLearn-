import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {TextToSpeech} from '@capacitor-community/text-to-speech';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  MoreHorizontal,
  Pause,
  Play,
  Share2,
  Square,
  XCircle,
} from 'lucide-react';
import {
  buildBiographySpeechSegments,
  calculateReadMinutes,
  type BiographyEntry,
} from '../data/biographies';
import {BiographyAvatar} from './BiographyAvatar';
import {
  DEFAULT_SPEECH_PITCH,
  formatVoiceLabel,
  getDeviceVoices,
  getSelectableVoices,
  getVoiceKey,
  isSpeechSynthesisSupported,
  loadSpeechPreferences,
  pickPreferredEnglishVoice,
  saveSpeechPreferences,
  SPEECH_PREFS_EVENT,
  SPEECH_RATE_OPTIONS,
  subscribeSpeechVoices,
  type SpeechSegment,
} from '../utils/speech';
import {isNativeCapacitorApp} from '../utils/capacitor';

const NATIVE_TTS_INIT_ATTEMPTS = 20;
const NATIVE_TTS_INIT_DELAY_MS = 250;
const NATIVE_TTS_SEGMENT_TIMEOUT_MS = 30000;

const wait = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function bioSectionClass(activeSectionId: string | null, id: string): string {
  return activeSectionId === id
    ? 'space-y-3 rounded-2xl ring-2 ring-teal-500/80 bg-teal-50/40 p-3.5 -mx-3.5 transition-all'
    : 'space-y-3 transition-all';
}

const BioReadingBadge: React.FC<{active: boolean}> = ({active}) =>
  active ? (
    <span className="inline-block ml-2 px-2 py-0.5 rounded-md bg-teal-700 text-white text-[11px] font-bold uppercase tracking-wide align-middle">
      Reading now
    </span>
  ) : null;

interface BiographyDetailViewProps {
  bio: BiographyEntry;
  isRead: boolean;
  onBack: () => void;
  onToggleRead: (bioId: string) => void;
  onAskTutor: (prefill: string) => void;
  onShare: (payload: {title: string; text: string}) => void;
}

const QuizBlock: React.FC<{bio: BiographyEntry}> = ({bio}) => {
  const [selected, setSelected] = useState<Record<number, number>>({});

  useEffect(() => {
    setSelected({});
  }, [bio.id]);

  return (
    <div className="space-y-4">
      {bio.quiz.map((q, qIdx) => {
        const picked = selected[qIdx];
        const hasPicked = typeof picked === 'number';
        const isCorrect = picked === q.answerIndex;
        return (
          <div
            key={`${bio.id}-q-${qIdx}`}
            className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
          >
            <p className="text-sm font-bold text-slate-900">
              {qIdx + 1}. {q.question}
            </p>
            <div className="grid grid-cols-1 gap-2">
              {q.options.map((opt, oIdx) => {
                const isChosen = picked === oIdx;
                const isRightOption = oIdx === q.answerIndex;
                let styleClass =
                  'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-400';
                if (hasPicked) {
                  if (isRightOption) {
                    styleClass =
                      'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (isChosen) {
                    styleClass = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    styleClass = 'bg-white border-slate-200 text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setSelected((prev) => ({...prev, [qIdx]: oIdx}))
                    }
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${styleClass}`}
                  >
                    <span>
                      {String.fromCharCode(65 + oIdx)}. {opt}
                    </span>
                    {hasPicked && isRightOption && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {hasPicked && isChosen && !isRightOption && (
                      <XCircle
                        className="w-4 h-4 text-rose-500 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            {hasPicked && (
              <p
                className={`text-xs leading-relaxed rounded-lg px-3 py-2 ${
                  isCorrect
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-amber-50 text-amber-900'
                }`}
              >
                <span className="font-bold">
                  {isCorrect ? 'Correct! ' : 'Good try! '}
                </span>
                {q.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const BiographyDetailView: React.FC<BiographyDetailViewProps> = ({
  bio,
  isRead,
  onBack,
  onToggleRead,
  onAskTutor,
  onShare,
}) => {
  const [activeTab, setActiveTab] = useState<'note' | 'resources'>('note');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showingPortrait, setShowingPortrait] = useState(Boolean(bio.portraitUrl));
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Offline Read Aloud state
  const [initialPrefs] = useState(() => loadSpeechPreferences());
  const [speechState, setSpeechState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [speed, setSpeed] = useState<number>(initialPrefs.rate);
  const [selectedVoiceKey, setSelectedVoiceKey] = useState<string>(initialPrefs.voiceKey);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => getDeviceVoices());
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [activeProgress, setActiveProgress] = useState<{
    sectionId: string;
    sectionLabel: string;
    index: number;
    total: number;
  } | null>(null);

  const sessionRef = useRef(0);
  const queueRef = useRef<SpeechSegment[]>([]);
  const indexRef = useRef(0);
  const nativeLanguageRef = useRef<string | null>(null);
  const nativeTtsReadyRef = useRef(false);
  const speedRef = useRef<number>(initialPrefs.rate);
  const voiceKeyRef = useRef<string>(initialPrefs.voiceKey);
  const stateRef = useRef<'idle' | 'playing' | 'paused'>('idle');

  speedRef.current = speed;
  voiceKeyRef.current = selectedVoiceKey;

  useEffect(() => {
    setVoices(getDeviceVoices());
    const unsubVoices = subscribeSpeechVoices(() => {
      setVoices(getDeviceVoices());
    });
    const onPrefsChanged = (ev: Event) => {
      const detail = (ev as CustomEvent<{voiceKey?: string; rate?: number}>).detail;
      if (!detail) return;
      if (typeof detail.voiceKey === 'string') {
        setSelectedVoiceKey(detail.voiceKey);
        voiceKeyRef.current = detail.voiceKey;
      }
      if (typeof detail.rate === 'number') {
        setSpeed(detail.rate);
        speedRef.current = detail.rate;
      }
    };
    window.addEventListener(SPEECH_PREFS_EVENT, onPrefsChanged);
    return () => {
      unsubVoices();
      window.removeEventListener(SPEECH_PREFS_EVENT, onPrefsChanged);
    };
  }, []);

  const selectableVoices = useMemo(() => getSelectableVoices(voices), [voices]);
  const activeVoice = useMemo(
    () => pickPreferredEnglishVoice(voices, selectedVoiceKey),
    [voices, selectedVoiceKey]
  );

  const minsRead = useMemo(() => calculateReadMinutes(bio), [bio]);

  const stopSpeech = useCallback(() => {
    const wasActive = stateRef.current !== 'idle';
    sessionRef.current += 1;
    stateRef.current = 'idle';
    queueRef.current = [];
    indexRef.current = 0;
    setSpeechState('idle');
    setActiveProgress(null);
    if (isNativeCapacitorApp() && wasActive) {
      void TextToSpeech.stop().catch((error) => {
        console.warn('Could not stop native Read Aloud.', error);
      });
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
  }, []);

  const speakChunk = useCallback((sessionId: number, chunkIdx: number, voiceKey: string) => {
    if (sessionId !== sessionRef.current) return;
    if (!isSpeechSynthesisSupported()) return;
    const list = queueRef.current;
    if (chunkIdx >= list.length) {
      stateRef.current = 'idle';
      setSpeechState('idle');
      setActiveProgress(null);
      return;
    }

    const item = list[chunkIdx];
    indexRef.current = chunkIdx;
    setActiveProgress({
      sectionId: item.sectionId,
      sectionLabel: item.sectionLabel,
      index: chunkIdx + 1,
      total: list.length,
    });

    if (isNativeCapacitorApp()) {
      const speakNativeQueue = async () => {
        try {
          let nativeLanguage = nativeLanguageRef.current;
          if (!nativeLanguage) {
            let languages: string[] = [];
            for (let attempt = 0; attempt < NATIVE_TTS_INIT_ATTEMPTS; attempt += 1) {
              if (sessionId !== sessionRef.current) return;
              try {
                ({languages} = await TextToSpeech.getSupportedLanguages());
                if (languages.length > 0) break;
              } catch (error) {
                if (attempt === NATIVE_TTS_INIT_ATTEMPTS - 1) throw error;
              }
              await wait(NATIVE_TTS_INIT_DELAY_MS);
            }
            nativeLanguage =
              languages.find((language) => language.toLowerCase() === 'en-ng') ??
              languages.find((language) => language.toLowerCase() === 'en-us') ??
              languages.find((language) => /^en(?:-|$)/i.test(language)) ??
              null;
            if (!nativeLanguage) {
              throw new Error('No English text-to-speech voice is installed.');
            }
            nativeLanguageRef.current = nativeLanguage;
          }
          if (sessionId !== sessionRef.current) return;

          for (let idx = chunkIdx; idx < list.length; idx += 1) {
            if (sessionId !== sessionRef.current) return;
            const segment = list[idx];
            indexRef.current = idx;
            setActiveProgress({
              sectionId: segment.sectionId,
              sectionLabel: segment.sectionLabel,
              index: idx + 1,
              total: list.length,
            });

            try {
              const initAttempts = nativeTtsReadyRef.current ? 1 : NATIVE_TTS_INIT_ATTEMPTS;
              let spoken = false;
              for (let attempt = 0; attempt < initAttempts; attempt += 1) {
                let timeoutId = 0;
                try {
                  await Promise.race([
                    TextToSpeech.speak({
                      text: segment.text,
                      lang: nativeLanguage,
                      rate: speedRef.current,
                      pitch: DEFAULT_SPEECH_PITCH,
                      volume: 1,
                    }),
                    new Promise<never>((_, reject) => {
                      timeoutId = window.setTimeout(
                        () => reject(new Error('Text-to-speech sentence timed out.')),
                        NATIVE_TTS_SEGMENT_TIMEOUT_MS
                      );
                    }),
                  ]);
                  nativeTtsReadyRef.current = true;
                  spoken = true;
                  break;
                } catch (error) {
                  const message = error instanceof Error ? error.message.toLowerCase() : '';
                  if (
                    (message.includes('not yet initialized') ||
                      message.includes('not available')) &&
                    attempt < NATIVE_TTS_INIT_ATTEMPTS - 1
                  ) {
                    await wait(NATIVE_TTS_INIT_DELAY_MS);
                    continue;
                  }
                  throw error;
                } finally {
                  window.clearTimeout(timeoutId);
                }
              }
              if (!spoken) {
                throw new Error('The Android text-to-speech engine did not initialize.');
              }
            } catch (error) {
              if (sessionId !== sessionRef.current) return;
              const message = error instanceof Error ? error.message.toLowerCase() : '';
              if (
                !nativeTtsReadyRef.current &&
                (message.includes('not yet initialized') || message.includes('not available'))
              ) {
                throw error;
              }
              console.warn(`Native Read Aloud skipped sentence ${idx + 1}.`, error);
              await TextToSpeech.stop().catch(() => undefined);
            }
          }

          if (sessionId === sessionRef.current) {
            stateRef.current = 'idle';
            setSpeechState('idle');
            setActiveProgress(null);
          }
        } catch (error) {
          if (sessionId !== sessionRef.current) return;
          console.error('Native Read Aloud could not initialize.', error);
          stateRef.current = 'idle';
          setSpeechState('idle');
          setActiveProgress(null);
          setSpeechNotice(
            'Unable to start Read Aloud. Check that an English text-to-speech voice is installed and enabled on this device.'
          );
        }
      };
      void speakNativeQueue();
      return;
    }

    const synth = window.speechSynthesis;
    const availableVoices = getDeviceVoices();
    const chosenVoice = pickPreferredEnglishVoice(availableVoices, voiceKey);

    const utter = new SpeechSynthesisUtterance(item.text);
    utter.rate = speedRef.current;
    utter.pitch = DEFAULT_SPEECH_PITCH;
    utter.lang = chosenVoice?.lang || 'en-NG';
    if (chosenVoice) {
      utter.voice = chosenVoice;
    }
    utter.onend = () => {
      if (sessionId !== sessionRef.current) return;
      speakChunk(sessionId, chunkIdx + 1, voiceKey);
    };
    utter.onerror = (event) => {
      if (sessionId !== sessionRef.current) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      speakChunk(sessionId, chunkIdx + 1, voiceKey);
    };

    try {
      synth.speak(utter);
    } catch {
      stateRef.current = 'idle';
      setSpeechState('idle');
      setActiveProgress(null);
      setSpeechNotice('Unable to start Read Aloud on this browser.');
    }
  }, []);

  const handlePlayPause = useCallback(() => {
    setSpeechNotice(null);
    if (!isSpeechSynthesisSupported()) {
      setSpeechNotice('Read Aloud is not supported on this browser.');
      return;
    }
    if (isNativeCapacitorApp()) {
      if (stateRef.current === 'playing') {
        sessionRef.current += 1;
        void TextToSpeech.stop().catch((error) => {
          console.warn('Could not pause native Read Aloud.', error);
          setSpeechNotice('Unable to pause Read Aloud on this device.');
        });
        stateRef.current = 'paused';
        setSpeechState('paused');
        return;
      }

      const segments =
        queueRef.current.length > 0
          ? queueRef.current
          : buildBiographySpeechSegments(bio);
      if (!segments.length) return;
      queueRef.current = segments;
      const startIndex = stateRef.current === 'paused' ? indexRef.current : 0;
      sessionRef.current += 1;
      stateRef.current = 'playing';
      setSpeechState('playing');
      speakChunk(sessionRef.current, startIndex, voiceKeyRef.current);
      return;
    }

    const synth = window.speechSynthesis;

    if (stateRef.current === 'playing') {
      try {
        synth.pause();
        stateRef.current = 'paused';
        setSpeechState('paused');
      } catch {
        stopSpeech();
      }
      return;
    }

    if (stateRef.current === 'paused') {
      try {
        if (synth.paused) {
          synth.resume();
          stateRef.current = 'playing';
          setSpeechState('playing');
        } else {
          const nextSession = sessionRef.current + 1;
          sessionRef.current = nextSession;
          stateRef.current = 'playing';
          setSpeechState('playing');
          speakChunk(nextSession, indexRef.current, voiceKeyRef.current);
        }
      } catch {
        stopSpeech();
      }
      return;
    }

    // Start reading from the beginning
    try {
      synth.cancel();
    } catch {
      // ignore
    }
    const segments = buildBiographySpeechSegments(bio);
    if (segments.length === 0) return;

    sessionRef.current += 1;
    const nextSession = sessionRef.current;
    queueRef.current = segments;
    indexRef.current = 0;
    stateRef.current = 'playing';
    setSpeechState('playing');
    speakChunk(nextSession, 0, voiceKeyRef.current);
  }, [bio, speakChunk, stopSpeech]);

  const handleSpeedChange = useCallback(
    (nextSpeed: number) => {
      speedRef.current = nextSpeed;
      setSpeed(nextSpeed);
      saveSpeechPreferences({voiceKey: voiceKeyRef.current, rate: nextSpeed});
      if (
        (stateRef.current === 'playing' || stateRef.current === 'paused') &&
        isSpeechSynthesisSupported()
      ) {
        const currentIdx = indexRef.current;
        const nextSession = sessionRef.current + 1;
        sessionRef.current = nextSession;
        stateRef.current = 'playing';
        setSpeechState('playing');
        if (isNativeCapacitorApp()) {
          void TextToSpeech.stop()
            .then(() => speakChunk(nextSession, currentIdx, voiceKeyRef.current))
            .catch((error) => {
              console.error('Could not restart native Read Aloud.', error);
              setSpeechNotice('Unable to restart Read Aloud on this device.');
            });
        } else {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // ignore
          }
          speakChunk(nextSession, currentIdx, voiceKeyRef.current);
        }
      }
    },
    [speakChunk]
  );

  const handleVoiceChange = useCallback(
    (nextVoiceKey: string) => {
      voiceKeyRef.current = nextVoiceKey;
      setSelectedVoiceKey(nextVoiceKey);
      saveSpeechPreferences({voiceKey: nextVoiceKey, rate: speedRef.current});
      if (
        (stateRef.current === 'playing' || stateRef.current === 'paused') &&
        isSpeechSynthesisSupported()
      ) {
        const currentIdx = indexRef.current;
        const nextSession = sessionRef.current + 1;
        sessionRef.current = nextSession;
        stateRef.current = 'playing';
        setSpeechState('playing');
        if (isNativeCapacitorApp()) {
          void TextToSpeech.stop()
            .then(() => speakChunk(nextSession, currentIdx, nextVoiceKey))
            .catch((error) => {
              console.error('Could not restart native Read Aloud.', error);
              setSpeechNotice('Unable to restart Read Aloud on this device.');
            });
        } else {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // ignore
          }
          speakChunk(nextSession, currentIdx, nextVoiceKey);
        }
      }
    },
    [speakChunk]
  );

  // Stop reading when switching biographies or leaving page
  useEffect(() => {
    stopSpeech();
    setActiveTab('note');
    setMenuOpen(false);
    setSpeechNotice(null);
    setShowingPortrait(Boolean(bio.portraitUrl));
  }, [bio.id, bio.portraitUrl, stopSpeech]);

  useEffect(() => {
    const handleLeave = () => stopSpeech();
    window.addEventListener('pagehide', handleLeave);
    window.addEventListener('beforeunload', handleLeave);
    return () => {
      window.removeEventListener('pagehide', handleLeave);
      window.removeEventListener('beforeunload', handleLeave);
      stopSpeech();
    };
  }, [stopSpeech]);

  // Close ... menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  const handleShareBio = () => {
    setMenuOpen(false);
    onShare({
      title: `${bio.name} — Daily Biography`,
      text: `${bio.intro}\n\nOrigin: ${bio.keyFacts.origin}\nKnown for: ${bio.keyFacts.knownFor}`,
    });
  };

  return (
    <div className="pb-28 space-y-4 relative">
      {/* Top Bar: Back arrow, Centered Name, ... Menu */}
      <header className="flex items-center justify-between gap-2 relative">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          aria-label="Back to Daily Biography list"
          className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="min-w-0 flex-1 text-center px-1">
          <h1 className="text-base sm:text-lg font-extrabold text-slate-900 truncate">
            {bio.name}
          </h1>
          <p className="text-[11px] text-slate-500">
            {minsRead} {minsRead === 1 ? 'min' : 'mins'} read
            {isRead ? ' · Read' : ''}
          </p>
        </div>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="More options"
            aria-expanded={menuOpen}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white shadow-lg py-1.5 z-30">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onToggleRead(bio.id);
                }}
                className="w-full px-3.5 py-2.5 text-left text-sm text-slate-800 hover:bg-slate-50 flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                {isRead ? 'Mark as Unread' : 'Mark as Read'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveTab('resources');
                }}
                className="w-full px-3.5 py-2.5 text-left text-sm text-slate-800 hover:bg-slate-50 flex items-center gap-2.5"
              >
                <BookOpen className="w-4 h-4 text-teal-700" />
                Open Resources
              </button>
              <button
                type="button"
                onClick={handleShareBio}
                className="w-full px-3.5 py-2.5 text-left text-sm text-slate-800 hover:bg-slate-50 flex items-center gap-2.5"
              >
                <Share2 className="w-4 h-4 text-slate-600" />
                Share Biography
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Large Portrait Header + Picture Credit */}
      <section className="rounded-2xl border border-slate-200 bg-white px-5 py-5 flex flex-col items-center text-center gap-2.5 shadow-xs">
        <BiographyAvatar
          name={bio.name}
          portraitUrl={bio.portraitUrl}
          size="lg"
          variant="light"
          priority
          onImageStateChange={setShowingPortrait}
        />
        <div className="space-y-1 max-w-md">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {bio.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
            {bio.title} · {bio.keyFacts.origin}
          </p>
          {showingPortrait && bio.portraitCredit && (
            <p className="text-[11px] text-slate-500 pt-0.5">
              Picture credit: {bio.portraitCredit}
            </p>
          )}
        </div>
      </section>

      {/* Two Tabs: Note | Resources */}
      <div
        role="tablist"
        aria-label="Biography sections"
        className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'note'}
          onClick={() => setActiveTab('note')}
          className={`flex-1 py-3.5 text-sm font-bold text-center border-b-[3px] transition-colors ${
            activeTab === 'note'
              ? 'border-teal-700 text-teal-800 bg-teal-50/40'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Note
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'resources'}
          onClick={() => setActiveTab('resources')}
          className={`flex-1 py-3.5 text-sm font-bold text-center border-b-[3px] transition-colors ${
            activeTab === 'resources'
              ? 'border-teal-700 text-teal-800 bg-teal-50/40'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Resources
        </button>
      </div>

      {/* NOTE TAB */}
      {activeTab === 'note' && (
        <article className="rounded-b-2xl border border-t-0 border-slate-200 bg-white px-5 py-6 sm:px-8 sm:py-8 shadow-xs space-y-8">
          {/* Bold intro paragraph */}
          <div className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-intro')}>
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              {bio.intro}
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-intro'} />
            </p>
          </div>

          {/* My Story */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-story')}>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-teal-800 text-center tracking-tight">
              My Story
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-story'} />
            </h2>
            <div className="space-y-3.5 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              {bio.myStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Education / Custom section */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-education')}>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              {bio.sectionHeadings?.education ?? 'Education'}
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-education'} />
            </h2>
            <div className="space-y-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              {bio.education.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Career / Achievements / Custom section */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-career')}>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              {bio.sectionHeadings?.careerAchievements ?? 'Career / Achievements'}
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-career'} />
            </h2>
            <div className="space-y-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              {bio.careerAchievements.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-challenges')}>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              {bio.sectionHeadings?.challenges ?? 'Challenges'}
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-challenges'} />
            </h2>
            <div className="space-y-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              {bio.challenges.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Giving Back / Legacy / Custom section */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-legacy')}>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              {bio.sectionHeadings?.givingBackLegacy ?? 'Giving Back / Legacy'}
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-legacy'} />
            </h2>
            <div className="space-y-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
              {bio.givingBackLegacy.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* Lessons for Students */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-lessons')}>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              Lessons for Students
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-lessons'} />
            </h2>
            <ul className="space-y-2.5 text-[15px] sm:text-base text-slate-700 leading-relaxed list-disc pl-6">
              {bio.lessonsForStudents.map((lesson, i) => (
                <li key={i}>{lesson}</li>
              ))}
            </ul>
          </section>

          {/* Quiz */}
          <section className="space-y-4 pt-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
              Quiz
            </h2>
            <QuizBlock bio={bio} />
          </section>

          {/* Mark as Read Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onToggleRead(bio.id)}
              className={`min-h-[48px] w-full sm:w-auto px-7 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors ${
                isRead
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              {isRead ? 'Marked as Read' : 'Mark as Read'}
            </button>
          </div>
        </article>
      )}

      {/* RESOURCES TAB */}
      {activeTab === 'resources' && (
        <div className="rounded-b-2xl border border-t-0 border-slate-200 bg-white px-5 py-6 sm:px-8 sm:py-8 shadow-xs space-y-8">
          {/* Key Facts Table */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-facts')}>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Key Facts
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-facts'} />
            </h2>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th
                      scope="row"
                      className="w-32 sm:w-40 bg-slate-50 px-4 py-3 text-left font-bold text-slate-700 align-top"
                    >
                      Born
                    </th>
                    <td className="px-4 py-3 text-slate-800">
                      {bio.keyFacts.born}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-slate-50 px-4 py-3 text-left font-bold text-slate-700 align-top"
                    >
                      Origin
                    </th>
                    <td className="px-4 py-3 text-slate-800">
                      {bio.keyFacts.origin}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-slate-50 px-4 py-3 text-left font-bold text-slate-700 align-top"
                    >
                      Field
                    </th>
                    <td className="px-4 py-3 text-slate-800">
                      {bio.keyFacts.field}
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="bg-slate-50 px-4 py-3 text-left font-bold text-slate-700 align-top"
                    >
                      Known for
                    </th>
                    <td className="px-4 py-3 text-slate-800">
                      {bio.keyFacts.knownFor}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Timeline of Major Years */}
          <section className={bioSectionClass(activeProgress?.sectionId ?? null, 'bio-timeline')}>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Timeline of Major Years
              <BioReadingBadge active={activeProgress?.sectionId === 'bio-timeline'} />
            </h2>
            <ol className="relative border-l-2 border-teal-200 pl-5 space-y-4 ml-2">
              {bio.timeline.map((item, idx) => (
                <li key={`${bio.id}-tl-${idx}`} className="relative">
                  <span
                    className="w-3 h-3 rounded-full bg-teal-600 ring-4 ring-white absolute -left-[27px] top-1"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-extrabold uppercase tracking-wide text-teal-800">
                    {item.year}
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                    {item.event}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 5 Quiz Questions */}
          <section className="space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Quick Quiz (5 Questions)
            </h2>
            <QuizBlock bio={bio} />
          </section>

          {/* Discuss with AI Tutor */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  `Tell me more interesting lessons students can learn from ${bio.name} (${bio.title}).`
                )
              }
              className="min-h-[48px] w-full sm:w-auto px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Bot className="w-5 h-5" aria-hidden="true" />
              Discuss with AI Tutor
            </button>
          </div>
        </div>
      )}

      {/* Floating Teal Play Button (bottom-right) + Small Speed/Stop Popup */}
      <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        {speechNotice && (
          <div className="max-w-[230px] rounded-lg bg-slate-900 text-white text-xs px-3 py-2 shadow-lg">
            {speechNotice}
          </div>
        )}

        {(speechState === 'playing' || speechState === 'paused') && (
          <div
            role="group"
            aria-label="Read aloud controls"
            className="rounded-xl border border-slate-200 bg-white shadow-xl p-3 space-y-2.5 w-[265px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-teal-800 truncate">
                  {speechState === 'playing' ? 'Reading:' : 'Paused:'}{' '}
                  {activeProgress?.sectionLabel ?? 'Biography'}
                </p>
                {activeProgress && (
                  <p className="text-[11px] text-slate-500">
                    Sentence {activeProgress.index} of {activeProgress.total}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={stopSpeech}
                aria-label="Stop reading"
                className="px-2.5 py-1 rounded-md bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center gap-1 transition-colors shrink-0"
              >
                <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                Stop
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePlayPause}
                className="flex-1 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                {speechState === 'playing' ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    Resume
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-1">
              {SPEECH_RATE_OPTIONS.map((rate) => {
                const active = speed === rate;
                return (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => handleSpeedChange(rate)}
                    className={`py-1.5 rounded-md text-[11px] font-bold transition-colors ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {rate}x
                  </button>
                );
              })}
            </div>

            <div className="pt-1 border-t border-slate-100 space-y-1">
              <p className="text-[11px] text-slate-500 truncate">
                Voice: <strong className="text-slate-800">{formatVoiceLabel(activeVoice)}</strong>
              </p>
              {selectableVoices.length > 1 && (
                <select
                  value={selectedVoiceKey}
                  onChange={(e) => handleVoiceChange(e.target.value)}
                  aria-label="Choose Read Aloud voice"
                  className="w-full min-h-[32px] rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-medium text-slate-900 focus:outline-none focus:border-teal-600"
                >
                  <option value="auto">
                    Auto ({formatVoiceLabel(pickPreferredEnglishVoice(voices, 'auto'))})
                  </option>
                  {selectableVoices.map((v) => {
                    const key = getVoiceKey(v);
                    return (
                      <option key={key} value={key}>
                        {formatVoiceLabel(v)}
                      </option>
                    );
                  })}
                </select>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handlePlayPause}
          aria-label={
            speechState === 'playing'
              ? 'Pause Read Aloud'
              : speechState === 'paused'
              ? 'Resume Read Aloud'
              : 'Read biography aloud'
          }
          title={
            speechState === 'playing'
              ? 'Pause Read Aloud'
              : speechState === 'paused'
              ? 'Resume Read Aloud'
              : 'Read Aloud'
          }
          className="w-14 h-14 rounded-full bg-teal-600 hover:bg-teal-700 active:scale-95 text-white shadow-lg flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {speechState === 'playing' ? (
            <Pause className="w-6 h-6 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
