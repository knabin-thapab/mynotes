import React, { useState, useEffect } from 'react';
import { useOverlay } from '@/app/history';
import {
  getStoredTheme,
  setStoredTheme,
  getStoredFontSize,
  setStoredFontSize,
  ThemeMode,
  FontSize,
  getCompletedTopics,
  getBookmarkedFormulas,
  getBookmarkedQuestions,
} from '@/core/storage';
import { X, Moon, Sun, Monitor, Type, Trash2, CheckCircle2 } from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const { activeOverlay, closeOverlay } = useOverlay();
  const [theme, setThemeState] = useState<ThemeMode>(getStoredTheme());
  const [fontSize, setFontSizeState] = useState<FontSize>(getStoredFontSize());
  const [cleared, setCleared] = useState(false);

  const isOpen = activeOverlay === 'settings';

  useEffect(() => {
    if (isOpen) {
      setThemeState(getStoredTheme());
      setFontSizeState(getStoredFontSize());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleThemeChange = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    setStoredTheme(newTheme);
  };

  const handleFontSizeChange = (size: FontSize) => {
    setFontSizeState(size);
    setStoredFontSize(size);
  };

  const handleClearProgress = () => {
    if (window.confirm('Reset all reading progress and bookmarks?')) {
      try {
        localStorage.removeItem('ioe_completed_topics');
        localStorage.removeItem('ioe_bookmarked_formulas');
        localStorage.removeItem('ioe_bookmarked_questions');
        localStorage.removeItem('ioe_last_read');
        setCleared(true);
        setTimeout(() => setCleared(false), 2000);
      } catch {}
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
    >
      <div
        className="w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden pb-safe animate-in fade-in slide-in-from-bottom-6 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            App Settings & Preferences
          </h3>
          <button
            type="button"
            onClick={closeOverlay}
            aria-label="Close settings"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Theme selection */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Display Theme
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleThemeChange('system')}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition-all ${
                  theme === 'system'
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                }`}
              >
                <Monitor className="h-4 w-4" />
                <span>System</span>
              </button>

              <button
                type="button"
                onClick={() => handleThemeChange('light')}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition-all ${
                  theme === 'light'
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                }`}
              >
                <Sun className="h-4 w-4" />
                <span>Light</span>
              </button>

              <button
                type="button"
                onClick={() => handleThemeChange('dark')}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition-all ${
                  theme === 'dark'
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                }`}
              >
                <Moon className="h-4 w-4" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Type className="h-3.5 w-3.5" />
              <span>Reader Text Size</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['sm', 'md', 'lg', 'xl'] as FontSize[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleFontSizeChange(size)}
                  className={`rounded-xl border py-2.5 text-center text-xs font-bold uppercase transition-all ${
                    fontSize === size
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-300 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Study Progress Stats */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Offline Storage & Progress
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Completed Topics:</span>
              <span className="font-bold">{getCompletedTopics().length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Saved Formulas:</span>
              <span className="font-bold">{getBookmarkedFormulas().length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Saved Questions:</span>
              <span className="font-bold">{getBookmarkedQuestions().length}</span>
            </div>
          </div>

          {/* Reset progress */}
          <div>
            <button
              type="button"
              onClick={handleClearProgress}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/30 py-2.5 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/60 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              <span>{cleared ? 'Progress Reset Successfully' : 'Clear All Offline Data'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
