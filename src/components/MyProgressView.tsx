import React, {useMemo} from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  CircleHelp,
  Flame,
  NotebookPen,
  Trophy,
} from 'lucide-react';
import {
  evaluateAchievements,
  getTotalQuizAttempts,
} from '../data/achievements';
import {TOTAL_BIOGRAPHIES} from '../data/biographies';
import {ALL_TOPICS} from '../data/curriculum';
import {TOTAL_EXTRA_TOPICS} from '../data/extraLevels';
import type {ProgressState} from '../types';

interface MyProgressViewProps {
  progress: ProgressState;
  readBiographiesCount: number;
  onNavigateQuiz: () => void;
  onNavigateBiographies: () => void;
}

export const MyProgressView: React.FC<MyProgressViewProps> = ({
  progress,
  readBiographiesCount,
  onNavigateQuiz,
  onNavigateBiographies,
}) => {
  const totalChapters = ALL_TOPICS.length + TOTAL_EXTRA_TOPICS;
  const totalQuizzes = useMemo(() => getTotalQuizAttempts(progress), [progress]);
  const achievements = useMemo(
    () => evaluateAchievements(progress, readBiographiesCount),
    [progress, readBiographiesCount]
  );
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="max-w-4xl mx-auto space-y-7 pb-10">
      {/* Hero Summary */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-700 to-teal-800 text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Trophy className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                My Progress
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-0.5 tabular-nums">
                {progress.dailyStreak} day streak
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-emerald-50/90 flex items-center gap-1.5 tabular-nums">
                <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                {unlockedCount}/{achievements.length} badges, titles &amp; certificates earned
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:text-right shrink-0">
            <div className="rounded-xl bg-white/12 px-4 py-2.5">
              <p className="text-[11px] text-emerald-100 font-semibold">Lessons</p>
              <p className="text-lg font-extrabold tabular-nums">
                {progress.completedLessons.length}/{totalChapters}
              </p>
            </div>
            <div className="rounded-xl bg-white/12 px-4 py-2.5">
              <p className="text-[11px] text-emerald-100 font-semibold">Biographies</p>
              <p className="text-lg font-extrabold tabular-nums">
                {readBiographiesCount}/{TOTAL_BIOGRAPHIES}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-xs text-slate-500 font-medium">Lessons completed</p>
          <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {progress.completedLessons.length}
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateQuiz}
          className="rounded-2xl border border-slate-200 bg-white hover:border-teal-400 p-4 space-y-1.5 text-left transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <CircleHelp className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-xs text-slate-500 font-medium">Quizzes completed</p>
          <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {totalQuizzes}
          </p>
        </button>

        <button
          type="button"
          onClick={onNavigateBiographies}
          className="rounded-2xl border border-slate-200 bg-white hover:border-teal-400 p-4 space-y-1.5 text-left transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <NotebookPen className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-xs text-slate-500 font-medium">Biographies read</p>
          <p className="text-2xl font-extrabold text-slate-900 tabular-nums">
            {readBiographiesCount}
          </p>
        </button>
      </section>

      {/* Badges, Titles & Certificates */}
      <section className="space-y-3.5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Badges, titles &amp; certificates
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Every achievement unlocks automatically through real study milestones — no spending required.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                item.unlocked
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      item.unlocked
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.unlocked ? (
                <div className="min-h-[42px] rounded-xl bg-emerald-100 text-emerald-900 font-bold text-sm inline-flex items-center justify-center gap-2 px-4">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Earned · {item.progressLabel}
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 tabular-nums">
                    <span>Progress</span>
                    <span>{item.progressLabel}</span>
                  </div>
                  <div
                    className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden"
                    role="progressbar"
                    aria-valuenow={item.current}
                    aria-valuemin={0}
                    aria-valuemax={item.target}
                    aria-label={`${item.title}: ${item.progressLabel}`}
                  >
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all"
                      style={{width: `${item.percent}%`}}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
