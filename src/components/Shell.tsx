import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Search, Settings, BookOpen } from 'lucide-react';
import { useOverlay } from '@/app/history';
import { BottomNav } from './BottomNav';
import { SearchSheet } from './SearchSheet';
import { SettingsModal } from './SettingsModal';
import { DiagramZoomModal } from './DiagramZoomModal';
import { Breadcrumbs } from './Breadcrumbs';

interface ShellProps {
  children: React.ReactNode;
  subjectId?: string;
  subjectTitle?: string;
  chapterNumber?: number | string;
  chapterTitle?: string;
  topicTitle?: string;
  showBack?: boolean;
}

export const Shell: React.FC<ShellProps> = ({
  children,
  subjectId,
  subjectTitle,
  chapterNumber,
  chapterTitle,
  topicTitle,
  showBack = true,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { openOverlay, activeOverlay, closeOverlay, showExitToast } = useOverlay();

  const isHome = location.pathname === '/';

  const handleBack = () => {
    if (activeOverlay) {
      closeOverlay();
      return;
    }

    // Determine parent route intelligently
    if (topicTitle && subjectId && chapterNumber) {
      navigate(`/sem/1/${subjectId}/ch/${chapterNumber}`);
    } else if (chapterNumber && subjectId) {
      navigate(`/sem/1/${subjectId}`);
    } else if (subjectId) {
      navigate('/sem/1');
    } else if (location.pathname === '/sem/1' || location.pathname === '/bookmarks') {
      navigate('/');
    } else {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overscroll-y-contain">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md pt-safe">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {!isHome && showBack && (
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}

            {isHome ? (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-sm shadow-sm">
                  IOE
                </div>
                <div>
                  <h1 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                    IOE Exam Prep
                  </h1>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">
                    Tribhuvan University
                  </span>
                </div>
              </div>
            ) : (
              <Breadcrumbs
                subjectId={subjectId}
                subjectTitle={subjectTitle}
                chapterNumber={chapterNumber}
                chapterTitle={chapterTitle}
                topicTitle={topicTitle}
              />
            )}
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <button
              type="button"
              onClick={() => openOverlay('search')}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => openOverlay('settings')}
              aria-label="Settings"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-4xl px-3 sm:px-4 py-4 pb-24">
        {children}
      </main>

      {/* Mobile Bottom Dock */}
      <BottomNav />

      {/* Overlays */}
      <SearchSheet />
      <SettingsModal />
      <DiagramZoomModal />

      {/* Exit Toast Guard on Home */}
      {showExitToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-slate-900/90 text-white dark:bg-white dark:text-slate-900 px-4 py-2 text-xs font-semibold shadow-xl border border-white/20 animate-in fade-in zoom-in-95 duration-150">
          Press back again to exit
        </div>
      )}
    </div>
  );
};
