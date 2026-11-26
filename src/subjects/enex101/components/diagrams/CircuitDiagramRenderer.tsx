import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { DiagramId } from '../../types/textbook';
import { renderDiagramCh1To3 } from './DiagramsCh1To3';
import { renderDiagramCh4To6 } from './DiagramsCh4To6';

interface CircuitDiagramRendererProps {
  id: DiagramId;
  title?: string;
  caption?: string;
  compact?: boolean;
}

export const CircuitDiagramRenderer: React.FC<CircuitDiagramRendererProps> = ({
  id,
  title,
  caption,
  compact = false,
}) => {
  const [zoomed, setZoomed] = useState(false);

  const svgContent = renderDiagramCh1To3(id) ?? renderDiagramCh4To6(id);
  if (!svgContent) return null;

  return (
    <>
      <figure
        className={`rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ${
          compact ? 'p-3' : 'p-4'
        } print-break-inside-avoid`}
      >
        {(title || !compact) && (
          <div className="flex items-center justify-between gap-2 mb-2">
            {title ? (
              <figcaption className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {title}
              </figcaption>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={`Enlarge ${title ?? 'circuit diagram'}`}
              className="no-print inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[36px]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Enlarge</span>
            </button>
          </div>
        )}

        <div className="w-full overflow-hidden rounded-lg bg-slate-50/70 dark:bg-slate-950/60 p-2 sm:p-3">
          {svgContent}
        </div>

        {caption && (
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {caption}
          </p>
        )}
      </figure>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                {title ?? 'Circuit Diagram'}
              </h4>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close diagram"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-3 sm:p-5 overflow-x-auto">
              {svgContent}
            </div>
            {caption && (
              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
