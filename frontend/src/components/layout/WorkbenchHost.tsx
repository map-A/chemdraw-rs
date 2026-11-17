import React, { useState, useRef, useEffect } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { getViewMeta, renderViewContent } from '../../store/workbenchViews';
import { DockingHost } from './DockingHost';
import { X, GripVertical } from 'lucide-react';
import { useTranslation } from '../../i18n';

/**
 * WorkbenchHost
 * 
 * Central Work Area strictly aligned with ChemDraw-GPUI Slot 2C:
 * - Upper Section: Central Editor Area (Unified Editor Card hosting canvas / document tabs)
 * - Lower Section: Bottom Panel Drawer (dynamically hosts Terminal, Problems, Output, or moved views like Explorer!)
 * - Hairline seam (p-0.5 gap-0.5) creating subtle visible seams without bloated empty margins
 * - Strictly bounded within the middle column: DOES NOT overlap or occupy the right sidebar!
 * - Tabs are draggable: user can freely drag Explorer back to left sidebar or over to right sidebar; zero redundant corner buttons!
 */
export const WorkbenchHost: React.FC = () => {
  const { t } = useTranslation();
  const { bottomPanelVisible, bottomPanelHeight, slotViews, activeTabs } = useWorkbenchLayout();
  const [isSashDragging, setIsSashDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const viewsInBottom = slotViews.bottom_panel || [];
  const activeViewId = activeTabs.bottom_panel || viewsInBottom[0] || '';

  // Listen for external focus events
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const viewId = custom.detail;
      if (viewsInBottom.includes(viewId)) {
        workbenchLayoutStore.setActiveTab('bottom_panel', viewId);
        workbenchLayoutStore.toggleBottomPanel(true);
      }
    };
    window.addEventListener('chemdraw-focus-panel', handleFocus);
    return () => window.removeEventListener('chemdraw-focus-panel', handleFocus);
  }, [viewsInBottom]);

  const handleSashMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const startY = e.clientY;
    const startHeight = bottomPanelHeight;
    setIsSashDragging(true);
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (ev: MouseEvent) => {
      const deltaY = startY - ev.clientY; // dragging upwards increases height
      const newHeight = Math.max(100, Math.min(window.innerHeight - 200, startHeight + deltaY));
      workbenchLayoutStore.setBottomPanelHeight(newHeight);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsSashDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      ref={containerRef}
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-100/70 p-0.5 gap-0.5 select-none min-w-0"
    >
      {/* 1. Core Central Section: Unified Editor Card matching GPUI Slot 2C */}
      <div
        id="layout-slot-central"
        className="flex-1 size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden relative min-h-0"
      >
        <DockingHost />
      </div>

      {/* 2. Lower Terminal / Bottom Panel Drawer strictly matching GPUI render_bottom_panel */}
      {bottomPanelVisible && viewsInBottom.length > 0 && (
        <div id="layout-slot-bottom" className="flex flex-col w-full shrink-0">
          {/* Horizontal Splitter Sash (Hairline 3px) matching GPUI */}
          <div
            onMouseDown={handleSashMouseDown}
            onDoubleClick={() => workbenchLayoutStore.setBottomPanelHeight(220)}
            className={`h-1 w-full cursor-row-resize rounded-full transition-colors flex items-center justify-center my-0.5 ${
              isSashDragging ? 'bg-sky-500 ring-1 ring-sky-300' : 'bg-slate-200 hover:bg-sky-400/80'
            }`}
            title="拖动调整下方面板高度 (双击重置)"
          >
            <div className="w-8 h-0.5 bg-slate-400 rounded-full" />
          </div>

          {/* Drawer Card (GPUI Card style: rounded_lg border shadow_sm bg_white) */}
          <div
            style={{ height: `${bottomPanelHeight}px` }}
            className="w-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col min-h-0 relative"
          >
            {/* Drawer Micro-Header (28px) with Dynamic Draggable Tabs & Controls */}
            <div className="h-7 px-2 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs select-none shrink-0">
              {/* Dynamic View Tabs in Bottom Panel (Pure Drag & Drop) */}
              <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                {viewsInBottom.map((viewId) => {
                  const meta = getViewMeta(viewId);
                  const Icon = meta.icon;
                  const isActive = activeViewId === viewId;

                  return (
                    <div
                      key={viewId}
                      onClick={() => workbenchLayoutStore.setActiveTab('bottom_panel', viewId)}
                      onMouseDown={(e) => {
                        // Start drag on left mouse press
                        if (e.button === 0) {
                          workbenchLayoutStore.startViewDrag(viewId, 'bottom_panel', e.clientX, e.clientY);
                        }
                      }}
                      className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors cursor-grab active:cursor-grabbing shrink-0 select-none ${
                        isActive
                          ? 'bg-white text-sky-700 shadow-2xs border border-slate-200/80'
                          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                      }`}
                      title={`${meta.title} (按住可拖拽至左侧侧边栏或右侧侧边栏)`}
                    >
                      <Icon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>{meta.title}</span>
                    </div>
                  );
                })}
              </div>

              {/* Right Side: Only close drawer button, zero redundant dock buttons */}
              <div className="flex items-center shrink-0">
                <button
                  onClick={() => workbenchLayoutStore.toggleBottomPanel(false)}
                  className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                  title="关闭下方面板 (⌘J)"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Main Panel Content Area */}
            <div className="flex-1 overflow-auto relative bg-white min-h-0">
              {renderViewContent(activeViewId)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
