import { useState, useEffect } from 'react';
import { syncMenuChecked } from '../api/chemApi';

export type DockPosition = 'top' | 'bottom' | 'left' | 'right' | 'floating';
export type ActivityBarLocation = 'left' | 'right';
export type ActivityBarPosition = 'left' | 'right' | 'top' | 'bottom';
export type ActivityBarAlign = 'top' | 'bottom' | 'center';
export type ActivityTab = 'explorer' | 'search' | 'retrosynthesis' | 'eln' | 'library';
export type LayoutPreset = 'default' | 'drawing' | 'analysis' | 'zen';
export type WorkspacePreset = 'organic_synthesis' | 'biologics_polymers' | 'spectroscopy_analysis' | 'default';

export interface ActivityBarTabsVisibility {
  explorer: boolean;
  search: boolean;
  retrosynthesis: boolean;
  eln: boolean;
  library: boolean;
}

export interface ExplorerSectionVisibility {
  openEditors: boolean;
  projectFiles: boolean;
  primitivesTree: boolean;
  overview: boolean;
}

export interface DockableToolbarConfig {
  id: string;
  title: string;
  category: 'main' | 'standard' | 'other' | 'window' | 'plugin';
  visible: boolean;
  dock: DockPosition;
  pos: { x: number; y: number };
  size?: { width?: number; height?: number };
  collapsed?: boolean;
}

export interface ToolboxState {
  quickToolbarDock: DockPosition;
  quickToolbarPos: { x: number; y: number };
  quickToolbarVisible: boolean;

  chemToolsDock: DockPosition;
  chemToolsPos: { x: number; y: number };
  chemToolsVisible: boolean;

  toolbars: Record<string, DockableToolbarConfig>;
}

class ToolboxManager {
  private listeners = new Set<() => void>();

  public toolbars: Record<string, DockableToolbarConfig> = {
    main: { id: 'main', title: 'Main ChemTools', category: 'main', visible: true, dock: 'floating', pos: { x: 70, y: 70 }, size: { width: 68 } },
    quick: { id: 'quick', title: 'Quick CAD Toolbar', category: 'main', visible: true, dock: 'top', pos: { x: 140, y: 16 } },
    helm: { id: 'helm', title: 'HELM Monomer Toolbar', category: 'plugin', visible: false, dock: 'floating', pos: { x: 160, y: 100 } },
    biodraw: { id: 'biodraw', title: 'BioDraw Toolbar', category: 'plugin', visible: false, dock: 'floating', pos: { x: 200, y: 120 } },
    general: { id: 'general', title: 'General Toolbar', category: 'standard', visible: false, dock: 'top', pos: { x: 240, y: 50 } },
    style: { id: 'style', title: 'Style Toolbar', category: 'standard', visible: false, dock: 'top', pos: { x: 280, y: 50 } },
    text: { id: 'text', title: '文本排版工具箱 (Text Toolbar)', category: 'standard', visible: false, dock: 'floating', pos: { x: 200, y: 150 } },
    object: { id: 'object', title: '对象排版工具箱 (Object Toolbar)', category: 'standard', visible: false, dock: 'floating', pos: { x: 220, y: 140 } },
    structure: { id: 'structure', title: 'Structure Toolbar', category: 'standard', visible: false, dock: 'floating', pos: { x: 240, y: 160 } },
    highlight_color: { id: 'highlight_color', title: 'Highlight Color Toolbar', category: 'standard', visible: false, dock: 'floating', pos: { x: 260, y: 180 } },
    ring_fill: { id: 'ring_fill', title: 'Ring Fill Colors Toolbar', category: 'standard', visible: false, dock: 'floating', pos: { x: 280, y: 200 } },
    polymorph_monomers: { id: 'polymorph_monomers', title: '多肽/多态单体库', category: 'plugin', visible: false, dock: 'floating', pos: { x: 260, y: 140 } },
    // Other Toolbars
    arrows: { id: 'arrows', title: 'Arrows Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 180, y: 160 } },
    brackets: { id: 'brackets', title: 'Brackets Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 200, y: 180 } },
    chains: { id: 'chains', title: 'Chains Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 220, y: 200 } },
    chemical_symbols: { id: 'chemical_symbols', title: 'Chemical Symbols Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 240, y: 220 } },
    chromatography: { id: 'chromatography', title: 'Chromatography Tools', category: 'plugin', visible: false, dock: 'floating', pos: { x: 260, y: 240 } },
    colors: { id: 'colors', title: 'Colors Palette', category: 'other', visible: false, dock: 'floating', pos: { x: 280, y: 260 } },
    curves: { id: 'curves', title: 'Curves Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 300, y: 280 } },
    dotted_bonds: { id: 'dotted_bonds', title: 'Dotted/Dashed Bond Tools', category: 'other', visible: false, dock: 'floating', pos: { x: 320, y: 300 } },
    drawing_elements: { id: 'drawing_elements', title: 'Drawing Elements', category: 'other', visible: false, dock: 'floating', pos: { x: 340, y: 320 } },
    fragments: { id: 'fragments', title: 'Fragments Tools', category: 'other', visible: false, dock: 'floating', pos: { x: 360, y: 340 } },
    multiple_bonds: { id: 'multiple_bonds', title: 'Multiple Bonds Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 380, y: 360 } },
    orbitals: { id: 'orbitals', title: 'Orbitals Toolbar', category: 'plugin', visible: false, dock: 'floating', pos: { x: 400, y: 380 } },
    pen_tools: { id: 'pen_tools', title: 'Pen Tools Toolbar', category: 'other', visible: false, dock: 'floating', pos: { x: 420, y: 400 } },
    query_tools: { id: 'query_tools', title: 'Query Tools Toolbar', category: 'plugin', visible: false, dock: 'floating', pos: { x: 440, y: 420 } },
    accessories: { id: 'accessories', title: 'Accessories Toolbar', category: 'plugin', visible: false, dock: 'floating', pos: { x: 300, y: 220 } },
    templates_plugin: { id: 'templates_plugin', title: 'Templates Library', category: 'plugin', visible: false, dock: 'floating', pos: { x: 320, y: 240 } },
    markush_query: { id: 'markush_query', title: 'Markush 专利检索工具', category: 'plugin', visible: false, dock: 'floating', pos: { x: 340, y: 260 } },
    // Windows
    analysis_window: { id: 'analysis_window', title: 'Analysis Window', category: 'window', visible: false, dock: 'floating', pos: { x: 350, y: 120 } },
    properties_window: { id: 'properties_window', title: 'Chemical Properties Window', category: 'window', visible: false, dock: 'floating', pos: { x: 380, y: 150 } },
    stoichiometry_window: { id: 'stoichiometry_window', title: '化学计量分析窗口', category: 'window', visible: false, dock: 'floating', pos: { x: 370, y: 130 } },
    info_window: { id: 'info_window', title: 'Info Window', category: 'window', visible: false, dock: 'floating', pos: { x: 400, y: 180 } },
    periodic_table_window: { id: 'periodic_table_window', title: 'Periodic Table Window', category: 'window', visible: false, dock: 'floating', pos: { x: 250, y: 100 } },
    character_map_window: { id: 'character_map_window', title: 'Character Map Window', category: 'window', visible: false, dock: 'floating', pos: { x: 320, y: 140 } },
    chem3d_window: { id: 'chem3d_window', title: 'Chem3D HotLink Window', category: 'window', visible: false, dock: 'floating', pos: { x: 450, y: 120 } },
  };

  public quickToolbarDock: DockPosition = 'top';
  public quickToolbarPos = { x: 140, y: 16 };
  public quickToolbarVisible = true;

  public chemToolsDock: DockPosition = 'floating';
  public chemToolsPos = { x: 70, y: 70 };
  public chemToolsVisible = true;

  public dockOrder: Record<DockPosition, string[]> = {
    top: ['quick'],
    bottom: [],
    left: [],
    right: [],
    floating: ['main'],
  };

  public activityBarLocation: ActivityBarLocation = 'left';
  public activityBarAlign: ActivityBarAlign = 'top';
  public activityBarVisible = true;
  public activityBarPosition: ActivityBarPosition = 'left';
  public activityBarCompact = false;
  public activityBarTabs: ActivityBarTabsVisibility = {
    explorer: true,
    search: true,
    retrosynthesis: false,
    eln: false,
    library: false,
  };
  public activityBarTabOrder: ActivityTab[] = ['explorer', 'search'];

  public sidebarVisible = true;
  public sidebarWidth = 260;
  public secondarySidebarVisible = false;
  public secondarySidebarWidth = 280;
  public activeActivityTab: ActivityTab = 'explorer';
  public layoutPreset: LayoutPreset = 'default';
  public workspacePreset: WorkspacePreset = 'default';

  public statusBarVisible = true;

  public explorerSections: ExplorerSectionVisibility = {
    openEditors: true,
    projectFiles: true,
    primitivesTree: true,
    overview: true,
  };

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const qDock = localStorage.getItem('chemdraw_quick_dock') as DockPosition;
      if (qDock) this.quickToolbarDock = qDock;

      const qPos = localStorage.getItem('chemdraw_quick_pos');
      if (qPos) this.quickToolbarPos = JSON.parse(qPos);

      const qVis = localStorage.getItem('chemdraw_quick_visible');
      if (qVis !== null) this.quickToolbarVisible = qVis === 'true';

      const cDock = localStorage.getItem('chemdraw_chem_dock') as DockPosition;
      if (cDock) this.chemToolsDock = cDock;

      const cPos = localStorage.getItem('chemdraw_chem_pos');
      if (cPos) this.chemToolsPos = JSON.parse(cPos);

      const cVis = localStorage.getItem('chemdraw_chem_visible');
      if (cVis !== null) this.chemToolsVisible = cVis === 'true';

      const tbRaw = localStorage.getItem('chemdraw_toolbars');
      if (tbRaw) {
        try {
          const parsed = JSON.parse(tbRaw);
          for (const k in parsed) {
            if (this.toolbars[k]) {
              this.toolbars[k] = { ...this.toolbars[k], ...parsed[k] };
            }
          }
        } catch {
          // ignore
        }
      }
      if (this.toolbars['main']) {
        this.toolbars['main'].dock = this.chemToolsDock;
        this.toolbars['main'].pos = this.chemToolsPos;
        this.toolbars['main'].visible = this.chemToolsVisible;
        if (!this.toolbars['main'].size?.width) {
          this.toolbars['main'].size = { ...this.toolbars['main'].size, width: 68 };
        }
        // Remove stale/buggy fixed height on main chemtools so it starts with compact snug fit
        if (this.toolbars['main'].size?.height && this.toolbars['main'].size.height > 440) {
          delete this.toolbars['main'].size.height;
        }
      }
      if (this.toolbars['quick']) {
        this.toolbars['quick'].dock = this.quickToolbarDock;
        this.toolbars['quick'].pos = this.quickToolbarPos;
        this.toolbars['quick'].visible = this.quickToolbarVisible;
        if (this.toolbars['quick'].size?.height && this.toolbars['quick'].size.height > 200) {
          delete this.toolbars['quick'].size.height;
        }
      }

      const dOrderRaw = localStorage.getItem('chemdraw_dock_order');
      if (dOrderRaw) {
        try {
          const parsed = JSON.parse(dOrderRaw);
          if (parsed && typeof parsed === 'object') {
            for (const d of ['top', 'bottom', 'left', 'right', 'floating'] as DockPosition[]) {
              if (Array.isArray(parsed[d])) {
                this.dockOrder[d] = parsed[d];
              }
            }
          }
        } catch {
          // ignore
        }
      }

      const aVis = localStorage.getItem('chemdraw_activity_visible');
      if (aVis !== null) this.activityBarVisible = aVis === 'true';

      const aLoc = localStorage.getItem('chemdraw_activity_bar_loc') as ActivityBarLocation;
      if (aLoc && (aLoc === 'left' || aLoc === 'right')) {
        this.activityBarLocation = aLoc;
        this.activityBarPosition = aLoc;
      }

      const aAlign = localStorage.getItem('chemdraw_activity_bar_align') as ActivityBarAlign;
      if (aAlign && ['top', 'bottom', 'center'].includes(aAlign)) {
        this.activityBarAlign = aAlign;
      }

      const aPos = localStorage.getItem('chemdraw_activity_bar_pos') as ActivityBarPosition;
      if (aPos && ['left', 'right', 'top', 'bottom'].includes(aPos)) {
        this.activityBarPosition = aPos;
      }

      const aCompact = localStorage.getItem('chemdraw_activity_bar_compact');
      if (aCompact !== null) {
        this.activityBarCompact = aCompact === 'true';
      }

      const sbVis = localStorage.getItem('chemdraw_sidebar_visible');
      if (sbVis !== null) this.sidebarVisible = sbVis === 'true';

      const sbW = localStorage.getItem('chemdraw_sidebar_width');
      if (sbW) this.sidebarWidth = Number(sbW) || 260;

      const secVis = localStorage.getItem('chemdraw_sec_sidebar_visible');
      if (secVis !== null) this.secondarySidebarVisible = secVis === 'true';

      const secW = localStorage.getItem('chemdraw_sec_sidebar_width');
      if (secW) this.secondarySidebarWidth = Number(secW) || 280;

      // Check which plugin tabs are installed from localStorage
      const installedRaw = localStorage.getItem('chemdraw_installed_plugins');
      const installedIds = new Set<string>();
      if (installedRaw) {
        try {
          const list = JSON.parse(installedRaw);
          for (const item of list) {
            const id = typeof item === 'string' ? item : item?.id;
            if (id) installedIds.add(id);
          }
        } catch {
          // ignore
        }
      }

      const isRetroInstalled = installedIds.has('chemdraw.plugin.retrosynthesis');
      const isElnInstalled = installedIds.has('chemdraw.plugin.eln');
      const isLibInstalled = installedIds.has('chemdraw.plugin.chem_library');

      this.activityBarTabs.retrosynthesis = isRetroInstalled && Boolean(this.activityBarTabs.retrosynthesis);
      this.activityBarTabs.eln = isElnInstalled && Boolean(this.activityBarTabs.eln);
      this.activityBarTabs.library = isLibInstalled && Boolean(this.activityBarTabs.library);

      const allowedTabs: ActivityTab[] = ['explorer', 'search'];
      if (isRetroInstalled) allowedTabs.push('retrosynthesis');
      if (isElnInstalled) allowedTabs.push('eln');
      if (isLibInstalled) allowedTabs.push('library');

      const actTab = localStorage.getItem('chemdraw_active_activity_tab') as ActivityTab;
      if (actTab && allowedTabs.includes(actTab)) {
        this.activeActivityTab = actTab;
      } else {
        this.activeActivityTab = 'explorer';
      }

      const aTabs = localStorage.getItem('chemdraw_activity_bar_tabs');
      if (aTabs) {
        try {
          const parsed = JSON.parse(aTabs);
          delete parsed.problems;
          delete parsed.inspector;
          this.activityBarTabs = { ...this.activityBarTabs, ...parsed };
          this.activityBarTabs.retrosynthesis = isRetroInstalled && Boolean(this.activityBarTabs.retrosynthesis);
          this.activityBarTabs.eln = isElnInstalled && Boolean(this.activityBarTabs.eln);
          this.activityBarTabs.library = isLibInstalled && Boolean(this.activityBarTabs.library);
        } catch {
          // ignore
        }
      }

      const aOrder = localStorage.getItem('chemdraw_activity_bar_tab_order');
      if (aOrder) {
        try {
          const parsed = JSON.parse(aOrder);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter(t => allowedTabs.includes(t));
            for (const def of allowedTabs) {
              if (!valid.includes(def)) valid.push(def);
            }
            this.activityBarTabOrder = valid;
          }
        } catch {
          // ignore
        }
      } else {
        this.activityBarTabOrder = allowedTabs;
      }

      const sVis = localStorage.getItem('chemdraw_status_visible');
      if (sVis !== null) this.statusBarVisible = sVis === 'true';

      const expSec = localStorage.getItem('chemdraw_explorer_sections');
      if (expSec) {
        this.explorerSections = { ...this.explorerSections, ...JSON.parse(expSec) };
      }
    } catch {
      // ignore
    }
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public isToolbarVisible(id: string): boolean {
    return !!this.toolbars[id]?.visible;
  }

  public getToolbar(id: string): DockableToolbarConfig | undefined {
    return this.toolbars[id];
  }

  public setToolbarVisible(id: string, visible: boolean) {
    if (!this.toolbars[id]) return;
    this.toolbars[id].visible = visible;
    if (id === 'main') this.chemToolsVisible = visible;
    if (id === 'quick') this.quickToolbarVisible = visible;
    this.saveToolbarsState();
    syncMenuChecked(`toggle_toolbar_${id}`, visible);
    this.notify();
  }

  public toggleToolbar(id: string) {
    if (!this.toolbars[id]) return;
    this.setToolbarVisible(id, !this.toolbars[id].visible);
  }

  public setToolbarDock(id: string, dock: DockPosition, targetIndex?: number) {
    if (!this.toolbars[id]) return;
    this.toolbars[id].dock = dock;
    if (id === 'main') this.chemToolsDock = dock;
    if (id === 'quick') this.quickToolbarDock = dock;

    // Remove id from all dock orders
    for (const d of ['top', 'bottom', 'left', 'right', 'floating'] as DockPosition[]) {
      this.dockOrder[d] = this.dockOrder[d].filter(item => item !== id);
    }

    // Insert at specific index or append to target dock
    if (targetIndex !== undefined && targetIndex >= 0 && targetIndex <= this.dockOrder[dock].length) {
      this.dockOrder[dock].splice(targetIndex, 0, id);
    } else {
      this.dockOrder[dock].push(id);
    }

    this.saveToolbarsState();
    this.notify();
  }

  public getDockOrder(dock: DockPosition): string[] {
    const list = this.dockOrder[dock] || [];
    const result = list.filter(id => {
      const tb = this.toolbars[id];
      return tb && tb.visible && tb.dock === dock;
    });

    for (const id in this.toolbars) {
      const tb = this.toolbars[id];
      if (tb && tb.visible && tb.dock === dock && !result.includes(id)) {
        result.push(id);
        if (!this.dockOrder[dock].includes(id)) {
          this.dockOrder[dock].push(id);
        }
      }
    }
    return result;
  }

  public registerDynamicToolbar(config: DockableToolbarConfig) {
    this.toolbars[config.id] = config;
    this.saveToolbarsState();
    syncMenuChecked(`toggle_toolbar_${config.id}`, config.visible);
    this.notify();
  }

  public unregisterDynamicToolbar(id: string) {
    delete this.toolbars[id];
    this.saveToolbarsState();
    this.notify();
  }

  public setToolbarPos(id: string, pos: { x: number; y: number }) {
    if (!this.toolbars[id]) return;
    this.toolbars[id].pos = pos;
    if (id === 'main') this.chemToolsPos = pos;
    if (id === 'quick') this.quickToolbarPos = pos;
    this.saveToolbarsState();
    this.notify();
  }

  public setToolbarSize(id: string, size: { width?: number; height?: number }) {
    if (!this.toolbars[id]) return;
    this.toolbars[id].size = { ...this.toolbars[id].size, ...size };
    this.saveToolbarsState();
    this.notify();
  }

  public resetToolbarSize(id: string, dimension?: 'width' | 'height') {
    if (!this.toolbars[id]) return;
    if (!dimension) {
      delete this.toolbars[id].size;
    } else if (this.toolbars[id].size) {
      delete this.toolbars[id].size[dimension];
    }
    this.saveToolbarsState();
    this.notify();
  }

  public bringToFront(id: string) {
    if (!this.toolbars[id]) return;
    const list = (this.dockOrder['floating'] || []).filter(item => item !== id);
    list.push(id);
    this.dockOrder['floating'] = list;
    this.saveToolbarsState();
    this.notify();
  }

  public toggleCollapse(id: string) {
    if (!this.toolbars[id]) return;
    this.toolbars[id].collapsed = !this.toolbars[id].collapsed;
    this.saveToolbarsState();
    this.notify();
  }

  private saveToolbarsState() {
    try {
      localStorage.setItem('chemdraw_toolbars', JSON.stringify(this.toolbars));
      localStorage.setItem('chemdraw_dock_order', JSON.stringify(this.dockOrder));
    } catch {
      // ignore
    }
  }

  public setQuickToolbarDock(dock: DockPosition) {
    this.setToolbarDock('quick', dock);
  }

  public setQuickToolbarPos(pos: { x: number; y: number }) {
    this.setToolbarPos('quick', pos);
  }

  public setQuickToolbarVisible(visible: boolean) {
    this.setToolbarVisible('quick', visible);
  }

  public toggleQuickToolbar() {
    this.toggleToolbar('quick');
  }

  public setChemToolsDock(dock: DockPosition) {
    this.setToolbarDock('main', dock);
  }

  public setChemToolsPos(pos: { x: number; y: number }) {
    this.setToolbarPos('main', pos);
  }

  public setChemToolsVisible(visible: boolean) {
    this.setToolbarVisible('main', visible);
  }

  public toggleChemToolsVisible() {
    this.toggleToolbar('main');
  }

  public setActivityBarVisible(visible: boolean) {
    this.activityBarVisible = visible;
    localStorage.setItem('chemdraw_activity_visible', String(visible));
    syncMenuChecked('toggle_activity_bar', visible);
    this.notify();
  }

  public toggleActivityBar() {
    this.setActivityBarVisible(!this.activityBarVisible);
  }

  public setActivityBarLocation(loc: ActivityBarLocation) {
    this.activityBarLocation = loc;
    this.activityBarPosition = loc;
    localStorage.setItem('chemdraw_activity_bar_loc', loc);
    localStorage.setItem('chemdraw_activity_bar_pos', loc);
    this.notify();
  }

  public setActivityBarAlign(align: ActivityBarAlign) {
    this.activityBarAlign = align;
    localStorage.setItem('chemdraw_activity_bar_align', align);
    this.notify();
  }

  public setActivityBarPosition(pos: ActivityBarPosition) {
    this.activityBarPosition = pos;
    if (pos === 'left' || pos === 'right') {
      this.activityBarLocation = pos;
      localStorage.setItem('chemdraw_activity_bar_loc', pos);
    }
    localStorage.setItem('chemdraw_activity_bar_pos', pos);
    this.notify();
  }

  public setSidebarVisible(visible: boolean) {
    this.sidebarVisible = visible;
    localStorage.setItem('chemdraw_sidebar_visible', String(visible));
    syncMenuChecked('toggle_sidebar', visible);
    this.notify();
  }

  public toggleSidebar() {
    this.setSidebarVisible(!this.sidebarVisible);
  }

  public setSidebarWidth(width: number) {
    this.sidebarWidth = Math.max(180, Math.min(width, 600));
    localStorage.setItem('chemdraw_sidebar_width', String(this.sidebarWidth));
    this.notify();
  }

  public setSecondarySidebarVisible(visible: boolean) {
    this.secondarySidebarVisible = visible;
    localStorage.setItem('chemdraw_sec_sidebar_visible', String(visible));
    syncMenuChecked('toggle_inspector', visible);
    this.notify();
  }

  public toggleSecondarySidebar() {
    this.setSecondarySidebarVisible(!this.secondarySidebarVisible);
  }

  public setSecondarySidebarWidth(width: number) {
    this.secondarySidebarWidth = Math.max(180, Math.min(width, 600));
    localStorage.setItem('chemdraw_sec_sidebar_width', String(this.secondarySidebarWidth));
    this.notify();
  }

  public setActiveActivityTab(tab: ActivityTab) {
    this.activeActivityTab = tab;
    localStorage.setItem('chemdraw_active_activity_tab', tab);
    if (!this.sidebarVisible) {
      this.setSidebarVisible(true);
    }
    this.notify();
  }

  public applyLayoutPreset(preset: LayoutPreset) {
    this.layoutPreset = preset;
    switch (preset) {
      case 'default':
        this.setSidebarVisible(true);
        this.setSecondarySidebarVisible(false);
        this.setActivityBarVisible(true);
        this.setStatusBarVisible(true);
        this.setQuickToolbarVisible(true);
        this.setChemToolsVisible(true);
        this.setQuickToolbarDock('top');
        this.setChemToolsDock('floating');
        syncMenuChecked('toggle_sidebar', true);
        syncMenuChecked('toggle_inspector', false);
        syncMenuChecked('toggle_panel', false);
        window.dispatchEvent(new CustomEvent('chemdraw-close-panel', { detail: 'all-bottom' }));
        break;
      case 'drawing':
        // Maximum canvas drawing space
        this.setSidebarVisible(false);
        this.setSecondarySidebarVisible(false);
        this.setActivityBarVisible(true);
        this.setStatusBarVisible(true);
        this.setQuickToolbarVisible(true);
        this.setChemToolsVisible(true);
        this.setQuickToolbarDock('top');
        this.setChemToolsDock('floating');
        syncMenuChecked('toggle_sidebar', false);
        syncMenuChecked('toggle_inspector', false);
        syncMenuChecked('toggle_panel', false);
        window.dispatchEvent(new CustomEvent('chemdraw-close-panel', { detail: 'all-bottom' }));
        break;
      case 'analysis':
        this.setSidebarVisible(true);
        this.setSecondarySidebarVisible(true);
        this.setActivityBarVisible(true);
        this.setStatusBarVisible(true);
        this.setQuickToolbarVisible(true);
        this.setChemToolsVisible(true);
        syncMenuChecked('toggle_sidebar', true);
        syncMenuChecked('toggle_inspector', true);
        syncMenuChecked('toggle_panel', true);
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'nmr' }));
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'inspector' }));
        break;
      case 'zen':
        this.setSidebarVisible(false);
        this.setSecondarySidebarVisible(false);
        this.setActivityBarVisible(false);
        this.setStatusBarVisible(false);
        this.setQuickToolbarVisible(false);
        this.setChemToolsVisible(false);
        syncMenuChecked('toggle_sidebar', false);
        syncMenuChecked('toggle_inspector', false);
        syncMenuChecked('toggle_panel', false);
        window.dispatchEvent(new CustomEvent('chemdraw-close-panel', { detail: 'all-bottom' }));
        break;
    }
    this.notify();
  }

  public applyWorkspacePreset(preset: WorkspacePreset) {
    this.workspacePreset = preset;
    switch (preset) {
      case 'organic_synthesis':
        this.setActiveActivityTab('explorer');
        this.setSidebarVisible(true);
        this.setSecondarySidebarVisible(true);
        this.setChemToolsVisible(true);
        this.setQuickToolbarVisible(true);
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'inspector' }));
        break;

      case 'biologics_polymers':
        this.setActiveActivityTab('explorer');
        this.setSidebarVisible(true);
        this.setSecondarySidebarVisible(false);
        this.setChemToolsVisible(true);
        this.setQuickToolbarVisible(true);
        this.setToolbarVisible('helm', true);
        this.setToolbarVisible('biodraw', true);
        break;

      case 'spectroscopy_analysis':
        this.setActiveActivityTab('explorer');
        this.setSidebarVisible(true);
        this.setSecondarySidebarVisible(true);
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'nmr' }));
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'inspector' }));
        break;

      case 'default':
      default:
        this.applyLayoutPreset('default');
        break;
    }
    this.notify();
  }

  public setActivityBarCompact(compact: boolean) {
    this.activityBarCompact = compact;
    localStorage.setItem('chemdraw_activity_bar_compact', String(compact));
    this.notify();
  }

  public toggleActivityBarCompact() {
    this.setActivityBarCompact(!this.activityBarCompact);
  }

  public toggleActivityBarTab(tab: keyof ActivityBarTabsVisibility) {
    this.activityBarTabs = {
      ...this.activityBarTabs,
      [tab]: !this.activityBarTabs[tab],
    };
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    this.notify();
  }

  public setActivityBarTabVisible(tab: keyof ActivityBarTabsVisibility, visible: boolean) {
    this.activityBarTabs = {
      ...this.activityBarTabs,
      [tab]: visible,
    };
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    this.notify();
  }

  public setActivityBarTabOrder(order: ActivityTab[]) {
    this.activityBarTabOrder = order;
    try {
      localStorage.setItem('chemdraw_activity_bar_tab_order', JSON.stringify(order));
    } catch {
      // ignore
    }
    this.notify();
  }

  public moveActivityBarTab(draggedTab: ActivityTab, targetTab: ActivityTab) {
    const current = [...this.activityBarTabOrder];
    const fromIdx = current.indexOf(draggedTab);
    const toIdx = current.indexOf(targetTab);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;
    current.splice(fromIdx, 1);
    current.splice(toIdx, 0, draggedTab);
    this.setActivityBarTabOrder(current);
  }

  public installPluginSidebarTab(tab: 'retrosynthesis' | 'eln' | 'library') {
    this.activityBarTabs = {
      ...this.activityBarTabs,
      [tab]: true,
    };
    if (!this.activityBarTabOrder.includes(tab)) {
      this.activityBarTabOrder = [...this.activityBarTabOrder, tab];
    }
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    localStorage.setItem('chemdraw_activity_bar_tab_order', JSON.stringify(this.activityBarTabOrder));
    this.notify();
  }

  public uninstallPluginSidebarTab(tab: 'retrosynthesis' | 'eln' | 'library') {
    this.activityBarTabs = {
      ...this.activityBarTabs,
      [tab]: false,
    };
    this.activityBarTabOrder = this.activityBarTabOrder.filter(t => t !== tab);
    if (this.activeActivityTab === tab) {
      this.activeActivityTab = 'explorer';
    }
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    localStorage.setItem('chemdraw_activity_bar_tab_order', JSON.stringify(this.activityBarTabOrder));
    this.notify();
  }

  public resetActivityBar() {
    const installedRaw = localStorage.getItem('chemdraw_installed_plugins');
    const installedIds = new Set<string>();
    if (installedRaw) {
      try {
        const list = JSON.parse(installedRaw);
        for (const item of list) {
          const id = typeof item === 'string' ? item : item?.id;
          if (id) installedIds.add(id);
        }
      } catch {
        // ignore
      }
    }

    const isRetro = installedIds.has('chemdraw.plugin.retrosynthesis');
    const isEln = installedIds.has('chemdraw.plugin.eln');
    const isLib = installedIds.has('chemdraw.plugin.chem_library');

    this.activityBarLocation = 'left';
    this.activityBarAlign = 'top';
    this.activityBarPosition = 'left';
    this.activityBarCompact = false;
    this.activityBarTabs = {
      explorer: true,
      search: true,
      retrosynthesis: isRetro,
      eln: isEln,
      library: isLib,
    };

    const order: ActivityTab[] = ['explorer', 'search'];
    if (isRetro) order.push('retrosynthesis');
    if (isEln) order.push('eln');
    if (isLib) order.push('library');

    this.activityBarTabOrder = order;
    localStorage.setItem('chemdraw_activity_bar_loc', 'left');
    localStorage.setItem('chemdraw_activity_bar_align', 'top');
    localStorage.setItem('chemdraw_activity_bar_pos', 'left');
    localStorage.setItem('chemdraw_activity_bar_compact', 'false');
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    localStorage.setItem('chemdraw_activity_bar_tab_order', JSON.stringify(this.activityBarTabOrder));
    this.notify();
  }

  public setStatusBarVisible(visible: boolean) {
    this.statusBarVisible = visible;
    localStorage.setItem('chemdraw_status_visible', String(visible));
    syncMenuChecked('toggle_status_bar', visible);
    this.notify();
  }

  public toggleStatusBar() {
    this.setStatusBarVisible(!this.statusBarVisible);
  }

  public resetAppearance() {
    this.setActivityBarVisible(true);
    this.resetActivityBar();
    this.setStatusBarVisible(true);
    this.setQuickToolbarVisible(true);
    this.setChemToolsVisible(true);
    this.resetExplorerSections();
    syncMenuChecked('toggle_sidebar', true);
    syncMenuChecked('toggle_inspector', false);
    syncMenuChecked('toggle_panel', false);
    this.notify();
  }

  public toggleExplorerSection(section: keyof ExplorerSectionVisibility) {
    this.explorerSections = {
      ...this.explorerSections,
      [section]: !this.explorerSections[section],
    };
    localStorage.setItem('chemdraw_explorer_sections', JSON.stringify(this.explorerSections));
    this.notify();
  }

  public setExplorerSectionVisible(section: keyof ExplorerSectionVisibility, visible: boolean) {
    this.explorerSections = {
      ...this.explorerSections,
      [section]: visible,
    };
    localStorage.setItem('chemdraw_explorer_sections', JSON.stringify(this.explorerSections));
    this.notify();
  }

  public resetExplorerSections() {
    this.explorerSections = {
      openEditors: true,
      projectFiles: true,
      primitivesTree: true,
      overview: true,
    };
    localStorage.setItem('chemdraw_explorer_sections', JSON.stringify(this.explorerSections));
    this.notify();
  }
}

export const toolboxStore = new ToolboxManager();

export function useToolboxStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return toolboxStore.subscribe(() => {
      setTick(t => t + 1);
    });
  }, []);

  return toolboxStore;
}
