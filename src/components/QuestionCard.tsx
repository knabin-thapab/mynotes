import React, { useState } from 'react';
import { UnifiedQuestion } from '@/core/types';
import { MathText, Rich } from './Rich';
import { SolutionSteps } from './SolutionSteps';
import { Bookmark, BookmarkCheck, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { isQuestionBookmarked, toggleQuestionBookmark } from '@/core/storage';

interface QuestionCardProps {
  question: UnifiedQuestion;
  showChapter?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, showChapter = false }) => {
  const [showSolution, setShowSolution] = useState(false);
  const [bookmarked, setBookmarked] = useState(() => isQuestionBookmarked(question.id));

  const handleBookmark = () => {
    const next = toggleQuestionBookmark(question);
    setBookmarked(next);
  };

  const getPriorityBadge = (p?: string) => {
    switch (p) {
      case 'High':
      case 'Very High':
      case 'Essential':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300 border-rose-200 dark:border-rose-900';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border-amber-200 dark:border-amber-900';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300 border-blue-200 dark:border-blue-900';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Top Header metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {question.priority && (
            <span className={`px-2 py-0.5 rounded-full font-bold border ${getPriorityBadge(question.priority)}`}>
              {question.priority}
            </span>
          )}
          {question.source && (
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-medium text-slate-700 dark:text-slate-300">
              {question.source}
            </span>
          )}
          {question.marks && (
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-semibold text-slate-700 dark:text-slate-300">
              {typeof question.marks === 'number' ? `${question.marks} Marks` : question.marks}
            </span>
          )}
          {question.category && (
            <span className="hidden sm:inline-block text-slate-600 dark:text-slate-300">
              • {question.category}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleBookmark}
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
          className="p-1.5 rounded-lg text-slate-600 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {bookmarked ? (
            <BookmarkCheck className="h-4 w-4 text-amber-500 fill-amber-500" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>
      </div>

      {showChapter && question.chapterTitle && (
        <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1">
          {question.chapterTitle}
        </div>
      )}

      {/* Question Text */}
      <div className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed mb-3">
        <MathText text={question.question} />
      </div>

      {/* Solution Toggle Button */}
      {question.solution && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowSolution(!showSolution)}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 py-1"
          >
            {showSolution ? (
              <>
                <span>Hide Solution</span>
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <span>View Full Solution</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>

          {showSolution && (
            <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <SolutionSteps solution={question.solution} title="Official Exam Solution" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
