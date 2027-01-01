import React, {useMemo, useState} from 'react';
import {
  ArrowRight,
  Bot,
  ChevronRight,
  CircleHelp,
  NotebookPen,
  Search,
  WifiOff,
  X,
} from 'lucide-react';
import {
  calculateReadMinutes,
  getBiographyOfTheDay,
  TOTAL_BIOGRAPHIES,
} from '../data/biographies';
import {getTopicById, searchTopics} from '../data/curriculum';
import {getExtraSubjectById, getExtraTopicById, searchExtraTopics} from '../data/extraLevels';
import {getLevelMeta, LEARNING_LEVELS} from '../data/levels';
import {getSubjectMeta} from '../data/subjects';
import type {LearningLevelId, ProgressState} from '../types';
import {LevelIcon} from './LevelIcon';

interface HomeViewProps {
  progress: ProgressState;
  isOnline: boolean;
  onOpenLevel: (levelId: LearningLevelId) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenExtraTopic: (topicId: string) => void;
  onOpenQuiz: () => void;
  onOpenTutor: (prefill?: string) => void;
  onOpenBiographies: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  isOnline,
  onOpenLevel,
  onOpenTopic,
  onOpenExtraTopic,
  onOpenQuiz,
  onOpenTutor,
  onOpenBiographies,
}) => {
  const [query, setQuery] = useState('');
  const trimmed = query.trim();
  const bioOfTheDay = useMemo(() => getBiographyOfTheDay(), []);
  const bioMins = useMemo(() => calculateReadMinutes(bioOfTheDay), [bioOfTheDay]);

  const matchingLevels = useMemo(() => {
    if (!trimmed) return [];
    const q = trimmed.toLowerCase();
    return LEARNING_LEVELS.filter(
      (lvl) =>
        lvl.title.toLowerCase().includes(q) ||
        lvl.subtitle.toLowerCase().includes(q) ||
        lvl.description.toLowerCase().includes(q)
    );
  }, [trimmed]);

  const matchingCoreTopics = useMemo(() => {
    if (!trimmed) return [];
    return searchTopics(trimmed).slice(0, 8);
  }, [trimmed]);

  const matchingExtraTopics = useMemo(() => {
    if (!trimmed) return [];
    return searchExtraTopics(trimmed).slice(0, 6);
  }, [trimmed]);

  const totalMatches =
    matchingLevels.length + matchingCoreTopics.length + matchingExtraTopics.length;

  const recentCoreLessons = progress.recentTopics
    .map((id) => {
      const core = getTopicById(id);
      if (core) return {kind: 'core' as const, topic: core};
      const extra = getExtraTopicById(id);
      if (extra) return {kind: 'extra' as const, topic: extra};
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <div className="space-y-6 pb-8">
      {/* Top Search Section */}
      <section className="space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-[#0025D5] shrink-0 shadow-sm">
            <img
              src="/assets/aistudio/WisdomLearn_app_icon_512px_ed7ae686.png"
              alt="WisdomLearn official icon"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              What do you want to learn today?
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Search any topic or tap a level below. Notes and quizzes work offline.
            </p>
          </div>
        </div>

        <div className="relative">
          <Search
            className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Physics, Maths, Biology, Chemistry, JSS, SSS, BECE, JAMB..."
            aria-label="Search levels, subjects, and topics"
            className="w-full min-h-[54px] pl-12 pr-12 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 text-base shadow-xs focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="min-h-[44px] min-w-[44px] absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {!isOnline && (
          <div className="flex items-center gap-2 text-xs font-medium text-amber-800">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>You are offline. All saved lessons, notes, and quizzes still work.</span>
          </div>
        )}

        {/* Instant Inline Search Results */}
        {trimmed && (
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {totalMatches === 0 ? (
              <div className="p-6 text-center space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  No results found for "{trimmed}"
                </p>
                <p className="text-xs text-slate-600">
                  Try another word like "force", "cell", "algebra", "osmosis", or "fractions".
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {matchingLevels.map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => onOpenLevel(lvl.id)}
                    className="w-full px-4 py-3.5 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 min-h-[56px]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${lvl.bannerClass}`}
                      >
                        <LevelIcon iconKey={lvl.iconKey} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{lvl.title}</p>
                        <p className="text-xs text-slate-500 truncate">Level · {lvl.subtitle}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}

                {matchingCoreTopics.map((topic) => {
                  const sMeta = getSubjectMeta(topic.subject);
                  return (
                    <button
                      key={topic.id}
                      onClick={() => onOpenTopic(topic.id)}
                      className="w-full px-4 py-3.5 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 min-h-[56px]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">
                          {topic.classLevel} · {sMeta.name} · {topic.term}
                        </p>
                        <p className="text-sm font-bold text-slate-900 truncate">{topic.title}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}

                {matchingExtraTopics.map((topic) => {
                  const lvl = getLevelMeta(topic.levelId);
                  const subj = getExtraSubjectById(topic.subjectId);
                  return (
                    <button
                      key={topic.id}
                      onClick={() => onOpenExtraTopic(topic.id)}
                      className="w-full px-4 py-3.5 text-left hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 min-h-[56px]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">
                          {lvl.title} · {subj?.name ?? 'Lesson'}
                        </p>
                        <p className="text-sm font-bold text-slate-900 truncate">{topic.title}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Big Colorful Level Boxes */}
      <section aria-labelledby="levels-heading" className="space-y-3.5">
        <h2 id="levels-heading" className="text-lg sm:text-xl font-bold text-slate-900">
          Choose your level
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {LEARNING_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => onOpenLevel(lvl.id)}
              className={`group rounded-2xl p-4 sm:p-5 text-left shadow-sm transition-all duration-150 active:scale-[0.98] flex flex-col justify-between min-h-[124px] sm:min-h-[138px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${lvl.boxClass}`}
            >
              <div className="w-full flex items-start justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <LevelIcon iconKey={lvl.iconKey} className="w-6 h-6 text-white" />
                </div>
                <ChevronRight
                  className="w-5 h-5 text-white/80 group-hover:translate-x-0.5 transition-transform shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4">
                <span className="block text-lg sm:text-xl font-extrabold tracking-tight leading-tight">
                  {lvl.title}
                </span>
                <span className="block text-xs sm:text-sm text-white/90 mt-1 leading-snug">
                  {lvl.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Study Actions */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          onClick={onOpenQuiz}
          className="min-h-[56px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3.5 font-bold text-sm sm:text-base flex items-center justify-between gap-3 transition-colors"
        >
          <span className="inline-flex items-center gap-2.5">
            <CircleHelp className="w-5 h-5 shrink-0" />
            Take an offline quiz
          </span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>

        <button
          onClick={() => onOpenTutor()}
          className="min-h-[56px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-3.5 font-bold text-sm sm:text-base flex items-center justify-between gap-3 transition-colors"
        >
          <span className="inline-flex items-center gap-2.5">
            <Bot className="w-5 h-5 shrink-0" />
            Ask AI Tutor a question
          </span>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>
      </section>

      {/* Daily Biography Entry Card */}
      <section>
        <button
          type="button"
          onClick={onOpenBiographies}
          className="w-full rounded-2xl border border-teal-200 bg-gradient-to-r from-emerald-50 via-teal-50 to-white hover:border-teal-400 p-4 sm:p-5 text-left transition-all flex items-center justify-between gap-4 shadow-xs"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
              <NotebookPen className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
                Daily Biography · {TOTAL_BIOGRAPHIES} offline stories
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 truncate mt-0.5">
                Today: {bioOfTheDay.name}
              </p>
              <p className="text-xs text-slate-600 truncate">
                {bioMins} {bioMins === 1 ? 'min' : 'mins'} read · Nigeria &amp; Africa leaders, educators &amp; pioneers
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Continue Reading (Recent Lessons) */}
      {recentCoreLessons.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Continue reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recentCoreLessons.map((item) => {
              if (item.kind === 'core') {
                const {topic} = item;
                const sMeta = getSubjectMeta(topic.subject);
                const isDone = progress.completedLessons.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => onOpenTopic(topic.id)}
                    className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 p-4 text-left transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        {topic.classLevel} · {sMeta.shortName} · {topic.term}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                        {topic.title}
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-700">
                        {isDone ? 'Completed' : `${topic.readMinutes} min read`}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                );
              }

              const {topic} = item;
              const lvl = getLevelMeta(topic.levelId);
              const subj = getExtraSubjectById(topic.subjectId);
              const isDone = progress.completedLessons.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  onClick={() => onOpenExtraTopic(topic.id)}
                  className="rounded-xl border border-slate-200 bg-white hover:border-slate-300 p-4 text-left transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">
                      {lvl.title} · {subj?.shortName ?? 'Lesson'}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                      {topic.title}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-700">
                      {isDone ? 'Completed' : `${topic.readMinutes} min read`}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
