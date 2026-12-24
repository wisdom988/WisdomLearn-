import React from 'react';
import {ArrowRight, Award, BookOpenCheck, Bot, ChevronRight, CircleHelp, WifiOff} from 'lucide-react';
import {getTopicById, getTopicsFor, getTotalTopicsCount} from '../data/curriculum';
import {CLASSES, getClassMeta, getSubjectMeta, SUBJECTS} from '../data/subjects';
import type {ClassLevel, ProgressState, SubjectId} from '../types';
import {getBestQuizRecord} from '../utils/storage';
import {SubjectIcon} from './SubjectIcon';

interface HomeViewProps {
  selectedClass: ClassLevel | null;
  progress: ProgressState;
  isOnline: boolean;
  onSelectClass: (cls: ClassLevel) => void;
  onOpenSubject: (cls: ClassLevel, subject: SubjectId) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenQuiz: (cls?: ClassLevel, subject?: SubjectId) => void;
  onOpenTutor: (prefill?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  selectedClass,
  progress,
  isOnline,
  onSelectClass,
  onOpenSubject,
  onOpenTopic,
  onOpenQuiz,
  onOpenTutor,
}) => {
  const activeClass: ClassLevel = selectedClass ?? 'SS1';
  const classMeta = getClassMeta(activeClass);

  const totalForClass = getTotalTopicsCount(activeClass);
  const completedForClass = progress.completedLessons.filter((id) =>
    id.toLowerCase().startsWith(activeClass.toLowerCase() + '-')
  ).length;
  const classPercent = totalForClass > 0 ? Math.round((completedForClass / totalForClass) * 100) : 0;

  const classQuizRecords = SUBJECTS.map((s) =>
    getBestQuizRecord(progress.quizRecords, activeClass, s.id)
  ).filter((r): r is NonNullable<typeof r> => Boolean(r));
  const bestQuizAvg =
    classQuizRecords.length > 0
      ? Math.round(classQuizRecords.reduce((acc, r) => acc + r.percentage, 0) / classQuizRecords.length)
      : null;

  const recentLessons = progress.recentTopics
    .map((id) => getTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .slice(0, 3);

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-emerald-900 text-white shadow-sm">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-sm font-medium text-amber-300">
              Nigerian Curriculum · JSS 1 to SS 3 · WAEC & BECE
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12]">
              Study smarter, pass with confidence
            </h1>
            <p className="mt-3 text-base text-emerald-100 max-w-xl leading-relaxed">
              Complete lesson notes, formulas, worked examples, offline quizzes, and a friendly Nigerian teacher AI tutor — all in one fast study companion.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenQuiz(activeClass)}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <CircleHelp className="w-5 h-5" />
                Start {classMeta.label} Quiz
              </button>
              <button
                onClick={() => onOpenTutor()}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Bot className="w-5 h-5" />
                Ask AI Tutor
              </button>
            </div>
            {!isOnline && (
              <div className="mt-4 flex items-center gap-2 text-xs text-amber-200">
                <WifiOff className="w-4 h-4 shrink-0" />
                <span>Offline mode active — all lessons and quizzes work normally.</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full bg-emerald-800 overflow-hidden">
            <img
              src="/src/assets/images/hero_wisdomlearn_1798091466092.jpg"
              alt="Nigerian secondary school students studying together in a library"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center lg:h-full"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-emerald-900/50 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Step 1: Select Class */}
      <section aria-labelledby="select-class-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 id="select-class-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
              Select your class
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {selectedClass
                ? `Showing subjects and notes for ${classMeta.label} (${classMeta.examFocus}). Tap to switch anytime.`
                : 'Choose your class below to open your term-by-term subjects and quizzes.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CLASSES.map((cls) => {
            const isActive = activeClass === cls.id && selectedClass !== null;
            const isPreview = selectedClass === null && cls.id === 'SS1';
            return (
              <button
                key={cls.id}
                onClick={() => onSelectClass(cls.id)}
                className={`min-h-[68px] rounded-2xl border px-4 py-3 text-left transition-all duration-150 flex flex-col justify-between ${
                  isActive
                    ? `${cls.activeBg} shadow-sm scale-[1.01]`
                    : isPreview
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : `${cls.colorClass}`
                }`}
              >
                <span className="text-lg font-extrabold tracking-tight">{cls.label}</span>
                <span className={`text-xs ${isActive ? 'text-white/90' : 'text-slate-600'}`}>
                  {cls.examFocus}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-5">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <BookOpenCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Lessons completed ({classMeta.label})</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums">
              {completedForClass} / {totalForClass}{' '}
              <span className="text-sm font-medium text-emerald-700">({classPercent}%)</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Best quiz average ({classMeta.label})</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums">
              {bestQuizAvg !== null ? `${bestQuizAvg}%` : 'Not taken yet'}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
            <span>{classMeta.label} study progress</span>
            <span className="font-semibold tabular-nums">{classPercent}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{width: `${classPercent}%`}}
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1.5">Saved automatically on this device</p>
        </div>
      </section>

      {/* Step 2: Subject Cards */}
      <section aria-labelledby="subjects-heading">
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 id="subjects-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
              {classMeta.label} subjects
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Tap any subject to open complete lesson notes, worked examples, and practice questions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECTS.map((subject) => {
            const topics = getTopicsFor(activeClass, subject.id);
            const doneCount = topics.filter((t) => progress.completedLessons.includes(t.id)).length;
            const pct = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;
            const quizRecord = getBestQuizRecord(progress.quizRecords, activeClass, subject.id);

            return (
              <button
                key={subject.id}
                onClick={() => onOpenSubject(activeClass, subject.id)}
                className={`group rounded-2xl border p-5 text-left transition-all duration-150 shadow-xs hover:shadow-md flex flex-col justify-between min-h-[178px] ${subject.cardBg}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${subject.iconBg} ${subject.iconColor}`}>
                      <SubjectIcon subject={subject.id} className="w-6 h-6" />
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-700 transition-transform" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{subject.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {subject.textbookStyle} · {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                    <span className="tabular-nums">
                      {doneCount}/{topics.length} done
                    </span>
                    <span className="tabular-nums font-medium text-slate-700">
                      {quizRecord ? `Best quiz: ${quizRecord.percentage}%` : `${pct}% read`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{width: `${pct}%`, backgroundColor: subject.accentHex}}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Continue Studying (Recent Topics) */}
      {recentLessons.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-3">Continue reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recentLessons.map((topic) => {
              const sMeta = getSubjectMeta(topic.subject);
              const isDone = progress.completedLessons.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => onOpenTopic(topic.id)}
                  className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 p-4 text-left transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {topic.classLevel} · {sMeta.shortName} · {topic.term}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 truncate">{topic.title}</p>
                    <p className="mt-0.5 text-xs text-emerald-700">
                      {isDone ? 'Completed' : `${topic.readMinutes} min read`}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
