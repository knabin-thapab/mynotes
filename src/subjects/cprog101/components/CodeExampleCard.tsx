import { CodeExample } from '../types/textbook';
import { FlowchartDiagram } from './FlowchartDiagram';
import { CodeSnippetBlock, MarkdownRenderer } from './MarkdownRenderer';

interface CodeExampleCardProps {
  example: CodeExample;
  index: number;
}

export function CodeExampleCard({ example, index }: CodeExampleCardProps) {
  return (
    <div className="my-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 p-4 sm:p-5 space-y-3.5">
      <div>
        <div className="text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
          Program {index + 1} · Question
        </div>
        <div className="mt-1 font-semibold text-slate-950 dark:text-white">
          <MarkdownRenderer content={example.question} />
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
          Concept &amp; Logic
        </h5>
        <div className="mt-1">
          <MarkdownRenderer content={example.concept} />
        </div>
      </div>

      {example.algorithm && (
        <div>
          <h5 className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
            Algorithm
          </h5>
          <div className="mt-1">
            <MarkdownRenderer content={example.algorithm} />
          </div>
        </div>
      )}

      {example.flowchartId && <FlowchartDiagram id={example.flowchartId} />}

      <div>
        <h5 className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
          {example.language === 'cpp' ? 'C++ Program' : 'C Program'}
        </h5>
        <CodeSnippetBlock
          code={example.program}
          language={example.language || 'c'}
          label={example.language === 'cpp' ? 'C++ Program' : 'C Program'}
        />
      </div>

      <div>
        <h5 className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
          Output
        </h5>
        <pre className="mt-1.5 max-w-full overflow-x-auto rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 font-mono text-[13px] leading-relaxed text-slate-900 dark:text-emerald-300">
          <code>{example.output}</code>
        </pre>
      </div>

      <div>
        <h5 className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-400">
          Explanation
        </h5>
        <div className="mt-1">
          <MarkdownRenderer content={example.explanation} />
        </div>
      </div>

      <div className="rounded-md border border-amber-200/90 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-sm">
        <span className="font-semibold text-amber-900 dark:text-amber-300">
          Exam Tip:{' '}
        </span>
        <span className="text-amber-950 dark:text-amber-100">
          <MarkdownRenderer content={example.examTip} />
        </span>
      </div>
    </div>
  );
}
