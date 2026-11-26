import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { getSubjectMeta } from '@/core/registry';

interface BreadcrumbsProps {
  subjectId?: string;
  subjectTitle?: string;
  chapterNumber?: number | string;
  chapterTitle?: string;
  topicTitle?: string;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  subjectId,
  subjectTitle,
  chapterNumber,
  chapterTitle,
  topicTitle,
  className = '',
}) => {
  const meta = subjectId ? getSubjectMeta(subjectId) : undefined;
  const sTitle = subjectTitle || meta?.shortTitle || meta?.title;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap py-1 scrollbar-none ${className}`}
    >
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
      <Link
        to="/sem/1"
        className="hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
      >
        Sem 1
      </Link>

      {subjectId && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
          <Link
            to={`/sem/1/${subjectId}`}
            className={`hover:text-slate-900 dark:hover:text-white transition-colors font-medium ${
              !chapterNumber ? 'text-slate-900 dark:text-white font-bold' : ''
            }`}
          >
            {sTitle}
          </Link>
        </>
      )}

      {chapterNumber && subjectId && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
          <Link
            to={`/sem/1/${subjectId}/ch/${chapterNumber}`}
            className={`hover:text-slate-900 dark:hover:text-white transition-colors ${
              !topicTitle ? 'text-slate-900 dark:text-white font-bold' : ''
            }`}
          >
            Ch {chapterNumber}
          </Link>
        </>
      )}

      {topicTitle && (
        <>
          <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
          <span className="text-slate-900 dark:text-white font-bold truncate max-w-[160px] sm:max-w-[260px]">
            {topicTitle}
          </span>
        </>
      )}
    </nav>
  );
};
