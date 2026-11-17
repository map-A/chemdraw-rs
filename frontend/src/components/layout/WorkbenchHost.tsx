import React, { useState, useRef, useEffect } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { documentStore, useDocumentStore } from '../../store';
import { DockNodeRenderer } from './DockNodeRenderer';
import { EmptyCanvasWatermark } from './DockPaneRenderer';

/**
 * WorkbenchHost
 * 
 * Central Work Area strictly aligned with ChemDraw-GPUI Slot 2C:
 * - Upper Section: Central Editor Area (Hosts recursive BSP tree with infinite canvases or docked panels)
 * - Lower Section: Bottom Panel Drawer (Hosts recursive BSP tree with terminal, problems, output, etc.)
 * - Hairline seam (p-0.5 gap-0.5) creating subtle visible seams without bloated empty margins
 * - Strictly bounded within the middle column: DOES NOT overlap or occupy the right sidebar!
 */
export const WorkbenchHost: React.FC = () => {
  const store = useDocumentStore();
  const { slots, bottomPanelVisible, bottomPanelHeight } = useWorkbenchLayout();
  const [isSashDragging, setIsSashDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const centerRoot = slots.central_area.root;
  const bottomRoot = slots.bottom_panel.root;

  // Synchronize documents from documentStore to central area if not already present
  useEffect(() => {
    for (const [docId] of store.documents) {
      const viewId = `doc_${docId}`;
      if (!workbenchLayoutStore.findSlotForView(viewId)) {
        workbenchLayoutStore.openDocument(docId);
      }
    }
  }, [store.documents]);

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
      {/* 1. Core Central Section: Unified BSP Tree Editor Card matching GPUI Slot 2C */}
      <div
        id="layout-slot-central"
        className="flex-1 size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden relative min-h-0"
      >
        {centerRoot ? (
          <DockNodeRenderer node={centerRoot} slot="central_area" />
        ) : (
          <EmptyCanvasWatermark />
        )}
      </div>

      {/* 2. Lower Terminal / Bottom Panel Drawer strictly matching GPUI render_bottom_panel */}
      {bottomPanelVisible && bottomRoot && (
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
            <DockNodeRenderer node={bottomRoot} slot="bottom_panel" />
          </div>
        </div>
      )}
    </div>
  );
};
