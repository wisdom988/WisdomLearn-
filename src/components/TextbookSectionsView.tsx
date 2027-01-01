import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FileText,
  Lightbulb,
  ListChecks,
  Scale,
  Table as TableIcon,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import type {
  DefinitionItem,
  DiagramText,
  FormulaItem,
  PracticeQuestion,
  TextbookContentFields,
  WorkedExample,
} from '../types';
import {FormattedText} from '../utils/richText';

interface TextbookSectionsViewProps {
  content: TextbookContentFields;
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  notes: string[];
  diagram?: DiagramText;
  workedExamples: WorkedExample[];
  practiceQuestions: PracticeQuestion[];
  revealed: Record<number, boolean>;
  onToggleAnswer: (idx: number) => void;
  examplesLabel?: string;
  activeSectionId?: string | null;
}

const ReadingNowBadge: React.FC<{active: boolean}> = ({active}) =>
  active ? (
    <span className="ml-auto px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[11px] font-bold uppercase tracking-wide">
      Reading now
    </span>
  ) : null;

function sectionHighlightClass(activeSectionId: string | null | undefined, id: string): string {
  return activeSectionId === id
    ? 'scroll-mt-24 space-y-3 rounded-2xl ring-2 ring-emerald-500/80 bg-emerald-50/40 p-3.5 -mx-3.5 transition-all'
    : 'scroll-mt-24 space-y-3 transition-all';
}

export const TextbookSectionsView: React.FC<TextbookSectionsViewProps> = ({
  content,
  definitions,
  formulas,
  notes,
  diagram,
  workedExamples,
  practiceQuestions,
  revealed,
  onToggleAnswer,
  examplesLabel = 'Examples & full solutions',
  activeSectionId,
}) => {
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
  } = content;

  const hasRichSections = Boolean(sections && sections.length > 0);
  const showProsCons = Boolean(
    (advantages && advantages.length > 0) || (disadvantages && disadvantages.length > 0)
  );
  const showCauseEffect = Boolean(
    (causes && causes.length > 0) || (effects && effects.length > 0)
  );

  // Build quick jump links so students on phones can navigate long textbook chapters smoothly
  const tocItems: Array<{id: string; label: string}> = [];
  if (introduction) tocItems.push({id: 'tb-intro', label: 'Intro'});
  if (definitions.length > 0) tocItems.push({id: 'tb-defs', label: 'Meanings'});
  if (formulas.length > 0) tocItems.push({id: 'tb-formulas', label: 'Rules'});
  if (hasRichSections || notes.length > 0) tocItems.push({id: 'tb-notes', label: 'Full Notes'});
  if (typesList && typesList.length > 0) tocItems.push({id: 'tb-types', label: 'Types'});
  if (characteristics && characteristics.length > 0)
    tocItems.push({id: 'tb-chars', label: 'Features'});
  if (showProsCons) tocItems.push({id: 'tb-proscons', label: 'Pros & Cons'});
  if (showCauseEffect) tocItems.push({id: 'tb-causes', label: 'Causes'});
  const hasDiagram = Boolean(
    diagram && (diagram.title.trim() || diagram.description.trim() || (diagram.ascii && diagram.ascii.trim()))
  );
  if ((table && table.rows.length > 0) || (tables && tables.length > 0))
    tocItems.push({id: 'tb-table', label: 'Tables'});
  if (hasDiagram) tocItems.push({id: 'tb-diagram', label: 'Diagram'});
  if (workedExamples.length > 0) tocItems.push({id: 'tb-examples', label: 'Examples'});
  if (moralLessons && moralLessons.length > 0) tocItems.push({id: 'tb-moral', label: 'Moral'});
  if (keyPoints && keyPoints.length > 0) tocItems.push({id: 'tb-key', label: 'Key Points'});
  if (topicSummary) tocItems.push({id: 'tb-summary', label: 'Summary'});
  if (practiceQuestions.length > 0) tocItems.push({id: 'tb-quiz', label: 'Exercise'});

  return (
    <div className="space-y-8">
      {/* Compact Chapter Contents */}
      {tocItems.length >= 4 && (
        <nav
          aria-label="Chapter contents"
          className="rounded-2xl bg-slate-50 border border-slate-200 p-4"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            In this chapter
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {tocItems.map((item) => {
              const isReading = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-sm font-semibold underline underline-offset-4 transition-colors ${
                    isReading
                      ? 'text-emerald-950 bg-emerald-100 px-2 py-0.5 rounded-md decoration-emerald-700'
                      : 'text-emerald-800 hover:text-emerald-950 decoration-emerald-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      {/* 1. Introduction */}
      {introduction && (
        <section id="tb-intro" className={sectionHighlightClass(activeSectionId, 'tb-intro')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-700 shrink-0" />
            Introduction
            <ReadingNowBadge active={activeSectionId === 'tb-intro'} />
          </h2>
          <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5 sm:p-6 space-y-3">
            {introduction.split('\n\n').map((para, idx) => (
              <p key={idx} className="text-base text-slate-800 leading-relaxed">
                <FormattedText text={para} />
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 2. Definitions / Key Meanings */}
      {definitions.length > 0 && (
        <section id="tb-defs" className={sectionHighlightClass(activeSectionId, 'tb-defs')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Definitions &amp; key meanings ({definitions.length})
            <ReadingNowBadge active={activeSectionId === 'tb-defs'} />
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {definitions.map((def, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5"
              >
                <h3 className="text-base font-bold text-slate-900">
                  {idx + 1}. <FormattedText text={def.term} />
                </h3>
                <p className="mt-1.5 text-base text-slate-700 leading-relaxed">
                  <FormattedText text={def.meaning} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Key Formulas & Rules */}
      {formulas.length > 0 && (
        <section id="tb-formulas" className={sectionHighlightClass(activeSectionId, 'tb-formulas')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Key rules &amp; formulas
            <ReadingNowBadge active={activeSectionId === 'tb-formulas'} />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {formulas.map((f, idx) => (
              <div key={idx} className="rounded-2xl bg-slate-900 text-white p-4 sm:p-5">
                <p className="text-xs font-medium text-emerald-300">
                  <FormattedText text={f.label} tone="dark" />
                </p>
                <p className="mt-2 font-mono text-sm sm:text-base font-semibold leading-snug break-words">
                  <FormattedText text={f.expression} tone="dark" />
                </p>
                {f.notes && (
                  <p className="mt-2 text-xs text-slate-300">
                    <FormattedText text={f.notes} tone="dark" />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Full Step-by-Step Explanations (Sub-topic Sections) */}
      {(hasRichSections || notes.length > 0) && (
        <section id="tb-notes" className={sectionHighlightClass(activeSectionId, 'tb-notes')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-700 shrink-0" />
            Full explanation
            <ReadingNowBadge active={activeSectionId === 'tb-notes'} />
          </h2>

          {hasRichSections &&
            sections!.map((sec, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-3.5"
              >
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                  {sIdx + 1}. <FormattedText text={sec.heading} />
                </h3>
                {sec.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-base text-slate-700 leading-relaxed">
                    <FormattedText text={para} />
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {sec.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-base text-slate-700 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>
                          <FormattedText text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

          {!hasRichSections && notes.length > 0 && (
            <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
              {notes.map((paragraph, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="mt-1 font-mono text-xs font-semibold text-emerald-700 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <p className="text-base text-slate-700 leading-relaxed">
                    <FormattedText text={paragraph} />
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 5. Types / Classes */}
      {typesList && typesList.length > 0 && (
        <section id="tb-types" className={sectionHighlightClass(activeSectionId, 'tb-types')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Types &amp; classifications
            <ReadingNowBadge active={activeSectionId === 'tb-types'} />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {typesList.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-1.5"
              >
                <h3 className="text-base font-bold text-slate-900">
                  {idx + 1}. <FormattedText text={item.name} />
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  <FormattedText text={item.description} />
                </p>
                {item.example && (
                  <p className="text-sm text-emerald-800 font-medium pt-1">
                    Example: <FormattedText text={item.example} />
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Characteristics & Attributes */}
      {characteristics && characteristics.length > 0 && (
        <section id="tb-chars" className={sectionHighlightClass(activeSectionId, 'tb-chars')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-emerald-700 shrink-0" />
            Characteristics &amp; attributes
            <ReadingNowBadge active={activeSectionId === 'tb-chars'} />
          </h2>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
            <ul className="space-y-2.5">
              {characteristics.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-base text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1.5 shrink-0" />
                  <span>
                    <FormattedText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 7. Advantages & Disadvantages */}
      {showProsCons && (
        <section id="tb-proscons" className={sectionHighlightClass(activeSectionId, 'tb-proscons')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-700 shrink-0" />
            Advantages &amp; disadvantages
            <ReadingNowBadge active={activeSectionId === 'tb-proscons'} />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {advantages && advantages.length > 0 && (
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 space-y-3">
                <h3 className="text-base font-bold text-emerald-900 flex items-center gap-2">
                  <ThumbsUp className="w-4 h-4 shrink-0" />
                  Advantages / Benefits
                </h3>
                <ul className="space-y-2">
                  {advantages.map((adv, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-emerald-950 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-emerald-700 mt-1">
                        {idx + 1}.
                      </span>
                      <span>
                        <FormattedText text={adv} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {disadvantages && disadvantages.length > 0 && (
              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-5 space-y-3">
                <h3 className="text-base font-bold text-rose-900 flex items-center gap-2">
                  <ThumbsDown className="w-4 h-4 shrink-0" />
                  Disadvantages / Challenges
                </h3>
                <ul className="space-y-2">
                  {disadvantages.map((dis, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-rose-950 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-rose-700 mt-1">
                        {idx + 1}.
                      </span>
                      <span>
                        <FormattedText text={dis} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. Causes & Effects */}
      {showCauseEffect && (
        <section id="tb-causes" className={sectionHighlightClass(activeSectionId, 'tb-causes')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
            Causes &amp; effects
            <ReadingNowBadge active={activeSectionId === 'tb-causes'} />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {causes && causes.length > 0 && (
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-3">
                <h3 className="text-base font-bold text-amber-900">Causes / Reasons</h3>
                <ul className="space-y-2">
                  {causes.map((c, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-amber-950 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-amber-700 mt-1">
                        {idx + 1}.
                      </span>
                      <span>
                        <FormattedText text={c} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {effects && effects.length > 0 && (
              <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-5 space-y-3">
                <h3 className="text-base font-bold text-sky-900">Effects / Results</h3>
                <ul className="space-y-2">
                  {effects.map((e, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-sky-950 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-sky-700 mt-1">
                        {idx + 1}.
                      </span>
                      <span>
                        <FormattedText text={e} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. Comparison / Reference Tables */}
      {((table && table.rows.length > 0) || (tables && tables.length > 0)) && (
        <section id="tb-table" className={sectionHighlightClass(activeSectionId, 'tb-table')}>
          {[...(table && table.rows.length > 0 ? [table] : []), ...(tables ?? [])]
            .filter((t) => t.rows.length > 0)
            .map((tbl, tIdx) => (
              <div key={tIdx} className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <TableIcon className="w-5 h-5 text-emerald-700 shrink-0" />
                  <FormattedText text={tbl.title} />
                  {tIdx === 0 && <ReadingNowBadge active={activeSectionId === 'tb-table'} />}
                </h2>
                <div className="rounded-2xl border border-slate-200 bg-white overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[520px]">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        {tbl.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-4 py-3 text-xs sm:text-sm font-bold border-r border-slate-700 last:border-r-0"
                          >
                            <FormattedText text={header} tone="dark" />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 text-sm text-slate-800 border-t border-r border-slate-200 last:border-r-0 align-top leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-slate-900' : ''
                              }`}
                            >
                              <FormattedText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
        </section>
      )}

      {/* 10. Diagram Guide */}
      {hasDiagram && diagram && (
        <section id="tb-diagram" className={sectionHighlightClass(activeSectionId, 'tb-diagram')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Diagram guide
            <ReadingNowBadge active={activeSectionId === 'tb-diagram'} />
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              <FormattedText text={diagram.title} />
            </h3>
            {diagram.ascii && (
              <pre className="rounded-xl bg-white border border-slate-200 p-4 font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed whitespace-pre">
                {diagram.ascii}
              </pre>
            )}
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <FormattedText text={diagram.description} />
            </p>
          </div>
        </section>
      )}

      {/* 11. Worked Examples */}
      {workedExamples.length > 0 && (
        <section id="tb-examples" className={sectionHighlightClass(activeSectionId, 'tb-examples')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            {examplesLabel}
            <ReadingNowBadge active={activeSectionId === 'tb-examples'} />
          </h2>
          <div className="space-y-4">
            {workedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Example {idx + 1}
                  </p>
                  <p className="mt-1 text-base font-semibold text-slate-900 leading-relaxed">
                    <FormattedText text={ex.problem} />
                  </p>
                </div>
                <ol className="space-y-2 border-t border-slate-100 pt-4">
                  {ex.steps.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                    >
                      <span className="font-mono text-xs font-semibold text-slate-500 mt-1 tabular-nums shrink-0">
                        Step {sIdx + 1}:
                      </span>
                      <span className="leading-relaxed">
                        <FormattedText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm sm:text-base font-bold text-emerald-900">
                  Answer: <FormattedText text={ex.answer} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 12. Moral & Life Lessons */}
      {moralLessons && moralLessons.length > 0 && (
        <section id="tb-moral" className={sectionHighlightClass(activeSectionId, 'tb-moral')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-700 shrink-0" />
            Moral &amp; life lessons
            <ReadingNowBadge active={activeSectionId === 'tb-moral'} />
          </h2>
          <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-5 sm:p-6 space-y-2.5">
            {moralLessons.map((lesson, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 text-base text-indigo-950 leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-indigo-700 mt-1.5 shrink-0">
                  {idx + 1}.
                </span>
                <p>
                  <FormattedText text={lesson} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 13. Key Points to Remember */}
      {keyPoints && keyPoints.length > 0 && (
        <section id="tb-key" className={sectionHighlightClass(activeSectionId, 'tb-key')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
            Key points to remember
            <ReadingNowBadge active={activeSectionId === 'tb-key'} />
          </h2>
          <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6 space-y-2.5">
            {keyPoints.map((kp, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed">
                <span className="font-mono text-xs font-bold text-emerald-400 mt-1 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-slate-100">
                  <FormattedText text={kp} tone="dark" />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 14. Summary */}
      {topicSummary && (
        <section id="tb-summary" className={sectionHighlightClass(activeSectionId, 'tb-summary')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Chapter summary
            <ReadingNowBadge active={activeSectionId === 'tb-summary'} />
          </h2>
          <div className="rounded-2xl bg-slate-50 border border-slate-300 p-5 sm:p-6 space-y-2">
            {topicSummary.split('\n\n').map((para, idx) => (
              <p key={idx} className="text-base text-slate-800 leading-relaxed">
                <FormattedText text={para} />
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 15. Practice Exercise / Questions */}
      {practiceQuestions.length > 0 && (
        <section id="tb-quiz" className={sectionHighlightClass(activeSectionId, 'tb-quiz')}>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Exercise &amp; revision questions ({practiceQuestions.length})
            <ReadingNowBadge active={activeSectionId === 'tb-quiz'} />
          </h2>
          <div className="space-y-3">
            {practiceQuestions.map((pq, idx) => {
              const isOpen = !!revealed[idx];
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <div className="p-4 sm:p-5">
                    <p className="text-xs font-semibold text-slate-500">
                      Question {idx + 1}
                    </p>
                    <p className="mt-1 text-base font-medium text-slate-900 leading-relaxed">
                      <FormattedText text={pq.question} />
                    </p>
                    {pq.options && pq.options.length > 0 && (
                      <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-700">
                        {pq.options.map((opt, optIdx) => (
                          <li
                            key={optIdx}
                            className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-1.5"
                          >
                            <span className="font-semibold text-slate-500 mr-1.5">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <FormattedText text={opt} />
                          </li>
                        ))}
                      </ul>
                    )}
                    <button
                      onClick={() => onToggleAnswer(idx)}
                      className="mt-3 min-h-[44px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                      {isOpen ? 'Hide answer' : 'Show answer'}
                    </button>
                  </div>
                  {isOpen && (
                    <div className="border-t border-emerald-100 bg-emerald-50 px-4 py-3.5 sm:px-5 space-y-1">
                      <p className="text-sm font-bold text-emerald-900">
                        Answer: <FormattedText text={pq.answer} />
                      </p>
                      {pq.explanation && (
                        <p className="text-sm text-emerald-800 leading-relaxed">
                          <FormattedText text={pq.explanation} />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
