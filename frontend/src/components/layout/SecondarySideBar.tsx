import { useTranslation, t } from '../../i18n';
import React, { useState, useCallback, useRef } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { useToolboxStore } from '../../store/toolboxStore';
import { featureRegistry } from '../../plugin/featureRegistry';

/**
 * SecondarySideBar
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2D:
 * - Visually separated from the central drawing layout by a 5px vertical sash splitter and padding (p-1.5)
 * - Independent rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white)
 * - Does NOT overlap or get occupied by the bottom terminal panel
 */
export const SecondarySideBar: React.FC = () => {
  const toolbox = useToolboxStore();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLDivElement>(null);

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
    <div className={`h-full flex ${isLeft ? 'flex-row-reverse' : 'flex-row'} shrink-0 select-none z-10`}>
      {/* 1. Vertical Splitter Sash (5px) cleanly separating Central Drawing Layout from Right Sidebar */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={() => toolbox.setSecondarySidebarWidth(280)}
        className={`w-1.5 h-full cursor-col-resize transition-colors flex items-center justify-center ${
          isResizing ? 'bg-sky-500 ring-2 ring-sky-300' : 'bg-transparent hover:bg-sky-400/80'
        }`}
        title={t('sidebar.drag_resize', '拖动调整属性侧边栏宽度 (双击重置)')}
      >
        <div className="h-8 w-0.5 bg-slate-300 rounded-full" />
      </div>

      {/* 2. Secondary Sidebar Card Container with p-1.5 outer margin (matching GPUI Slot 2D) */}
      <div
        ref={asideRef}
        style={{ width: `${toolbox.secondarySidebarWidth}px` }}
        className="h-full p-1.5 overflow-hidden flex flex-col"
      >
        {/* Unified Card matching GPUI: rounded-lg border shadow-xs bg-white */}
        <aside
          aria-label="Secondary SideBar"
          className="size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col"
        >
          {/* Header Bar: Secondary Side Bar Title + Controls */}
          <div className="h-8 px-2.5 flex items-center justify-between border-b border-slate-200/90 bg-slate-50 text-slate-700 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 truncate">
                {t('sidebar.properties_inspector', 'PROPERTIES INSPECTOR')}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Close Auxiliary Bar (⌥⌘B) */}
              <button
                onClick={() => toolbox.setSecondarySidebarVisible(false)}
                className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                title={t('sidebar.hide_secondary', 'Hide Secondary SideBar (⌥⌘B)')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Inspector Content */}
          <div className="flex-1 overflow-auto relative bg-white">
            {(() => { const Comp = featureRegistry.getPanel('inspector'); return Comp ? <Comp /> : null; })()}
          </div>
        </aside>
      </div>
    </div>
  );
};
