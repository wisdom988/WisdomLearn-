import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  Circle,
  CircleHelp,
  Share2,
} from 'lucide-react';
import {getTopicsFor} from '../data/curriculum';
import {getSubjectMeta} from '../data/subjects';
import type {LessonTopic} from '../types';
import {buildChapterSpeechSegments, FormattedText} from '../utils/richText';
import {ReadAloudControls} from './ReadAloudControls';
import {TextbookSectionsView} from './TextbookSectionsView';

interface LessonViewProps {
  topic: LessonTopic;
  isCompleted: boolean;
  onBack: () => void;
  onToggleComplete: (topicId: string) => void;
  onOpenTopic: (topicId: string) => void;
  onStartQuiz: (cls: LessonTopic['classLevel'], subject: LessonTopic['subject']) => void;
  onAskTutor: (prefill: string) => void;
  onShareTopic: (topic: LessonTopic) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  topic,
  isCompleted,
  onBack,
  onToggleComplete,
  onOpenTopic,
  onStartQuiz,
  onAskTutor,
  onShareTopic,
}) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [activeSpeechSectionId, setActiveSpeechSectionId] = useState<string | null>(null);
  const sMeta = getSubjectMeta(topic.subject);

  useEffect(() => {
    setRevealed({});
    setActiveSpeechSectionId(null);
  }, [topic.id]);

  const speechSegments = useMemo(
    () =>
      buildChapterSpeechSegments({
        title: topic.title,
        metaLine: `${topic.classLevel}, ${sMeta.name}, ${topic.term}`,
        summary: topic.summary,
        content: topic,
        definitions: topic.definitions,
        formulas: topic.formulas,
        notes: topic.notes,
        diagram: topic.diagram,
        workedExamples: topic.workedExamples,
        practiceQuestions: topic.practiceQuestions,
      }),
    [topic, sMeta.name]
  );

  const siblings = getTopicsFor(topic.classLevel, topic.subject);
  const currentIdx = siblings.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIdx > 0 ? siblings[currentIdx - 1] : null;
  const nextTopic = currentIdx >= 0 && currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null;

  const toggleAnswer = (idx: number) => {
    setRevealed((prev) => ({...prev, [idx]: !prev[idx]}));
  };

  return (
    <article className="max-w-3xl mx-auto pb-12 space-y-8">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {sMeta.shortName}
        </button>

        <button
          onClick={() => onShareTopic(topic)}
          className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>

      {/* Header */}
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <p className="text-sm font-medium text-slate-500">
          {topic.classLevel} · {sMeta.name} · {topic.term} · {topic.readMinutes} min read
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
          <FormattedText text={topic.title} />
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          <FormattedText text={topic.summary} />
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onToggleComplete(topic.id)}
            className={`min-h-[48px] px-5 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors ${
              isCompleted
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            {isCompleted ? 'Lesson Completed' : 'Mark as Completed'}
          </button>

          <button
            onClick={() => onAskTutor(`Explain "${topic.title}" (${topic.classLevel} ${sMeta.name}) step by step with a simple Nigerian example.`)}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-semibold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <Bot className="w-5 h-5" />
            Ask AI Tutor
          </button>

          <ReadAloudControls
            topicKey={topic.id}
            segments={speechSegments}
            onActiveSectionChange={(sec) => setActiveSpeechSectionId(sec?.sectionId ?? null)}
          />
        </div>
      </header>

      <TextbookSectionsView
        content={topic}
        definitions={topic.definitions}
        formulas={topic.formulas}
        notes={topic.notes}
        diagram={topic.diagram}
        workedExamples={topic.workedExamples}
        practiceQuestions={topic.practiceQuestions}
        revealed={revealed}
        onToggleAnswer={toggleAnswer}
        examplesLabel="Worked examples & full solutions"
        activeSectionId={activeSpeechSectionId}
      />

      {topic.isOutlineOnly && (
        <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 leading-relaxed">
          Full offline textbook notes for this topic are scheduled to be added in an upcoming update. You can use the Ask AI Tutor button above anytime for a step-by-step explanation.
        </p>
      )}

      {/* Footer Nav & Quiz CTA */}
      <footer className="pt-4 border-t border-slate-200 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevTopic ? (
            <button
              onClick={() => onOpenTopic(prevTopic.id)}
              className="min-h-[56px] rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 p-4 text-left transition-colors flex items-center gap-3"
            >
              <ArrowLeft className="w-5 h-5 text-slate-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Previous lesson</p>
                <p className="text-sm font-semibold text-slate-900 truncate">{prevTopic.title}</p>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextTopic && (
            <button
              onClick={() => onOpenTopic(nextTopic.id)}
              className="min-h-[56px] rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 p-4 text-right transition-colors flex items-center justify-end gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs text-slate-500">Next lesson</p>
                <p className="text-sm font-semibold text-slate-900 truncate">{nextTopic.title}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 shrink-0" />
            </button>
          )}
        </div>

        <button
          onClick={() => onStartQuiz(topic.classLevel, topic.subject)}
          className={`w-full min-h-[52px] rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-colors ${sMeta.buttonBg}`}
        >
          <CircleHelp className="w-5 h-5" />
          Test yourself with {topic.classLevel} {sMeta.shortName} Quiz
        </button>
      </footer>
    </article>
  );
};
