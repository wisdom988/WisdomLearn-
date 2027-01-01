import React, {useEffect, useMemo, useState} from 'react';
import {
  Award,
  BookOpenCheck,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Flame,
  MessageCircle,
  Play,
  RotateCcw,
  Share2,
  ShieldCheck,
  Square,
  Trophy,
  User,
  Volume2,
} from 'lucide-react';
import {TOTAL_BIOGRAPHIES} from '../data/biographies';
import {ALL_TOPICS} from '../data/curriculum';
import {TOTAL_EXTRA_TOPICS} from '../data/extraLevels';
import {usePWAInstall} from '../hooks/usePWAInstall';
import type {ProgressState} from '../types';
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
} from '../utils/speech';

interface AboutViewProps {
  progress: ProgressState;
  readBiographiesCount: number;
  onOpenProgress: () => void;
  onShareApp: () => void;
  onResetProgress: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  progress,
  readBiographiesCount,
  onOpenProgress,
  onShareApp,
  onResetProgress,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [initialSpeechPrefs] = useState(() => loadSpeechPreferences());
  const [selectedVoiceKey, setSelectedVoiceKey] = useState<string>(initialSpeechPrefs.voiceKey);
  const [speechRate, setSpeechRate] = useState<number>(initialSpeechPrefs.rate);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => getDeviceVoices());
  const [isTestingVoice, setIsTestingVoice] = useState(false);
  const speechSupported = isSpeechSynthesisSupported();

  useEffect(() => {
    setVoices(getDeviceVoices());
    const unsub = subscribeSpeechVoices(() => {
      setVoices(getDeviceVoices());
    });
    const onPrefs = (ev: Event) => {
      const detail = (ev as CustomEvent<{voiceKey?: string; rate?: number}>).detail;
      if (!detail) return;
      if (typeof detail.voiceKey === 'string') setSelectedVoiceKey(detail.voiceKey);
      if (typeof detail.rate === 'number') setSpeechRate(detail.rate);
    };
    window.addEventListener(SPEECH_PREFS_EVENT, onPrefs);
    return () => {
      unsub();
      window.removeEventListener(SPEECH_PREFS_EVENT, onPrefs);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  const selectableVoices = useMemo(() => getSelectableVoices(voices), [voices]);
  const activeVoice = useMemo(
    () => pickPreferredEnglishVoice(voices, selectedVoiceKey),
    [voices, selectedVoiceKey]
  );

  const handleVoiceChange = (nextKey: string) => {
    setSelectedVoiceKey(nextKey);
    saveSpeechPreferences({voiceKey: nextKey, rate: speechRate});
  };

  const handleRateChange = (nextRate: number) => {
    setSpeechRate(nextRate);
    saveSpeechPreferences({voiceKey: selectedVoiceKey, rate: nextRate});
  };

  const handleTestVoice = () => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    if (isTestingVoice) {
      synth.cancel();
      setIsTestingVoice(false);
      return;
    }
    try {
      synth.cancel();
      const latestVoices = getDeviceVoices();
      const voice = pickPreferredEnglishVoice(latestVoices, selectedVoiceKey);
      const utter = new SpeechSynthesisUtterance(
        'Welcome to WisdomLearn. Read Aloud works offline using your device voice so you can revise clearly anytime.'
      );
      utter.rate = speechRate;
      utter.pitch = DEFAULT_SPEECH_PITCH;
      utter.lang = voice?.lang || 'en-NG';
      if (voice) utter.voice = voice;
      utter.onend = () => setIsTestingVoice(false);
      utter.onerror = () => setIsTestingVoice(false);
      setIsTestingVoice(true);
      synth.speak(utter);
    } catch {
      setIsTestingVoice(false);
    }
  };

  const quizValues = Object.values(progress.quizRecords);
  const bestOverall =
    quizValues.length > 0 ? Math.max(...quizValues.map((q) => q.percentage)) : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      {/* Brand Header */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#0025D5] shrink-0 shadow-sm">
          <img
            src="/assets/aistudio/WisdomLearn_app_icon_512px_ed7ae686.png"
            alt="WisdomLearn official app icon"
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">About WisdomLearn</h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Built to help Nigerian secondary school students (JSS 1 to SS 3) master Mathematics, English Language, Biology, Chemistry, Physics, and Basic Science anytime — even offline.
          </p>
        </div>
      </section>

      {/* Developer Contact Card */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">About the developer</h2>
            <p className="text-sm text-slate-500">Reach out for feedback, suggestions, or collaboration.</p>
          </div>
        </div>

        <dl className="divide-y divide-slate-100 text-sm sm:text-base">
          <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <dt className="text-slate-500 font-medium">Developer</dt>
            <dd className="font-bold text-slate-900">Wisdom Akachukwu Nwite</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <dt className="text-slate-500 font-medium">Facebook</dt>
            <dd className="font-semibold text-slate-900">Wisdom Akachukwu Nwite</dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <dt className="text-slate-500 font-medium">WhatsApp</dt>
            <dd className="font-mono font-semibold text-slate-900 tabular-nums">08140529362</dd>
          </div>
        </dl>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <a
            href="https://wa.me/2348140529362"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[52px] px-5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>

          <button
            onClick={onShareApp}
            className="min-h-[52px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            Share App
          </button>
        </div>

        {/* PWA Install Button */}
        {!isInstalled && (isInstallable || isIOS) && (
          <div className="pt-2 border-t border-slate-100">
            {isInstallable ? (
              <button
                onClick={() => void install()}
                className="w-full min-h-[48px] px-5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                Install WisdomLearn on your phone
              </button>
            ) : (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="w-full min-h-[48px] px-5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-5 h-5" />
                How to install on iPhone / iPad
              </button>
            )}
          </div>
        )}
      </section>

      {/* Settings: Read Aloud Voice */}
      <section
        aria-label="Read Aloud Settings"
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Read Aloud Settings</h2>
              <p className="text-sm text-slate-500">
                Offline device voice (prefers Nigerian English female first).
              </p>
            </div>
          </div>

          {speechSupported && (
            <button
              type="button"
              onClick={handleTestVoice}
              className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                isTestingVoice
                  ? 'bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100'
                  : 'bg-teal-700 hover:bg-teal-800 text-white'
              }`}
            >
              {isTestingVoice ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Test Voice
                </>
              )}
            </button>
          )}
        </div>

        {!speechSupported ? (
          <p className="text-sm text-slate-600 rounded-xl bg-slate-50 border border-slate-200 p-3.5">
            Read Aloud is not supported in this browser. Try Chrome, Edge, or Safari on Android/iOS.
          </p>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <span className="text-slate-500 font-medium">Selected voice</span>
                <span className="font-bold text-slate-900">
                  {formatVoiceLabel(activeVoice)}
                </span>
              </div>

              {selectableVoices.length > 1 ? (
                <label className="block pt-1 space-y-1.5">
                  <span className="text-xs font-semibold text-slate-600">
                    Change device voice ({selectableVoices.length} English voices found)
                  </span>
                  <select
                    value={selectedVoiceKey}
                    onChange={(e) => handleVoiceChange(e.target.value)}
                    aria-label="Choose Read Aloud voice"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-600"
                  >
                    <option value="auto">
                      Auto — Nigerian Female first ({formatVoiceLabel(pickPreferredEnglishVoice(voices, 'auto'))})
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
              ) : (
                <p className="text-xs text-slate-500 pt-1">
                  {selectableVoices.length === 1
                    ? 'Only one offline English voice is currently installed on this device.'
                    : 'Your browser will load available offline voices when Read Aloud starts.'}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Reading speed (default 0.9x for clear reading)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SPEECH_RATE_OPTIONS.map((opt) => {
                  const active = speechRate === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleRateChange(opt)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold tabular-nums transition-colors ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt}x{opt === 0.9 ? ' (Clear)' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Study Progress Summary */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Your progress on this device</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total lessons completed</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums">
                {progress.completedLessons.length} / {ALL_TOPICS.length + TOTAL_EXTRA_TOPICS}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Highest quiz score</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums">
                {bestOverall !== null ? `${bestOverall}%` : 'No quizzes yet'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Study streak &amp; biographies</p>
              <p className="text-lg font-bold text-slate-900 tabular-nums">
                {progress.dailyStreak} day streak · {readBiographiesCount}/{TOTAL_BIOGRAPHIES} read
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenProgress}
            className="rounded-2xl border border-teal-200 bg-teal-50 hover:bg-teal-100 p-4 flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">My Progress &amp; Badges</p>
                <p className="text-xs text-slate-600">View streak, milestones &amp; certificates</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-teal-800 shrink-0" />
          </button>
        </div>

        <div className="pt-2 space-y-2 border-t border-slate-100">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] px-4 rounded-xl text-sm font-semibold text-rose-700 hover:bg-rose-50 inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset saved progress
            </button>
          ) : (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-rose-900 font-medium">
                Clear all completed lessons and quiz scores on this device?
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="min-h-[40px] px-4 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors"
                >
                  Yes, reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] px-4 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="w-full min-h-[52px] px-4 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 text-slate-900 font-semibold text-sm flex items-center justify-between gap-3 transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                Privacy Policy
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenTerms}
              className="w-full min-h-[52px] px-4 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 text-slate-900 font-semibold text-sm flex items-center justify-between gap-3 transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
                Terms of Use
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900">Install on iPhone / iPad</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              1. Tap the <strong>Share</strong> icon in Safari.<br />
              2. Scroll down and tap <strong>Add to Home Screen</strong>.<br />
              3. Tap <strong>Add</strong> to use WisdomLearn like an app offline.
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="w-full min-h-[44px] rounded-xl bg-slate-900 text-white font-semibold text-sm"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
