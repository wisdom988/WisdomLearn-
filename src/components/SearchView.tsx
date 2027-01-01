import React, {useMemo, useState} from 'react';
import {CheckCircle2, ChevronRight, Search, X} from 'lucide-react';
import {searchTopics} from '../data/curriculum';
import {getExtraSubjectById, searchExtraTopics} from '../data/extraLevels';
import {getLevelMeta} from '../data/levels';
import {CLASSES, getSubjectMeta, SUBJECTS} from '../data/subjects';
import type {ClassLevel, SubjectId} from '../types';
import {SubjectIcon} from './SubjectIcon';

interface SearchViewProps {
  completedLessons: string[];
  onOpenTopic: (topicId: string) => void;
  onOpenExtraTopic?: (topicId: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  completedLessons,
  onOpenTopic,
  onOpenExtraTopic,
}) => {
  const [query, setQuery] = useState('');
  const [classFilter, setClassFilter] = useState<ClassLevel | 'ALL'>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'ALL'>('ALL');

  const results = useMemo(
    () => searchTopics(query, classFilter, subjectFilter),
    [query, classFilter, subjectFilter]
  );

  const extraResults = useMemo(() => {
    if (!query.trim() || classFilter !== 'ALL' || subjectFilter !== 'ALL') return [];
    return searchExtraTopics(query);
  }, [query, classFilter, subjectFilter]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Search topics</h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          Find any definition, formula, or WAEC topic instantly — works offline.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. logarithms, osmosis, Ohm's law, titration..."
          className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-base focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="min-h-[44px] min-w-[44px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setClassFilter('ALL')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              classFilter === 'ALL' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            All classes
          </button>
          {CLASSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setClassFilter(c.id)}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                classFilter === c.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setSubjectFilter('ALL')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              subjectFilter === 'ALL' ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            All subjects
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSubjectFilter(s.id)}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                subjectFilter === s.id ? 'bg-emerald-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {s.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-slate-600 tabular-nums">
        Showing{' '}
        <span className="font-semibold text-slate-900">
          {results.length + extraResults.length}
        </span>{' '}
        {results.length + extraResults.length === 1 ? 'topic' : 'topics'}
        {query ? ` matching "${query}"` : ''}
      </p>

      {/* Extra Level Results */}
      {extraResults.length > 0 && onOpenExtraTopic && (
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-slate-700">Other levels</h2>
          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
            {extraResults.map((topic) => {
              const lvl = getLevelMeta(topic.levelId);
              const subj = getExtraSubjectById(topic.subjectId);
              const done = completedLessons.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => onOpenExtraTopic(topic.id)}
                  className="w-full p-4 sm:p-5 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {lvl.title} · {subj?.name ?? 'Lesson'}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 truncate">{topic.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-1 mt-0.5">{topic.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {done && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                    <ChevronRight className="w-5 h-5 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Results List */}
      {results.length === 0 && extraResults.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-900">No matching topics found</p>
          <p className="text-sm text-slate-600">Try a simpler keyword like "forces", "cell", or "indices".</p>
        </div>
      ) : results.length > 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
          {results.slice(0, 40).map((topic) => {
            const sMeta = getSubjectMeta(topic.subject);
            const done = completedLessons.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => onOpenTopic(topic.id)}
                className="w-full p-4 sm:p-5 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 min-h-[72px]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${sMeta.iconBg} ${sMeta.iconColor}`}>
                    <SubjectIcon subject={topic.subject} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {topic.classLevel} · {sMeta.name} · {topic.term}
                    </p>
                    <h3 className="text-base font-bold text-slate-900 truncate">{topic.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-1 mt-0.5">{topic.summary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {done && <CheckCircle2 className="w-5 h-5 text-emerald-700" />}
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};
