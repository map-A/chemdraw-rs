import { featureRegistry } from '../../plugin/featureRegistry';
import React, { useCallback, useEffect, useRef } from 'react';
import {
  DockviewReact,
  type DockviewReadyEvent,
  type IDockviewPanelProps,
  type IWatermarkPanelProps,
  type GetTabContextMenuItemsParams,
  type BuiltInContextMenuItem,
  type ReactContextMenuItemConfig,
  type DockviewApi,
} from 'dockview-react';
import { InfiniteCanvas } from '../../canvas/InfiniteCanvas';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { SearchPanel } from '../panels/SearchPanel';
import { TerminalPanel } from '../panels/TerminalPanel';
import { useDocumentStore } from '../../store';
import { useTranslation, t } from '../../i18n';
import { toolboxStore } from '../../store/toolboxStore';
import { syncMenuChecked } from '../../api';
import { pluginRegistry } from '../../plugin/pluginRegistry';

// Panel Component Wrappers for Dockview
const CanvasPanelComponent: React.FC<IDockviewPanelProps> = (props) => {
  return (
    <div className="w-full h-full overflow-hidden bg-white">
      <InfiniteCanvas docId={props.api.id} />
    </div>
  );
};

const ExplorerPanelComponent: React.FC<IDockviewPanelProps> = () => {
  return (
    <div className="w-full h-full overflow-hidden bg-white">
      <ExplorerPanel />
    </div>
  );
};

const SearchPanelComponent: React.FC<IDockviewPanelProps> = () => {
  return (
    <div className="w-full h-full overflow-hidden bg-white">
      <SearchPanel />
    </div>
  );
};

const TerminalPanelComponent: React.FC<IDockviewPanelProps> = () => {
  return (
    <div className="w-full h-full overflow-hidden bg-slate-50">
      <TerminalPanel />
    </div>
  );
};

const EmptyCanvasWatermark: React.FC<IWatermarkPanelProps> = () => {
  const store = useDocumentStore();
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 text-slate-400 select-none p-8">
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
          onClick={() => store.createNewDocument()}
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 hover:bg-sky-50/70 text-slate-700 shadow-2xs transition-all cursor-pointer group"
        >
          <span className="flex items-center gap-2">
            <span className="text-sky-600 font-bold text-sm group-hover:scale-110 transition-transform">+</span>
          <span>{t('menu.file.new', 'New Document')}</span>
          </span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">⌘N</kbd>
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
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-500 font-mono border border-slate-200/60">Folder</kbd>
        </button>

        <div className="my-2 border-t border-slate-200/70" />

        <div className="flex items-center justify-between px-3 py-1 text-[11px] text-slate-400">
          <span>{t('menu.view.primary_sidebar', 'Toggle SideBar')}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-400 font-mono border border-slate-200/60">⌘B</kbd>
        </div>

        <div className="flex items-center justify-between px-3 py-1 text-[11px] text-slate-400">
          <span>{t('menu.view.bottom_panel', 'Toggle Bottom Panel')}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-400 font-mono border border-slate-200/60">⌘J</kbd>
        </div>

        <div className="flex items-center justify-between px-3 py-1 text-[11px] text-slate-400">
          <span>{t('menu.view.secondary_sidebar', 'Toggle Secondary SideBar')}</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 rounded text-slate-400 font-mono border border-slate-200/60">⌥⌘B</kbd>
        </div>
      </div>
    </div>
  );
};

const COMPONENTS: Record<string, React.FC<IDockviewPanelProps>> = {
  canvas: CanvasPanelComponent,
  explorer: ExplorerPanelComponent,
  search: SearchPanelComponent,
  terminal: TerminalPanelComponent,
};

// Auto-register dynamically discovered feature views from plugins
const registerDynamicComponents = () => {
  for (const [featId, FeatComp] of Object.entries(featureRegistry.getAllPanels())) {
    if (!COMPONENTS[featId]) {
      COMPONENTS[featId] = (props: IDockviewPanelProps) => (
        <div className="w-full h-full overflow-hidden bg-white">
          <FeatComp {...props} />
        </div>
      );
    }
  }
};
registerDynamicComponents();

export const DockingHost: React.FC = () => {
  const { t } = useTranslation();
  const apiRef = useRef<DockviewApi | null>(null);
  const store = useDocumentStore();

  const initDefaultPanels = useCallback((api: DockviewApi) => {
    api.clear();

    // Central Editor Area: restore existing open docs or initialize empty group (watermark)
    // Matches VS Code: Primary Side Bar is rendered by SideBarBox adjacent to ActivityBar
    const openDocs = store.getAllDocuments();
    let centerRef: any = null;
    if (openDocs.length > 0) {
      for (const doc of openDocs) {
        const panel = api.addPanel({
          id: doc.id,
          component: 'canvas',
          title: `${doc.isDirty ? '● ' : ''}${doc.fileName}`,
          position: centerRef
            ? { referencePanel: centerRef, direction: 'within' }
            : undefined,
        });
        if (!centerRef) centerRef = panel;
      }
    } else {
      // Empty group: renders EmptyCanvasWatermark exactly in the center of the workspace
      centerRef = api.addGroup();
    }
  }, [store]);

  // Open / Ensure the Bottom Panel group (Terminal, NMR, ChemScript, DFT Monitor) is visible and tabbed
  const openBottomGroup = useCallback((activeTabId?: string) => {
    const api = apiRef.current;
    if (!api) return;

    let base = api.getPanel('terminal_1') || api.getPanel('nmr_1') || api.getPanel('chemscript_1') || api.getPanel('dft_1');
    if (!base) {
      const canvas = api.panels.find(p => p.id.startsWith('canvas'));
      const emptyGroup = api.groups.find(g => g.size === 0);
      const position = canvas
        ? { referencePanel: canvas, direction: 'below' as const }
        : emptyGroup
        ? { referenceGroup: emptyGroup, direction: 'below' as const }
        : { direction: 'below' as const };

      base = api.addPanel({
        id: 'terminal_1',
        component: 'terminal',
            title: '💻 Terminal',
        initialHeight: 220,
        position,
      });
    }

    if (!api.getPanel('nmr_1')) {
      api.addPanel({
        id: 'nmr_1',
        component: 'nmr',
            title: '📈 NMR Spectrum',
        position: { referencePanel: base, direction: 'within' },
      });
    }

    // Dynamically query installed bottom-panel plugins and ensure they have tabs
    registerDynamicComponents();
    for (const plugin of pluginRegistry.getInstalledPlugins()) {
      const slot = plugin.slot || plugin.slotConfig?.slot;
      const compId = plugin.slotConfig?.id;
      if (slot === 'bottom-panel' && compId && !api.getPanel(`${compId}_1`)) {
        api.addPanel({
          id: `${compId}_1`,
          component: compId,
          title: plugin.slotConfig?.title || plugin.name,
          position: { referencePanel: base, direction: 'within' },
        });
      }
    }

    if (activeTabId) {
      api.getPanel(activeTabId)?.api.setActive();
    }
  }, []);

  // Primary Sidebar Toggle (managed by toolboxStore)
  const toggleSidebar = useCallback(() => {
    toolboxStore.toggleSidebar();
  }, []);

  // Secondary Sidebar (Properties Inspector) Toggle
  const toggleInspector = useCallback(() => {
    const api = apiRef.current;
    if (!api) return;
    const insp = api.getPanel('inspector_1');
    if (insp) {
      insp.api.close();
    } else {
      const canvas = api.panels.find(p => p.id.startsWith('canvas'));
      const emptyGroup = api.groups.find(g => g.size === 0);
      const position = canvas
        ? { referencePanel: canvas, direction: 'right' as const }
        : emptyGroup
        ? { referenceGroup: emptyGroup, direction: 'right' as const }
        : { direction: 'right' as const };

      api.addPanel({
        id: 'inspector_1',
        component: 'inspector',
        title: '📊 Properties',
        initialWidth: 280,
        position,
      });
    }
  }, []);

  // Bottom Panel (Panel, ⌘J) Toggle
  const toggleBottomPanel = useCallback(() => {
    const api = apiRef.current;
    if (!api) return;
    const terminal = api.getPanel('terminal_1');
    const nmr = api.getPanel('nmr_1');
    const chemscript = api.getPanel('chemscript_1');
    const dft = api.getPanel('dft_1');
    const hasBottom = Boolean(terminal || nmr || chemscript || dft);

    if (hasBottom) {
      terminal?.api.close();
      nmr?.api.close();
      chemscript?.api.close();
      dft?.api.close();
    } else {
      openBottomGroup('terminal_1');
    }
  }, [openBottomGroup]);

  // Focus or Reveal Panel Helper
  const focusOrOpenPanel = useCallback(
    (
      panelId: string,
      component: string,
      title: string,
      direction: 'left' | 'right' | 'below',
      size?: number
    ) => {
      const api = apiRef.current;
      if (!api) return;

      const panel = api.getPanel(panelId);
      if (panel) {
        panel.api.setActive();
        return;
      }

      if (direction === 'below') {
        openBottomGroup(panelId);
        return;
      }

      if (panelId === 'search_1') {
        const exp = api.getPanel('explorer_1');
        if (exp) {
          const newPanel = api.addPanel({
            id: panelId,
            component,
            title,
            position: { referencePanel: exp, direction: 'within' },
          });
          newPanel.api.setActive();
          return;
        }
      }

      if (panelId === 'explorer_1') {
        const srch = api.getPanel('search_1');
        if (srch) {
          const newPanel = api.addPanel({
            id: panelId,
            component,
            title,
            position: { referencePanel: srch, direction: 'within' },
          });
          newPanel.api.setActive();
          return;
        }
      }

      const canvas = api.panels.find(p => p.id.startsWith('canvas'));
      const emptyGroup = api.groups.find(g => g.size === 0);
      const position = canvas
        ? { referencePanel: canvas, direction }
        : emptyGroup
        ? { referenceGroup: emptyGroup, direction }
        : undefined;

      api.addPanel({
        id: panelId,
        component,
        title,
        initialWidth: size ?? 260,
        position,
      });
    },
    [openBottomGroup]
  );

  const onReady = useCallback(
    (event: DockviewReadyEvent) => {
      apiRef.current = event.api;
      initDefaultPanels(event.api);

      // Sync menu checkmarks on startup (Explorer open, Secondary Sidebar & Panel closed)
      syncMenuChecked('toggle_sidebar', true);
      syncMenuChecked('toggle_inspector', false);
      syncMenuChecked('toggle_panel', false);

      // Track active panel change
      event.api.onDidActivePanelChange((e) => {
        if (e.panel && e.panel.id.startsWith('canvas')) {
          store.setActiveDocument(e.panel.id);
        }
      });

      // Listen for panel removal
      event.api.onDidRemovePanel((p) => {
        if (p.id === 'explorer_1' || p.id === 'search_1') {
          const hasSidebar = event.api.panels.some(
            panel => panel.id !== p.id && (panel.id === 'explorer_1' || panel.id === 'search_1')
          );
          if (!hasSidebar) {
            syncMenuChecked('toggle_sidebar', false);
          }
        }
        if (p.id === 'inspector_1') {
          syncMenuChecked('toggle_inspector', false);
        }
        const remainingBottom = event.api.panels.some(
          panel => panel.id !== p.id && ['terminal_1', 'nmr_1', 'chemscript_1', 'dft_1'].includes(panel.id)
        );
        if (!remainingBottom) {
          syncMenuChecked('toggle_panel', false);
        }

        if (p.id.startsWith('canvas')) {
          store.closeDocument(p.id);
          const remainingCanvases = event.api.panels.filter(
            panel => panel.id !== p.id && panel.id.startsWith('canvas')
          );
          if (remainingCanvases.length === 0) {
            // When all canvas tabs are closed, retain central empty group with watermark (no dummy document)
            setTimeout(() => {
              const api = apiRef.current;
              if (!api) return;
              if (api.groups.some(g => g.size === 0)) return;
              const insp = api.getPanel('inspector_1');
              if (insp) {
                api.addGroup({ referencePanel: insp, direction: 'left' });
              } else {
                api.addGroup();
              }
            }, 0);
          }
        }
      });

      // Listen for panel addition
      event.api.onDidAddPanel((p) => {
        if (p.id === 'inspector_1') {
          syncMenuChecked('toggle_inspector', true);
        }
        if (['terminal_1', 'nmr_1', 'chemscript_1', 'dft_1'].includes(p.id)) {
          syncMenuChecked('toggle_panel', true);
        }
      });
    },
    [initDefaultPanels, store]
  );

  // Sync per-document panel titles and dirty indicator (●)
  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;
    for (const doc of store.getAllDocuments()) {
      const panel = api.getPanel(doc.id);
      if (panel) {
        const dirtyPrefix = doc.isDirty ? '● ' : '';
        const expectedTitle = `${dirtyPrefix}${doc.fileName}`;
        if (panel.title !== expectedTitle) {
          panel.setTitle(expectedTitle);
        }
      }
    }
  }, [store.revision]);

  // Listen to custom focus events (from ActivityBar, StatusBar, or menus)
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const target = customEvent.detail;
      switch (target) {
        case 'explorer':
        case 'search':
        case 'retrosynthesis':
        case 'eln':
        case 'library':
          toolboxStore.setActiveActivityTab(target as any);
          break;
        case 'inspector':
          focusOrOpenPanel('inspector_1', 'inspector', '📊 Properties', 'right', 280);
          break;
        case 'nmr':
          openBottomGroup('nmr_1');
          break;
        case 'terminal':
          openBottomGroup('terminal_1');
          break;
        default: {
          // Dynamic bottom-panel / drawer handler
          const matchPlugin = pluginRegistry.getInstalledPlugins().find(
            p => p.slotConfig?.id === target || p.id === target || p.id === `chemdraw.plugin.${target}`
          );
          if (matchPlugin) {
            const compId = matchPlugin.slotConfig?.id || target;
            openBottomGroup(`${compId}_1`);
          } else {
            // Check if available in marketplace
            const inMarket = pluginRegistry.getMarketplacePlugins().find(
              p => p.manifest?.slotConfig?.id === target || p.id === target || p.id === `chemdraw.plugin.${target}`
            );
            if (inMarket) {
              window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager', { detail: inMarket.id }));
            }
          }
          break;
        }
      }
    };

    const handleClosePanel = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const api = apiRef.current;
      if (!api) return;
      if (customEvent.detail === 'all-bottom') {
        api.getPanel('terminal_1')?.api.close();
        api.getPanel('nmr_1')?.api.close();
        api.getPanel('chemscript_1')?.api.close();
        api.getPanel('dft_1')?.api.close();
      }
    };

    const handlePluginChanged = () => {
      const api = apiRef.current;
      if (!api) return;
      const installedPanelIds = new Set(
        pluginRegistry
          .getInstalledPlugins()
          .filter(p => (p.slot || p.slotConfig?.slot) === 'bottom-panel')
          .map(p => `${p.slotConfig?.id}_1`)
      );
      for (const p of api.panels) {
        if (p.id.endsWith('_1') && p.id !== 'terminal_1' && p.id !== 'nmr_1' && !installedPanelIds.has(p.id)) {
          p.api.close();
        }
      }
    };

    window.addEventListener('chemdraw-focus-panel', handleFocus);
    window.addEventListener('chemdraw-close-panel', handleClosePanel);
    window.addEventListener('chemdraw-plugin-changed', handlePluginChanged);
    return () => {
      window.removeEventListener('chemdraw-focus-panel', handleFocus);
      window.removeEventListener('chemdraw-close-panel', handleClosePanel);
      window.removeEventListener('chemdraw-plugin-changed', handlePluginChanged);
    };
  }, [focusOrOpenPanel, openBottomGroup]);

  // Listen to layout toggle events (View -> Appearance: Sidebar, Secondary Sidebar, Panel, Reset)
  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const target = customEvent.detail;
      switch (target) {
        case 'sidebar':
          toggleSidebar();
          break;
        case 'inspector':
          toggleInspector();
          break;
        case 'panel':
          toggleBottomPanel();
          break;
        case 'reset': {
          const api = apiRef.current;
          if (api) {
            initDefaultPanels(api);
          }
          break;
        }
      }
    };

    window.addEventListener('chemdraw-toggle-panel', handleToggle);
    return () => {
      window.removeEventListener('chemdraw-toggle-panel', handleToggle);
    };
  }, [toggleSidebar, toggleInspector, toggleBottomPanel, initDefaultPanels]);

  // Listen to multi-document tab events (Open, Focus, Title Update, Close)
  useEffect(() => {
    const handleOpenTab = (e: Event) => {
      const api = apiRef.current;
      if (!api) return;
      const { id, title } = (e as CustomEvent<{ id: string; title: string }>).detail;

      // Check if already open
      const existing = api.getPanel(id);
      if (existing) {
        existing.api.setActive();
        return;
      }

      // Check for existing canvas panel to tab within
      const existingCanvas = api.panels.find(p => p.id.startsWith('canvas'));
      if (existingCanvas) {
        const newPanel = api.addPanel({
          id,
          component: 'canvas',
          title,
          position: { referencePanel: existingCanvas, direction: 'within' },
        });
        newPanel.api.setActive();
        return;
      }

      // Check for empty group (e.g. from watermark when no docs are open)
      const emptyGroup = api.groups.find(g => g.size === 0);
      if (emptyGroup) {
        const newPanel = api.addPanel({
          id,
          component: 'canvas',
          title,
          position: { referenceGroup: emptyGroup, direction: 'within' },
        });
        newPanel.api.setActive();
        return;
      }

      // Fallback: place right of explorer or left of inspector
      const exp = api.getPanel('explorer_1');
      const insp = api.getPanel('inspector_1');
      const position = exp
        ? { referencePanel: exp, direction: 'right' as const }
        : insp
        ? { referencePanel: insp, direction: 'left' as const }
        : undefined;

      const newPanel = api.addPanel({
        id,
        component: 'canvas',
        title,
        position,
      });
      newPanel.api.setActive();
    };

    const handleFocusTab = (e: Event) => {
      const api = apiRef.current;
      if (!api) return;
      const id = (e as CustomEvent<string>).detail;
      const panel = api.getPanel(id);
      if (panel) {
        panel.api.setActive();
      }
    };

    const handleUpdateTabTitle = (e: Event) => {
      const api = apiRef.current;
      if (!api) return;
      const { id, title } = (e as CustomEvent<{ id: string; title: string }>).detail;
      const panel = api.getPanel(id);
      if (panel) {
        panel.setTitle(title);
      }
    };

    const handleCloseTab = (e: Event) => {
      const api = apiRef.current;
      if (!api) return;
      const id = (e as CustomEvent<string>).detail;
      const panel = api.getPanel(id);
      if (panel) {
        panel.api.close();
      }
    };

    window.addEventListener('chemdraw-open-tab', handleOpenTab);
    window.addEventListener('chemdraw-focus-tab', handleFocusTab);
    window.addEventListener('chemdraw-update-tab-title', handleUpdateTabTitle);
    window.addEventListener('chemdraw-close-tab', handleCloseTab);

    return () => {
      window.removeEventListener('chemdraw-open-tab', handleOpenTab);
      window.removeEventListener('chemdraw-focus-tab', handleFocusTab);
      window.removeEventListener('chemdraw-update-tab-title', handleUpdateTabTitle);
      window.removeEventListener('chemdraw-close-tab', handleCloseTab);
    };
  }, []);

  // Context Menu for Tab headers (Right-click on tab)
  const getTabContextMenuItems = useCallback(
    (params: GetTabContextMenuItemsParams): (BuiltInContextMenuItem | ReactContextMenuItemConfig)[] => {
      const panel = params.panel;
      const api = apiRef.current;
      const isBottomPanel = ['problems_1', 'nmr_1', 'terminal_1'].includes(panel.id);
      const isCanvas = panel.id === 'canvas_1' || panel.id.startsWith('canvas');

      // 1. Bottom Panel Tabs Context Menu (VS Code Appearance style with checkmark toggles)
      if (isBottomPanel && api) {
        const hasProblems = Boolean(api.getPanel('problems_1'));
        const hasNmr = Boolean(api.getPanel('nmr_1'));
        const hasTerminal = Boolean(api.getPanel('terminal_1'));
        const hasInspector = Boolean(api.getPanel('inspector_1'));

        return [
          {
          label: `${hasProblems ? '✓ ' : '   '}⚠ Problems`,
            action: () => {
              if (hasProblems) {
                api.getPanel('problems_1')?.api.close();
              } else {
                openBottomGroup('problems_1');
              }
            },
          },
          {
          label: `${hasNmr ? '✓ ' : '   '}📈 NMR Spectrum`,
            action: () => {
              if (hasNmr) {
                api.getPanel('nmr_1')?.api.close();
              } else {
                openBottomGroup('nmr_1');
              }
            },
          },
          {
          label: `${hasTerminal ? '✓ ' : '   '}💻 Terminal`,
            action: () => {
              if (hasTerminal) {
                api.getPanel('terminal_1')?.api.close();
              } else {
                openBottomGroup('terminal_1');
              }
            },
          },
          {
          label: `${hasInspector ? '✓ ' : '   '}📊 Properties`,
            action: () => {
              if (hasInspector) {
                api.getPanel('inspector_1')?.api.close();
              } else {
                focusOrOpenPanel('inspector_1', 'inspector', '📊 Properties', 'right', 280);
              }
            },
          },
          'separator',
          {
          label: t('dock.hide_panel', 'Hide Panel (⌘J)'),
            action: () => {
              api.getPanel('problems_1')?.api.close();
              api.getPanel('nmr_1')?.api.close();
              api.getPanel('terminal_1')?.api.close();
            },
          },
          {
          label: t('dock.reset_panel_tabs', 'Reset Panel Tabs'),
            action: () => {
              openBottomGroup('problems_1');
            },
          },
        ];
      }

      // 2. Editor Canvas Tab: VS Code-style Split Up/Down/Left/Right, New Document, Close Document
      // Note: float, maximize, rename have been completely removed as requested.
      if (isCanvas && api) {
        const splitCanvas = (direction: 'right' | 'below' | 'left' | 'above') => {
          const currentDoc = store.getDocument(panel.id) || store.activeDoc;
          if (!currentDoc) return;
          const newId = `canvas_${Date.now()}`;
          const cleanTitle = (panel.title || currentDoc.fileName).replace(/^●\s*/, '');
          const newDoc = store.createDefaultDoc(newId, cleanTitle);
          newDoc.molecule = JSON.parse(JSON.stringify(currentDoc.molecule));
          newDoc.history = [JSON.parse(JSON.stringify(currentDoc.molecule))];
          newDoc.filePath = currentDoc.filePath;
          store.documents.set(newId, newDoc);
          store.setActiveDocument(newId);
          store.notify();
          const newPanel = api.addPanel({
            id: newId,
            component: 'canvas',
            title: newDoc.fileName,
            position: {
              referencePanel: panel,
              direction,
            },
          });
          newPanel.api.setActive();
        };

        const allCanvases = api.panels.filter(p => p.id.startsWith('canvas'));

        return [
          {
          label: t('dock.split_right', 'Split Right'),
            action: () => splitCanvas('right'),
          },
          {
          label: t('dock.split_down', 'Split Down'),
            action: () => splitCanvas('below'),
          },
          {
          label: t('dock.split_left', 'Split Left'),
            action: () => splitCanvas('left'),
          },
          {
          label: t('dock.split_up', 'Split Up'),
            action: () => splitCanvas('above'),
          },
          'separator',
          {
          label: t('dock.new_doc', 'New Document (⌘N)'),
            action: () => {
              store.createNewDocument();
            },
          },
          {
          label: t('dock.close_doc', 'Close Document (⌘W)'),
            action: () => {
              if (allCanvases.length > 1) {
                panel.api.close();
              } else {
                store.createNewDocument();
              }
            },
          },
          ...(allCanvases.length > 1
            ? [
                {
          label: t('dock.close_others', 'Close Others'),
                  action: () => {
                    for (const p of allCanvases) {
                      if (p.id !== panel.id) {
                        p.api.close();
                      }
                    }
                  },
                },
              ]
            : []),
        ];
      }

      // 3. Primary Side Bar (Explorer & Search Tabs)
      if (panel.id === 'explorer_1' || panel.id === 'search_1') {
        const sections = toolboxStore.explorerSections;
        const isExplorer = panel.id === 'explorer_1';
        return [
          ...(isExplorer
            ? [
                {
          label: `${sections.openEditors ? '✓ ' : '   '}${t('dock.open_editors', 'Open Editors')}`, 
                  action: () => toolboxStore.toggleExplorerSection('openEditors'),
                },
                {
          label: `${sections.projectFiles ? '✓ ' : '   '}${t('dock.project_files', 'Project Files')}`, 
                  action: () => toolboxStore.toggleExplorerSection('projectFiles'),
                },
                {
          label: `${sections.primitivesTree ? '✓ ' : '   '}${t('dock.primitives_tree', 'Primitive Entities')}`, 
                  action: () => toolboxStore.toggleExplorerSection('primitivesTree'),
                },
                {
          label: `${sections.overview ? '✓ ' : '   '}${t('dock.structure_overview', 'Structure Overview')}`, 
                  action: () => toolboxStore.toggleExplorerSection('overview'),
                },
                'separator' as const,
                {
          label: t('dock.expand_all', 'Expand All'),
                  action: () => {
                    window.dispatchEvent(new CustomEvent('chemdraw-explorer-expand-all'));
                  },
                },
                {
          label: t('dock.collapse_all', 'Collapse All'),
                  action: () => {
                    window.dispatchEvent(new CustomEvent('chemdraw-explorer-collapse-all'));
                  },
                },
                'separator' as const,
              ]
            : []),
          {
          label: t('dock.hide_sidebar', 'Hide Side Bar (⌘B)'),
            action: () => toggleSidebar(),
          },
        ];
      }

      // 4. Other Side Panels (Inspector, etc.)
      return [
        {
          label: t('dock.rename_tab', 'Rename Tab...'),
          action: () => {
            const currentTitle = panel.title;
            const newTitle = window.prompt(t('dock.tab_name_prompt', 'Tab Name:'), currentTitle);
            if (newTitle && newTitle.trim()) {
              panel.setTitle(newTitle.trim());
            }
          },
        },
        'separator',
        'close',
      ];
    },
    [focusOrOpenPanel, openBottomGroup, store, toggleSidebar]
  );

  const hostContainerRef = useRef<HTMLDivElement>(null);

  // Wheel listener: hover over tabs and scroll with mouse wheel to smoothly switch/scroll tabs
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const tabContainer = (e.target as HTMLElement).closest('.dv-tabs-container') as HTMLElement | null;
      if (tabContainer && e.deltaY !== 0) {
        e.preventDefault();
        tabContainer.scrollLeft += e.deltaY;
      }
    };

    const host = hostContainerRef.current;
    if (host) {
      host.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (host) {
        host.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  return (
    <div ref={hostContainerRef} className="w-full h-full relative bg-slate-50 overflow-hidden">
      <DockviewReact
        components={COMPONENTS}
        watermarkComponent={EmptyCanvasWatermark}
        onReady={onReady}
        getTabContextMenuItems={getTabContextMenuItems}
        dndStrategy="pointer"
        className="dockview-theme-light w-full h-full"
      />
    </div>
  );
};