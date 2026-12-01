import React, { useState, useCallback, useRef } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { useToolboxStore } from '../../store/toolboxStore';
import { ActivityBar } from './ActivityBar';
import { DockNodeRenderer } from './DockNodeRenderer';
import { useTranslation } from '../../i18n';

/**
 * SideBarBox
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2B:
 * - Dynamic Recursive BSP DockNode Container: supports leaf tabs and split panes
 * - Clean hairline seam (p-0.5 outer margin) and rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white)
 * - Clean hairline sash splitter separating from central workspace
 */
export const SideBarBox: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const { slots, primarySidebarVisible, primarySidebarWidth } = useWorkbenchLayout();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLDivElement>(null);

  const isLeft = toolbox.activityBarPosition !== 'right';
  const root = slots.primary_sidebar.root;

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = primarySidebarWidth;
    let currentWidth = startWidth;
    let rafId: number | null = null;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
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
      workbenchLayoutStore.setPrimarySidebarWidth(currentWidth);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [isLeft, primarySidebarWidth]);

  if (!primarySidebarVisible || !root) {
    return null;
  }

  return (
    <div
      id="layout-slot-primary"
      className={`h-full flex ${isLeft ? 'flex-row' : 'flex-row-reverse'} shrink-0 select-none z-10`}
    >
      {/* 1. Sidebar Card Container with p-0.5 hairline margin (matching GPUI Slot 2B) */}
      <div
        ref={asideRef}
        style={{ width: `${primarySidebarWidth}px` }}
        className="h-full p-0.5 overflow-hidden flex flex-col"
      >
        <aside
          aria-label="Primary SideBar"
          className="size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col"
        >
          {/* Horizontal Activity Bar when docked at Top */}
          {toolbox.activityBarVisible && toolbox.activityBarPosition === 'top' && (
            <ActivityBar layoutMode="horizontal" />
          )}

          {/* Recursive BSP DockNode Tree Renderer */}
          <div className="flex-1 overflow-hidden relative">
            <DockNodeRenderer node={root} slot="primary_sidebar" />
          </div>

          {/* Horizontal Activity Bar when docked at Bottom */}
          {toolbox.activityBarVisible && toolbox.activityBarPosition === 'bottom' && (
            <ActivityBar layoutMode="horizontal" />
          )}
        </aside>
      </div>

      {/* 2. Vertical Splitter Sash (Hairline 3px) cleanly separating Left Sidebar from Central Workspace */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={() => workbenchLayoutStore.setPrimarySidebarWidth(260)}
        className={`w-1 h-full cursor-col-resize transition-colors flex items-center justify-center ${
          isResizing ? 'bg-sky-500 ring-1 ring-sky-300' : 'bg-transparent hover:bg-sky-400/80'
        }`}
        title={t('sidebar.drag_resize_primary', 'Drag to resize sidebar (double-click to reset)')}
      >
        <div className="h-6 w-0.5 bg-slate-300 rounded-full" />
      </div>
    </div>
  );
};
