import { useState, useEffect } from 'react';
import { syncMenuChecked } from '../api/chemApi';

export type DockPosition = 'top' | 'bottom' | 'left' | 'right' | 'floating';
export type ActivityBarLocation = 'left' | 'right';
export type ActivityBarPosition = 'left' | 'right' | 'top' | 'bottom';
export type ActivityBarAlign = 'top' | 'bottom' | 'center';
export type ActivityTab = 'explorer' | 'search' | 'inspector' | 'problems';
export type LayoutPreset = 'default' | 'drawing' | 'analysis' | 'zen';

export interface ActivityBarTabsVisibility {
  explorer: boolean;
  search: boolean;
  inspector: boolean;
  problems: boolean;
}

export interface ExplorerSectionVisibility {
  openEditors: boolean;
  projectFiles: boolean;
  primitivesTree: boolean;
  overview: boolean;
}

export interface ToolboxState {
  quickToolbarDock: DockPosition;
  quickToolbarPos: { x: number; y: number };
  quickToolbarVisible: boolean;

  chemToolsDock: DockPosition;
  chemToolsPos: { x: number; y: number };
  chemToolsVisible: boolean;
}

class ToolboxManager {
  private listeners = new Set<() => void>();

  public quickToolbarDock: DockPosition = 'top';
  public quickToolbarPos = { x: 140, y: 16 };
  public quickToolbarVisible = true;

  public chemToolsDock: DockPosition = 'floating';
  public chemToolsPos = { x: 70, y: 70 };
  public chemToolsVisible = true;

  public activityBarLocation: ActivityBarLocation = 'left';
  public activityBarAlign: ActivityBarAlign = 'top';
  public activityBarVisible = true;
  public activityBarPosition: ActivityBarPosition = 'left';
  public activityBarCompact = false;
  public activityBarTabs: ActivityBarTabsVisibility = {
    explorer: true,
    search: true,
    inspector: false,
    problems: false,
  };

  public sidebarVisible = true;
  public sidebarWidth = 260;
  public secondarySidebarVisible = false;
  public secondarySidebarWidth = 280;
  public activeActivityTab: ActivityTab = 'explorer';
  public layoutPreset: LayoutPreset = 'default';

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

      const actTab = localStorage.getItem('chemdraw_active_activity_tab') as ActivityTab;
      if (actTab && ['explorer', 'search', 'inspector', 'problems'].includes(actTab)) {
        this.activeActivityTab = actTab;
      }

      const aTabs = localStorage.getItem('chemdraw_activity_bar_tabs');
      if (aTabs) {
        try {
          this.activityBarTabs = { ...this.activityBarTabs, ...JSON.parse(aTabs) };
        } catch {
          // ignore
        }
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

  public setQuickToolbarDock(dock: DockPosition) {
    this.quickToolbarDock = dock;
    localStorage.setItem('chemdraw_quick_dock', dock);
    this.notify();
  }

  public setQuickToolbarPos(pos: { x: number; y: number }) {
    this.quickToolbarPos = pos;
    localStorage.setItem('chemdraw_quick_pos', JSON.stringify(pos));
    this.notify();
  }

  public setQuickToolbarVisible(visible: boolean) {
    this.quickToolbarVisible = visible;
    localStorage.setItem('chemdraw_quick_visible', String(visible));
    syncMenuChecked('toggle_quick_toolbar', visible);
    this.notify();
  }

  public toggleQuickToolbar() {
    this.setQuickToolbarVisible(!this.quickToolbarVisible);
  }

  public setChemToolsDock(dock: DockPosition) {
    this.chemToolsDock = dock;
    localStorage.setItem('chemdraw_chem_dock', dock);
    this.notify();
  }

  public setChemToolsPos(pos: { x: number; y: number }) {
    this.chemToolsPos = pos;
    localStorage.setItem('chemdraw_chem_pos', JSON.stringify(pos));
    this.notify();
  }

  public setChemToolsVisible(visible: boolean) {
    this.chemToolsVisible = visible;
    localStorage.setItem('chemdraw_chem_visible', String(visible));
    syncMenuChecked('toggle_tools', visible);
    this.notify();
  }

  public toggleChemToolsVisible() {
    this.setChemToolsVisible(!this.chemToolsVisible);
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

  public resetActivityBar() {
    this.activityBarLocation = 'left';
    this.activityBarAlign = 'top';
    this.activityBarPosition = 'left';
    this.activityBarCompact = false;
    this.activityBarTabs = {
      explorer: true,
      search: true,
      inspector: false,
      problems: false,
    };
    localStorage.setItem('chemdraw_activity_bar_loc', 'left');
    localStorage.setItem('chemdraw_activity_bar_align', 'top');
    localStorage.setItem('chemdraw_activity_bar_pos', 'left');
    localStorage.setItem('chemdraw_activity_bar_compact', 'false');
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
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
