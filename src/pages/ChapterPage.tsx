import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Shell } from '@/components/Shell';
import { loadSubject } from '@/core/registry';
import { SubjectModule, UnifiedChapter } from '@/core/types';
import { getCompletedTopics, toggleTopicCompleted } from '@/core/storage';
import { ChevronRight, Clock, CheckCircle2, Circle, AlertCircle, Loader2 } from 'lucide-react';
import { MathText } from '@/components/Rich';

export const ChapterPage: React.FC = () => {
  const { semId, subjectId, chId } = useParams<{ semId: string; subjectId: string; chId: string }>();
  const [subject, setSubject] = useState<SubjectModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);

  useEffect(() => {
    if (!subjectId) return;
    setCompletedTopicIds(getCompletedTopics());

    let mounted = true;
    setLoading(true);
    loadSubject(subjectId).then((mod) => {
      if (mounted) {
        setSubject(mod || null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [subjectId]);

  if (loading) {
    return (
      <Shell subjectId={subjectId} chapterNumber={chId}>
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm font-semibold">Loading Chapter...</p>
        </div>
      </Shell>
    );
  }

  if (!subject) {
    return (
      <Shell>
        <div className="text-center py-16 space-y-3">
          <p className="text-base font-bold">Subject not found</p>
          <Link to="/sem/1" className="text-sm text-blue-600 font-semibold">
            Return to Subjects
          </Link>
        </div>
      </Shell>
    );
  }

  const chapter = subject.chapters.find((c) => String(c.id) === chId || String(c.number) === chId);

  if (!chapter) {
    return (
      <Shell subjectId={subject.id}>
        <div className="text-center py-16 space-y-3">
          <p className="text-base font-bold">Chapter not found</p>
          <Link to={`/sem/${semId}/${subjectId}`} className="text-sm text-blue-600 font-semibold">
            Return to {subject.title}
          </Link>
        </div>
      </Shell>
    );
  }

  const handleToggleComplete = (topicId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleTopicCompleted(topicId);
    setCompletedTopicIds(getCompletedTopics());
  };

  const doneCount = chapter.topics.filter((t) => completedTopicIds.includes(t.id)).length;
  const percent = chapter.topics.length > 0 ? Math.round((doneCount / chapter.topics.length) * 100) : 0;

  return (
    <Shell
      subjectId={subject.id}
      subjectTitle={subject.shortTitle}
      chapterNumber={chapter.number}
      chapterTitle={chapter.title}
    >
      <div className="space-y-6">
        {/* Chapter Header Card */}
        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-3 py-1 text-xs font-black uppercase">
              Chapter {chapter.number}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
              <Clock className="h-3.5 w-3.5 text-blue-500" />
              <span>{chapter.hours} Hours</span>
            </span>
            {chapter.priorityNote && (
              <span className="rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 px-2.5 py-0.5 text-xs font-bold">
                {chapter.priorityNote}
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
            {chapter.title}
          </h2>

          {chapter.summary && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <MathText text={chapter.summary} />
            </p>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {doneCount} of {chapter.topics.length} topics finished
            </span>
            <span className={`font-bold ${percent === 100 ? 'text-emerald-600' : 'text-blue-600'}`}>
              {percent}% Completed
            </span>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Topics In This Chapter ({chapter.topics.length})
            </span>
          </div>

          <div className="space-y-2.5">
            {chapter.topics.map((topic, index) => {
              const isDone = completedTopicIds.includes(topic.id);

              return (
                <Link
                  key={topic.id}
                  to={`/sem/${semId}/${subjectId}/ch/${chapter.id}/topic/${topic.id}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md hover:border-blue-500 dark:hover:border-blue-400 transition-all group gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={(e) => handleToggleComplete(topic.id, e)}
                      aria-label={isDone ? 'Mark topic incomplete' : 'Mark topic complete'}
                      className="mt-0.5 shrink-0 text-slate-400 hover:text-emerald-600 transition-colors"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950/50" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                          {topic.code ? `Section ${topic.code}` : `Topic ${index + 1}`}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                        {topic.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </Shell>
  );
};
