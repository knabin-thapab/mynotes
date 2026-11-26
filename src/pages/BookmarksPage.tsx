import React, { useState, useEffect } from 'react';
import { Shell } from '@/components/Shell';
import {
  getBookmarkedFormulas,
  getBookmarkedQuestions,
} from '@/core/storage';
import { UnifiedFormula, UnifiedQuestion } from '@/core/types';
import { FormulaCard } from '@/components/FormulaCard';
import { QuestionCard } from '@/components/QuestionCard';
import { Bookmark, FileText, HelpCircle } from 'lucide-react';

export const BookmarksPage: React.FC = () => {
  const [tab, setTab] = useState<'formulas' | 'questions'>('formulas');
  const [formulas, setFormulas] = useState<UnifiedFormula[]>([]);
  const [questions, setQuestions] = useState<UnifiedQuestion[]>([]);

  useEffect(() => {
    setFormulas(getBookmarkedFormulas());
    setQuestions(getBookmarkedQuestions());
  }, []);

  return (
    <Shell>
      <div className="space-y-5">
        <div>
          <span className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5">
            <Bookmark className="h-4 w-4" />
            <span>Personal Revision Vault</span>
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            Saved Formulas &amp; Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Formulas and questions you have bookmarked across all subjects are stored locally for fast exam recall.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
          <button
            type="button"
            onClick={() => setTab('formulas')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === 'formulas'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Saved Formulas ({formulas.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              tab === 'questions'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Saved Questions ({questions.length})</span>
          </button>
        </div>

        {/* Formulas list */}
        {tab === 'formulas' && (
          <div className="space-y-3">
            {formulas.length === 0 ? (
              <div className="text-center py-16 text-slate-400 space-y-2">
                <Bookmark className="h-10 w-10 mx-auto text-slate-300 dark:text-slate-600" />
                <p className="text-sm font-semibold">No formulas saved yet</p>
                <p className="text-xs">Tap the bookmark icon on any formula card to save it here.</p>
              </div>
            ) : (
              formulas.map((f) => <FormulaCard key={f.id} formula={f} />)
            )}
          </div>
        )}

        {/* Questions list */}
        {tab === 'questions' && (
          <div className="space-y-3">
            {questions.length === 0 ? (
              <div className="text-center py-16 text-slate-400 space-y-2">
                <Bookmark className="h-10 w-10 mx-auto text-slate-300 dark:text-slate-600" />
                <p className="text-sm font-semibold">No questions saved yet</p>
                <p className="text-xs">Tap the bookmark icon on any past question to save it here.</p>
              </div>
            ) : (
              questions.map((q) => <QuestionCard key={q.id} question={q} showChapter />)
            )}
          </div>
        )}
      </div>
    </Shell>
  );
};
