import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_BIOGRAPHIES,
  BIOGRAPHY_FILTERS,
  calculateReadMinutes,
  getBiographyOfTheDay,
  type BiographyCategory,
} from '../data/biographies';
import {BiographyAvatar} from './BiographyAvatar';

interface BiographiesListViewProps {
  readBiographies: string[];
  onBack: () => void;
  onOpenBiography: (bioId: string) => void;
}

export const BiographiesListView: React.FC<BiographiesListViewProps> = ({
  readBiographies,
  onBack,
  onOpenBiography,
}) => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | BiographyCategory>('All');

  const bioOfTheDay = useMemo(() => getBiographyOfTheDay(), []);
  const bioOfTheDayMins = useMemo(
    () => calculateReadMinutes(bioOfTheDay),
    [bioOfTheDay]
  );

  const readSet = useMemo(() => new Set(readBiographies), [readBiographies]);

  const enrichedList = useMemo(
    () =>
      ALL_BIOGRAPHIES.map((bio) => ({
        bio,
        minsRead: calculateReadMinutes(bio),
      })),
    []
  );

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enrichedList.filter(({bio}) => {
      const matchesFilter =
        activeFilter === 'All' || bio.categories.includes(activeFilter);
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        bio.name.toLowerCase().includes(q) ||
        bio.title.toLowerCase().includes(q) ||
        bio.keyFacts.origin.toLowerCase().includes(q) ||
        bio.keyFacts.field.toLowerCase().includes(q) ||
        bio.categories.some((c) => c.toLowerCase().includes(q)) ||
        Boolean(bio.searchKeywords?.some((kw) => kw.toLowerCase().includes(q)))
      );
    });
  }, [activeFilter, enrichedList, search]);

  const readCount = useMemo(
    () => ALL_BIOGRAPHIES.filter((b) => readSet.has(b.id)).length,
    [readSet]
  );

  return (
    <div className="space-y-5 pb-10">
      {/* Top Bar: Back arrow + DAILY BIOGRAPHY */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-wide text-slate-900 uppercase truncate">
              DAILY BIOGRAPHY
            </h1>
            <p className="text-xs text-slate-500">
              {ALL_BIOGRAPHIES.length} inspiring stories · {readCount} read offline
            </p>
          </div>
        </div>
      </header>

      {/* Biography of the Day Card */}
      <button
        type="button"
        onClick={() => onOpenBiography(bioOfTheDay.id)}
        className="w-full text-left rounded-2xl bg-gradient-to-br from-emerald-700 via-teal-700 to-teal-800 text-white p-5 shadow-sm hover:shadow-md transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        <div className="flex items-center justify-between gap-2 text-emerald-100 text-xs font-semibold uppercase tracking-wider">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            Biography of the Day
          </span>
          <span>{bioOfTheDayMins} {bioOfTheDayMins === 1 ? 'min' : 'mins'} read</span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3.5">
          <div className="flex items-center gap-3.5 min-w-0">
            <BiographyAvatar
              name={bioOfTheDay.name}
              portraitUrl={bioOfTheDay.portraitUrl}
              size="md"
              variant="onDark"
              priority
            />
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                {bioOfTheDay.name}
              </h2>
              <p className="mt-1 text-sm text-emerald-50/90 line-clamp-2 leading-relaxed">
                {bioOfTheDay.intro}
              </p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            <ChevronRight className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
        </div>
      </button>

      {/* Search + Category Filters */}
      <section className="space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, field, or origin..."
            aria-label="Search biographies"
            className="w-full min-h-[46px] pl-10 pr-10 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="w-9 h-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter biographies"
        >
          {BIOGRAPHY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors ${
                  isActive
                    ? 'bg-teal-700 border-teal-700 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-800'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </section>

      {/* Clean White Biography List Rows */}
      <section aria-label="Biographies list" className="space-y-2">
        {filteredList.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-1">
            <p className="text-sm font-bold text-slate-900">
              No biographies found
            </p>
            <p className="text-xs text-slate-500">
              Try clearing your search or choosing another filter above.
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
            {filteredList.map(({bio, minsRead}, idx) => {
              const isRead = readSet.has(bio.id);
              return (
                <button
                  key={bio.id}
                  type="button"
                  onClick={() => onOpenBiography(bio.id)}
                  className="w-full px-4 py-3.5 bg-white hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 text-left min-h-[64px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <BiographyAvatar
                      name={bio.name}
                      portraitUrl={bio.portraitUrl}
                      size="sm"
                      variant="light"
                      priority={idx < 12}
                    />
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-bold text-slate-900 truncate">
                        {bio.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                        <span>
                          {minsRead} {minsRead === 1 ? 'min' : 'mins'} read
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-0.5 text-emerald-700 font-medium">
                            · <CheckCircle2 className="w-3.5 h-3.5 inline" aria-hidden="true" /> Read
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
