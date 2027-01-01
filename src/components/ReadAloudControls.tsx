import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {TextToSpeech} from '@capacitor-community/text-to-speech';
import {Pause, Play, Square, Volume2} from 'lucide-react';
import {isNativeCapacitorApp} from '../utils/capacitor';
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

interface ReadAloudControlsProps {
  topicKey: string;
  segments: Array<SpeechSegment | string>;
  onActiveSectionChange?: (section: {sectionId: string; sectionLabel: string} | null) => void;
}

type SpeechStatus = 'idle' | 'playing' | 'paused';

function normalizeSegments(raw: Array<SpeechSegment | string>): SpeechSegment[] {
  return raw
    .map((item) =>
      typeof item === 'string'
        ? {sectionId: 'tb-notes', sectionLabel: 'Lesson', text: item}
        : item
    )
    .filter((item) => item.text.trim().length > 0);
}

export const ReadAloudControls: React.FC<ReadAloudControlsProps> = ({
  topicKey,
  segments,
  onActiveSectionChange,
}) => {
  const [initialPrefs] = useState(() => loadSpeechPreferences());
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [speed, setSpeed] = useState<number>(initialPrefs.rate);
  const [selectedVoiceKey, setSelectedVoiceKey] = useState<string>(initialPrefs.voiceKey);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => getDeviceVoices());
  const [supported, setSupported] = useState<boolean>(() => isSpeechSynthesisSupported());
  const [unavailableMsg, setUnavailableMsg] = useState<string | null>(null);
  const [activeProgress, setActiveProgress] = useState<{
    index: number;
    total: number;
    sectionLabel: string;
  } | null>(null);

  const runIdRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);
  const speedRef = useRef<number>(initialPrefs.rate);
  const voiceKeyRef = useRef<string>(initialPrefs.voiceKey);
  const statusRef = useRef<SpeechStatus>('idle');
  const normalizedSegments = useMemo(() => normalizeSegments(segments), [segments]);
  const segmentsRef = useRef<SpeechSegment[]>(normalizedSegments);
  const sectionCbRef = useRef(onActiveSectionChange);

  speedRef.current = speed;
  voiceKeyRef.current = selectedVoiceKey;
  segmentsRef.current = normalizedSegments;
  sectionCbRef.current = onActiveSectionChange;

  useEffect(() => {
    setSupported(isSpeechSynthesisSupported());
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

  const cancelSpeech = useCallback(() => {
    runIdRef.current += 1;
    currentIndexRef.current = 0;
    statusRef.current = 'idle';
    if (isNativeCapacitorApp()) {
      void TextToSpeech.stop().catch(() => {
        setUnavailableMsg('Unable to stop Read Aloud on this device.');
      });
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
    setStatus('idle');
    setActiveProgress(null);
    sectionCbRef.current?.(null);
  }, []);

  const speakFrom = useCallback((startIndex: number, rate: number, voiceKey: string) => {
    if (!isSpeechSynthesisSupported()) {
      setSupported(false);
      setUnavailableMsg('Read Aloud is not supported in this browser.');
      return;
    }

    const list = segmentsRef.current;
    if (!list.length) return;

    runIdRef.current += 1;
    const activeRunId = runIdRef.current;

    setUnavailableMsg(null);
    statusRef.current = 'playing';
    setStatus('playing');
    currentIndexRef.current = startIndex;

    const finishSpeech = () => {
      currentIndexRef.current = 0;
      statusRef.current = 'idle';
      setStatus('idle');
      setActiveProgress(null);
      sectionCbRef.current?.(null);
    };

    const updateProgress = (idx: number) => {
      const item = list[idx];
      currentIndexRef.current = idx;
      setActiveProgress({
        index: idx + 1,
        total: list.length,
        sectionLabel: item.sectionLabel,
      });
      sectionCbRef.current?.({
        sectionId: item.sectionId,
        sectionLabel: item.sectionLabel,
      });
    };

    if (isNativeCapacitorApp()) {
      const speakNativeSegments = async () => {
        try {
          let languages: string[] = [];
          try {
            ({languages} = await TextToSpeech.getSupportedLanguages());
          } catch (error) {
            console.warn('Could not query Android text-to-speech languages; using en-US.', error);
          }
          const nativeLanguage =
            languages.find((language) => language.toLowerCase() === 'en-ng') ??
            languages.find((language) => language.toLowerCase() === 'en-us') ??
            'en-US';
          for (let idx = startIndex; idx < list.length; idx += 1) {
            if (runIdRef.current !== activeRunId) return;
            updateProgress(idx);
            await TextToSpeech.speak({
              text: list[idx].text,
              lang: nativeLanguage,
              rate,
              pitch: DEFAULT_SPEECH_PITCH,
              volume: 1,
            });
          }
          if (runIdRef.current === activeRunId) finishSpeech();
        } catch (error) {
          if (runIdRef.current !== activeRunId) return;
          console.error('Native Read Aloud failed.', error);
          statusRef.current = 'idle';
          setStatus('idle');
          setActiveProgress(null);
          sectionCbRef.current?.(null);
          setUnavailableMsg(
            'Unable to start Read Aloud. Check that text-to-speech is installed and enabled on this device.'
          );
        }
      };
      void speakNativeSegments();
      return;
    }

    const synth = window.speechSynthesis;
    try {
      synth.cancel();
    } catch {
      // Ignore cancel errors
    }

    const availableVoices = getDeviceVoices();
    if (availableVoices.length > 0) {
      setVoices(availableVoices);
    }
    const chosenVoice = pickPreferredEnglishVoice(availableVoices, voiceKey);

    const speakSentence = (idx: number) => {
      if (runIdRef.current !== activeRunId) return;
      if (idx >= list.length) {
        finishSpeech();
        return;
      }

      const item = list[idx];
      updateProgress(idx);

      const utterance = new SpeechSynthesisUtterance(item.text);
      utterance.rate = rate;
      utterance.pitch = DEFAULT_SPEECH_PITCH;
      utterance.lang = chosenVoice?.lang || 'en-NG';
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      utterance.onend = () => {
        if (runIdRef.current !== activeRunId) return;
        speakSentence(idx + 1);
      };

      utterance.onerror = (event) => {
        if (runIdRef.current !== activeRunId) return;
        if (event.error === 'canceled' || event.error === 'interrupted') {
          return;
        }
        console.error('Browser Read Aloud failed.', event.error);
        statusRef.current = 'idle';
        setStatus('idle');
        setActiveProgress(null);
        sectionCbRef.current?.(null);
        setUnavailableMsg('Unable to continue Read Aloud on this device.');
      };

      try {
        synth.speak(utterance);
      } catch (error) {
        console.error('Browser Read Aloud failed to start.', error);
        statusRef.current = 'idle';
        setStatus('idle');
        setActiveProgress(null);
        sectionCbRef.current?.(null);
        setUnavailableMsg('Unable to start Read Aloud on this device.');
      }
    };

    speakSentence(startIndex);
  }, []);

  // Stop automatically when leaving the chapter or switching to another chapter
  useEffect(() => {
    cancelSpeech();
    return () => {
      cancelSpeech();
    };
  }, [topicKey, cancelSpeech]);

  // Also stop cleanly if the user refreshes or closes the tab
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleUnload = () => {
      if (isNativeCapacitorApp()) {
        void TextToSpeech.stop().catch(() => undefined);
      } else if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, []);

  const handlePrimaryClick = () => {
    if (!supported) {
      setUnavailableMsg('Read Aloud is not supported in this browser.');
      return;
    }

    if (isNativeCapacitorApp()) {
      if (status === 'playing') {
        runIdRef.current += 1;
        void TextToSpeech.stop().catch(() => {
          setUnavailableMsg('Unable to pause Read Aloud on this device.');
        });
        statusRef.current = 'paused';
        setStatus('paused');
      } else if (status === 'paused') {
        speakFrom(currentIndexRef.current, speedRef.current, voiceKeyRef.current);
      } else {
        speakFrom(0, speedRef.current, voiceKeyRef.current);
      }
      return;
    }

    const synth = window.speechSynthesis;
    if (status === 'idle') {
      speakFrom(0, speedRef.current, voiceKeyRef.current);
      return;
    }

    if (status === 'playing') {
      try {
        synth.pause();
        statusRef.current = 'paused';
        setStatus('paused');
      } catch {
        cancelSpeech();
      }
      return;
    }

    if (status === 'paused') {
      if (synth.paused) {
        synth.resume();
        statusRef.current = 'playing';
        setStatus('playing');
      } else {
        // Fallback for browsers that drop paused utterances
        speakFrom(currentIndexRef.current, speedRef.current, voiceKeyRef.current);
      }
    }
  };

  const handleSpeedChange = (nextRate: number) => {
    setSpeed(nextRate);
    speedRef.current = nextRate;
    saveSpeechPreferences({voiceKey: voiceKeyRef.current, rate: nextRate});
    if (statusRef.current === 'playing') {
      speakFrom(currentIndexRef.current, nextRate, voiceKeyRef.current);
    }
  };

  const handleVoiceChange = (nextKey: string) => {
    setSelectedVoiceKey(nextKey);
    voiceKeyRef.current = nextKey;
    saveSpeechPreferences({voiceKey: nextKey, rate: speedRef.current});
    if (statusRef.current === 'playing') {
      speakFrom(currentIndexRef.current, speedRef.current, nextKey);
    }
  };

  return (
    <div className="w-full space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePrimaryClick}
          aria-label={
            status === 'idle'
              ? 'Read chapter aloud'
              : status === 'playing'
                ? 'Pause reading'
                : 'Resume reading'
          }
          className={`min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
            status === 'playing'
              ? 'bg-amber-600 text-white hover:bg-amber-700'
              : status === 'paused'
                ? 'bg-sky-700 text-white hover:bg-sky-800'
                : 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
          }`}
        >
          {status === 'idle' && (
            <>
              <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Read Aloud</span>
            </>
          )}
          {status === 'playing' && (
            <>
              <Pause className="w-4 h-4 shrink-0" />
              <span>Pause</span>
            </>
          )}
          {status === 'paused' && (
            <>
              <Play className="w-4 h-4 shrink-0" />
              <span>Resume</span>
            </>
          )}
        </button>

        {status !== 'idle' && (
          <button
            type="button"
            onClick={cancelSpeech}
            aria-label="Stop reading"
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Square className="w-3.5 h-3.5 fill-current shrink-0" />
            <span>Stop</span>
          </button>
        )}

        <div
          role="group"
          aria-label="Reading speed"
          className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1"
        >
          {SPEECH_RATE_OPTIONS.map((opt) => {
            const active = speed === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSpeedChange(opt)}
                aria-pressed={active}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {opt}x
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Section Status + Voice Selector */}
      {(status !== 'idle' || selectableVoices.length > 0) && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-700 min-w-0">
            {status !== 'idle' && activeProgress ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    status === 'playing' ? 'bg-emerald-600 animate-pulse' : 'bg-amber-500'
                  }`}
                />
                {status === 'playing' ? 'Reading:' : 'Paused:'} {activeProgress.sectionLabel} (
                {activeProgress.index}/{activeProgress.total})
              </span>
            ) : (
              <span className="text-slate-600 truncate">
                Voice: <strong className="text-slate-900">{formatVoiceLabel(activeVoice)}</strong>
              </span>
            )}
          </div>

          {selectableVoices.length > 1 && (
            <label className="inline-flex items-center gap-2 shrink-0 text-slate-600">
              <span className="font-medium">Voice:</span>
              <select
                value={selectedVoiceKey}
                onChange={(e) => handleVoiceChange(e.target.value)}
                aria-label="Select Read Aloud voice"
                className="max-w-[220px] min-h-[34px] rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-600"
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
            </label>
          )}
        </div>
      )}

      {unavailableMsg && (
        <p className="w-full text-xs text-rose-700 font-medium">{unavailableMsg}</p>
      )}
    </div>
  );
};
