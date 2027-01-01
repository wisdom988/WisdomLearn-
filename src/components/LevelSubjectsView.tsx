import React, {useMemo, useState} from 'react';
import {ArrowLeft, ChevronRight, CircleHelp, Search, X} from 'lucide-react';
import {getTopicsFor} from '../data/curriculum';
import {getExtraSubjectsForLevel, getExtraTopicsForSubject} from '../data/extraLevels';
import {getLevelMeta} from '../data/levels';
import {
  getCatalogSubjectById,
  type SubjectCategory,
} from '../data/subjectCatalog';
import {getClassMeta, SUBJECTS} from '../data/subjects';
import type {ClassLevel, LearningLevelId, ProgressState, SubjectId} from '../types';
import {getBestQuizRecord, getExtraQuizRecord} from '../utils/storage';
import {ExtraSubjectIcon, LevelIcon} from './LevelIcon';
import {SubjectIcon} from './SubjectIcon';

interface LevelSubjectsViewProps {
  levelId: LearningLevelId;
  progress: ProgressState;
  onBack: () => void;
  onSelectClass: (cls: ClassLevel) => void;
  onOpenCoreSubject: (cls: ClassLevel, subject: SubjectId, fromLevel: LearningLevelId) => void;
  onOpenCoreQuiz: (cls: ClassLevel) => void;
  onOpenExtraSubject: (levelId: LearningLevelId, subjectId: string) => void;
  onOpenExtraQuiz: (levelId: LearningLevelId, subjectId: string) => void;
}

const CATEGORY_ORDER: SubjectCategory[] = [
  'Core',
  'Science',
  'Arts & Languages',
  'Commercial',
  'Vocational & Tech',
];

function getCoreSubjectCategory(subjectId: SubjectId): SubjectCategory {
  if (subjectId === 'mathematics' || subjectId === 'english') return 'Core';
  return 'Science';
}

export const LevelSubjectsView: React.FC<LevelSubjectsViewProps> = ({
  levelId,
  progress,
  onBack,
  onSelectClass,
  onOpenCoreSubject,
  onOpenCoreQuiz,
  onOpenExtraSubject,
  onOpenExtraQuiz,
}) => {
  const level = getLevelMeta(levelId);
  const availableClasses = level.availableClasses ?? [];
  const defaultCls: ClassLevel =
    progress.selectedClass && availableClasses.includes(progress.selectedClass)
      ? progress.selectedClass
      : level.defaultClass ?? 'SS1';

  const [chosenClass, setChosenClass] = useState<ClassLevel>(defaultCls);
  const [subjectQuery, setSubjectQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | SubjectCategory>('ALL');

  const activeClass: ClassLevel = availableClasses.includes(chosenClass)
    ? chosenClass
    : level.defaultClass ?? 'SS1';

  const classMeta = getClassMeta(activeClass);
  const allExtraSubjects = useMemo(() => getExtraSubjectsForLevel(levelId), [levelId]);

  const showCoreSubjects = level.mode === 'core-classes';
  const coreClass: ClassLevel = activeClass;

  const coreSubjectsForLevel = useMemo(() => {
    if (!showCoreSubjects) return [];
    return SUBJECTS.map((s) => ({
      ...s,
      category: getCoreSubjectCategory(s.id),
    }));
  }, [showCoreSubjects]);

  const totalSubjectCount = coreSubjectsForLevel.length + allExtraSubjects.length;

  const availableCategories = useMemo(() => {
    const present = new Set<SubjectCategory>();
    coreSubjectsForLevel.forEach((s) => present.add(s.category));
    allExtraSubjects.forEach((s) => {
      const cat = getCatalogSubjectById(s.id)?.category;
      if (cat) present.add(cat);
    });
    return CATEGORY_ORDER.filter((c) => present.has(c));
  }, [coreSubjectsForLevel, allExtraSubjects]);

  const normalizedQuery = subjectQuery.trim().toLowerCase();

  const filteredCore = useMemo(
    () =>
      coreSubjectsForLevel.filter((s) => {
        const matchCat = categoryFilter === 'ALL' || s.category === categoryFilter;
        const matchQ =
          !normalizedQuery ||
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.description.toLowerCase().includes(normalizedQuery);
        return matchCat && matchQ;
      }),
    [coreSubjectsForLevel, categoryFilter, normalizedQuery]
  );

  const filteredExtra = useMemo(
    () =>
      allExtraSubjects.filter((s) => {
        const cat = getCatalogSubjectById(s.id)?.category;
        const matchCat =
          categoryFilter === 'ALL' || (cat ? cat === categoryFilter : false);
        const matchQ =
          !normalizedQuery ||
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.description.toLowerCase().includes(normalizedQuery);
        return matchCat && matchQ;
      }),
    [allExtraSubjects, categoryFilter, normalizedQuery]
  );

  const handlePickClass = (cls: ClassLevel) => {
    setChosenClass(cls);
    onSelectClass(cls);
  };

  return (
    <div className="space-y-6 pb-8">
      <button
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all levels
      </button>

      {/* Level Banner */}
      <section className={`rounded-3xl p-6 sm:p-8 shadow-sm ${level.bannerClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <LevelIcon iconKey={level.iconKey} className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                {level.title}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
                {level.description}
              </p>
              <p className="mt-2 text-xs sm:text-sm font-semibold text-white/95 tabular-nums">
                {totalSubjectCount} subjects · Complete textbook notes & offline quizzes
              </p>
            </div>
          </div>

          {level.mode === 'core-classes' && (
            <button
              onClick={() => onOpenCoreQuiz(activeClass)}
              className="min-h-[48px] px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <CircleHelp className="w-5 h-5" />
              Take {classMeta.label} Quiz
            </button>
          )}
        </div>
      </section>

      {/* Class Picker for Core Levels */}
      {level.mode === 'core-classes' && availableClasses.length > 1 && (
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-700">Choose your class</h2>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {availableClasses.map((cls) => {
              const meta = getClassMeta(cls);
              const isSelected = cls === activeClass;
              return (
                <button
                  key={cls}
                  onClick={() => handlePickClass(cls)}
                  className={`min-h-[44px] px-4 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Search & Category Filters for Levels with Many Subjects */}
      {totalSubjectCount > 6 && (
        <section className="space-y-3">
          <div className="relative">
            <Search
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={subjectQuery}
              onChange={(e) => setSubjectQuery(e.target.value)}
              placeholder={`Search ${totalSubjectCount} subjects in ${level.title}...`}
              aria-label={`Search subjects in ${level.title}`}
              className="w-full min-h-[48px] pl-12 pr-11 rounded-2xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
            {subjectQuery && (
              <button
                onClick={() => setSubjectQuery('')}
                aria-label="Clear subject search"
                className="min-h-[40px] min-w-[40px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {availableCategories.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                onClick={() => setCategoryFilter('ALL')}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  categoryFilter === 'ALL'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                All ({totalSubjectCount})
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    categoryFilter === cat
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Results Empty State */}
      {filteredCore.length === 0 && filteredExtra.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="font-bold text-slate-900">No subjects match "{subjectQuery}"</p>
          <button
            onClick={() => {
              setSubjectQuery('');
              setCategoryFilter('ALL');
            }}
            className="min-h-[40px] px-4 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Show all subjects
          </button>
        </div>
      )}

      {/* Core Subjects (Preserved Physics, Chemistry, Biology, Maths, English, Basic Science) */}
      {filteredCore.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {`${classMeta.label} core subjects`}
            </h2>
            <span className="text-xs text-slate-500 tabular-nums shrink-0">
              {filteredCore.length} shown
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCore.map((subject) => {
              const topics = getTopicsFor(coreClass, subject.id);
              const doneCount = topics.filter((t) =>
                progress.completedLessons.includes(t.id)
              ).length;
              const pct = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;
              const quizRecord = getBestQuizRecord(progress.quizRecords, coreClass, subject.id);

              return (
                <button
                  key={subject.id}
                  onClick={() => onOpenCoreSubject(coreClass, subject.id, levelId)}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-150 shadow-xs hover:shadow-md flex flex-col justify-between min-h-[168px] ${subject.cardBg}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${subject.iconBg} ${subject.iconColor}`}
                      >
                        <SubjectIcon subject={subject.id} className="w-6 h-6" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-700 transition-transform" />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900">{subject.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {coreClass} · {topics.length} {topics.length === 1 ? 'topic' : 'topics'} · {subject.category}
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
      )}

      {/* Full Nigerian School Subjects & Trades Grid */}
      {filteredExtra.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {showCoreSubjects ? `More ${level.title} subjects` : `${level.title} subjects`}
            </h2>
            <span className="text-xs text-slate-500 tabular-nums shrink-0">
              {filteredExtra.length} {filteredExtra.length === 1 ? 'subject' : 'subjects'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredExtra.map((subject) => {
              const topics = getExtraTopicsForSubject(subject.id);
              const doneCount = topics.filter((t) =>
                progress.completedLessons.includes(t.id)
              ).length;
              const pct = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;
              const quizRecord = getExtraQuizRecord(progress.quizRecords, levelId, subject.id);
              const categoryLabel = getCatalogSubjectById(subject.id)?.category;

              return (
                <div
                  key={subject.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-4"
                >
                  <button
                    onClick={() => onOpenExtraSubject(levelId, subject.id)}
                    className="group text-left w-full"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${subject.iconBg} ${subject.iconColor}`}
                      >
                        <ExtraSubjectIcon iconName={subject.iconName} className="w-6 h-6" />
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-700 transition-transform" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 leading-snug">
                      {subject.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 tabular-nums">
                      {topics.length} {topics.length === 1 ? 'chapter' : 'chapters'}
                      {categoryLabel ? ` · ${categoryLabel}` : ''} · Offline
                    </p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {subject.description}
                    </p>
                  </button>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div>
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

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onOpenExtraSubject(levelId, subject.id)}
                        className="min-h-[44px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        Open notes
                      </button>
                      <button
                        onClick={() => onOpenExtraQuiz(levelId, subject.id)}
                        className={`min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${subject.buttonBg}`}
                      >
                        <CircleHelp className="w-4 h-4 shrink-0" />
                        Take quiz
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
