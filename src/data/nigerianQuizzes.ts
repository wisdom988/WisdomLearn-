import type {ExtraQuizQuestion, ExtraSubjectTopic, LearningLevelId} from '../types';
import {EXTRA_QUIZ_BANK} from './extraQuizzes';
import {NIGERIAN_CORE_TOPICS} from './nigerianTextbooksCore';
import {NIGERIAN_SSS_TOPICS} from './nigerianTextbooksSSS';
import {NIGERIAN_TRADE_TOPICS} from './nigerianTextbooksTrades';

const ALL_NG_TOPICS: ExtraSubjectTopic[] = [
  ...NIGERIAN_CORE_TOPICS,
  ...NIGERIAN_SSS_TOPICS,
  ...NIGERIAN_TRADE_TOPICS,
];

/**
 * Generates clean, accurate, offline multiple-choice quiz questions from real
 * subject notes whenever a subject doesn't have entries in EXTRA_QUIZ_BANK yet.
 * Every subject in the app gets a real working offline quiz with explanations.
 */
function buildQuestionsFromTopics(
  levelId: LearningLevelId,
  subjectId: string,
  topics: ExtraSubjectTopic[]
): ExtraQuizQuestion[] {
  const generated: ExtraQuizQuestion[] = [];
  const otherTerms = ALL_NG_TOPICS.filter((t) => t.subjectId !== subjectId)
    .flatMap((t) => t.definitions.map((d) => d.term))
    .slice(0, 40);

  const otherAnswers = ALL_NG_TOPICS.filter((t) => t.subjectId !== subjectId)
    .flatMap((t) => t.practiceQuestions.map((p) => p.answer))
    .filter((a) => a.length > 1 && a.length < 48)
    .slice(0, 60);

  const pickDistractors = (correct: string, pool: string[], seed: number): [string, string, string] => {
    const cleanCorrect = correct.trim().toLowerCase();
    const unique = Array.from(
      new Set(pool.filter((p) => p.trim().toLowerCase() !== cleanCorrect && p.trim().length > 0))
    );
    const out: string[] = [];
    for (let i = 0; out.length < 3 && i < unique.length; i++) {
      out.push(unique[(seed + i * 3) % unique.length]);
    }
    const fallbacks = ['None of the above', 'Not applicable', 'All options are false'];
    for (const fb of fallbacks) {
      if (out.length < 3 && fb.toLowerCase() !== cleanCorrect) out.push(fb);
    }
    return [out[0], out[1], out[2]];
  };

  topics.forEach((topic, tIdx) => {
    // Turn practice questions into MCQs
    topic.practiceQuestions.forEach((pq, pIdx) => {
      const ans = pq.answer.trim();
      const [d1, d2, d3] = pickDistractors(ans, otherAnswers, tIdx * 7 + pIdx * 5);
      const pos = (tIdx + pIdx) % 4;
      const options: [string, string, string, string] = [d1, d2, d3, ans];
      // Place correct answer deterministically at pos
      const tmp = options[pos];
      options[pos] = ans;
      options[3] = tmp;

      generated.push({
        id: `gen-pq-${subjectId}-${tIdx}-${pIdx}`,
        levelId,
        subjectId,
        question: pq.question,
        options,
        correctIndex: pos as 0 | 1 | 2 | 3,
        explanation: pq.explanation ?? `From "${topic.title}": ${ans}.`,
      });
    });

    // Turn worked examples into MCQs
    topic.workedExamples.forEach((ex, eIdx) => {
      const ans = ex.answer.trim();
      const [d1, d2, d3] = pickDistractors(ans, otherAnswers, tIdx * 11 + eIdx * 3 + 2);
      const pos = (tIdx + eIdx + 1) % 4;
      const options: [string, string, string, string] = [d1, d2, d3, ans];
      const tmp = options[pos];
      options[pos] = ans;
      options[3] = tmp;

      generated.push({
        id: `gen-ex-${subjectId}-${tIdx}-${eIdx}`,
        levelId,
        subjectId,
        question: ex.problem,
        options,
        correctIndex: pos as 0 | 1 | 2 | 3,
        explanation: ex.steps.join(' '),
      });
    });

    // Turn key definitions into MCQs
    topic.definitions.forEach((def, dIdx) => {
      const [d1, d2, d3] = pickDistractors(def.term, otherTerms, tIdx * 13 + dIdx * 4 + 1);
      const pos = (tIdx + dIdx + 2) % 4;
      const options: [string, string, string, string] = [d1, d2, d3, def.term];
      const tmp = options[pos];
      options[pos] = def.term;
      options[3] = tmp;

      generated.push({
        id: `gen-def-${subjectId}-${tIdx}-${dIdx}`,
        levelId,
        subjectId,
        question: `Which term matches this meaning: "${def.meaning}"?`,
        options,
        correctIndex: pos as 0 | 1 | 2 | 3,
        explanation: `${def.term}: ${def.meaning}`,
      });
    });
  });

  return generated.slice(0, 10);
}

export function getAnyOfflineQuizQuestions(
  levelId: LearningLevelId,
  subjectId: string
): ExtraQuizQuestion[] {
  const curated = EXTRA_QUIZ_BANK.filter(
    (q) => q.levelId === levelId && q.subjectId === subjectId
  );
  if (curated.length > 0) return curated;

  const subjectTopics = ALL_NG_TOPICS.filter((t) => t.subjectId === subjectId);
  if (subjectTopics.length > 0) {
    return buildQuestionsFromTopics(levelId, subjectId, subjectTopics);
  }
  return [];
}
