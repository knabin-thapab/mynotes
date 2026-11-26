import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOverlay } from '@/app/history';
import { searchContent, GroupedSearchResults } from '@/core/search';
import { Search, X, BookOpen, Bookmark, ChevronRight, Loader2 } from 'lucide-react';
import { MathText } from './Rich';

export const SearchSheet: React.FC = () => {
  const { activeOverlay, closeOverlay } = useOverlay();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GroupedSearchResults[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isOpen = activeOverlay === 'search';

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      const res = await searchContent(query);
      setResults(res);
      setLoading(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    closeOverlay();
    navigate(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search all subjects"
      className="fixed inset-0 z-50 flex flex-col bg-slate-50 dark:bg-slate-950 pt-safe"
    >
      {/* Search Header */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
        <div className="relative flex flex-1 items-center">
          <Search className="absolute left-3 h-5 w-5 text-slate-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, questions, topics, chapters..."
            aria-label="Search textbook content"
            className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={closeOverlay}
          aria-label="Close search"
          className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
      </div>

      {/* Results Body */}
      <div className="flex-1 overflow-y-auto p-4 overscroll-contain">
        {loading && (
          <div className="flex items-center justify-center py-12 text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin mr-2" />
            <span>Searching curriculum...</span>
          </div>
        )}

        {!loading && query && results.length === 0 && (
          <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            <p className="text-base font-semibold">No results found for &ldquo;{query}&rdquo;</p>
            <p className="text-xs mt-1">Try keywords like &ldquo;Fourier&rdquo;, &ldquo;pointer&rdquo;, &ldquo;Thevenin&rdquo;, or &ldquo;Carnot&rdquo;.</p>
          </div>
        )}

        {!loading && !query && (
          <div className="space-y-4 max-w-md mx-auto pt-4 text-center">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Quick Search Tips
              </span>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                <li>• Search any formula name (e.g. &ldquo;Euler&rdquo;, &ldquo;BJT load line&rdquo;)</li>
                <li>• Search exam concepts (e.g. &ldquo;Verified Past&rdquo;, &ldquo;pointer array&rdquo;)</li>
                <li>• Jump directly to any Chapter or Topic</li>
              </ul>
            </div>
          </div>
        )}

        {!loading && results.map((grp) => (
          <div key={grp.subjectId} className="mb-6">
            <div className="flex items-center gap-2 mb-2 px-1">
              <span className="rounded bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 text-xs font-bold">
                {grp.subjectCode}
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {grp.subjectTitle}
              </h4>
            </div>

            <div className="space-y-2">
              {grp.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.url)}
                  className="flex w-full items-start justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 text-left shadow-sm hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-semibold text-slate-400 uppercase">
                        {item.subtitle}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                      <MathText text={item.title} />
                    </div>
                    {item.snippet && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        <MathText text={item.snippet} />
                      </p>
                    )}
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 shrink-0 mt-2" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
