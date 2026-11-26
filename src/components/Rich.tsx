import React, { useMemo, useState } from 'react';
import katex from 'katex';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                               C Code Syntax                                */
/* -------------------------------------------------------------------------- */

const C_KEYWORDS = new Set([
  'auto', 'break', 'case', 'const', 'continue', 'default', 'do', 'else',
  'enum', 'extern', 'for', 'goto', 'if', 'register', 'return', 'sizeof',
  'static', 'struct', 'switch', 'typedef', 'union', 'volatile', 'while',
  'class', 'public', 'private', 'protected', 'virtual', 'new', 'delete',
  'using', 'namespace', 'true', 'false',
]);

const C_TYPES = new Set([
  'char', 'double', 'float', 'int', 'long', 'short', 'signed', 'unsigned',
  'void', 'FILE', 'size_t', 'bool', 'string',
]);

export function highlightCCode(code: string): React.ReactNode[] {
  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#\s*[a-zA-Z_]+[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFlLuU]*\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/gm;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }

    const token = match[0];
    let cls = '';

    if (token.startsWith('//') || token.startsWith('/*')) {
      cls = 'text-slate-400 italic';
    } else if (/^\s*#/.test(token)) {
      cls = 'text-sky-400 font-medium dark:text-sky-300';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      cls = 'text-emerald-400 dark:text-emerald-300';
    } else if (/^\d/.test(token)) {
      cls = 'text-amber-400 dark:text-amber-300';
    } else if (C_KEYWORDS.has(token)) {
      cls = 'text-indigo-400 font-semibold dark:text-indigo-300';
    } else if (C_TYPES.has(token)) {
      cls = 'text-cyan-400 font-medium dark:text-cyan-300';
    }

    if (cls) {
      nodes.push(
        <span key={key++} className={cls}>
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}

export function CodeSnippetBlock({
  code,
  language = 'c',
  label,
  output,
}: {
  code: string;
  language?: string;
  label?: string;
  output?: string;
}) {
  const [copied, setCopied] = useState(false);
  const cleanCode = (code || '').replace(/\n$/, '');
  const langLower = (language || '').toLowerCase();
  const shouldHighlight = langLower === 'c' || langLower === 'cpp' || langLower === 'c++';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900 text-slate-100 shadow-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs text-slate-300">
        <span className="font-mono font-semibold tracking-wider text-sky-400 uppercase">
          {label || (langLower ? langLower : 'C PROGRAM')}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="max-w-full overflow-x-auto p-4 text-[13px] leading-[1.65] font-mono text-slate-100 overscroll-x-contain">
        <code>{shouldHighlight ? highlightCCode(cleanCode) : cleanCode}</code>
      </pre>

      {output && (
        <div className="border-t border-slate-800 bg-black/50 p-3">
          <div className="mb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase font-mono">
            Program Output
          </div>
          <pre className="max-w-full overflow-x-auto font-mono text-xs text-emerald-400 leading-relaxed">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                KaTeX Math                                  */
/* -------------------------------------------------------------------------- */

export interface MathFormulaProps {
  latex?: string;
  math?: string;
  displayMode?: boolean;
  display?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  math,
  displayMode,
  display,
  className = '',
}) => {
  const expr = (latex || math || '').trim();
  const isDisplay = displayMode ?? display ?? false;

  const html = useMemo(() => {
    if (!expr) return '';
    try {
      return katex.renderToString(expr, {
        displayMode: isDisplay,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return expr;
    }
  }, [expr, isDisplay]);

  if (!expr) return null;

  if (isDisplay) {
    return (
      <div
        className={`my-2 max-w-full overflow-x-auto py-1 text-slate-900 dark:text-slate-100 text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline max-w-full overflow-x-auto align-middle px-0.5 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const MathExpr = MathFormula;

export const CopyableFormulaBox: React.FC<{ latex: string; label?: string }> = ({ latex, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="relative my-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/60 shadow-sm">
      <div className="flex items-center justify-between pb-1 text-xs">
        <span className="font-semibold text-slate-600 dark:text-slate-300">{label || 'Formula'}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy formula LaTeX"
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy LaTeX</span>
            </>
          )}
        </button>
      </div>
      <MathFormula latex={latex} displayMode />
    </div>
  );
};

export function splitFormulaParts(latex: string): string[] {
  if (latex.includes('\\begin{')) {
    return [latex];
  }
  const parts = latex
    .split(/,\s*(?:\\qquad|\\quad|\\;)\s*/g)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [latex];
}

export const MultiFormulaDisplay: React.FC<{ latex: string; compact?: boolean }> = ({ latex, compact = false }) => {
  const parts = useMemo(() => splitFormulaParts(latex), [latex]);

  if (parts.length === 1) {
    return <MathFormula latex={parts[0]} displayMode />;
  }

  return (
    <div className={`flex flex-col ${compact ? 'gap-1' : 'gap-2 divide-y divide-slate-200 dark:divide-slate-800'}`}>
      {parts.map((part, idx) => (
        <div key={idx} className={idx > 0 && !compact ? 'pt-2' : ''}>
          <MathFormula latex={part} displayMode />
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                            Mixed Prose & Math                              */
/* -------------------------------------------------------------------------- */

export const MathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const segments = useMemo(() => {
    if (!text) return [];
    const result: { type: 'text' | 'inline' | 'display'; content: string }[] = [];
    const displayRegex = /\$\$([\s\S]*?)\$\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    const pushInlineAndText = (chunk: string) => {
      const inlineRegex = /\$([^$\n]+?)\$/g;
      let iLast = 0;
      let iMatch: RegExpExecArray | null;
      while ((iMatch = inlineRegex.exec(chunk)) !== null) {
        if (iMatch.index > iLast) {
          result.push({ type: 'text', content: chunk.slice(iLast, iMatch.index) });
        }
        result.push({ type: 'inline', content: iMatch[1].trim() });
        iLast = iMatch.index + iMatch[0].length;
      }
      if (iLast < chunk.length) {
        result.push({ type: 'text', content: chunk.slice(iLast) });
      }
    };

    while ((match = displayRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        pushInlineAndText(text.slice(lastIndex, match.index));
      }
      result.push({ type: 'display', content: match[1].trim() });
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < text.length) {
      pushInlineAndText(text.slice(lastIndex));
    }
    return result;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display') {
          return <MathFormula key={idx} latex={seg.content} displayMode />;
        }
        if (seg.type === 'inline') {
          return <MathFormula key={idx} latex={seg.content} displayMode={false} />;
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </span>
  );
};

export const RichMathText = MathText;

/* -------------------------------------------------------------------------- */
/*                            Unified Rich Renderer                           */
/* -------------------------------------------------------------------------- */

interface RichProps {
  content?: string;
  text?: string;
  math?: string;
  latex?: string;
  className?: string;
}

export function Rich({ content, text, math, latex, className = '' }: RichProps) {
  const rawText = content || text || '';
  const singleMath = math || latex;

  if (singleMath) {
    return <MathFormula latex={singleMath} displayMode className={className} />;
  }

  if (!rawText) return null;

  // If text contains code fences (```) or markdown headers, render with ReactMarkdown
  const hasMarkdown = rawText.includes('```') || rawText.includes('# ') || rawText.includes('| ') || rawText.includes('* ');

  if (!hasMarkdown) {
    return <MathText text={rawText} className={className} />;
  }

  return (
    <div className={`min-w-0 max-w-full break-words leading-relaxed space-y-2 text-slate-800 dark:text-slate-200 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-4 mb-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-3.5 mb-1.5 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-3 mb-1 text-base font-semibold text-slate-900 dark:text-slate-100">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-2.5 mb-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {children}
            </h4>
          ),
          p: ({ children }) => {
            const str = typeof children === 'string' ? children : '';
            if (str && (str.includes('$') || str.includes('$$'))) {
              return <p className="leading-relaxed"><MathText text={str} /></p>;
            }
            return <p className="leading-relaxed">{children}</p>;
          },
          ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>,
          ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-5">{children}</ol>,
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-2.5 rounded-lg border-l-4 border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 px-3.5 py-2 text-slate-800 dark:text-slate-200">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="my-3 max-w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <table className="w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-xs font-semibold">
              {children}
            </thead>
          ),
          th: ({ children }) => <th className="px-3 py-2 whitespace-nowrap">{children}</th>,
          td: ({ children }) => (
            <td className="border-t border-slate-100 dark:border-slate-800 px-3 py-2 align-top">{children}</td>
          ),
          code: ({ className: codeClassName, children, ...props }) => {
            const isBlock = Boolean(codeClassName) || String(children ?? '').includes('\n');
            if (isBlock) {
              const langMatch = /language-(\w+)/.exec(codeClassName || '');
              return (
                <CodeSnippetBlock
                  code={String(children ?? '')}
                  language={langMatch ? langMatch[1] : 'c'}
                />
              );
            }
            return (
              <code
                className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-900 dark:text-slate-100"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {rawText}
      </ReactMarkdown>
    </div>
  );
}

export const MarkdownRenderer = Rich;
