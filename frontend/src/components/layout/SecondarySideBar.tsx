import { useTranslation } from '../../i18n';
import React, { useState, useCallback, useRef } from 'react';
import { X, GripVertical } from 'lucide-react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { getViewMeta, renderViewContent } from '../../store/workbenchViews';
import { useToolboxStore } from '../../store/toolboxStore';

/**
 * SecondarySideBar
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2D:
 * - Dynamic View Container: renders whichever view is currently assigned to 'secondary_sidebar'
 * - Clean hairline seam (p-0.5 outer margin) and rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white)
 * - Clean hairline sash splitter separating from central drawing area
 * - Full vertical height: Does NOT overlap or get occupied by the bottom terminal panel
 * - Pure Drag & Drop: header grip allows dragging the view to left sidebar or bottom panel; NO redundant corner buttons!
 */
export const SecondarySideBar: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const { secondarySidebarVisible, secondarySidebarWidth, slotViews, activeTabs } = useWorkbenchLayout();
  const [isResizing, setIsResizing] = useState(false);
  const asideRef = useRef<HTMLDivElement>(null);

  const isLeft = toolbox.activityBarPosition === 'right'; // If main sidebar is right, auxiliary is left
  const viewsInSlot = slotViews.secondary_sidebar || [];
  const activeViewId = activeTabs.secondary_sidebar || viewsInSlot[0] || '';
  const activeMeta = getViewMeta(activeViewId);
  const ActiveIcon = activeMeta.icon;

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

  if (!secondarySidebarVisible || viewsInSlot.length === 0) {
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
        title={t('sidebar.drag_resize', '拖动调整属性侧边栏宽度 (双击重置)')}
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
          {/* Header Bar: Secondary Side Bar Title with Drag Grip */}
          <div className="h-8 px-2.5 flex items-center justify-between border-b border-slate-200/90 bg-slate-50 text-slate-700 shrink-0">
            {/* View Title + Drag Grip: pure drag & drop */}
            <div
              onMouseDown={(e) => {
                if (e.button === 0) {
                  e.stopPropagation();
                  workbenchLayoutStore.startViewDrag(activeViewId, 'secondary_sidebar', e.clientX, e.clientY);
                }
              }}
              className="flex items-center gap-1.5 min-w-0 cursor-grab active:cursor-grabbing hover:text-sky-600 transition-colors group"
              title="按住拖拽可将该视图自由停靠到底部或左侧侧边栏"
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
                onClick={() => workbenchLayoutStore.toggleSecondarySidebar(false)}
                className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                title={t('sidebar.hide_secondary', 'Hide Secondary SideBar (⌥⌘B)')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main View Content */}
          <div className="flex-1 overflow-auto relative bg-white">
            {renderViewContent(activeViewId)}
          </div>
        </aside>
      </div>
    </div>
  );
};
