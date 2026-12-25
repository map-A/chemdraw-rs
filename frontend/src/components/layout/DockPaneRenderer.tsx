import React from 'react';
import {
  type DockPane,
  type DockSlot,
  useWorkbenchLayout,
  workbenchLayoutStore,
} from '../../store/workbenchLayoutStore';
import { getViewMeta, renderViewContent } from '../../store/workbenchViews';
import { documentStore, useDocumentStore } from '../../store';
import { X, GripVertical, Plus, Columns2 } from 'lucide-react';
import { useTranslation } from '../../i18n';

interface DockPaneRendererProps {
  pane: DockPane;
  slot: DockSlot;
}

export const EmptyCanvasWatermark: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();

  return (
    <div className="size-full flex flex-col items-center justify-center bg-slate-50 text-slate-400 select-none p-8">
      {/* Chemical Molecular Logo Icon */}
      <div className="w-16 h-16 mb-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-center text-slate-300">
        <svg className="w-9 h-9 text-sky-500/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v6m0 6v6M3 12h6m6 0h6" />
          <circle cx="12" cy="3" r="1.5" fill="currentColor" />
          <circle cx="12" cy="21" r="1.5" fill="currentColor" />
          <circle cx="3" cy="12" r="1.5" fill="currentColor" />
          <circle cx="21" cy="12" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <div className="text-base font-semibold text-slate-700 mb-1 tracking-tight">ChemDraw-RS</div>
      <div className="text-xs text-slate-400 mb-6">{t('app.description', 'High-Performance Chemical Design & Computational Workbench')}</div>

      {/* VS Code style Command & Action List */}
      <div className="flex flex-col gap-2 w-72 text-xs">
        <button
          onClick={() => {
            const id = store.createNewDocument();
            workbenchLayoutStore.openDocument(id);
          }}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50/70 text-slate-700 shadow-2xs transition-all cursor-pointer group"
        >
          <span className="flex items-center gap-2">
            <span className="text-sky-600 font-bold text-sm group-hover:scale-110 transition-transform">+</span>
            <span>{t('menu.file.new', 'New Document')}</span>
          </span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">⌘N</kbd>
        </button>

        <button
          onClick={() => {
            const id = store.createNewDocument('markdown');
            workbenchLayoutStore.openDocument(id);
          }}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/70 text-slate-700 shadow-2xs transition-all cursor-pointer group"
        >
          <span className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold text-sm group-hover:scale-110 transition-transform">📝</span>
            <span>{t('menu.file.new_markdown', 'New Markdown Note')}</span>
          </span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">⌥⌘N</kbd>
        </button>

        <button
          onClick={() => store.openFileDialog()}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50/70 text-slate-700 shadow-2xs transition-all cursor-pointer"
        >
          <span>{t('menu.file.open', 'Open File...')}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">⌘O</kbd>
        </button>

        <button
          onClick={() => store.openFolderDialog()}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50/70 text-slate-700 shadow-2xs transition-all cursor-pointer"
        >
          <span>{t('menu.file.open_folder', 'Open Folder...')}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">⇧⌘O</kbd>
        </button>
      </div>
    </div>
  );
};

export const DockPaneRenderer: React.FC<DockPaneRendererProps> = ({ pane, slot }) => {
  const { t } = useTranslation();
  useDocumentStore();
  const layout = useWorkbenchLayout();
  const tabs = pane.tabs;
  const activeTabIdx = Math.max(0, Math.min(pane.activeTabIdx, tabs.length - 1));
  const activeViewId = tabs[activeTabIdx] || '';

  const isPrimary = slot === 'primary_sidebar';
  const isSecondary = slot === 'secondary_sidebar';
  const isCentral = slot === 'central_area';
  const centralPaneCount = isCentral ? workbenchLayoutStore.getCentralPaneCount() : 1;
  const isFocusedCentralGroup =
    isCentral && centralPaneCount > 1 && layout.activePaneId === pane.id;
  // In primary sidebar, ActivityBar acts as the top-level parallel tab switcher; show single-title header for active view
  const showSingleTitleHeader = isPrimary || (isSecondary && tabs.length === 1);

  const handleTabMouseDown = (viewId: string, e: React.MouseEvent) => {
    if (e.button === 0) {
      // Start drag session
      workbenchLayoutStore.startViewDrag(viewId, slot, e.clientX, e.clientY, pane.id);
    }
  };

  const handleCloseTab = (viewId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (viewId.startsWith('doc_')) {
      const docId = viewId.replace('doc_', '');
      documentStore.closeDocument(docId);
      workbenchLayoutStore.closeDocument(docId);
    } else {
      workbenchLayoutStore.closeTab(pane.id, viewId);
    }
  };

  if (tabs.length === 0) {
    if (slot === 'central_area') {
      return (
        <div
          data-dock-pane-id={pane.id}
          data-dock-slot={slot}
          onMouseDownCapture={() => workbenchLayoutStore.focusCentralPane(pane.id)}
          className={`size-full overflow-hidden flex flex-col bg-slate-50 relative ${
            isFocusedCentralGroup ? 'ring-1 ring-inset ring-sky-400/70' : ''
          }`}
        >
          {centralPaneCount > 1 && (
            <div className="h-7 px-2 bg-slate-100/90 border-b border-slate-200/80 flex items-center justify-between text-[11px] shrink-0">
              <span className="text-slate-500 font-medium">
                {t('layout.empty_editor_group', 'Editor Group (Select or Create File)')}
              </span>
              <button
                type="button"
                onClick={() => workbenchLayoutStore.closeCentralPane(pane.id)}
                className="p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 cursor-pointer"
                title={t('layout.close_editor_group', 'Close Split Group')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <div className="flex-1 min-h-0">
            <EmptyCanvasWatermark />
          </div>
        </div>
      );
    }
    return (
      <div
        data-dock-pane-id={pane.id}
        data-dock-slot={slot}
        className="size-full overflow-hidden flex items-center justify-center text-slate-400 text-xs italic bg-white"
      >
        {t('common.empty_pane', 'Empty Pane')}
      </div>
    );
  }

  const activeMeta = getViewMeta(activeViewId);
  const ActiveIcon = activeMeta.icon;

  return (
    <div
      data-dock-pane-id={pane.id}
      data-dock-slot={slot}
      onMouseDownCapture={() => {
        if (isCentral) workbenchLayoutStore.focusCentralPane(pane.id);
      }}
      className={`size-full overflow-hidden flex flex-col bg-white relative ${
        isFocusedCentralGroup ? 'ring-1 ring-inset ring-sky-400/60' : ''
      }`}
    >
      {/* 1. Pane Header */}
      {showSingleTitleHeader ? (
        // VS Code Native Single-Title Header
        <div className="h-8 px-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs select-none shrink-0">
          <div
            onMouseDown={(e) => handleTabMouseDown(activeViewId, e)}
            className="flex items-center gap-1.5 min-w-0 cursor-grab active:cursor-grabbing hover:text-sky-600 transition-colors group"
            title={t('dock.drag_split_hint', 'Drag to split or dock into another area')}
          >
            <GripVertical className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 shrink-0" />
            <ActiveIcon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-800 truncate">
              {activeMeta.title}
            </span>
          </div>

          <div className="flex items-center shrink-0">
            <button
              onClick={() => {
                if (isPrimary) workbenchLayoutStore.togglePrimarySidebar(false);
                else workbenchLayoutStore.toggleSecondarySidebar(false);
              }}
              className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
              title={t('common.close', 'Close')}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        // Horizontal TabStrip with scroll and tabs
        <div className="h-7 px-1.5 bg-slate-100/90 border-b border-slate-200/80 flex items-center justify-between text-xs select-none shrink-0 overflow-hidden">
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar flex-1">
            {tabs.map((viewId, idx) => {
              const meta = getViewMeta(viewId);
              const Icon = meta.icon;
              const isActive = idx === activeTabIdx;

              return (
                <div
                  key={viewId}
                  onClick={() => {
                    workbenchLayoutStore.setPaneActiveTab(pane.id, idx);
                    if (viewId.startsWith('doc_')) {
                      const docId = viewId.replace('doc_', '');
                      documentStore.setActiveDocument(docId);
                    }
                  }}
                  onDoubleClick={() => {
                    if (viewId.startsWith('doc_')) {
                      const docId = viewId.replace('doc_', '');
                      documentStore.pinDocument(docId);
                    }
                  }}
                  onMouseDown={(e) => handleTabMouseDown(viewId, e)}
                  className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors cursor-grab active:cursor-grabbing shrink-0 select-none group/tab border ${
                    isActive
                      ? 'bg-white text-sky-700 shadow-2xs border-slate-200/90 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 border-transparent'
                  }`}
                  title={`${meta.title} (${t('dock.drag_tab_hint', 'Drag to split or dock')})`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span
                    className={`truncate max-w-36 ${meta.isPreview ? 'italic' : ''} ${
                      meta.isMissingOnDisk ? 'line-through text-amber-700' : ''
                    }`}
                  >
                    {meta.title}
                  </span>
                  {meta.isMissingOnDisk && (
                    <span
                      className="text-[9px] px-1 rounded bg-amber-100 text-amber-800 font-semibold shrink-0"
                      title={t('explorer.deleted_on_disk', 'Deleted on disk')}
                    >
                      !
                    </span>
                  )}
                  <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => handleCloseTab(viewId, e)}
                    className="p-0.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors opacity-70 group-hover/tab:opacity-100"
                    title={t('common.close', 'Close')}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Editor Group Actions in central editor area: New Tab + Split Editor + Merge Group */}
          {slot === 'central_area' && (
            <div className="flex items-center gap-0.5 ml-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  workbenchLayoutStore.focusCentralPane(pane.id);
                  const id = documentStore.createNewDocument();
                  workbenchLayoutStore.openDocument(id);
                }}
                className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                title={t('menu.file.new', 'New Document (⌘N)')}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  workbenchLayoutStore.splitEditor(e.altKey ? 'down' : 'right', pane.id);
                }}
                className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-sky-700 transition-colors cursor-pointer"
                title={t('layout.split_btn_hint', 'Split Editor Right (⌘\\) • Alt+Click to Split Down')}
              >
                <Columns2 className="w-3.5 h-3.5" />
              </button>
              {centralPaneCount > 1 && (
                <button
                  type="button"
                  onClick={() => workbenchLayoutStore.closeCentralPane(pane.id)}
                  className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                  title={t('layout.close_editor_group', 'Close Split Group')}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Main View Content */}
      <div className="flex-1 overflow-auto relative bg-white min-h-0">
        {renderViewContent(activeViewId)}
      </div>
    </div>
  );
};
