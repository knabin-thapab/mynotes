import React from 'react';
import { UnifiedTopic, UnifiedChapter, SubjectModule } from '@/core/types';
import { TextbookTopic, TextbookChapter } from './types/textbook';
import { Rich, MathText } from '@/components/Rich';
import { CodeExampleCard } from './components/CodeExampleCard';
import { FlowchartDiagram } from './components/FlowchartDiagram';
import { Code2, GitFork, CheckCircle2, FileCode2 } from 'lucide-react';

interface TopicRendererProps {
  topic: UnifiedTopic;
  chapter: UnifiedChapter;
  subject: SubjectModule;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

export const CprogTopicRenderer: React.FC<TopicRendererProps> = ({ topic }) => {
  const rawTopic = topic.raw as TextbookTopic;
  if (!rawTopic) return null;

  return (
    <div className="space-y-8">
      {/* 1. Definition */}
      {rawTopic.definition && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-black">
              1
            </span>
            <span>Core Concept & Definition</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
            <Rich content={rawTopic.definition} />
          </div>
        </section>
      )}

      {/* 2. Detailed Explanation */}
      {rawTopic.explanation && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-black">
              2
            </span>
            <span>Technical Explanation</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <Rich content={rawTopic.explanation} />
          </div>
        </section>
      )}

      {/* 3. Syntax Reference */}
      {rawTopic.syntax && (
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            <Code2 className="h-4 w-4" />
            <span>Formal Language Syntax</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/20 p-4 shadow-sm">
            <Rich content={`\`\`\`c\n${rawTopic.syntax}\n\`\`\``} />
          </div>
        </section>
      )}

      {/* 4. Numerical Walkthrough (e.g. loops/expressions) */}
      {rawTopic.numericalWalkthrough && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-black">
              3
            </span>
            <span>Analytical Walkthrough: {rawTopic.numericalWalkthrough.title || 'Dry Run'}</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              <MathText text={rawTopic.numericalWalkthrough.exampleProblem} />
            </div>
            {rawTopic.numericalWalkthrough.formula && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 text-xs font-mono border border-slate-100 dark:border-slate-800">
                Rule: {rawTopic.numericalWalkthrough.formula}
              </div>
            )}
            <div className="space-y-1.5 pt-1">
              {rawTopic.numericalWalkthrough.steps.map((st, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold mt-0.5">
                    {idx + 1}
                  </span>
                  <span>
                    <Rich content={st} />
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs sm:text-sm font-semibold text-emerald-950 dark:text-emerald-200">
              Result: {rawTopic.numericalWalkthrough.finalAnswer}
            </div>
          </div>
        </section>
      )}

      {/* 5. Important Points */}
      {rawTopic.importantPoints && rawTopic.importantPoints.length > 0 && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs font-black">
              4
            </span>
            <span>Key Exam Observations</span>
          </h3>
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 dark:bg-indigo-950/30 p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-2">
            {rawTopic.importantPoints.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <Rich content={pt} />
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Code Examples & Flowcharts */}
      {rawTopic.codeExamples && rawTopic.codeExamples.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            <FileCode2 className="h-4 w-4" />
            <span>Complete Tested C Programs ({rawTopic.codeExamples.length})</span>
          </div>
          <div className="space-y-4">
            {rawTopic.codeExamples.map((ex, idx) => (
              <CodeExampleCard key={idx} example={ex} index={idx + 1} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
