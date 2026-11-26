import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Shell } from '@/components/Shell';
import { loadSubject } from '@/core/registry';
import { SubjectModule } from '@/core/types';
import {
  setLastRead,
  isTopicCompleted,
  toggleTopicCompleted,
  getCompletedTopics,
} from '@/core/storage';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Loader2,
  Share2,
} from 'lucide-react';

export const TopicPage: React.FC = () => {
  const { semId, subjectId, chId, topicId } = useParams<{
    semId: string;
    subjectId: string;
    chId: string;
    topicId: string;
  }>();

  const navigate = useNavigate();
  const [subject, setSubject] = useState<SubjectModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!subjectId) return;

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

  useEffect(() => {
    if (topicId) {
      setIsCompleted(isTopicCompleted(topicId));
    }
  }, [topicId]);

  // Update Last Read in localStorage
  useEffect(() => {
    if (subject && chId && topicId) {
      const chapter = subject.chapters.find((c) => String(c.id) === chId || String(c.number) === chId);
      const topic = chapter?.topics.find((t) => t.id === topicId);
      if (chapter && topic) {
        setLastRead({
          subjectId: subject.id,
          subjectTitle: subject.shortTitle,
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          topicId: topic.id,
          topicTitle: topic.title,
        });
      }
    }
  }, [subject, chId, topicId]);

  if (loading) {
    return (
      <Shell subjectId={subjectId} chapterNumber={chId}>
        <div className="py-24 flex flex-col items-center justify-center text-slate-400 space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm font-semibold">Loading Topic Content...</p>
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
  const topicIndex = chapter ? chapter.topics.findIndex((t) => t.id === topicId) : -1;
  const topic = chapter && topicIndex >= 0 ? chapter.topics[topicIndex] : undefined;

  if (!chapter || !topic) {
    return (
      <Shell subjectId={subject.id}>
        <div className="text-center py-16 space-y-3">
          <p className="text-base font-bold">Topic not found</p>
          <Link to={`/sem/${semId}/${subjectId}`} className="text-sm text-blue-600 font-semibold">
            Return to Chapter List
          </Link>
        </div>
      </Shell>
    );
  }

  const prevTopic = topicIndex > 0 ? chapter.topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < chapter.topics.length - 1 ? chapter.topics[topicIndex + 1] : null;

  const handleToggleComplete = () => {
    const next = toggleTopicCompleted(topic.id);
    setIsCompleted(next);
  };

  const goToPrev = () => {
    if (prevTopic) {
      navigate(`/sem/${semId}/${subjectId}/ch/${chapter.id}/topic/${prevTopic.id}`);
    }
  };

  const goToNext = () => {
    if (nextTopic) {
      navigate(`/sem/${semId}/${subjectId}/ch/${chapter.id}/topic/${nextTopic.id}`);
    }
  };

  const TopicRenderer = subject.TopicRenderer;

  return (
    <Shell
      subjectId={subject.id}
      subjectTitle={subject.shortTitle}
      chapterNumber={chapter.number}
      chapterTitle={chapter.title}
      topicTitle={topic.title}
    >
      <div className="space-y-6">
        {/* Topic Header */}
        <header className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-3 py-1 text-xs font-black uppercase">
              {topic.code ? `Section ${topic.code}` : `Topic ${topicIndex + 1} of ${chapter.topics.length}`}
            </span>

            <button
              type="button"
              onClick={handleToggleComplete}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 ring-1 ring-emerald-500'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950/40" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <Circle className="h-3.5 w-3.5" />
                  <span>Mark as Completed</span>
                </>
              )}
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
            {topic.title}
          </h2>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Chapter {chapter.number}: {chapter.title}
          </div>
        </header>

        {/* Topic Body Content Rendered by Subject Topic Renderer */}
        <div className="reader-content">
          {TopicRenderer ? (
            <TopicRenderer
              topic={topic}
              chapter={chapter}
              subject={subject}
              onPrevTopic={goToPrev}
              onNextTopic={goToNext}
            />
          ) : (
            <div className="p-8 text-center text-slate-400">Content loading...</div>
          )}
        </div>

        {/* Bottom Pinned Next/Prev Topic Navigation Buttons */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-3">
            {prevTopic ? (
              <button
                type="button"
                onClick={goToPrev}
                className="flex flex-col items-start rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 text-left shadow-sm hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-slate-800/60 transition-all group min-h-[58px]"
              >
                <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-blue-600">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous Topic</span>
                </span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white truncate w-full mt-0.5">
                  {prevTopic.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextTopic ? (
              <button
                type="button"
                onClick={goToNext}
                className="flex flex-col items-end rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 text-right shadow-sm hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-slate-800/60 transition-all group min-h-[58px]"
              >
                <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-blue-600">
                  <span>Next Topic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white truncate w-full mt-0.5">
                  {nextTopic.title}
                </span>
              </button>
            ) : (
              <Link
                to={`/sem/${semId}/${subjectId}`}
                className="flex flex-col items-end rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 text-right shadow-sm hover:border-emerald-500 transition-all group min-h-[58px]"
              >
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  Chapter Complete!
                </span>
                <span className="text-xs font-semibold text-emerald-950 dark:text-emerald-100 truncate w-full mt-0.5">
                  Return to Subject Overview →
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </Shell>
  );
};
