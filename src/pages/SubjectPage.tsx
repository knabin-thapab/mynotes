import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Shell } from '@/components/Shell';
import { loadSubject, getSubjectMeta } from '@/core/registry';
import { SubjectModule } from '@/core/types';
import { FormulaCard } from '@/components/FormulaCard';
import { QuestionCard } from '@/components/QuestionCard';
import { Rich, MathText } from '@/components/Rich';
import { isExamModeEnabled, toggleExamMode, getCompletedTopics } from '@/core/storage';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Dumbbell,
  FlaskConical,
  Sparkles,
  Zap,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Filter,
  Loader2,
} from 'lucide-react';

type TabKey = 'chapters' | 'formulas' | 'questions' | 'practice' | 'labs' | 'revision';

export const SubjectPage: React.FC = () => {
  const { semId, subjectId } = useParams<{ semId: string; subjectId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeTab = (searchParams.get('tab') as TabKey) || 'chapters';
  const [subject, setSubject] = useState<SubjectModule | null>(null);
  const [loading, setLoading] = useState(true);
  const [examMode, setExamMode] = useState(false);
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);
  const [chapterFilter, setChapterFilter] = useState<string>('all');

  const meta = subjectId ? getSubjectMeta(subjectId) : undefined;

  useEffect(() => {
    if (!subjectId) return;
    setExamMode(isExamModeEnabled(subjectId));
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

  const handleTabChange = (tab: TabKey) => {
    setSearchParams({ tab }, { replace: true });
  };

  const handleToggleExamMode = () => {
    if (!subjectId) return;
    const next = toggleExamMode(subjectId);
    setExamMode(next);
  };

  if (loading) {
    return (
      <Shell subjectId={subjectId}>
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm font-semibold">Loading {meta?.title || 'Subject'} Curriculum...</p>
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

  // Calculate subject progress
  const allTopicIds = subject.chapters.flatMap((c) => c.topics.map((t) => t.id));
  const completedCount = allTopicIds.filter((id) => completedTopicIds.includes(id)).length;
  const progressPercent = allTopicIds.length > 0 ? Math.round((completedCount / allTopicIds.length) * 100) : 0;

  // Tabs list
  const tabs: { key: TabKey; label: string; icon: any; count?: number; hide?: boolean }[] = [
    { key: 'chapters', label: 'Chapters', icon: BookOpen, count: subject.chapters.length },
    { key: 'formulas', label: 'Formulas', icon: FileText, count: subject.formulas.length },
    { key: 'questions', label: 'Past Questions', icon: HelpCircle, count: subject.questions.length },
    { key: 'practice', label: 'Practice', icon: Dumbbell, count: subject.practice.length, hide: subject.practice.length === 0 },
    { key: 'labs', label: 'Labs', icon: FlaskConical, count: subject.labs.length, hide: subject.labs.length === 0 },
    { key: 'revision', label: 'Revision', icon: Sparkles, hide: !subject.revision },
  ];

  const visibleTabs = tabs.filter((t) => !t.hide);

  // Filter formulas/questions when in Exam Mode
  const displayedFormulas = examMode
    ? subject.formulas.filter((f) => f.whenToUse || f.examCue)
    : subject.formulas;

  const displayedQuestions = examMode
    ? subject.questions.filter((q) => q.priority === 'High' || q.priority === 'Very High' || q.priority === 'Essential' || q.category?.toLowerCase().includes('verified'))
    : subject.questions;

  const filteredQuestions = chapterFilter === 'all'
    ? displayedQuestions
    : displayedQuestions.filter((q) => String(q.chapterId) === chapterFilter);

  return (
    <Shell
      subjectId={subject.id}
      subjectTitle={subject.shortTitle}
    >
      <div className="space-y-5">
        {/* Subject Header Banner */}
        <div className={`rounded-3xl bg-gradient-to-br ${subject.accent.gradient} p-5 sm:p-6 text-white shadow-lg space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-white/20 border border-white/30 px-3 py-1 text-xs font-black uppercase tracking-wider">
              {subject.code}
            </span>

            {/* Exam Mode Toggle */}
            <button
              type="button"
              onClick={handleToggleExamMode}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all shadow-sm ${
                examMode
                  ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-300'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Zap className={`h-3.5 w-3.5 ${examMode ? 'fill-slate-950 text-slate-950' : ''}`} />
              <span>{examMode ? 'Exam Mode ON' : 'Exam Mode'}</span>
            </button>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black leading-tight">
              {subject.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-white/80">
              <span>{subject.chapters.length} Chapters</span>
              <span>•</span>
              <span>{subject.hours} Hours Syllabus</span>
              <span>•</span>
              <span>{progressPercent}% Complete ({completedCount}/{allTopicIds.length} topics)</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-black/25 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-white h-full transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Top Navigation Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none border-b border-slate-200 dark:border-slate-800">
          {visibleTabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => handleTabChange(t.key)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors min-h-[40px] ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
                {t.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-black ${
                      isActive ? 'bg-white/25 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: CHAPTERS */}
        {activeTab === 'chapters' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Chapters Outline
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {subject.chapters.length} Total Units
              </span>
            </div>

            <div className="space-y-3">
              {subject.chapters.map((ch) => {
                const chTopicIds = ch.topics.map((t) => t.id);
                const chDone = chTopicIds.filter((id) => completedTopicIds.includes(id)).length;
                const chPercent = chTopicIds.length > 0 ? Math.round((chDone / chTopicIds.length) * 100) : 0;

                return (
                  <Link
                    key={ch.id}
                    to={`/sem/${semId}/${subjectId}/ch/${ch.id}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md hover:border-blue-500 dark:hover:border-blue-400 transition-all gap-3 group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 text-xs font-bold">
                          Chapter {ch.number}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{ch.hours} hrs</span>
                        </span>
                        {ch.priorityNote && (
                          <span className="rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 px-2 py-0.5 text-[11px] font-bold">
                            {ch.priorityNote}
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {ch.title}
                      </h4>

                      {ch.summary && (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {ch.summary}
                        </p>
                      )}

                      <div className="mt-2 text-xs font-medium text-slate-500 flex items-center gap-2">
                        <span>{ch.topics.length} Topics</span>
                        <span>•</span>
                        <span className={chPercent === 100 ? 'text-emerald-600 font-bold' : ''}>
                          {chDone}/{ch.topics.length} done ({chPercent}%)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-end sm:justify-center">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: FORMULAS */}
        {activeTab === 'formulas' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Formula Book ({displayedFormulas.length})
                </h3>
                {examMode && (
                  <span className="text-xs text-amber-600 font-semibold">
                    Exam Mode active: Showing high-yield formulas with exam cues
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {displayedFormulas.map((f) => (
                <FormulaCard key={f.id} formula={f} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PAST QUESTIONS */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Question Bank ({filteredQuestions.length})
                </h3>
                {examMode && (
                  <span className="text-xs text-amber-600 font-semibold">
                    Exam Mode: Prioritizing verified repeated exam questions
                  </span>
                )}
              </div>

              {/* Chapter Filter Dropdown */}
              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="h-3.5 w-3.5 text-slate-400" />
                <select
                  value={chapterFilter}
                  onChange={(e) => setChapterFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-800 dark:text-slate-200"
                >
                  <option value="all">All Chapters</option>
                  {subject.chapters.map((ch) => (
                    <option key={ch.id} value={String(ch.id)}>
                      Ch {ch.number}: {ch.title.slice(0, 24)}...
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {filteredQuestions.map((q) => (
                <QuestionCard key={q.id} question={q} showChapter={chapterFilter === 'all'} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PRACTICE */}
        {activeTab === 'practice' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Practice Problems ({subject.practice.length})
              </h3>
            </div>

            <div className="space-y-3">
              {subject.practice.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {p.title || `Problem ${p.id}`}
                    </span>
                    {p.difficulty && (
                      <span className="rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 text-[10px] font-bold">
                        {p.difficulty}
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <MathText text={p.question} />
                  </div>
                  {p.hint && (
                    <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 p-2 text-xs text-blue-900 dark:text-blue-200 border border-blue-100 dark:border-blue-900/40">
                      <span className="font-bold">Hint: </span>
                      <MathText text={p.hint} />
                    </div>
                  )}
                  {p.finalAnswer && (
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      Answer: <MathText text={p.finalAnswer} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: LABS / PRACTICALS */}
        {activeTab === 'labs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Laboratory Practicals ({subject.labs.length})
              </h3>
            </div>

            <div className="space-y-4">
              {subject.labs.map((lab) => (
                <div
                  key={lab.id}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 px-2.5 py-0.5 text-xs font-black">
                      Lab Experiment {lab.number || lab.id}
                    </span>
                    {lab.chapterRef && (
                      <span className="text-xs text-slate-400 font-medium">
                        {lab.chapterRef}
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {lab.title}
                  </h4>

                  {lab.aim && (
                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-bold text-slate-900 dark:text-white">Aim: </span>
                      <MathText text={lab.aim} />
                    </div>
                  )}

                  {lab.apparatus && lab.apparatus.length > 0 && (
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Apparatus: </span>
                      {lab.apparatus.join(', ')}
                    </div>
                  )}

                  {lab.procedure && lab.procedure.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Procedure Outline:
                      </div>
                      <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {lab.procedure.slice(0, 4).map((step, sIdx) => (
                          <li key={sIdx}>
                            <MathText text={step} />
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {lab.vivaQA && lab.vivaQA.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                        Common Viva Questions ({lab.vivaQA.length}):
                      </div>
                      {lab.vivaQA.slice(0, 3).map((v, vIdx) => (
                        <div key={vIdx} className="text-xs space-y-0.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 p-2">
                          <p className="font-semibold text-slate-800 dark:text-slate-200">Q: {v.q}</p>
                          <p className="text-slate-600 dark:text-slate-400">A: {v.a}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: REVISION */}
        {activeTab === 'revision' && subject.revision && (
          <div className="space-y-4">
            {subject.revision.Component ? (
              <subject.revision.Component
                theme="light"
                onToggleTheme={() => {}}
                fontSize="md"
                onCycleFontSize={() => {}}
                onOpenSearch={() => {}}
                onBackToContents={() => {}}
                onOpenChapter={(chId: string) => navigate(`/sem/${semId}/${subjectId}/ch/${chId}`)}
              />
            ) : (
              <div className="text-center py-12 text-slate-500">
                Revision checklist coming soon.
              </div>
            )}
          </div>
        )}
      </div>
    </Shell>
  );
};
