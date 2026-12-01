import React, { useState, useCallback, useRef } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { useToolboxStore } from '../../store/toolboxStore';
import { DockNodeRenderer } from './DockNodeRenderer';
import { useTranslation } from '../../i18n';

/**
 * SecondarySideBar
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2D:
 * - Dynamic Recursive BSP DockNode Container: supports leaf tabs and split panes
 * - Clean hairline seam (p-0.5 outer margin) and rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white)
 * - Clean hairline sash splitter separating from central drawing area
 * - Full vertical height: Does NOT overlap or get occupied by the bottom terminal panel
 */
export const SecondarySideBar: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const { slots, secondarySidebarVisible, secondarySidebarWidth } = useWorkbenchLayout();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLDivElement>(null);

  const isLeft = toolbox.activityBarPosition === 'right'; // If main sidebar is right, auxiliary is left
  const root = slots.secondary_sidebar.root;

  // Handle Drag Resizing with direct DOM manipulation during drag for 60fps smoothness
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = secondarySidebarWidth;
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
      workbenchLayoutStore.setSecondarySidebarWidth(currentWidth);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [isLeft, secondarySidebarWidth]);

  if (!secondarySidebarVisible || !root) {
    return null;
  }

  return (
    <div
      id="layout-slot-secondary"
      className={`h-full flex ${isLeft ? 'flex-row-reverse' : 'flex-row'} shrink-0 select-none z-10`}
    >
      {/* 1. Vertical Splitter Sash (Hairline 3px) cleanly separating Central Drawing Layout from Right Sidebar */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={() => workbenchLayoutStore.setSecondarySidebarWidth(280)}
        className={`w-1 h-full cursor-col-resize transition-colors flex items-center justify-center ${
          isResizing ? 'bg-sky-500 ring-1 ring-sky-300' : 'bg-transparent hover:bg-sky-400/80'
        }`}
        title={t('sidebar.drag_resize', 'Drag to resize inspector sidebar (double-click to reset)')}
      >
        <div className="h-6 w-0.5 bg-slate-300 rounded-full" />
      </div>

      {/* 2. Secondary Sidebar Card Container with p-0.5 hairline margin (matching GPUI Slot 2D) */}
      <div
        ref={asideRef}
        style={{ width: `${secondarySidebarWidth}px` }}
        className="h-full p-0.5 overflow-hidden flex flex-col"
      >
        {/* Unified Card matching GPUI: rounded-lg border shadow-xs bg-white */}
        <aside
          aria-label="Secondary SideBar"
          className="size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col"
        >
          {/* Recursive BSP DockNode Tree Renderer */}
          <div className="flex-1 overflow-hidden relative">
            <DockNodeRenderer node={root} slot="secondary_sidebar" />
          </div>
        </aside>
      </div>
    </div>
  );
};
