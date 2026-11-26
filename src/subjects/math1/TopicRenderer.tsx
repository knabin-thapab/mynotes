import React from 'react';
import { UnifiedTopic, UnifiedChapter, SubjectModule } from '@/core/types';
import { TextbookTopic } from './types/textbook';
import { MathText, CopyableFormulaBox } from '@/components/Rich';
import { MathVisual } from './components/MathVisuals';
import { SolutionSteps } from '@/components/SolutionSteps';
import { AlertTriangle, Lightbulb } from 'lucide-react';

interface TopicRendererProps {
  topic: UnifiedTopic;
  chapter: UnifiedChapter;
  subject: SubjectModule;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

export const MathTopicRenderer: React.FC<TopicRendererProps> = ({ topic }) => {
  const rawTopic = topic.raw as TextbookTopic;
  if (!rawTopic) return null;

  return (
    <div className="space-y-8">
      {/* 1. Basic Concept */}
      {rawTopic.basicConcept && rawTopic.basicConcept.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-xs font-black">
              1
            </span>
            <span>Basic Concept (From Ground Up)</span>
          </h3>
          <div className="space-y-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {rawTopic.basicConcept.map((para, idx) => (
              <p key={idx} className="leading-relaxed">
                <MathText text={para} />
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 2. Important Formulas */}
      {rawTopic.formulas && rawTopic.formulas.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-xs font-black">
              2
            </span>
            <span>Key Formulas & Exam Application</span>
          </h3>
          <div className="space-y-4">
            {rawTopic.formulas.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3"
              >
                <div className="text-base font-bold text-slate-900 dark:text-white">{f.name}</div>
                <CopyableFormulaBox latex={f.latex} />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm pt-1">
                  <div>
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      Meaning of Symbols:
                    </span>
                    <ul className="mt-1 space-y-1 text-slate-700 dark:text-slate-300">
                      {f.symbolMeanings.map((sym, sIdx) => (
                        <li key={sIdx} className="flex gap-1.5">
                          <span className="text-blue-500">•</span>
                          <span>
                            <MathText text={sym} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        What It Is Used For:
                      </span>
                      <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                        <MathText text={f.usedFor} />
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        When to Apply & How to Identify:
                      </span>
                      <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                        <MathText text={`${f.whenToApply} ${f.howToIdentify}`} />
                      </p>
                    </div>
                  </div>
                </div>

                {f.miniExample && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800/80">
                    <span className="font-bold text-slate-900 dark:text-slate-100">Quick Example: </span>
                    <MathText text={f.miniExample} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Visual Graph */}
      {rawTopic.visual && (
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            <Lightbulb className="h-4 w-4" />
            <span>Geometric Visualization</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm">
            <MathVisual
              visualId={rawTopic.visual.id}
              title={rawTopic.visual.title}
              explanation={rawTopic.visual.explanation}
            />
          </div>
        </section>
      )}

      {/* 3. Simple Foundation Example */}
      {rawTopic.simpleExample && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-xs font-black">
              3
            </span>
            <span>Foundation Solved Example</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              <MathText text={rawTopic.simpleExample.originalQuestion} />
            </div>
            <SolutionSteps
              solution={{
                given: rawTopic.simpleExample.givenData,
                find: rawTopic.simpleExample.requiredResult,
                formula: rawTopic.simpleExample.formulaSelected,
                whyFormula: rawTopic.simpleExample.whyFormulaFits,
                steps: rawTopic.simpleExample.steps,
                finalAnswer: rawTopic.simpleExample.finalAnswer,
                examTip: rawTopic.simpleExample.examShortcut,
              }}
              title="Foundation Example Solution"
            />
          </div>
        </section>
      )}

      {/* 4. IOE Engineering Standard Example */}
      {rawTopic.ioeExample && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-xs font-black">
              4
            </span>
            <span>IOE Exam Standard Example</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              <MathText text={rawTopic.ioeExample.originalQuestion} />
            </div>
            <SolutionSteps
              solution={{
                given: rawTopic.ioeExample.givenData,
                find: rawTopic.ioeExample.requiredResult,
                formula: rawTopic.ioeExample.formulaSelected,
                whyFormula: rawTopic.ioeExample.whyFormulaFits,
                steps: rawTopic.ioeExample.steps,
                finalAnswer: rawTopic.ioeExample.finalAnswer,
                examTip: rawTopic.ioeExample.examShortcut,
              }}
              title="IOE Standard Solution"
            />
          </div>
        </section>
      )}

      {/* 5. Exam Questions */}
      {rawTopic.examQuestions && rawTopic.examQuestions.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 text-xs font-black">
              5
            </span>
            <span>Relevant Past IOE Exam Questions</span>
          </h3>
          <div className="space-y-3">
            {rawTopic.examQuestions.map((eq) => (
              <div
                key={eq.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 font-bold">
                    {eq.sourceLabel}
                  </span>
                  {eq.marks && (
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 font-semibold">
                      {eq.marks}
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={eq.solution.originalQuestion} />
                </div>
                <SolutionSteps
                  solution={{
                    given: eq.solution.givenData,
                    find: eq.solution.requiredResult,
                    formula: eq.solution.formulaSelected,
                    whyFormula: eq.solution.whyFormulaFits,
                    steps: eq.solution.steps,
                    finalAnswer: eq.solution.finalAnswer,
                    examTip: eq.solution.examShortcut,
                  }}
                  title="Full Exam Solution"
                  defaultOpen={false}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Common Mistakes */}
      {rawTopic.commonMistakes && rawTopic.commonMistakes.length > 0 && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 text-xs font-black">
              6
            </span>
            <span>Common Exam Pitfalls & Avoidance</span>
          </h3>
          <div className="space-y-2.5">
            {rawTopic.commonMistakes.map((cm, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 text-xs sm:text-sm dark:border-amber-900/50 dark:bg-amber-950/20"
              >
                <div className="flex items-start gap-2 font-bold text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Mistake: <MathText text={cm.mistake} />
                  </span>
                </div>
                <p className="mt-1.5 pl-6 text-slate-700 dark:text-slate-300">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">Correction: </span>
                  <MathText text={cm.correction} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
