import React from 'react';
import type {
  DefinitionItem,
  DiagramText,
  FormulaItem,
  PracticeQuestion,
  TextbookContentFields,
  WorkedExample,
} from '../types';
import type {SpeechSegment} from './speech';

type Tone = 'light' | 'dark';

function isWhitespace(ch: string | undefined): boolean {
  return !ch || /\s/.test(ch);
}

/**
 * Find the matching single '*' closing delimiter while skipping over '**' pairs
 * so nested patterns like *"I **eat** rice"* parse cleanly.
 */
function findClosingSingleAsterisk(input: string, from: number): number {
  let i = from;
  while (i < input.length) {
    const ch = input[i];
    if (ch === '`') {
      const endTick = input.indexOf('`', i + 1);
      if (endTick !== -1) {
        i = endTick + 1;
        continue;
      }
    }
    if (ch === '*') {
      // Skip triple or double asterisk runs so inner bold doesn't prematurely close italic
      if (input.startsWith('***', i)) {
        i += 3;
        continue;
      }
      if (input.startsWith('**', i)) {
        i += 2;
        continue;
      }
      if (!isWhitespace(input[i - 1])) {
        return i;
      }
    }
    i += 1;
  }
  return -1;
}

/**
 * Find closing delimiter run (e.g. '**' or '***') where the character right before it
 * is not whitespace.
 */
function findClosingRun(input: string, from: number, delim: string): number {
  let i = from;
  while (i <= input.length - delim.length) {
    const idx = input.indexOf(delim, i);
    if (idx === -1) return -1;
    // Do not match '**' inside '***' when looking for '**' unless no exact pair follows
    if (delim === '**' && input[idx + 2] === '*') {
      i = idx + 3;
      continue;
    }
    if (!isWhitespace(input[idx - 1])) {
      return idx;
    }
    i = idx + 1;
  }
  return -1;
}

/**
 * Safely parse inline markdown (**bold**, *italic*, ***bold italic***, `code`)
 * into pure React JSX elements without dangerouslySetInnerHTML.
 * Any leftover unmatched `**` markers are stripped so raw `**` never renders.
 */
export function renderInlineMarkdown(
  raw: string,
  tone: Tone = 'light',
  keyPrefix = 'md'
): React.ReactNode {
  if (!raw) return null;

  const nodes: React.ReactNode[] = [];
  let buf = '';
  let i = 0;
  let k = 0;

  const flush = () => {
    if (buf) {
      nodes.push(buf);
      buf = '';
    }
  };

  const codeClass =
    tone === 'dark'
      ? 'font-mono text-[0.92em] px-1 py-0.5 rounded bg-slate-800 text-emerald-200 border border-slate-700'
      : 'font-mono text-[0.92em] px-1 py-0.5 rounded bg-slate-100 text-slate-900 border border-slate-200';

  const strongClass = tone === 'dark' ? 'font-bold text-white' : 'font-bold text-slate-950';

  while (i < raw.length) {
    // Inline code: `...`
    if (raw[i] === '`') {
      const end = raw.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1) {
        flush();
        nodes.push(
          <code key={`${keyPrefix}-c-${k++}`} className={codeClass}>
            {raw.slice(i + 1, end)}
          </code>
        );
        i = end + 1;
        continue;
      }
    }

    // Triple asterisk: ***bold italic***
    if (raw.startsWith('***', i) && !isWhitespace(raw[i + 3])) {
      const end = findClosingRun(raw, i + 3, '***');
      if (end !== -1 && end > i + 3) {
        flush();
        const inner = raw.slice(i + 3, end);
        nodes.push(
          <strong key={`${keyPrefix}-bi-${k++}`} className={strongClass}>
            <em>{renderInlineMarkdown(inner, tone, `${keyPrefix}-bi${k}`)}</em>
          </strong>
        );
        i = end + 3;
        continue;
      }
    }

    // Double asterisk: **bold**
    if (raw.startsWith('**', i)) {
      if (!isWhitespace(raw[i + 2])) {
        const end = findClosingRun(raw, i + 2, '**');
        if (end !== -1 && end > i + 2) {
          flush();
          const inner = raw.slice(i + 2, end);
          nodes.push(
            <strong key={`${keyPrefix}-b-${k++}`} className={strongClass}>
              {renderInlineMarkdown(inner, tone, `${keyPrefix}-b${k}`)}
            </strong>
          );
          i = end + 2;
          continue;
        }
      }
      // Stray unmatched '**': strip silently so raw markdown never appears
      i += 2;
      continue;
    }

    // Single asterisk: *italic*
    if (raw[i] === '*' && !isWhitespace(raw[i + 1])) {
      const end = findClosingSingleAsterisk(raw, i + 1);
      if (end !== -1 && end > i + 1) {
        flush();
        const inner = raw.slice(i + 1, end);
        nodes.push(
          <em key={`${keyPrefix}-i-${k++}`} className="italic">
            {renderInlineMarkdown(inner, tone, `${keyPrefix}-i${k}`)}
          </em>
        );
        i = end + 1;
        continue;
      }
    }

    buf += raw[i];
    i += 1;
  }

  flush();
  return nodes.length === 1 ? nodes[0] : nodes;
}

interface FormattedTextProps {
  text?: string | null;
  tone?: Tone;
}

/**
 * Renders chapter text safely with real bold/italic/code formatting
 * instead of raw markdown asterisks.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({text, tone = 'light'}) => {
  if (!text) return null;
  // Strip accidental leading markdown heading hashes like "### Heading"
  const normalized = text.replace(/^\s{0,3}#{1,6}\s+/, '');
  return <>{renderInlineMarkdown(normalized, tone)}</>;
};

/**
 * Cleans markdown, emojis, tables, box-drawing ASCII art, and stray symbols so
 * browser speechSynthesis reads naturally without saying "asterisk", "hash",
 * emoji names, or "vertical bar".
 */
export function cleanTextForSpeech(raw: string): string {
  if (!raw) return '';
  let text = raw;

  // Replace markdown links [label](url) with just the label
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // Remove emojis, pictographs, flags, and variation selectors
  text = text.replace(
    /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{2600}-\u{27BF}\uFE0E\uFE0F\u200D\u20E3]/gu,
    ' '
  );

  // Remove bold/italic/heading/code markdown markers
  text = text.replace(/```[a-zA-Z0-9_-]*\n?/g, ' ');
  text = text.replace(/\*{2,}/g, '');
  // Keep multiplication when '*' sits clearly between digits/spaces (e.g. "2 * 3")
  text = text.replace(/(\d|\))\s*\*\s*(\d|\()/g, '$1 times $2');
  text = text.replace(/\*/g, '');
  text = text.replace(/`/g, '');
  text = text.replace(/~~/g, '');
  text = text.replace(/^\s{0,3}#{1,6}\s+/gm, '');
  text = text.replace(/#/g, '');

  // Replace fill-in-the-blank underscores with "blank"
  text = text.replace(/_{2,}/g, ' blank ');

  // Remove table separator rows and box-drawing/ASCII art symbols
  text = text.replace(/^[|\-+:=_~\s]{3,}$/gm, ' ');
  text = text.replace(/[┌┐└┘├┤┬┴┼─│═║╔╗╚╝╠╣╦╩╬▲▼◄►•▪▸✓✔✗✘□■○●◆◇]/g, ' ');

  // Convert arrows into natural speech
  text = text.replace(/<->|↔/g, ' corresponds to ');
  text = text.replace(/->|=>|→|⇒/g, ' gives ');
  text = text.replace(/<-|<=|←|⇐/g, ' from ');

  // Convert pipe separators (used in rules/tables) into smooth pauses
  text = text.replace(/\s*\|\s*/g, ', ');

  // Collapse repeated dashes/equals/tildes
  text = text.replace(/[-=~]{2,}/g, ' ');

  // Clean whitespace
  text = text.replace(/\s+/g, ' ').trim();

  // Tidy punctuation spacing
  text = text
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/,\s*,+/g, ', ')
    .replace(/\.\s*\.+/g, '. ')
    .replace(/:\s*,/g, ': ')
    .replace(/^[,;:\s]+/, '')
    .trim();

  return text;
}

function ensureSentence(text: string): string {
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return '';
  return /[.!?]$/.test(cleaned) ? cleaned : `${cleaned}.`;
}

/**
 * Split text strictly sentence-by-sentence (keeping each utterance <= 190 chars)
 * so Chrome, Edge, Safari, and Android speechSynthesis read clearly without
 * cutting off mid-paragraph.
 */
export function splitIntoSpeechSentences(input: string, maxLen = 190): string[] {
  const clean = cleanTextForSpeech(input);
  if (!clean) return [];

  const rawSentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [clean];
  const result: string[] = [];

  for (const rawSentence of rawSentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if (sentence.length <= maxLen) {
      result.push(sentence);
      continue;
    }

    // Break long sentences at commas/semicolons or word boundaries
    const parts = sentence.split(/(?<=[,;:])\s+/);
    let partBuf = '';
    for (const p of parts) {
      if ((partBuf + ' ' + p).trim().length <= maxLen) {
        partBuf = (partBuf + ' ' + p).trim();
      } else {
        if (partBuf) result.push(partBuf);
        if (p.length <= maxLen) {
          partBuf = p;
        } else {
          const words = p.split(/\s+/);
          let wBuf = '';
          for (const w of words) {
            if ((wBuf + ' ' + w).trim().length <= maxLen) {
              wBuf = (wBuf + ' ' + w).trim();
            } else {
              if (wBuf) result.push(wBuf);
              wBuf = w;
            }
          }
          partBuf = wBuf;
        }
      }
    }
    if (partBuf) result.push(partBuf);
  }

  return result;
}

export interface ChapterSpeechInput {
  title: string;
  metaLine?: string;
  summary?: string;
  content: TextbookContentFields;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  notes: string[];
  diagram?: DiagramText;
  workedExamples: WorkedExample[];
  practiceQuestions: PracticeQuestion[];
}

/**
 * Assemble an entire chapter into ordered, speech-safe chunks:
 * Title → Introduction → Definitions → Rules & Formulas → Full Explanation
 * (+ Types, Characteristics, Pros/Cons, Causes/Effects, Tables, Diagram note)
 * → Worked Examples → Moral Lessons → Key Points → Summary → Exercises.
 */
export function buildChapterSpeechSegments(input: ChapterSpeechInput): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  const push = (sectionId: string, sectionLabel: string, text?: string | null) => {
    if (!text) return;
    const formatted = ensureSentence(text);
    if (!formatted) return;
    for (const sentence of splitIntoSpeechSentences(formatted)) {
      segments.push({sectionId, sectionLabel, text: sentence});
    }
  };

  // 1. Title & overview
  push('tb-header', 'Lesson Overview', input.title);
  if (input.metaLine) push('tb-header', 'Lesson Overview', input.metaLine);
  if (input.summary) push('tb-header', 'Lesson Overview', input.summary);

  const {
    introduction,
    sections,
    typesList,
    characteristics,
    advantages,
    disadvantages,
    causes,
    effects,
    table,
    tables,
    moralLessons,
    keyPoints,
    topicSummary,
  } = input.content;

  // 2. Introduction
  if (introduction) {
    push('tb-intro', 'Introduction', 'Introduction');
    for (const para of introduction.split('\n\n')) {
      push('tb-intro', 'Introduction', para);
    }
  }

  // 3. Definitions
  if (input.definitions.length > 0) {
    push('tb-defs', 'Definitions & Key Meanings', 'Definitions and key meanings');
    input.definitions.forEach((def, idx) => {
      push('tb-defs', 'Definitions & Key Meanings', `${idx + 1}. ${def.term}: ${def.meaning}`);
    });
  }

  // 4. Rules & Formulas
  if (input.formulas.length > 0) {
    push('tb-formulas', 'Key Rules & Formulas', 'Key rules and formulas');
    input.formulas.forEach((f) => {
      const base = `${f.label}: ${f.expression}`;
      push('tb-formulas', 'Key Rules & Formulas', f.notes ? `${base}. ${f.notes}` : base);
    });
  }

  // 5. Full Explanation
  const hasRichSections = Boolean(sections && sections.length > 0);
  if (hasRichSections || input.notes.length > 0) {
    push('tb-notes', 'Full Explanation', 'Full explanation');
    if (hasRichSections && sections) {
      sections.forEach((sec, idx) => {
        push('tb-notes', 'Full Explanation', `${idx + 1}. ${sec.heading}`);
        sec.paragraphs.forEach((p) => push('tb-notes', 'Full Explanation', p));
        sec.bullets?.forEach((b) => push('tb-notes', 'Full Explanation', b));
      });
    } else {
      input.notes.forEach((n, idx) => push('tb-notes', 'Full Explanation', `${idx + 1}. ${n}`));
    }
  }

  if (typesList && typesList.length > 0) {
    push('tb-types', 'Types & Classifications', 'Types and classifications');
    typesList.forEach((item, idx) => {
      const line = `${idx + 1}. ${item.name}: ${item.description}`;
      push(
        'tb-types',
        'Types & Classifications',
        item.example ? `${line}. Example: ${item.example}` : line
      );
    });
  }

  if (characteristics && characteristics.length > 0) {
    push('tb-chars', 'Characteristics & Attributes', 'Characteristics and attributes');
    characteristics.forEach((c) => push('tb-chars', 'Characteristics & Attributes', c));
  }

  if (advantages && advantages.length > 0) {
    push('tb-proscons', 'Advantages & Disadvantages', 'Advantages and benefits');
    advantages.forEach((a) => push('tb-proscons', 'Advantages & Disadvantages', a));
  }

  if (disadvantages && disadvantages.length > 0) {
    push('tb-proscons', 'Advantages & Disadvantages', 'Disadvantages and challenges');
    disadvantages.forEach((d) => push('tb-proscons', 'Advantages & Disadvantages', d));
  }

  if (causes && causes.length > 0) {
    push('tb-causes', 'Causes & Effects', 'Causes and reasons');
    causes.forEach((c) => push('tb-causes', 'Causes & Effects', c));
  }

  if (effects && effects.length > 0) {
    push('tb-causes', 'Causes & Effects', 'Effects and results');
    effects.forEach((e) => push('tb-causes', 'Causes & Effects', e));
  }

  const allTables = [
    ...(table && table.rows.length > 0 ? [table] : []),
    ...(tables ?? []),
  ].filter((t) => t.rows.length > 0);

  if (allTables.length > 0) {
    allTables.forEach((tbl) => {
      push('tb-table', 'Reference Table', `Table: ${tbl.title}`);
      tbl.rows.forEach((row) => {
        const paired = row
          .map((cell, cIdx) => {
            const header = tbl.headers[cIdx];
            return header ? `${header}: ${cell}` : cell;
          })
          .filter(Boolean)
          .join('. ');
        push('tb-table', 'Reference Table', paired);
      });
    });
  }

  if (input.diagram && (input.diagram.title.trim() || input.diagram.description.trim())) {
    push('tb-diagram', 'Diagram Guide', `Diagram guide: ${input.diagram.title}`);
    if (input.diagram.description) push('tb-diagram', 'Diagram Guide', input.diagram.description);
  }

  // 6. Worked Examples
  if (input.workedExamples.length > 0) {
    push('tb-examples', 'Worked Examples', 'Worked examples and solutions');
    input.workedExamples.forEach((ex, idx) => {
      push('tb-examples', 'Worked Examples', `Example ${idx + 1}. ${ex.problem}`);
      ex.steps.forEach((step, sIdx) =>
        push('tb-examples', 'Worked Examples', `Step ${sIdx + 1}: ${step}`)
      );
      push('tb-examples', 'Worked Examples', `Answer: ${ex.answer}`);
    });
  }

  // Moral lessons (optional)
  if (moralLessons && moralLessons.length > 0) {
    push('tb-moral', 'Moral & Life Lessons', 'Moral and life lessons');
    moralLessons.forEach((m) => push('tb-moral', 'Moral & Life Lessons', m));
  }

  // 7. Key Points
  if (keyPoints && keyPoints.length > 0) {
    push('tb-key', 'Key Points', 'Key points to remember');
    keyPoints.forEach((kp, idx) => push('tb-key', 'Key Points', `${idx + 1}. ${kp}`));
  }

  // 8. Summary
  if (topicSummary) {
    push('tb-summary', 'Chapter Summary', 'Chapter summary');
    for (const para of topicSummary.split('\n\n')) {
      push('tb-summary', 'Chapter Summary', para);
    }
  }

  // 9. Exercise & Revision Questions
  if (input.practiceQuestions.length > 0) {
    push('tb-quiz', 'Exercise & Revision Questions', 'Exercise and revision questions');
    input.practiceQuestions.forEach((pq, idx) => {
      push('tb-quiz', 'Exercise & Revision Questions', `Question ${idx + 1}. ${pq.question}`);
      if (pq.options && pq.options.length > 0) {
        pq.options.forEach((opt, oIdx) => {
          push(
            'tb-quiz',
            'Exercise & Revision Questions',
            `Option ${String.fromCharCode(65 + oIdx)}: ${opt}`
          );
        });
      }
      push('tb-quiz', 'Exercise & Revision Questions', `Answer: ${pq.answer}`);
      if (pq.explanation) push('tb-quiz', 'Exercise & Revision Questions', pq.explanation);
    });
  }

  return segments.filter((s) => s.text.length > 0);
}
