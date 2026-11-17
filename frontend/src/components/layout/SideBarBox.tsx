import React, { useState, useCallback, useRef } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { getViewMeta, renderViewContent } from '../../store/workbenchViews';
import { useToolboxStore } from '../../store/toolboxStore';
import { ActivityBar } from './ActivityBar';
import { X, GripVertical } from 'lucide-react';
import { useTranslation } from '../../i18n';

/**
 * SideBarBox
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2B:
 * - Dynamic View Container: renders whichever view is currently assigned to 'primary_sidebar'
 * - Clean hairline seam (p-0.5 outer margin) and rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white)
 * - Clean hairline sash splitter separating from central workspace
 * - Pure Drag & Drop: header grip allows dragging the view to bottom panel or right sidebar; NO redundant dock buttons!
 */
export const SideBarBox: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const { primarySidebarVisible, primarySidebarWidth, slotViews, activeTabs } = useWorkbenchLayout();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLDivElement>(null);

  const isLeft = toolbox.activityBarPosition !== 'right';
  const viewsInSlot = slotViews.primary_sidebar || [];
  const activeViewId = activeTabs.primary_sidebar || viewsInSlot[0] || '';
  const activeMeta = getViewMeta(activeViewId);
  const ActiveIcon = activeMeta.icon;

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

  if (!primarySidebarVisible || viewsInSlot.length === 0) {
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

          {/* Clean Single-Title Header with Drag Grip strictly matching GPUI render_dock_pane header */}
          <div className="h-8 px-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs select-none shrink-0">
            {/* View Title + Drag Grip: pure drag & drop */}
            <div
              onMouseDown={(e) => {
                if (e.button === 0) {
                  e.stopPropagation();
                  workbenchLayoutStore.startViewDrag(activeViewId, 'primary_sidebar', e.clientX, e.clientY);
                }
              }}
              className="flex items-center gap-1.5 min-w-0 cursor-grab active:cursor-grabbing hover:text-sky-600 transition-colors group"
              title="按住拖拽可将该视图自由停靠到底部或右侧侧边栏"
            >
              <GripVertical className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 shrink-0" />
              <ActiveIcon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 truncate">
                {activeMeta.title}
              </span>
            </div>

            {/* Header Right: Only close button, zero redundant dock buttons */}
            <div className="flex items-center shrink-0">
              <button
                onClick={() => workbenchLayoutStore.togglePrimarySidebar(false)}
                className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                title={t('menu.view.primary_sidebar', 'Hide Primary SideBar (⌘B)')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main View Content */}
          <div className="flex-1 overflow-auto relative bg-white">
            {renderViewContent(activeViewId)}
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
        title="拖动调整侧边栏宽度 (双击重置)"
      >
        <div className="h-6 w-0.5 bg-slate-300 rounded-full" />
      </div>
    </div>
  );
};
