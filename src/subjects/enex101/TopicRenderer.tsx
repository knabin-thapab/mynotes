import React from 'react';
import { UnifiedTopic, UnifiedChapter, SubjectModule } from '@/core/types';
import { TopicSection, ChapterData } from './types/textbook';
import { MathText, MathFormula } from '@/components/Rich';
import { CircuitDiagramRenderer } from './components/diagrams/CircuitDiagramRenderer';
import { InteractiveSimulator } from './components/InteractiveSimulators';
import { SolutionSteps } from '@/components/SolutionSteps';
import { Zap, AlertTriangle, Lightbulb, Activity } from 'lucide-react';

interface TopicRendererProps {
  topic: UnifiedTopic;
  chapter: UnifiedChapter;
  subject: SubjectModule;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

export const EnexTopicRenderer: React.FC<TopicRendererProps> = ({ topic, chapter }) => {
  const rawTopic = topic.raw as TopicSection;
  const rawChapter = chapter.raw as ChapterData;
  if (!rawTopic) return null;

  return (
    <div className="space-y-8">
      {/* 1. Basic Understanding & Real-life Examples */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
            1
          </span>
          <span>Physical Circuit Concept</span>
        </h3>
        <div className="space-y-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p className="leading-relaxed">
            <MathText text={rawTopic.basicUnderstanding.summary} />
          </p>
          {rawTopic.basicUnderstanding.realLifeExamples && rawTopic.basicUnderstanding.realLifeExamples.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {rawTopic.basicUnderstanding.realLifeExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-amber-200/80 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/20 p-3"
                >
                  <div className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-1 flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" />
                    <span>{ex.device}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <MathText text={ex.connection} />
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Circuit Simulator */}
      {rawChapter.interactiveWidgetId && (
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            <Activity className="h-4 w-4" />
            <span>Interactive Circuit Simulator</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm">
            <InteractiveSimulator widgetId={rawChapter.interactiveWidgetId} />
          </div>
        </section>
      )}

      {/* 2. Technical Definition */}
      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
            2
          </span>
          <span>Technical Definition (IOE Exam Standard)</span>
        </h3>
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
          <MathText text={rawTopic.technicalDefinition} />
        </div>
      </section>

      {/* 3. Working Principle */}
      {rawTopic.workingPrinciple && rawTopic.workingPrinciple.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
              3
            </span>
            <span>Working Principle</span>
          </h3>
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm">
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {rawTopic.workingPrinciple.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 text-[11px] font-bold mt-0.5">
                    {idx + 1}
                  </span>
                  <span>
                    <MathText text={step} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 4. Formulas */}
      {rawTopic.formulas && rawTopic.formulas.length > 0 && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
              4
            </span>
            <span>Governing Circuit Formulas</span>
          </h3>
          <div className="space-y-3">
            {rawTopic.formulas.map((f, fIdx) => (
              <div
                key={fIdx}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-2.5"
              >
                <div className="text-base font-bold text-slate-900 dark:text-white">{f.name}</div>
                <div className="my-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 p-3 text-center">
                  <MathFormula latex={f.expression} displayMode />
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
                    <span className="font-semibold text-slate-700 dark:text-slate-200">When to use: </span>
                    <MathText text={f.whenToUse} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Circuit Diagrams */}
      {rawTopic.diagrams && rawTopic.diagrams.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
            <Lightbulb className="h-4 w-4" />
            <span>Circuit Schematics & Behavior</span>
          </div>
          <div className="space-y-4">
            {rawTopic.diagrams.map((d) => (
              <div
                key={d.id}
                className="overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 shadow-sm space-y-3"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{d.title}</div>
                <CircuitDiagramRenderer id={d.id} title={d.title} caption={d.caption} />
                <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                  {d.caption}
                </p>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 text-xs space-y-1 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="font-semibold">Current Flow: </span>
                    <MathText text={d.currentFlow} />
                  </div>
                  <div>
                    <span className="font-semibold">Voltage Behavior: </span>
                    <MathText text={d.voltageBehavior} />
                  </div>
                  <div>
                    <span className="font-semibold">Dynamic Change: </span>
                    <MathText text={d.inputChangeEffect} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Solved Examples */}
      {(rawTopic.simpleExample || rawTopic.ioeExample) && (
        <section className="space-y-3">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
              5
            </span>
            <span>Numerical Problems</span>
          </h3>
          <div className="space-y-4">
            {rawTopic.simpleExample && (
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                  Basic Practice: {rawTopic.simpleExample.title}
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={rawTopic.simpleExample.question} />
                </div>
                <SolutionSteps
                  solution={{
                    given: rawTopic.simpleExample.given,
                    find: rawTopic.simpleExample.asking,
                    formula: rawTopic.simpleExample.formula,
                    whyFormula: rawTopic.simpleExample.formulaReason,
                    steps: rawTopic.simpleExample.steps.map((s) => ({
                      title: s.label,
                      explanation: s.detail,
                    })),
                    finalAnswer: rawTopic.simpleExample.finalAnswer,
                    examTip: rawTopic.simpleExample.verification,
                  }}
                  title="Numerical Walkthrough"
                />
              </div>
            )}

            {rawTopic.ioeExample && (
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">
                  IOE Exam-Level Problem: {rawTopic.ioeExample.title}
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MathText text={rawTopic.ioeExample.question} />
                </div>
                <SolutionSteps
                  solution={{
                    given: rawTopic.ioeExample.given,
                    find: rawTopic.ioeExample.asking,
                    formula: rawTopic.ioeExample.formula,
                    whyFormula: rawTopic.ioeExample.formulaReason,
                    steps: rawTopic.ioeExample.steps.map((s) => ({
                      title: s.label,
                      explanation: s.detail,
                    })),
                    finalAnswer: rawTopic.ioeExample.finalAnswer,
                    examTip: rawTopic.ioeExample.verification,
                  }}
                  title="Official Examination Solution"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. Common Mistakes */}
      {rawTopic.commonMistakes && rawTopic.commonMistakes.length > 0 && (
        <section className="space-y-2">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 text-xs font-black">
              6
            </span>
            <span>Common Exam Traps & Avoidance</span>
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
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">Fix: </span>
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
