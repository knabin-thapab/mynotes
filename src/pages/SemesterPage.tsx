import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Shell } from '@/components/Shell';
import { getSemester } from '@/core/registry';
import { getCompletedTopics } from '@/core/storage';
import { Binary, Atom, Zap, Terminal, ChevronRight, BookOpen, Clock } from 'lucide-react';

export const SemesterPage: React.FC = () => {
  const { semId } = useParams<{ semId: string }>();
  const semesterNum = Number(semId) || 1;
  const semester = getSemester(semesterNum);

  const [completedList, setCompletedList] = useState<string[]>([]);

  useEffect(() => {
    setCompletedList(getCompletedTopics());
  }, []);

  if (!semester) {
    return (
      <Shell>
        <div className="text-center py-16 space-y-3">
          <p className="text-base font-bold">Semester not found</p>
          <Link to="/" className="text-sm text-blue-600 font-semibold">
            Return to Home
          </Link>
        </div>
      </Shell>
    );
  }

  const renderSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Binary':
        return <Binary className="h-6 w-6" />;
      case 'Atom':
        return <Atom className="h-6 w-6" />;
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Terminal':
        return <Terminal className="h-6 w-6" />;
      default:
        return <BookOpen className="h-6 w-6" />;
    }
  };

  return (
    <Shell>
      <div className="space-y-6">
        {/* Header Title */}
        <div>
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Tribhuvan University IOE Curriculum
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {semester.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Choose a subject to access syllabus notes, formula books, verified past questions, and labs.
          </p>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {semester.subjects.map((sub) => {
            // Rough estimate of completed topics for this subject
            // Topics in sub have IDs matching e.g. "mvt", "limits", etc.
            return (
              <Link
                key={sub.id}
                to={`/sem/${semesterNum}/${sub.id}`}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md hover:border-blue-500 dark:hover:border-blue-400 transition-all group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${sub.accent.gradient} text-white shadow-md`}>
                        {renderSubjectIcon(sub.icon)}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                          {sub.code}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {sub.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <BookOpen className="h-3.5 w-3.5 text-blue-500" />
                      <span>{sub.chapterCount} Chapters</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{sub.hours} Syllabus Hours</span>
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400 pt-2 border-t border-slate-50 dark:border-slate-850">
                  <span>Enter Subject</span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Shell>
  );
};
