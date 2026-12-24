import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  BookA,
  CheckCircle2,
  Loader2,
  Search,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  fetchOnlineDictionaryWord,
  findOfflineEntry,
  getAllOfflineEntries,
  getWordSuggestions,
  loadCachedDictionary,
  normalizeQuery,
} from '../data/dictionary';
import type {DictionaryEntry} from '../types';

interface DictionaryViewProps {
  isOnline: boolean;
  onWordSaved?: (word: string) => void;
}

const FEATURED_WORDS = [
  'Element',
  'Atom',
  'Photosynthesis',
  'Force',
  'Acid',
  'Molecule',
  'Velocity',
  'Democracy',
  'Algebra',
  'Ecosystem',
];

export const DictionaryView: React.FC<DictionaryViewProps> = ({isOnline, onWordSaved}) => {
  const [query, setQuery] = useState('');
  const [cachedEntries, setCachedEntries] = useState<DictionaryEntry[]>([]);
  const [isLoadingDict, setIsLoadingDict] = useState(true);
  const [activeEntry, setActiveEntry] = useState<DictionaryEntry | null>(null);
  const [searchedTerm, setSearchedTerm] = useState('');
  const [isFetchingOnline, setIsFetchingOnline] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [offlineMissMessage, setOfflineMissMessage] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const loadDictionary = useCallback(() => {
    setIsLoadingDict(true);
    const result = loadCachedDictionary();
    setCachedEntries(result.entries);
    setIsLoadingDict(false);
  }, []);

  useEffect(() => {
    loadDictionary();
  }, [loadDictionary]);

  const allEntries = useMemo(
    () => getAllOfflineEntries(cachedEntries),
    [cachedEntries]
  );

  const suggestions = useMemo(
    () => getWordSuggestions(query, allEntries, 10),
    [query, allEntries]
  );

  const runSearch = useCallback(
    async (rawInput: string) => {
      const cleaned = normalizeQuery(rawInput);
      setShowSuggestions(false);
      if (!cleaned) {
        setActiveEntry(null);
        setSearchedTerm('');
        setNotFound(false);
        setOfflineMissMessage(null);
        return;
      }

      setSearchedTerm(rawInput.trim());
      setNotFound(false);
      setOfflineMissMessage(null);

      // 1. Check offline dictionary first (case-insensitive & trimmed)
      const localMatch = findOfflineEntry(cleaned, allEntries);
      if (localMatch) {
        setActiveEntry(localMatch);
        return;
      }

      // 2. If not found offline and internet is off, guide user cleanly
      if (!isOnline) {
        setActiveEntry(null);
        setOfflineMissMessage(
          `No offline entry for "${rawInput.trim()}" yet. Connect to the internet to look it up and save it offline for next time.`
        );
        return;
      }

      // 3. Fetch from free dictionary API and cache offline
      setActiveEntry(null);
      setIsFetchingOnline(true);
      const {entry, networkError} = await fetchOnlineDictionaryWord(cleaned);
      setIsFetchingOnline(false);

      if (entry) {
        setCachedEntries((prev) => {
          const filtered = prev.filter((e) => normalizeQuery(e.word) !== normalizeQuery(entry.word));
          return [entry, ...filtered];
        });
        setActiveEntry(entry);
        onWordSaved?.(entry.word);
        return;
      }

      if (networkError) {
        setOfflineMissMessage(
          `Could not reach the online dictionary right now for "${rawInput.trim()}". Please check your connection and try again.`
        );
        return;
      }

      // Only show "No word found" after checking BOTH offline list and internet API
      setNotFound(true);
    },
    [allEntries, isOnline, onWordSaved]
  );

  const handleSelectSuggestion = (entry: DictionaryEntry) => {
    setQuery(entry.word);
    setShowSuggestions(false);
    setSearchedTerm(entry.word);
    setActiveEntry(entry);
    setNotFound(false);
    setOfflineMissMessage(null);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Dictionary</h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1 tabular-nums">
          {isLoadingDict
            ? 'Loading dictionary...'
            : `${allEntries.length} offline WAEC/JAMB & saved words ready anytime · searches online automatically for extra words.`}
        </p>
      </div>

      {/* Big Search Box at Top */}
      <div className="relative">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runSearch(query);
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
                if (!e.target.value.trim()) {
                  setActiveEntry(null);
                  setSearchedTerm('');
                  setNotFound(false);
                  setOfflineMissMessage(null);
                }
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Type a word (e.g. Element, Photosynthesis, Acid)..."
              aria-label="Search dictionary word"
              className="w-full min-h-[56px] pl-12 pr-12 rounded-2xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 text-base focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveEntry(null);
                  setSearchedTerm('');
                  setNotFound(false);
                  setOfflineMissMessage(null);
                  setShowSuggestions(false);
                }}
                aria-label="Clear word search"
                className="min-h-[44px] min-w-[44px] absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="min-h-[56px] px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" />
            Look up
          </button>
        </form>

        {/* Live Suggestions Dropdown (up to 10 partial matches) */}
        {showSuggestions && query.trim().length > 0 && suggestions.length > 0 && (
          <div
            role="listbox"
            aria-label="Word suggestions"
            className="mt-2 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden divide-y divide-slate-100"
          >
            {suggestions.map((entry) => (
              <button
                key={entry.word}
                type="button"
                role="option"
                onClick={() => handleSelectSuggestion(entry)}
                className="w-full min-h-[48px] px-4 py-2.5 text-left hover:bg-emerald-50 transition-colors flex items-center justify-between gap-3"
              >
                <span className="font-semibold text-slate-900 capitalize">{entry.word}</span>
                <span className="text-xs text-slate-500">
                  {entry.partOfSpeech}
                  {entry.category ? ` · ${entry.category}` : ''}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading Dictionary State */}
      {isLoadingDict && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 flex items-center justify-center gap-3 text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-700" />
          <span className="font-medium">Loading dictionary...</span>
        </div>
      )}

      {/* Fetching Online State */}
      {isFetchingOnline && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 flex items-center justify-center gap-3 text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-700" />
          <span className="font-medium">Searching online dictionary for "{searchedTerm}"...</span>
        </div>
      )}

      {/* Active Result Card */}
      {!isLoadingDict && !isFetchingOnline && activeEntry && (
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 capitalize tracking-tight">
                {activeEntry.word}
              </h2>
              <p className="mt-1 text-sm font-medium text-emerald-800">
                {activeEntry.partOfSpeech}
                {activeEntry.category ? ` · ${activeEntry.category}` : ''}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              {activeEntry.source === 'online-cached'
                ? 'Saved offline from web'
                : 'Saved offline'}
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-slate-500">Meaning</h3>
            <p className="text-base sm:text-lg text-slate-900 leading-relaxed">
              {activeEntry.meaning}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 sm:p-5 space-y-1">
            <h3 className="text-xs font-semibold text-slate-500">Example sentence</h3>
            <p className="text-sm sm:text-base text-slate-700 italic leading-relaxed">
              "{activeEntry.example}"
            </p>
          </div>
        </section>
      )}

      {/* Offline / Network Miss */}
      {!isFetchingOnline && offlineMissMessage && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3 text-amber-950 text-sm">
          <WifiOff className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
          <p className="leading-relaxed">{offlineMissMessage}</p>
        </div>
      )}

      {/* Not Found State (only after checking both offline and online) */}
      {!isLoadingDict && !isFetchingOnline && notFound && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <BookA className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900">
            No word found for "{searchedTerm}"
          </h2>
          <p className="text-sm text-slate-600">
            We checked both your offline dictionary and the online dictionary. Check the spelling and try again.
          </p>
        </div>
      )}

      {/* Quick Browse Words */}
      {!activeEntry && !isFetchingOnline && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">Popular WAEC & JAMB words</h2>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-700" /> : <WifiOff className="w-3.5 h-3.5 text-amber-700" />}
              {isOnline ? 'Online lookup ready' : 'Offline mode'}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {FEATURED_WORDS.map((word) => (
              <button
                key={word}
                onClick={() => {
                  setQuery(word);
                  void runSearch(word);
                }}
                className="min-h-[48px] px-3 rounded-xl border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50 text-slate-800 font-semibold text-sm transition-colors"
              >
                {word}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
