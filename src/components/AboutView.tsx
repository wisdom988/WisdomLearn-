import React, {useState} from 'react';
import {
  Award,
  BookOpenCheck,
  Download,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Share2,
  User,
} from 'lucide-react';
import {ALL_TOPICS} from '../data/curriculum';
import {usePWAInstall} from '../hooks/usePWAInstall';
import type {ProgressState} from '../types';

interface AboutViewProps {
  progress: ProgressState;
  onShareApp: () => void;
  onResetProgress: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  progress,
  onShareApp,
  onResetProgress,
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const quizValues = Object.values(progress.quizRecords);
  const bestOverall =
    quizValues.length > 0 ? Math.max(...quizValues.map((q) => q.percentage)) : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      {/* Brand Header */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-emerald-700 shrink-0 shadow-sm">
          <img
            src="/src/assets/images/wisdomlearn_crest_1798091465162.jpg"
            alt="WisdomLearn app emblem"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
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
                {progress.completedLessons.length} / {ALL_TOPICS.length}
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
        </div>

        <div className="pt-2">
          {!confirmReset ? (
            <button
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
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="min-h-[40px] px-4 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold transition-colors"
                >
                  Yes, reset
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] px-4 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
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
