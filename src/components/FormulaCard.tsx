import React, { useState } from 'react';
import { UnifiedFormula } from '@/core/types';
import { MathFormula, MathText } from './Rich';
import { Copy, Check, Bookmark, BookmarkCheck } from 'lucide-react';
import { isFormulaBookmarked, toggleFormulaBookmark } from '@/core/storage';

interface FormulaCardProps {
  formula: UnifiedFormula;
  accentColor?: string;
}

export const FormulaCard: React.FC<FormulaCardProps> = ({ formula }) => {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(() => isFormulaBookmarked(formula.id));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formula.latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleToggleBookmark = () => {
    const next = toggleFormulaBookmark(formula);
    setBookmarked(next);
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          {formula.chapterTitle && (
            <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
              {formula.chapterTitle}
            </span>
          )}
          <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
            {formula.name}
          </h4>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark formula'}
            className="p-1.5 rounded-lg text-slate-600 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {bookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-amber-500 fill-amber-500" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy LaTeX formula"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>LaTeX</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* LaTeX formula box */}
      <div className="my-3 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/90 dark:bg-slate-950/70 p-3 text-center">
        <MathFormula latex={formula.latex} displayMode />
      </div>

      {/* Symbols */}
      {formula.symbols && (
        <div className="mb-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-slate-700 dark:text-slate-200">Symbols: </span>
          {Array.isArray(formula.symbols) ? (
            <span>
              {formula.symbols.map((s, idx) => (
                <span key={idx} className="mr-2">
                  <span className="font-mono font-semibold">{s.symbol}</span>: {s.meaning}
                  {s.unit ? ` (${s.unit})` : ''}
                  {formula.symbols && Array.isArray(formula.symbols) && idx < formula.symbols.length - 1 ? '; ' : ''}
                </span>
              ))}
            </span>
          ) : (
            <MathText text={String(formula.symbols)} />
          )}
        </div>
      )}

      {/* When to apply / Exam cue */}
      {formula.whenToUse && (
        <div className="text-xs text-slate-600 dark:text-slate-300 mb-1">
          <span className="font-semibold text-slate-700 dark:text-slate-200">When to use: </span>
          <MathText text={formula.whenToUse} />
        </div>
      )}

      {formula.examCue && (
        <div className="mt-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 p-2 text-xs text-amber-800 dark:text-amber-200 border border-amber-100 dark:border-amber-900/40">
          <span className="font-bold">Exam Cue: </span>
          <MathText text={formula.examCue} />
        </div>
      )}

      {formula.miniExample && (
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 italic">
          <MathText text={`Example: ${formula.miniExample}`} />
        </div>
      )}
    </div>
  );
};
