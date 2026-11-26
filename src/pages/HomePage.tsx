import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shell } from '@/components/Shell';
import { SEMESTERS } from '@/core/registry';
import { getLastRead, LastReadItem } from '@/core/storage';
import { useOverlay } from '@/app/history';
import { Search, ChevronRight, BookOpen, Clock, Sparkles, CheckCircle2, Award } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { openOverlay } = useOverlay();
  const [lastRead, setLastReadState] = useState<LastReadItem | null>(null);

  useEffect(() => {
    setLastReadState(getLastRead());
  }, []);

  return (
    <Shell showBack={false}>
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-xl border border-blue-900/40 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-blue-500/10 blur-2xl" />
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-xs font-semibold text-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-blue-300" />
              <span>Tribhuvan University IOE 1st Semester</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Master Your IOE Exams
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
              Unified digital companion with verified past papers, formula sheets, interactive circuit simulators, and derivations.
            </p>
          </div>
        </div>

        {/* Global Search Bar Tap Target */}
        <button
          type="button"
          onClick={() => openOverlay('search')}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3.5 shadow-sm hover:border-blue-500 dark:hover:border-blue-400 transition-all text-left group"
        >
          <div className="flex items-center gap-3 text-slate-400 group-hover:text-blue-500 transition-colors">
            <Search className="h-5 w-5" />
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Search formulas, topics, past papers...
            </span>
          </div>
          <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[11px] font-bold text-slate-500 uppercase">
            Search
          </span>
        </button>

        {/* "Continue where you left off" Card */}
        {lastRead && (
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-blue-500" />
                <span>Continue Reading</span>
              </span>
            </div>
            <Link
              to={`/sem/1/${lastRead.subjectId}/ch/${lastRead.chapterId}/topic/${lastRead.topicId}`}
              className="flex items-center justify-between rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 p-4 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                  {lastRead.subjectTitle} • Ch {lastRead.chapterId}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {lastRead.topicTitle}
                </h4>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm group-hover:scale-105 transition-transform">
                <ChevronRight className="h-5 w-5" />
              </div>
            </Link>
          </div>
        )}

        {/* Semester Selection Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Select Semester
            </span>
            <span className="text-xs text-slate-500 font-medium">B.E. First Year</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SEMESTERS.map((sem) => {
              if (sem.enabled) {
                return (
                  <Link
                    key={sem.number}
                    to={`/sem/${sem.number}`}
                    className="flex flex-col justify-between rounded-2xl border-2 border-blue-600 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                          0{sem.number}
                        </span>
                        <span className="rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 px-2 py-0.5 text-[10px] font-black uppercase">
                          Active
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {sem.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {sem.subjects.length} Complete Subjects
                      </p>
                    </div>
                    <div className="mt-4 flex items-center text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                      <span>Open Semester</span>
                      <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                    </div>
                  </Link>
                );
              }

              return (
                <div
                  key={sem.number}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/40 p-4 opacity-60 cursor-not-allowed select-none"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl font-black text-slate-400 dark:text-slate-600">
                        0{sem.number}
                      </span>
                      <span className="rounded-full bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                        Soon
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-700 dark:text-slate-400 leading-tight">
                      {sem.title}
                    </h4>
                  </div>
                  <span className="mt-4 text-[11px] font-medium text-slate-400">Coming soon</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Curriculum Highlights */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            1st Semester Engineering Coverage
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <span className="text-lg font-black text-blue-600 dark:text-blue-400 block">4</span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Subjects</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 block">29</span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Chapters</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <span className="text-lg font-black text-amber-600 dark:text-amber-400 block">161</span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Topics</span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-2.5">
              <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 block">137</span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Exam Qs</span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
};
