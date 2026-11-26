import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Moon,
  Printer,
  Search,
  Sun,
} from 'lucide-react';
import {
  CURRICULUM_SHIFTS,
  EXAM_PAPERS_SUMMARY,
  LAST_MINUTE_CHECKLIST,
  NEW_CURRICULUM_PAPERS,
  OLD_CT401_SESSIONS,
  REPEATED_CLUSTERS,
  STUDY_STRATEGY_PHASES,
} from '../data/examAnalysis';
import { TEXTBOOK_CHAPTERS, TEXTBOOK_META } from '../data/textbook';
import { ExamQA, PriorityLevel, TextbookChapter } from '../types/textbook';
export type FontSizeOption = 'sm' | 'md' | 'lg';

interface FinalRevisionPageProps {
  theme: 'light' | 'dark';
  initialSectionId?: string;
  onToggleTheme: () => void;
  fontSize: FontSizeOption;
  onCycleFontSize: () => void;
  onOpenSearch: () => void;
  onBackToContents: () => void;
  onOpenChapter: (chapterId: string, topicId?: string) => void;
}

const PRIORITY_ORDER: Record<PriorityLevel, number> = {
  'Very High': 1,
  High: 2,
  Medium: 3,
  Low: 4,
};

const FONT_SIZE_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[15px]',
  md: 'text-[16px]',
  lg: 'text-[18px]',
};

type PriorityListTab =
  | 'all'
  | 'theory'
  | 'programming'
  | 'repeated'
  | 'flowcharts'
  | 'short'
  | 'long'
  | 'checklist';

interface QuestionEntry {
  chapter: TextbookChapter;
  q: ExamQA;
}

function rankQuestions(a: QuestionEntry, b: QuestionEntry): number {
  const pDiff = PRIORITY_ORDER[a.q.priority] - PRIORITY_ORDER[b.q.priority];
  if (pDiff !== 0) return pDiff;
  const tierWeight = (t: string) =>
    t.startsWith('A.') ? 1 : t.startsWith('B.') ? 2 : t.startsWith('C.') ? 3 : 4;
  const tDiff = tierWeight(a.q.tier) - tierWeight(b.q.tier);
  if (tDiff !== 0) return tDiff;
  return PRIORITY_ORDER[a.chapter.priority] - PRIORITY_ORDER[b.chapter.priority];
}

export function FinalRevisionPage({
  theme,
  initialSectionId,
  onToggleTheme,
  fontSize,
  onCycleFontSize,
  onOpenSearch,
  onBackToContents,
  onOpenChapter,
}: FinalRevisionPageProps) {
  const [ct401Open, setCt401Open] = useState(false);
  const [activeListTab, setActiveListTab] = useState<PriorityListTab>('all');

  useEffect(() => {
    if (initialSectionId) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(initialSectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [initialSectionId]);

  const sortedChapters = [...TEXTBOOK_CHAPTERS].sort(
    (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || b.hours - a.hours,
  );

  const allQuestions: QuestionEntry[] = TEXTBOOK_CHAPTERS.flatMap((ch) =>
    ch.questions.map((q) => ({ chapter: ch, q })),
  );

  // Step 6: All 7 ranked priority lists
  const topTheoryQuestions = [...allQuestions]
    .filter(
      ({ q }) =>
        q.category !== 'Programming' &&
        (q.priority === 'Very High' || q.priority === 'High' || q.tier.startsWith('A.')),
    )
    .sort(rankQuestions);

  const topProgrammingQuestions = [...allQuestions]
    .filter(
      ({ q }) =>
        (q.category === 'Programming' ||
          Boolean(q.programmingSolution) ||
          Boolean(q.flowchartLesson)) &&
        (q.priority === 'Very High' || q.priority === 'High'),
    )
    .sort(rankQuestions);

  const mostRepeatedVerified = [...allQuestions]
    .filter(({ q }) => q.tier === 'A. Repeated Verified Past Question')
    .sort(rankQuestions);

  const algorithmFlowchartQuestions = [...allQuestions]
    .filter(
      ({ q }) =>
        Boolean(q.flowchartLesson) ||
        Boolean(q.flowchartId) ||
        q.question.toLowerCase().includes('flowchart') ||
        q.question.toLowerCase().includes('algorithm'),
    )
    .sort(rankQuestions);

  const essentialShortQuestions = [...allQuestions]
    .filter(
      ({ q }) =>
        (q.category === '2 Marks' || q.category === '5 Marks') &&
        (q.priority === 'Very High' || q.priority === 'High' || q.tier.startsWith('A.') || q.tier.startsWith('B.')),
    )
    .sort(rankQuestions);

  const importantLongQuestions = [...allQuestions]
    .filter(
      ({ q }) =>
        q.category === 'Long Answer' ||
        (q.category === 'Programming' &&
          (q.marks.includes('6') || q.marks.includes('8'))),
    )
    .sort(rankQuestions);

  const verifiedTotal = allQuestions.filter(
    ({ q }) =>
      q.tier === 'A. Repeated Verified Past Question' ||
      q.tier === 'B. Recently Asked Question',
  ).length;

  const fontLabel = fontSize === 'sm' ? 'A-' : fontSize === 'md' ? 'A' : 'A+';

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderQuestionList = (
    title: string,
    subtitle: string,
    items: QuestionEntry[],
  ) => (
    <div className="space-y-2.5">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
        <h3 className="text-base font-bold text-slate-950 dark:text-white">
          {title}{' '}
          <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400 tabular-nums">
            ({items.length})
          </span>
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      </div>
      <ol className="divide-y divide-slate-200 dark:divide-slate-800 border-b border-slate-200 dark:border-slate-800">
        {items.map(({ chapter, q }, i) => (
          <li key={`${title}-${q.id}`}>
            <button
              type="button"
              onClick={() => onOpenChapter(chapter.id, 'ioe-questions')}
              className="flex w-full items-center justify-between gap-3 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-900/50"
            >
              <div className="min-w-0">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-bold text-blue-700 dark:text-blue-400">
                    #{i + 1}
                  </span>
                  {' · '}
                  {q.priority}
                  {' · '}
                  {q.marks}
                  {' · '}
                  {q.chapterTopic}
                </div>
                <div className="mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {q.question.split('\n')[0]}
                </div>
                {q.verifiedSource && (
                  <div className="mt-0.5 text-xs text-emerald-700 dark:text-emerald-400">
                    {q.verifiedSource.sessions.slice(0, 3).join(' · ')}
                  </div>
                )}
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Compact Sticky Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[52px] max-w-3xl items-center justify-between gap-2 px-3 sm:px-6">
          <button
            type="button"
            onClick={onBackToContents}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-900 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Contents</span>
          </button>

          <span className="truncate text-xs font-mono font-semibold text-slate-600 dark:text-slate-400">
            Exam Analysis &amp; Revision
          </span>

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search textbook"
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCycleFontSize}
              aria-label="Adjust font size"
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {fontLabel}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print revision guide"
              className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Printer className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className={`print-container mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-9 space-y-10 ${FONT_SIZE_CLASSES[fontSize]}`}>
        <header className="border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
            {TEXTBOOK_META.courseCode} · Evidence-Based Exam Analysis
          </div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Past-Paper Analysis, Priority Lists &amp; Study Strategy
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Grounded strictly in <strong>{EXAM_PAPERS_SUMMARY.enct101Count} New-Curriculum ENCT 101 / CT 101 papers</strong> ({EXAM_PAPERS_SUMMARY.enct101DateRange}) and <strong>{EXAM_PAPERS_SUMMARY.ct401Count} older CT 401 papers</strong> ({EXAM_PAPERS_SUMMARY.ct401DateRange}, excluding removed FORTRAN topics). Totals <strong>{allQuestions.length} weighted solutions</strong> ({verifiedTotal} directly verified from past papers).
          </p>

          {/* Section Quick Jump Buttons */}
          <div className="no-print mt-4 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => jumpTo('past-papers')}
              className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              1. Past-Paper Analysis
            </button>
            <button
              type="button"
              onClick={() => jumpTo('chapter-priority')}
              className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              2. Chapter Priority
            </button>
            <button
              type="button"
              onClick={() => jumpTo('priority-lists')}
              className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              3. 7 Priority Lists
            </button>
            <button
              type="button"
              onClick={() => jumpTo('study-strategy')}
              className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              4. Study Strategy
            </button>
          </div>
        </header>

        {/* STEP 1: DEEP PAST-PAPER ANALYSIS */}
        <section id="past-papers" className="scroll-mt-16 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Step 1: Deep Past-Paper Analysis ({EXAM_PAPERS_SUMMARY.totalCount} Uploaded Papers)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Priority order followed: (1) Recent ENCT 101 papers, (2) Repeated new-curriculum patterns, (3) Still-relevant CT 401 classics, (4) Current ENCT 101 syllabus topics.
            </p>
          </div>

          {/* 5 New-Curriculum Papers */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              1A. New-Curriculum Papers Examined ({NEW_CURRICULUM_PAPERS.length} Papers · 60 Full Marks / 24 Pass Marks)
            </h3>
            <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-semibold text-slate-600 dark:text-slate-300">
                    <th className="px-3 py-2.5 whitespace-nowrap">Session</th>
                    <th className="px-3 py-2.5 whitespace-nowrap">Code</th>
                    <th className="px-3 py-2.5">Key Questions &amp; Tested Topics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NEW_CURRICULUM_PAPERS.map((paper) => (
                    <tr key={paper.session}>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {paper.session}
                        <div className="font-normal text-slate-500 dark:text-slate-400">
                          {paper.examType}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 align-top font-mono text-blue-700 dark:text-blue-400 whitespace-nowrap">
                        {paper.courseCode}
                      </td>
                      <td className="px-3 py-2.5 align-top leading-relaxed text-slate-700 dark:text-slate-300">
                        {paper.keyHighlights}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Old CT 401 vs New ENCT 101 Shifts */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              1B. Old CT 401 vs. New ENCT 101 Curriculum Differences
            </h3>
            <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-semibold text-slate-600 dark:text-slate-300">
                    <th className="px-3 py-2.5">Aspect</th>
                    <th className="px-3 py-2.5">Old CT 401 (30 Papers)</th>
                    <th className="px-3 py-2.5">New ENCT 101 (5 Papers)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CURRICULUM_SHIFTS.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-3 py-2.5 align-top font-semibold text-slate-900 dark:text-slate-100">
                        {row.aspect}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-600 dark:text-slate-400">
                        {row.oldCt401}
                      </td>
                      <td className="px-3 py-2.5 align-top text-slate-800 dark:text-slate-200">
                        {row.newEnct101}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 30 CT 401 Collapsible Verification List */}
          <div>
            <button
              type="button"
              onClick={() => setCt401Open((prev) => !prev)}
              aria-expanded={ct401Open}
              className="no-print flex w-full min-h-[44px] items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2 text-left text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>All {OLD_CT401_SESSIONS.length} Older CT 401 Sessions Examined (2067–2083)</span>
              {ct401Open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {ct401Open && (
              <div className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 text-xs text-slate-700 dark:text-slate-300 grid grid-cols-2 sm:grid-cols-3 gap-1.5 font-mono">
                {OLD_CT401_SESSIONS.map((sess) => (
                  <div key={sess}>{sess}</div>
                ))}
              </div>
            )}
          </div>

          {/* Repeated High-Frequency Clusters */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              1C. Highest-Frequency Repeated Topic Clusters Across Both PDFs
            </h3>
            <ol className="mt-2.5 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {REPEATED_CLUSTERS.map((cluster) => (
                <li key={cluster.topic}>
                  <button
                    type="button"
                    onClick={() => onOpenChapter(cluster.chapterId, 'ioe-questions')}
                    className="flex w-full items-center justify-between gap-3 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-900/50"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Ch. {cluster.chapterNumber} · {cluster.typicalMarks}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {cluster.topic}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        ENCT 101: {cluster.enct101Sessions.join(', ')} · {cluster.note}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* STEP 2: CHAPTER-WISE IMPORTANCE ANALYSIS */}
        <section id="chapter-priority" className="scroll-mt-16">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            Step 2: Chapter-Wise Importance Analysis (Sorted by Priority)
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Notice that question counts are weighted proportionally—Very High priority chapters (Ch. 5, 6, 7) contain more solved questions than Medium/Low chapters.
          </p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-semibold text-slate-600 dark:text-slate-300">
                  <th className="px-3 py-2.5">Priority</th>
                  <th className="px-3 py-2.5">Chapter &amp; Evidence</th>
                  <th className="px-3 py-2.5 whitespace-nowrap">ENCT 101</th>
                  <th className="px-3 py-2.5 text-center">Q&amp;As</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {sortedChapters.map((ch) => (
                  <tr
                    key={ch.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50"
                  >
                    <td className="px-3 py-3 align-top font-semibold whitespace-nowrap text-blue-700 dark:text-blue-400">
                      {ch.priority}
                      <div className="font-mono text-[11px] font-normal text-slate-500 dark:text-slate-400">
                        {ch.hours} hrs
                      </div>
                    </td>
                    <td className="px-3 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => onOpenChapter(ch.id, 'ioe-questions')}
                        className="text-left text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400"
                      >
                        Ch. {ch.number}: {ch.title}
                      </button>
                      <div className="mt-0.5 text-slate-600 dark:text-slate-400 leading-relaxed">
                        {ch.priorityRationale}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        <strong>Prepare first:</strong> {ch.pastPaperStats.prepareFirst[0]}
                      </div>
                    </td>
                    <td className="px-3 py-3 align-top font-mono whitespace-nowrap text-slate-700 dark:text-slate-300 tabular-nums">
                      {ch.pastPaperStats.enct101Frequency}
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {ch.pastPaperStats.typicalMarks.split('·')[0].trim()}
                      </div>
                    </td>
                    <td className="px-3 py-3 align-top text-center font-mono font-semibold tabular-nums">
                      {ch.questions.length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* STEP 6: ALL 7 RANKED PRIORITY LISTS */}
        <section id="priority-lists" className="scroll-mt-16 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Step 6: Final Exam Priority Lists (Ranked Highest to Lowest)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              All 7 required priority lists ranked by ENCT 101 recency, cross-paper repetition, and mark value. Tap any question to open its complete solution.
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-1.5" role="tablist" aria-label="Priority list views">
            {(
              [
                ['all', 'All 7 Lists'],
                ['theory', `1. Top Theory (${topTheoryQuestions.length})`],
                ['programming', `2. Top C Programs (${topProgrammingQuestions.length})`],
                ['repeated', `3. Most Repeated (${mostRepeatedVerified.length})`],
                ['flowcharts', `4. Algo & Flowcharts (${algorithmFlowchartQuestions.length})`],
                ['short', `5. Short 2–5M (${essentialShortQuestions.length})`],
                ['long', `6. Long 6M+ (${importantLongQuestions.length})`],
                ['checklist', `7. Last-Minute (${LAST_MINUTE_CHECKLIST.length})`],
              ] as Array<[PriorityListTab, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeListTab === key}
                onClick={() => setActiveListTab(key)}
                className={`min-h-[36px] rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeListTab === key
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-8">
            {(activeListTab === 'all' || activeListTab === 'theory') &&
              renderQuestionList(
                '6.1 Top Priority Theory Questions',
                'Highest-probability definitions, comparisons, tracing, and concept explanations.',
                topTheoryQuestions,
              )}

            {(activeListTab === 'all' || activeListTab === 'programming') &&
              renderQuestionList(
                '6.2 Top Priority C Programming Questions',
                'Must-practice C programs from Very High & High priority chapters.',
                topProgrammingQuestions,
              )}

            {(activeListTab === 'all' || activeListTab === 'repeated') &&
              renderQuestionList(
                '6.3 Most Repeated Verified Questions',
                'Verified questions appearing across multiple sessions (with identical or slight wording variations).',
                mostRepeatedVerified,
              )}

            {(activeListTab === 'all' || activeListTab === 'flowcharts') &&
              renderQuestionList(
                '6.4 Important Algorithm & Flowchart Questions',
                'Every verified ENCT 101 & CT 401 flowchart and algorithm problem.',
                algorithmFlowchartQuestions,
              )}

            {(activeListTab === 'all' || activeListTab === 'short') &&
              renderQuestionList(
                '6.5 Essential Short-Answer Questions (2–5 Marks)',
                'Fast-scoring definitions, tracing questions, syntax rules, and short comparisons.',
                essentialShortQuestions,
              )}

            {(activeListTab === 'all' || activeListTab === 'long') &&
              renderQuestionList(
                '6.6 Important Long-Answer Questions (6–8 Marks)',
                'Full-length matrix, structure, file, series, and scenario-based programs.',
                importantLongQuestions,
              )}

            {(activeListTab === 'all' || activeListTab === 'checklist') && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5">
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  6.7 Last-Minute Revision List ({LAST_MINUTE_CHECKLIST.length} High-Yield Rules)
                </h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {LAST_MINUTE_CHECKLIST.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* STEP 7: PRACTICAL EXAM PREPARATION STRATEGY */}
        <section id="study-strategy" className="scroll-mt-16 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Step 7: Practical Exam Preparation Strategy
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Follow this exact sequence to cover maximum marks first and leave low-yield details for last if time is tight.
            </p>
          </div>

          <div className="space-y-4">
            {STUDY_STRATEGY_PHASES.map((phase) => (
              <article
                key={phase.phase}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4 sm:p-5"
              >
                <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
                  {phase.phase}
                </div>
                <h3 className="mt-0.5 text-base font-bold text-slate-950 dark:text-white">
                  {phase.title}
                </h3>
                <div className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  Focus: {phase.chapters}
                </div>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  {phase.whatToDo.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="no-print pt-2">
          <button
            type="button"
            onClick={onBackToContents}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Back to Table of Contents
          </button>
        </div>
      </main>
    </div>
  );
}
