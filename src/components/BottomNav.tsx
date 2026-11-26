import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, BookOpen, Search, Bookmark, Settings } from 'lucide-react';
import { useOverlay } from '@/app/history';

export const BottomNav: React.FC = () => {
  const { openOverlay } = useOverlay();
  const location = useLocation();

  const isSubjectsActive = location.pathname.startsWith('/sem/');
  const isHomeActive = location.pathname === '/';

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around h-14 px-2">
        {/* Home */}
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center min-w-[54px] min-h-[44px] py-1 text-xs font-semibold transition-colors ${
              isActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`
          }
        >
          <Home className="h-5 w-5 mb-0.5" />
          <span>Home</span>
        </NavLink>

        {/* Subjects */}
        <NavLink
          to="/sem/1"
          className={() =>
            `flex flex-col items-center justify-center min-w-[54px] min-h-[44px] py-1 text-xs font-semibold transition-colors ${
              isSubjectsActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`
          }
        >
          <BookOpen className="h-5 w-5 mb-0.5" />
          <span>Subjects</span>
        </NavLink>

        {/* Search */}
        <button
          type="button"
          onClick={() => openOverlay('search')}
          aria-label="Open search"
          className="flex flex-col items-center justify-center min-w-[54px] min-h-[44px] py-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <Search className="h-5 w-5 mb-0.5" />
          <span>Search</span>
        </button>

        {/* Bookmarks */}
        <NavLink
          to="/bookmarks"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center min-w-[54px] min-h-[44px] py-1 text-xs font-semibold transition-colors ${
              isActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`
          }
        >
          <Bookmark className="h-5 w-5 mb-0.5" />
          <span>Saved</span>
        </NavLink>

        {/* Settings */}
        <button
          type="button"
          onClick={() => openOverlay('settings')}
          aria-label="Open settings"
          className="flex flex-col items-center justify-center min-w-[54px] min-h-[44px] py-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <Settings className="h-5 w-5 mb-0.5" />
          <span>Settings</span>
        </button>
      </div>
    </nav>
  );
};
