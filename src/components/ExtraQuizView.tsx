import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Share2,
  XCircle,
} from 'lucide-react';
import {getExtraSubjectById} from '../data/extraLevels';
import {getLevelMeta} from '../data/levels';
import {getAnyOfflineQuizQuestions} from '../data/nigerianQuizzes';
import type {LearningLevelId, ProgressState} from '../types';
import {playQuizFeedback} from '../utils/quizSound';
import {getExtraQuizRecord} from '../utils/storage';

interface ExtraQuizViewProps {
  levelId: LearningLevelId;
  subjectId: string;
  progress: ProgressState;
  onBack: () => void;
  onRecordScore: (
    levelId: LearningLevelId,
    subjectId: string,
    label: string,
    score: number,
    total: number
  ) => void;
  onShareScore: (title: string, score: number, total: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ExtraQuizView: React.FC<ExtraQuizViewProps> = ({
  levelId,
  subjectId,
  progress,
  onBack,
  onRecordScore,
  onShareScore,
}) => {
  const level = getLevelMeta(levelId);
  const subject = getExtraSubjectById(subjectId);
  const questions = useMemo(
    () => getAnyOfflineQuizQuestions(levelId, subjectId),
    [levelId, subjectId]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const best = getExtraQuizRecord(progress.quizRecords, levelId, subjectId);

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
  };

  if (!subject || questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
        <p className="font-bold text-slate-900">Quiz not ready yet</p>
        <button
          onClick={onBack}
          className="min-h-[44px] px-5 rounded-xl bg-emerald-700 text-white font-semibold text-sm"
        >
          Back to {level.title}
        </button>
      </div>
    );
  }

  const handleChooseOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const currentQ = questions[currentIndex];
    const isCorrect = optionIdx === currentQ.correctIndex;
    playQuizFeedback(isCorrect);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setAnswers((prev) => [...prev, optionIdx]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      onRecordScore(levelId, subjectId, `${level.title} ${subject.shortName}`, score, questions.length);
      setFinished(true);
    }
  };

  if (finished) {
    const total = questions.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pct / 100);

    return (
      <div className="max-w-3xl mx-auto space-y-7 pb-10">
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 text-center shadow-xs space-y-5">
          <p className="text-sm font-medium text-slate-500">
            {level.title} · {subject.name} · Quiz Done
          </p>

          <div className="relative inline-flex items-center justify-center">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 132 132">
              <circle cx="66" cy="66" r={radius} stroke="#E2E8F0" strokeWidth="10" fill="none" />
              <circle
                cx="66"
                cy="66"
                r={radius}
                stroke={pct >= 70 ? '#047857' : pct >= 50 ? '#D97706' : '#BE123C'}
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900 tabular-nums">{pct}%</span>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {score} / {total}
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {pct >= 80 ? 'Great job!' : pct >= 50 ? 'Good effort!' : 'Keep practicing!'}
            </h1>
            <p className="mt-1 text-base text-slate-600">
              {pct >= 80
                ? 'You did very well. Keep learning!'
                : 'Read the notes once more and try again.'}
            </p>
            {best && (
              <p className="mt-2 text-sm text-slate-600 inline-flex items-center gap-1.5 tabular-nums">
                <Award className="w-4 h-4 text-amber-600" />
                Best saved score: {best.bestScore}/{best.total} ({best.percentage}%)
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={restart}
              className="min-h-[48px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Try again
            </button>
            <button
              onClick={() => onShareScore(`${level.title} ${subject.name}`, score, total)}
              className="min-h-[48px] px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share score
            </button>
            <button
              onClick={onBack}
              className="min-h-[48px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              Back to {level.title}
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Check your answers</h2>
          <div className="space-y-3">
            {questions.map((q, idx) => {
              const userChoice = answers[idx];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {q.question}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Your answer:{' '}
                        <span
                          className={
                            isCorrect ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'
                          }
                        >
                          {q.options[userChoice]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-emerald-800 mt-0.5 font-semibold">
                          Right answer: {q.options[q.correctIndex]}
                        </p>
                      )}
                      <p className="text-xs text-slate-600 mt-1">{q.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progressPct = ((currentIndex + 1) / questions.length) * 100;
  const isAnswered = selectedOption !== null;
  const isCurrentCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <button
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {subject.shortName}
      </button>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-700">
          {level.title} · {subject.shortName}
        </p>
        <p className="text-sm font-mono font-semibold text-slate-600 tabular-nums">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{width: `${progressPct}%`, backgroundColor: subject.accentHex}}
        />
      </div>

      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {currentQ.question}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentQ.correctIndex;

            let style =
              'bg-white border-slate-200 text-slate-900 hover:border-emerald-400 hover:bg-emerald-50/40';
            if (isAnswered) {
              if (isRightOption) {
                style = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
              } else if (isSelected && !isRightOption) {
                style = 'bg-rose-50 border-rose-600 text-rose-950 font-semibold';
              } else {
                style = 'bg-slate-50 border-slate-200 text-slate-500';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleChooseOption(idx)}
                disabled={isAnswered}
                className={`w-full min-h-[56px] rounded-2xl border p-4 text-left transition-all flex items-center justify-between gap-3 ${style}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                    {LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-snug">{opt}</span>
                </div>
                {isAnswered && isRightOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                )}
                {isAnswered && isSelected && !isRightOption && (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-2xl p-4 space-y-1 border ${
              isCurrentCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <p className="text-sm font-bold flex items-center gap-2">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  Correct! Well done.
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700" />
                  Not quite — right answer is {LETTERS[currentQ.correctIndex]}.
                </>
              )}
            </p>
            <p className="text-sm leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-end pt-2">
          {isAnswered && (
            <button
              onClick={handleNext}
              className="min-h-[48px] px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              {currentIndex + 1 < questions.length ? 'Next Question' : 'See My Score'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
