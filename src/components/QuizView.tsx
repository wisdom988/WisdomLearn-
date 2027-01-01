import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Share2,
  XCircle,
} from 'lucide-react';
import {buildQuizQuestions} from '../data/quizzes';
import {CLASSES, getClassMeta, getSubjectMeta, SUBJECTS} from '../data/subjects';
import type {ClassLevel, ProgressState, QuizQuestion, SubjectId} from '../types';
import {playQuizFeedback} from '../utils/quizSound';
import {getBestQuizRecord} from '../utils/storage';
import {SubjectIcon} from './SubjectIcon';

interface QuizViewProps {
  initialClass: ClassLevel;
  initialSubject?: SubjectId;
  progress: ProgressState;
  onRecordScore: (cls: ClassLevel, subject: SubjectId, score: number, total: number) => void;
  onShareScore: (cls: ClassLevel, subject: SubjectId, score: number, total: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function getGradeRemark(pct: number): {grade: string; label: string; tone: string} {
  if (pct >= 80) return {grade: 'A1', label: 'Excellent! Distinction level.', tone: 'text-emerald-700'};
  if (pct >= 70) return {grade: 'B2', label: 'Very good work! Keep pushing.', tone: 'text-emerald-700'};
  if (pct >= 60) return {grade: 'C4', label: 'Credit pass. Review missed items.', tone: 'text-amber-700'};
  if (pct >= 50) return {grade: 'C6', label: 'Good effort. Revise notes and retry.', tone: 'text-amber-700'};
  return {grade: 'D7', label: 'Keep practicing — read the lesson notes first.', tone: 'text-rose-700'};
}

export const QuizView: React.FC<QuizViewProps> = ({
  initialClass,
  initialSubject,
  progress,
  onRecordScore,
  onShareScore,
}) => {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(initialClass);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject ?? 'mathematics');
  const [mode, setMode] = useState<'setup' | 'playing' | 'result'>(
    initialSubject ? 'playing' : 'setup'
  );
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    initialSubject ? buildQuizQuestions(initialClass, initialSubject, 10) : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const sMeta = getSubjectMeta(selectedSubject);
  const cMeta = getClassMeta(selectedClass);
  const currentBest = useMemo(
    () => getBestQuizRecord(progress.quizRecords, selectedClass, selectedSubject),
    [progress.quizRecords, selectedClass, selectedSubject]
  );

  const startQuiz = (cls: ClassLevel = selectedClass, subj: SubjectId = selectedSubject) => {
    setSelectedClass(cls);
    setSelectedSubject(subj);
    const qs = buildQuizQuestions(cls, subj, 10);
    setQuestions(qs);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setMode('playing');
  };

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
      onRecordScore(selectedClass, selectedSubject, score, questions.length);
      setMode('result');
    }
  };

  // ===================== SETUP SCREEN =====================
  if (mode === 'setup') {
    return (
      <div className="max-w-4xl mx-auto space-y-7 pb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Quiz mode</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Practice 10 multiple-choice questions offline with instant feedback and saved best scores.
          </p>
        </div>

        {/* Choose Class */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">1. Choose class</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {CLASSES.map((cls) => {
              const active = selectedClass === cls.id;
              return (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`min-h-[52px] rounded-xl border font-bold text-sm transition-colors ${
                    active
                      ? `${cls.activeBg}`
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {cls.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Choose Subject */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">2. Choose subject</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SUBJECTS.map((subj) => {
              const active = selectedSubject === subj.id;
              const best = getBestQuizRecord(progress.quizRecords, selectedClass, subj.id);
              return (
                <button
                  key={subj.id}
                  onClick={() => setSelectedSubject(subj.id)}
                  className={`min-h-[82px] rounded-2xl border p-4 text-left transition-all flex items-center gap-3.5 ${
                    active
                      ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${subj.iconBg} ${subj.iconColor}`}>
                    <SubjectIcon subject={subj.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 text-sm sm:text-base">{subj.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      {best ? `Best: ${best.bestScore}/${best.total} (${best.percentage}%)` : '10 questions'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Launch Card */}
        <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-300">
              {cMeta.label} · {sMeta.name}
            </p>
            <p className="text-lg font-bold mt-0.5">Ready for 10 multiple-choice questions?</p>
            {currentBest && (
              <p className="text-sm text-slate-300 mt-1 tabular-nums">
                Personal best: {currentBest.bestScore}/{currentBest.total} ({currentBest.percentage}%)
              </p>
            )}
          </div>
          <button
            onClick={() => startQuiz(selectedClass, selectedSubject)}
            className="min-h-[52px] px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            Start Quiz
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // ===================== RESULT SCREEN =====================
  if (mode === 'result') {
    const total = questions.length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const remark = getGradeRemark(pct);
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - pct / 100);
    const best = getBestQuizRecord(progress.quizRecords, selectedClass, selectedSubject);

    return (
      <div className="max-w-3xl mx-auto space-y-7 pb-10">
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 text-center shadow-xs space-y-5">
          <p className="text-sm font-medium text-slate-500">
            {cMeta.label} · {sMeta.name} · Quiz Complete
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
            <h1 className="text-2xl font-bold text-slate-900">Grade: {remark.grade}</h1>
            <p className={`mt-1 text-base font-medium ${remark.tone}`}>{remark.label}</p>
            {best && (
              <p className="mt-2 text-sm text-slate-600 inline-flex items-center gap-1.5 tabular-nums">
                <Award className="w-4 h-4 text-amber-600" />
                Best saved score: {best.bestScore}/{best.total} ({best.percentage}%)
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => startQuiz(selectedClass, selectedSubject)}
              className="min-h-[48px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Restart Quiz
            </button>
            <button
              onClick={() => onShareScore(selectedClass, selectedSubject, score, total)}
              className="min-h-[48px] px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share Score
            </button>
            <button
              onClick={() => setMode('setup')}
              className="min-h-[48px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              Change Subject
            </button>
          </div>
        </section>

        {/* Answer Review */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Review answers</h2>
          <div className="space-y-3">
            {questions.map((q, idx) => {
              const userChoice = answers[idx];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2">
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
                        <span className={isCorrect ? 'font-semibold text-emerald-700' : 'font-semibold text-rose-700'}>
                          {q.options[userChoice]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-emerald-800 mt-0.5 font-semibold">
                          Correct answer: {q.options[q.correctIndex]}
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

  // ===================== PLAYING SCREEN =====================
  const currentQ = questions[currentIndex];
  const progressPct = ((currentIndex + 1) / questions.length) * 100;
  const isAnswered = selectedOption !== null;
  const isCurrentCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-700">
          {cMeta.label} · {sMeta.shortName}
        </p>
        <p className="text-sm font-mono font-semibold text-slate-600 tabular-nums">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-300"
          style={{width: `${progressPct}%`}}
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

            let style = 'bg-white border-slate-200 text-slate-900 hover:border-emerald-400 hover:bg-emerald-50/40';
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
                {isAnswered && isRightOption && <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />}
                {isAnswered && isSelected && !isRightOption && <XCircle className="w-5 h-5 text-rose-700 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback */}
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
                  Not quite — correct answer is {LETTERS[currentQ.correctIndex]}.
                </>
              )}
            </p>
            <p className="text-sm leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            onClick={() => setMode('setup')}
            className="min-h-[48px] px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Quit quiz
          </button>

          {isAnswered && (
            <button
              onClick={handleNext}
              className="min-h-[48px] px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              {currentIndex + 1 < questions.length ? 'Next Question' : 'See Final Score'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
