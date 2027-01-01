import React from 'react';
import {ArrowLeft, CheckCircle2, ChevronRight, CircleHelp, Clock} from 'lucide-react';
import {getExtraSubjectById, getExtraTopicsForSubject} from '../data/extraLevels';
import {getLevelMeta} from '../data/levels';
import type {LearningLevelId, ProgressState} from '../types';
import {getExtraQuizRecord} from '../utils/storage';
import {ExtraSubjectIcon} from './LevelIcon';

interface ExtraTopicsViewProps {
  levelId: LearningLevelId;
  subjectId: string;
  progress: ProgressState;
  onBack: () => void;
  onOpenTopic: (topicId: string) => void;
  onStartQuiz: (levelId: LearningLevelId, subjectId: string) => void;
}

export const ExtraTopicsView: React.FC<ExtraTopicsViewProps> = ({
  levelId,
  subjectId,
  progress,
  onBack,
  onOpenTopic,
  onStartQuiz,
}) => {
  const level = getLevelMeta(levelId);
  const subject = getExtraSubjectById(subjectId);
  const topics = getExtraTopicsForSubject(subjectId);
  const completedCount = topics.filter((t) => progress.completedLessons.includes(t.id)).length;
  const pct = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;
  const quizRecord = getExtraQuizRecord(progress.quizRecords, levelId, subjectId);

  if (!subject) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-bold text-slate-900">Subject not found</p>
        <button
          onClick={onBack}
          className="mt-4 min-h-[44px] px-5 rounded-xl bg-emerald-700 text-white font-semibold text-sm"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <button
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {level.title}
      </button>

      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${subject.iconBg} ${subject.iconColor}`}
            >
              <ExtraSubjectIcon iconName={subject.iconName} className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">{level.title} · Offline notes</p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">{subject.name}</h1>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                {completedCount} of {topics.length} lessons completed
                {quizRecord ? ` · Best quiz: ${quizRecord.percentage}%` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={() => onStartQuiz(levelId, subjectId)}
            className={`min-h-[48px] px-5 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${subject.buttonBg}`}
          >
            <CircleHelp className="w-5 h-5" />
            Take Quiz
          </button>
        </div>

        <div className="mt-5">
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{width: `${pct}%`, backgroundColor: subject.accentHex}}
            />
          </div>
        </div>
      </div>

      {(() => {
        const termOrder = ['First Term', 'Second Term', 'Third Term'];
        const hasTerms = topics.some((t) => Boolean(t.term));
        const groups = hasTerms
          ? termOrder
              .map((term) => ({
                label: term,
                items: topics.filter((t) => t.term === term),
              }))
              .filter((g) => g.items.length > 0)
              .concat(
                topics.some((t) => !t.term)
                  ? [{label: 'More Lessons', items: topics.filter((t) => !t.term)}]
                  : []
              )
          : [{label: 'Lessons', items: topics}];

        return groups.map((group) => (
          <section key={group.label} className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-lg font-bold text-slate-900">{group.label}</h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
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
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          String(topic.order).padStart(2, '0')
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-slate-900 leading-snug">
                          {topic.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 line-clamp-2">{topic.summary}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {topic.readMinutes} min read
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {topic.definitions.length} defs · {topic.practiceQuestions.length} Qs
                          </span>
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
        ));
      })()}
    </div>
  );
};
