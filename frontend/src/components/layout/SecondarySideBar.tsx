import { useTranslation, t } from '../../i18n';
import React, { useState, useCallback, useRef } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { useToolboxStore } from '../../store/toolboxStore';
import { featureRegistry } from '../../plugin/featureRegistry';

export const SecondarySideBar: React.FC = () => {
  const toolbox = useToolboxStore();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLElement>(null);

  const isLeft = toolbox.activityBarPosition === 'right'; // If main sidebar is right, auxiliary is left

  // Handle Drag Resizing with direct DOM manipulation during drag for 60fps smoothness
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = toolbox.secondarySidebarWidth;
    let currentWidth = startWidth;
    let rafId: number | null = null;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      // If on the right, dragging left increases width
      const rawWidth = isLeft ? startWidth + deltaX : startWidth - deltaX;
      currentWidth = Math.max(180, Math.min(rawWidth, 600));

      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (asideRef.current) {
          asideRef.current.style.width = `${currentWidth}px`;
        }
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      toolbox.setSecondarySidebarWidth(currentWidth);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [isLeft, toolbox]);

  if (!toolbox.secondarySidebarVisible) {
    return null;
  }

  return (
    <aside
      ref={asideRef}
      aria-label="Secondary SideBar"
      style={{ width: `${toolbox.secondarySidebarWidth}px` }}
      className={`h-full flex flex-col bg-slate-50 ${
        isLeft ? 'border-r' : 'border-l'
      } border-slate-200 select-none shrink-0 relative ${
        isResizing ? '' : 'transition-[width] duration-75'
      }`}
    >
      {/* 1. Header Bar: Secondary Side Bar Title + Controls */}
      <div className="h-9 px-3 flex items-center justify-between border-b border-slate-200/90 bg-slate-100/90 text-slate-700 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600 shrink-0" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800 truncate">
            {t('sidebar.properties_inspector', 'PROPERTIES INSPECTOR')}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Close Auxiliary Bar (⌥⌘B) */}
          <button
            onClick={() => toolbox.setSecondarySidebarVisible(false)}
            className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors"
            title={t('sidebar.hide_secondary', 'Hide Secondary SideBar (⌥⌘B)')}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Main Inspector Content */}
      <div className="flex-1 overflow-hidden relative bg-white">
        {(() => { const Comp = featureRegistry.getPanel('inspector'); return Comp ? <Comp /> : null; })()}
      </div>

      {/* 3. Drag Resize Handle */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={() => toolbox.setSecondarySidebarWidth(280)}
        className={`absolute top-0 bottom-0 ${
          isLeft ? '-right-1' : '-left-1'
        } w-2 cursor-col-resize z-30 group flex items-center justify-center`}
        title={t('sidebar.drag_resize', 'Drag to resize inspector width (Double click to reset)')}
      >
        <div
          className={`w-0.5 h-full group-hover:bg-sky-500 transition-colors ${
            isResizing ? 'bg-sky-500' : 'bg-transparent'
          }`}
        />
      </div>
    </aside>
  );
};
