import React from 'react';
import { useOverlay } from '@/app/history';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

export const DiagramZoomModal: React.FC = () => {
  const { activeOverlay, closeOverlay, overlayData } = useOverlay();

  const isOpen = activeOverlay === 'zoom-diagram';
  if (!isOpen || !overlayData) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zoom diagram"
      className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md p-4 pt-safe pb-safe animate-in fade-in duration-150"
    >
      <div className="flex items-center justify-between pb-3 text-white border-b border-white/10">
        <span className="text-sm font-semibold truncate pr-4">
          {overlayData.title || 'Diagram Inspection'}
        </span>
        <button
          type="button"
          onClick={closeOverlay}
          aria-label="Close diagram zoom"
          className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-auto flex items-center justify-center p-2 overscroll-contain">
        <div className="max-w-full max-h-full bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-2xl overflow-auto">
          {overlayData.component}
        </div>
      </div>

      {overlayData.caption && (
        <div className="text-center text-xs text-slate-300 pt-2 border-t border-white/10">
          {overlayData.caption}
        </div>
      )}
    </div>
  );
};
