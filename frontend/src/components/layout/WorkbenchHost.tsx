import React, { useState, useRef, useEffect } from 'react';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { useDocumentStore } from '../../store';
import { DockNodeRenderer } from './DockNodeRenderer';
import { EmptyCanvasWatermark } from './DockPaneRenderer';
import { MainChemToolsHost, QuickCadHudHost } from '../toolbars/ToolbarHost';
import { useTranslation } from '../../i18n';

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
  const { t } = useTranslation();
  const store = useDocumentStore();
  const { slots, bottomPanelVisible, bottomPanelHeight } = useWorkbenchLayout();
  const [isSashDragging, setIsSashDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const centerRoot = slots.central_area.root;
  const bottomRoot = slots.bottom_panel.root;

  const docIds = Array.from(store.documents.keys()).sort().join(',');
  const activeDocId = store.activeDocId;

  // Synchronize documents from documentStore to central area
  useEffect(() => {
    // 1. Prune stale document tabs across all slots that are no longer in documentStore
    for (const slot of ['central_area', 'primary_sidebar', 'secondary_sidebar', 'bottom_panel'] as const) {
      for (const v of workbenchLayoutStore.slotViews[slot]) {
        if (v.startsWith('doc_')) {
          const dId = v.replace('doc_', '');
          if (!store.documents.has(dId)) {
            workbenchLayoutStore.closeDocument(dId);
          }
        }
      }
    }

    // 2. Open any document that is not yet docked in the workbench
    for (const [docId] of store.documents) {
      const viewId = `doc_${docId}`;
      if (!workbenchLayoutStore.findSlotForView(viewId)) {
        workbenchLayoutStore.openDocument(docId);
      }
    }

    // 3. Ensure active tab is focused
    if (activeDocId) {
      workbenchLayoutStore.focusView(`doc_${activeDocId}`);
    }
  }, [docIds, activeDocId, store.documents]);

  // Window event listeners for document opening, focusing, and closing
  useEffect(() => {
    const handleOpenTab = (e: Event) => {
      const { id } = (e as CustomEvent<{ id: string; title?: string }>).detail || {};
      if (id) {
        workbenchLayoutStore.openDocument(id);
      }
    };
    const handleFocusTab = (e: Event) => {
      const docId = (e as CustomEvent<string>).detail;
      if (docId) {
        workbenchLayoutStore.focusView(`doc_${docId}`);
      }
    };
    const handleCloseTab = (e: Event) => {
      const docId = (e as CustomEvent<string>).detail;
      if (docId) {
        if (store.documents.has(docId)) {
          store.closeDocument(docId);
        }
        workbenchLayoutStore.closeDocument(docId);
      }
    };
    const handleReplaceTab = (e: Event) => {
      const detail = (e as CustomEvent<{ oldId?: string; newId?: string }>).detail;
      if (detail?.oldId && detail?.newId) {
        const didReplace = workbenchLayoutStore.replaceDocumentTab(detail.oldId, detail.newId);
        if (!didReplace) {
          workbenchLayoutStore.openDocument(detail.newId);
        }
      }
    };
    const handleActiveDocChanged = (e: Event) => {
      const docId = (e as CustomEvent<string>).detail;
      if (docId) {
        workbenchLayoutStore.focusView(`doc_${docId}`);
      }
    };

    window.addEventListener('chemdraw-open-tab', handleOpenTab);
    window.addEventListener('chemdraw-focus-tab', handleFocusTab);
    window.addEventListener('chemdraw-close-tab', handleCloseTab);
    window.addEventListener('chemdraw-replace-tab', handleReplaceTab);
    window.addEventListener('chemdraw-active-doc-changed', handleActiveDocChanged);

    return () => {
      window.removeEventListener('chemdraw-open-tab', handleOpenTab);
      window.removeEventListener('chemdraw-focus-tab', handleFocusTab);
      window.removeEventListener('chemdraw-close-tab', handleCloseTab);
      window.removeEventListener('chemdraw-replace-tab', handleReplaceTab);
      window.removeEventListener('chemdraw-active-doc-changed', handleActiveDocChanged);
    };
  }, []);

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
      workbenchLayoutStore.flushSaveState();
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
          <>
            <DockNodeRenderer node={centerRoot} slot="central_area" />
            <QuickCadHudHost />
            <MainChemToolsHost />
          </>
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
            title={t('dock.resize_bottom_panel', 'Drag to resize bottom panel (double-click to reset)')}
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
