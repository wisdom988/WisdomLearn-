import React from 'react';
import {ArrowLeft, CheckCircle2, ChevronRight, CircleHelp, Clock} from 'lucide-react';
import {getTopicsFor, groupTopicsByTerm} from '../data/curriculum';
import {CLASSES, getClassMeta, getSubjectMeta} from '../data/subjects';
import type {ClassLevel, ProgressState, SubjectId} from '../types';
import {getBestQuizRecord} from '../utils/storage';
import {SubjectIcon} from './SubjectIcon';

interface TopicsViewProps {
  classLevel: ClassLevel;
  subject: SubjectId;
  progress: ProgressState;
  onBack: () => void;
  backLabel?: string;
  onChangeClass: (cls: ClassLevel) => void;
  onOpenTopic: (topicId: string) => void;
  onStartQuiz: (cls: ClassLevel, subject: SubjectId) => void;
}

export const TopicsView: React.FC<TopicsViewProps> = ({
  classLevel,
  subject,
  progress,
  onBack,
  backLabel = 'Back to subjects',
  onChangeClass,
  onOpenTopic,
  onStartQuiz,
}) => {
  const sMeta = getSubjectMeta(subject);
  const cMeta = getClassMeta(classLevel);
  const topics = getTopicsFor(classLevel, subject);
  const grouped = groupTopicsByTerm(topics);
  const completedCount = topics.filter((t) => progress.completedLessons.includes(t.id)).length;
  const pct = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;
  const quizRecord = getBestQuizRecord(progress.quizRecords, classLevel, subject);

  return (
    <div className="space-y-6 pb-8">
      <button
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {backLabel}
      </button>

      {/* Subject Banner */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${sMeta.iconBg} ${sMeta.iconColor}`}>
              <SubjectIcon subject={subject} className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">
                {cMeta.label} · {sMeta.textbookStyle}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">{sMeta.name}</h1>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                {completedCount} of {topics.length} lessons completed
                {quizRecord ? ` · Best quiz: ${quizRecord.percentage}%` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartQuiz(classLevel, subject)}
            className={`min-h-[48px] px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${sMeta.buttonBg}`}
          >
            <CircleHelp className="w-5 h-5" />
            Take {cMeta.label} Quiz
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{width: `${pct}%`, backgroundColor: sMeta.accentHex}}
            />
          </div>
        </div>

        {/* Quick Class Switcher */}
        <div className="mt-5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CLASSES.map((cls) => (
            <button
              key={cls.id}
              onClick={() => onChangeClass(cls.id)}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                cls.id === classLevel
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cls.label}
            </button>
          ))}
        </div>
      </div>

      {/* Term-by-Term Topics List */}
      {grouped.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-900">No topics listed yet for this class.</p>
          <p className="text-sm text-slate-600 mt-1">Switch to SS1, SS2, or SS3 for full WAEC term-by-term lessons.</p>
        </div>
      ) : (
        <div className="space-y-7">
          {grouped.map((group) => (
            <section key={group.term}>
              <div className="flex items-baseline justify-between mb-3 px-1">
                <h2 className="text-lg font-bold text-slate-900">{group.term}</h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {group.items.length} {group.items.length === 1 ? 'topic' : 'topics'}
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
                {group.items.map((topic) => {
                  const isDone = progress.completedLessons.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      onClick={() => onOpenTopic(topic.id)}
                      className="w-full p-4 sm:p-5 text-left hover:bg-slate-50 transition-colors flex items-start justify-between gap-4 min-h-[72px]"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`mt-0.5 w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-mono text-sm font-semibold tabular-nums ${
                            isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-5 h-5" /> : String(topic.order).padStart(2, '0')}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-slate-900 leading-snug">{topic.title}</h3>
                          <p className="mt-1 text-sm text-slate-600 line-clamp-2">{topic.summary}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {topic.readMinutes} min
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{topic.workedExamples.length} worked {topic.workedExamples.length === 1 ? 'example' : 'examples'}</span>
                            <span aria-hidden="true">·</span>
                            <span>{topic.practiceQuestions.length} practice Qs</span>
                            {isDone && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-emerald-700">Completed</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 mt-2" />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
