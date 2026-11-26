import React, { useState } from 'react';
import { Rich, MathText, MathFormula } from './Rich';
import { ChevronDown, ChevronUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { UnifiedSolution } from '@/core/types';

interface SolutionStepsProps {
  solution: UnifiedSolution;
  title?: string;
  defaultOpen?: boolean;
}

export const SolutionSteps: React.FC<SolutionStepsProps> = ({
  solution,
  title = 'Step-by-Step Solution',
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-slate-50 dark:bg-slate-850 px-4 py-3 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <span>{title}</span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-slate-500" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-500" />
        )}
      </button>

      {isOpen && (
        <div className="p-4 space-y-4 text-sm text-slate-800 dark:text-slate-200 divide-y divide-slate-100 dark:divide-slate-800/60">
          {/* 1. Given Data */}
          {solution.given && solution.given.length > 0 && (
            <div className="pt-2 first:pt-0">
              <h5 className="mb-1.5 text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                1. Given Data
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {solution.given.map((item, idx) => {
                  if (typeof item === 'string') {
                    return (
                      <div key={idx} className="rounded-lg bg-slate-50 dark:bg-slate-950/60 p-2 border border-slate-100 dark:border-slate-800">
                        <MathText text={item} />
                      </div>
                    );
                  }
                  return (
                    <div key={idx} className="rounded-lg bg-slate-50 dark:bg-slate-950/60 p-2 border border-slate-100 dark:border-slate-800">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{item.label}: </span>
                      <span>{item.original}</span>
                      {item.siValue && item.siValue !== item.original && (
                        <span className="text-slate-500 dark:text-slate-400"> (SI: {item.siValue})</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. What Is Asked / To Find */}
          {solution.find && (
            <div className="pt-3">
              <h5 className="mb-1 text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                2. Required to Find
              </h5>
              <p className="text-sm">
                <MathText text={solution.find} />
              </p>
            </div>
          )}

          {/* 3. Selected Formula & Reasoning */}
          {solution.formula && (
            <div className="pt-3">
              <h5 className="mb-1 text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                3. Applicable Formula
              </h5>
              <div className="my-1.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 p-2.5 border border-blue-100 dark:border-blue-900/50">
                <MathFormula latex={solution.formula} displayMode />
                {solution.whyFormula && (
                  <p className="mt-1 text-xs text-blue-900 dark:text-blue-200">
                    <span className="font-semibold">Why this fits: </span>
                    <MathText text={solution.whyFormula} />
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 4. Calculation Steps */}
          {solution.steps && solution.steps.length > 0 && (
            <div className="pt-3">
              <h5 className="mb-2 text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                4. Step-by-Step Execution
              </h5>
              <div className="space-y-2.5">
                {solution.steps.map((st, sIdx) => {
                  if (typeof st === 'string') {
                    return (
                      <div key={sIdx} className="flex gap-2.5 text-xs sm:text-sm">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200">
                          {sIdx + 1}
                        </span>
                        <div className="pt-0.5 min-w-0 flex-1">
                          <MathText text={st} />
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={sIdx} className="rounded-lg bg-slate-50/80 dark:bg-slate-950/40 p-2.5 border border-slate-100 dark:border-slate-800">
                      {st.title && (
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Step {sIdx + 1}: {st.title}
                        </div>
                      )}
                      {st.math && <MathFormula latex={st.math} displayMode />}
                      {st.explanation && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          <MathText text={st.explanation} />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Raw markdown solution (e.g. C program / theory answers) */}
          {solution.rawMarkdown && (
            <div className="pt-3">
              <Rich content={solution.rawMarkdown} />
            </div>
          )}

          {/* Code program output */}
          {solution.codeProgram && (
            <div className="pt-3">
              <Rich content={`\`\`\`c\n${solution.codeProgram}\n\`\`\``} />
              {solution.codeOutput && (
                <div className="mt-2 rounded-lg bg-black/60 p-2.5 font-mono text-xs text-emerald-400 border border-slate-800">
                  <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    Verified Output
                  </div>
                  <pre className="overflow-x-auto whitespace-pre-wrap">{solution.codeOutput}</pre>
                </div>
              )}
            </div>
          )}

          {/* 5. Highlighted Final Answer */}
          {solution.finalAnswer && (
            <div className="pt-3">
              <div className="rounded-xl border border-emerald-300/80 dark:border-emerald-700/60 bg-emerald-50/80 dark:bg-emerald-950/40 p-3 flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold tracking-wider text-emerald-800 dark:text-emerald-300 uppercase mb-0.5">
                    Final Answer
                  </div>
                  <div className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                    <MathText text={solution.finalAnswer} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Exam Shortcut / Tip */}
          {solution.examTip && (
            <div className="pt-2 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-lg border border-amber-200 dark:border-amber-900/40">
              <span className="font-bold">Exam Cue: </span>
              <MathText text={solution.examTip} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
