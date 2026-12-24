import React, {useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleHelp,
  Share2,
} from 'lucide-react';
import {getTopicsFor} from '../data/curriculum';
import {getSubjectMeta} from '../data/subjects';
import type {LessonTopic} from '../types';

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
  const sMeta = getSubjectMeta(topic.subject);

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
          {topic.title}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{topic.summary}</p>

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
        </div>
      </header>

      {/* Definitions */}
      {topic.definitions.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Key definitions</h2>
          <div className="space-y-3">
            {topic.definitions.map((def, idx) => (
              <div key={idx} className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <h3 className="text-base font-bold text-slate-900">{def.term}</h3>
                <p className="mt-1 text-base text-slate-700 leading-relaxed">{def.meaning}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formulas */}
      {topic.formulas.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Key formulas & rules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {topic.formulas.map((f, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-900 text-white p-4 sm:p-5">
                <p className="text-xs font-medium text-emerald-300">{f.label}</p>
                <p className="mt-2 font-mono text-sm sm:text-base font-semibold leading-snug break-words">
                  {f.expression}
                </p>
                {f.notes && <p className="mt-2 text-xs text-slate-300">{f.notes}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Detailed Notes */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Lesson notes</h2>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
          {topic.notes.map((paragraph, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="mt-1 font-mono text-xs font-semibold text-emerald-700 tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <p className="text-base text-slate-700 leading-relaxed">{paragraph}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Text Diagram */}
      {topic.diagram && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Diagram guide</h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">{topic.diagram.title}</h3>
            {topic.diagram.ascii && (
              <pre className="rounded-xl bg-white border border-slate-200 p-4 font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed whitespace-pre">
                {topic.diagram.ascii}
              </pre>
            )}
            <p className="text-sm text-slate-700 leading-relaxed">{topic.diagram.description}</p>
          </div>
        </section>
      )}

      {/* Worked Examples */}
      {topic.workedExamples.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Worked examples</h2>
          <div className="space-y-4">
            {topic.workedExamples.map((ex, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Example {idx + 1}</p>
                  <p className="mt-1 text-base font-semibold text-slate-900 leading-relaxed">{ex.problem}</p>
                </div>
                <ol className="space-y-2 border-t border-slate-100 pt-4">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                      <span className="font-mono text-xs font-semibold text-slate-400 mt-1 tabular-nums">
                        Step {sIdx + 1}:
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm sm:text-base font-bold text-emerald-900">
                  Answer: {ex.answer}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Practice Questions */}
      {topic.practiceQuestions.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Practice questions</h2>
          <div className="space-y-3">
            {topic.practiceQuestions.map((pq, idx) => {
              const isOpen = !!revealed[idx];
              return (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="p-4 sm:p-5">
                    <p className="text-xs font-semibold text-slate-500">Question {idx + 1}</p>
                    <p className="mt-1 text-base font-medium text-slate-900 leading-relaxed">{pq.question}</p>
                    <button
                      onClick={() => toggleAnswer(idx)}
                      className="mt-3 min-h-[44px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      {isOpen ? 'Hide answer' : 'Show answer'}
                    </button>
                  </div>
                  {isOpen && (
                    <div className="border-t border-emerald-100 bg-emerald-50 px-4 py-3.5 sm:px-5 space-y-1">
                      <p className="text-sm font-bold text-emerald-900">Answer: {pq.answer}</p>
                      {pq.explanation && <p className="text-sm text-emerald-800">{pq.explanation}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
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
