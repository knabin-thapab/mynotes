import React from 'react';
import { UnifiedTopic, UnifiedChapter, SubjectModule } from '@/core/types';
import { TopicSection, ChapterData } from './types/textbook';
import { MathText, MathFormula } from '@/components/Rich';
import { PhysicsDiagram } from './components/DiagramRegistry';
import { SolutionSteps } from '@/components/SolutionSteps';
import { Lightbulb, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

interface TopicRendererProps {
  topic: UnifiedTopic;
  chapter: UnifiedChapter;
  subject: SubjectModule;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

export const PhysicsTopicRenderer: React.FC<TopicRendererProps> = ({ topic, chapter }) => {
  const rawTopic = topic.raw as TopicSection;
  const rawChapter = chapter.raw as ChapterData;
  if (!rawTopic) return null;

  return (
    <div className="space-y-8">
      {/* 1. Basic Understanding & Intuition */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-black">
            1
          </span>
          <span>Physical Concept & Intuition</span>
        </h3>
        <div className="space-y-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p className="leading-relaxed">
            <MathText text={rawTopic.basicUnderstanding} />
          </p>
          {rawTopic.realLifeExample && (
            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 p-3.5 border border-emerald-100 dark:border-emerald-900/40 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 flex items-start gap-2">
              <Lightbulb className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Everyday Real-World Intuition: </span>
                <MathText text={rawTopic.realLifeExample} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Official IOE Exam Definition & Physical Significance */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-black">
            2
          </span>
          <span>Exam Definition & Significance</span>
        </h3>
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3 text-slate-700 dark:text-slate-300">
          <div>
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              Standard Examination Definition:
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              <MathText text={rawTopic.examDefinition} />
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              Physical Meaning & Interpretation:
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <MathText text={rawTopic.physicalMeaning} />
            </p>
          </div>
        </div>
      </section>

      {/* 3. Key Formulas */}
      {rawTopic.formulas && rawTopic.formulas.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-black">
              3
            </span>
            <span>Mathematical Governing Equations</span>
          </h3>
          <div className="space-y-3">
            {rawTopic.formulas.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-2.5"
              >
                <div className="text-base font-bold text-slate-900 dark:text-white">{f.name}</div>
                <div className="my-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-3 text-center">
                  <MathFormula latex={f.latex} displayMode />
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Symbols: </span>
                    {f.symbols.map((s, idx) => (
                      <span key={idx} className="mr-2">
                        <span className="font-mono font-semibold">{s.symbol}</span>: {s.meaning} ({s.unit})
                        {idx < f.symbols.length - 1 ? '; ' : ''}
                      </span>
                    ))}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Calculates: </span>
                    <MathText text={f.calculates} />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Exam Cue: </span>
                    <MathText text={f.questionCue} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Physics Diagrams */}
      {rawTopic.diagramIds && rawTopic.diagramIds.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
            <BookOpen className="h-4 w-4" />
            <span>Technical Schematic Diagram</span>
          </div>
          <div className="space-y-4">
            {rawTopic.diagramIds.map((dId) => (
              <div
                key={dId}
                className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm"
              >
                <PhysicsDiagram id={dId} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Solved Worked Examples */}
      {(rawTopic.simpleExample || rawTopic.ioeExample) && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-black">
              4
            </span>
            <span>Numerical Worked Examples</span>
          </h3>
          <div className="space-y-4">
            {rawTopic.simpleExample && (
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
                  Foundation Solved Example
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={rawTopic.simpleExample.question} />
                </div>
                <SolutionSteps
                  solution={{
                    given: rawTopic.simpleExample.given,
                    find: rawTopic.simpleExample.toFind,
                    formula: rawTopic.simpleExample.formulaUsed,
                    steps: rawTopic.simpleExample.steps,
                    finalAnswer: rawTopic.simpleExample.finalAnswer,
                  }}
                  title="Step-by-Step Numerical Walkthrough"
                />
              </div>
            )}

            {rawTopic.ioeExample && (
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                  IOE Examination Standard Example
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={rawTopic.ioeExample.question} />
                </div>
                <SolutionSteps
                  solution={{
                    given: rawTopic.ioeExample.given,
                    find: rawTopic.ioeExample.toFind,
                    formula: rawTopic.ioeExample.formulaUsed,
                    steps: rawTopic.ioeExample.steps,
                    finalAnswer: rawTopic.ioeExample.finalAnswer,
                  }}
                  title="IOE Standard Numerical Solution"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. Exam Points */}
      {rawTopic.examPoints && rawTopic.examPoints.length > 0 && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-black">
              5
            </span>
            <span>Exam Cues & Repeated Concepts</span>
          </h3>
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 dark:bg-emerald-950/30 p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-2">
            {rawTopic.examPoints.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <MathText text={pt} />
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Chapter Derivations matching or relevant */}
      {rawChapter.derivations && rawChapter.derivations.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Chapter Derivations ({rawChapter.derivations.length})
            </h4>
            <span className="text-xs text-slate-500">Essential for 5 & 8 marks</span>
          </div>
          <div className="space-y-3">
            {rawChapter.derivations.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{d.title}</span>
                  <span className="rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-2 py-0.5 text-xs font-bold">
                    {d.marks} Marks
                  </span>
                </div>
                {d.examFrequencyNote && (
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    <span className="font-semibold">Note: </span>
                    {d.examFrequencyNote}
                  </p>
                )}
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Principle: </span>
                  <MathText text={d.basicPrinciple} />
                </div>
                {d.diagramId && (
                  <div className="my-2 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 p-2">
                    <PhysicsDiagram id={d.diagramId} />
                  </div>
                )}
                <SolutionSteps
                  solution={{
                    find: d.goal,
                    steps: d.steps.map((st) => ({
                      explanation: st.explanation,
                      math: st.math,
                    })),
                    finalAnswer: d.finalEquation,
                    examTip: d.conclusionNote,
                  }}
                  title="Full Analytical Derivation"
                  defaultOpen={false}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
