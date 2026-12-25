import { t } from '../i18n';
import { useState, useEffect } from 'react';
import { syncMenuChecked } from '../api';
import { featureRegistry } from '../plugin/featureRegistry';

export type DockPosition = 'top' | 'bottom' | 'left' | 'right' | 'floating';
export type QuickHudAnchor = 'top-center' | 'bottom-center' | 'top-right' | 'free';
export type MainToolsDockAnchor = 'left-center' | 'right-center' | 'bottom-center' | 'free';

export interface PinnedSubToolPod {
  groupId: string;
  x: number;
  y: number;
}

const RETIRED_SUBTOOLBAR_IDS = new Set([
  'chem_tools',
  'general',
  'arrows',
  'brackets',
  'chains',
  'chemical_symbols',
  'curves',
  'dotted_bonds',
  'drawing_elements',
  'fragments',
  'multiple_bonds',
  'pen_tools',
  'ring_fill',
]);
export type ActivityBarLocation = 'left' | 'right';
export type ActivityBarPosition = 'left' | 'right' | 'top' | 'bottom';
export type ActivityBarAlign = 'top' | 'bottom' | 'center';

const TOOL_GRID_FACTORS = [1, 2, 3, 4, 6, 9, 12, 18, 36] as const;

/**
 * Area-based geometry formula for 36 ChemDraw tools:
 * Each tool cell: 28px icon + 4px gap = 32px step.
 * Width = cols * 32 + 4.
 * Height = rows * 32 + 24 (Header 24px + rows * 32).
 * Area condition: cols * rows >= totalTools, rows = ceil(totalTools / cols).
 */
export function calculateToolboxDimensions(cols: number, totalTools = 36): {
  cols: number;
  rows: number;
  width: number;
  height: number;
} {
  const c = Math.max(1, Math.min(totalTools, Math.round(cols)));
  const rows = Math.ceil(totalTools / c);
  const width = c * 32 + 4;
  const height = rows * 32 + 24;
  return { cols: c, rows, width, height };
}

export function calculateToolboxDimensionsFromRows(rows: number, totalTools = 36): {
  cols: number;
  rows: number;
  width: number;
  height: number;
} {
  const r = Math.max(1, Math.min(totalTools, Math.round(rows)));
  const cols = Math.ceil(totalTools / r);
  const width = cols * 32 + 4;
  const height = r * 32 + 24;
  return { cols, rows: r, width, height };
}

export function getAreaSnugDimensionsFromWidth(
  targetWidth: number,
  maxW: number,
  maxH: number,
  totalTools = 36
) {
  const rawCol = Math.round((targetWidth - 4) / 32);
  let c = Math.max(1, Math.min(totalTools, rawCol));

  // Viewport safety boundary: strictly ensure all 36 tools remain visible
  while (c < totalTools) {
    const dim = calculateToolboxDimensions(c, totalTools);
    if (dim.height <= maxH) break;
    c++;
  }
  while (c > 1) {
    const dim = calculateToolboxDimensions(c, totalTools);
    if (dim.width <= maxW) break;
    c--;
  }

  return calculateToolboxDimensions(c, totalTools);
}

export function getAreaSnugDimensionsFromHeight(
  targetHeight: number,
  maxW: number,
  maxH: number,
  totalTools = 36
) {
  const rawRows = Math.round((targetHeight - 24) / 32);
  let r = Math.max(1, Math.min(totalTools, rawRows));

  while (r < totalTools) {
    const dim = calculateToolboxDimensionsFromRows(r, totalTools);
    if (dim.width <= maxW) break;
    r++;
  }
  while (r > 1) {
    const dim = calculateToolboxDimensionsFromRows(r, totalTools);
    if (dim.height <= maxH) break;
    r--;
  }

  return calculateToolboxDimensionsFromRows(r, totalTools);
}
export type ActivityTab = string;
export type LayoutPreset = 'default' | 'drawing' | 'analysis' | 'zen';

export type ActivityBarTabsVisibility = Record<string, boolean>;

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
  hasCustomPos?: boolean;
  size?: { width?: number; height?: number };
  collapsed?: boolean;
}

interface ToolboxState {
  quickToolbarDock: DockPosition;
  quickToolbarPos: { x: number; y: number };
  quickToolbarVisible: boolean;

  chemToolsDock: DockPosition;
  chemToolsPos: { x: number; y: number };
  chemToolsVisible: boolean;

  toolbars: Record<string, DockableToolbarConfig>;
}

/**
 * Pure CAD Workbench Layout & Shell State Manager.
 * Manages dockable toolbars, sidebars, activity bar, status bar, and workspace presets.
 * Completely decoupled from chemistry domain logic.
 */
class ToolboxManager {
  private listeners = new Set<() => void>();
  private savedPluginToolbarPrefs: Record<string, Partial<DockableToolbarConfig>> = {};

  // Core built-in CAD host toolbars ONLY (optional plugin toolbars mount strictly on install)
  public toolbars: Record<string, DockableToolbarConfig> = {
    main: { id: 'main', title: 'Tools', category: 'main', visible: true, dock: 'floating', pos: { x: 310, y: 80 }, size: { width: 68 } },
    quick: { id: 'quick', title: 'Quick CAD Bar', category: 'main', visible: true, dock: 'floating', pos: { x: 420, y: 48 } },
  };

  public quickToolbarDock: DockPosition = 'floating';
  public quickToolbarPos = { x: 420, y: 48 };
  public quickToolbarVisible = true;

  public chemToolsDock: DockPosition = 'floating';
  public chemToolsPos = { x: 310, y: 80 };
  public chemToolsVisible = true;

  public dockOrder: Record<DockPosition, string[]> = {
    top: [],
    bottom: [],
    left: [],
    right: [],
    floating: ['main', 'quick'],
  };

  public activityBarLocation: ActivityBarLocation = 'left';
  public activityBarAlign: ActivityBarAlign = 'top';
  public activityBarVisible = true;
  public activityBarPosition: ActivityBarPosition = 'left';
  public activityBarCompact = false;
  public activityBarTabs: ActivityBarTabsVisibility = {
    explorer: true,
    search: true,
    terminal: true,
    problems: true,
    output: true,
    inspector: true,
  };
  public activityBarTabOrder: ActivityTab[] = ['explorer', 'search', 'terminal', 'problems', 'output', 'inspector'];

  public sidebarVisible = true;
  public sidebarWidth = 260;
  public secondarySidebarVisible = true;
  public secondarySidebarWidth = 316;

  // GPUI Slot 2C Bottom Panel Drawer (holding Terminal, Console, Output)
  public bottomPanelVisible = false;
  public bottomPanelHeight = 220;

  // Resizable Edge Dock Shelves Width (left & right shelves)
  public leftDockShelfWidth = 84;
  public rightDockShelfWidth = 84;
  public activeActivityTab: ActivityTab = 'explorer';
  public layoutPreset: LayoutPreset = 'default';

  public statusBarVisible = true;

  // CAD Canvas Guides, Snapping & Floating Quick HUD Capsule Placement
  public showGrid = true;
  public snapToGrid = false;
  public snapToGuide = true;
  public showRuler = false;
  public showCrosshair = false;
  public quickHudAnchor: QuickHudAnchor = 'top-center';
  public quickHudFreeOffset: { x: number; y: number } = { x: 24, y: 12 };
  public mainToolsAnchor: MainToolsDockAnchor = 'left-center';
  public mainToolsFreeOffset: { x: number; y: number } = { x: 12, y: 56 };
  public pinnedSubToolPods: PinnedSubToolPod[] = [];

  public explorerSections: ExplorerSectionVisibility = {
    openEditors: true,
    projectFiles: true,
    primitivesTree: true,
    overview: true,
  };

  constructor() {
    this.loadState();
    this.syncFeatureRegistryToolbars();
    if (typeof window !== 'undefined') {
      window.addEventListener('chemdraw-toggle-grid', () => this.toggleGrid());
      window.addEventListener('chemdraw-toggle-snapping', () => this.toggleSnapToGrid());
      window.addEventListener('chemdraw-toggle-guide-snapping', () => this.toggleSnapToGuide());
      window.addEventListener('chemdraw-toggle-ruler', () => this.toggleRuler());
      window.addEventListener('chemdraw-toggle-crosshair', () => this.toggleCrosshair());
    }
  }

  public syncFeatureRegistryToolbars() {
    try {
      for (const retired of RETIRED_SUBTOOLBAR_IDS) {
        delete this.toolbars[retired];
      }
      this.ensureToolbar('main', 'Tools', 'main');
      this.ensureToolbar('quick', 'Quick CAD Bar', 'main');
    } catch {
      // ignore
    }
  }

  public ensureToolbar(
    id: string,
    defaultTitle?: string,
    category: 'main' | 'standard' | 'other' | 'window' | 'plugin' = 'plugin'
  ): DockableToolbarConfig {
    if (!this.toolbars[id]) {
      this.toolbars[id] = {
        id,
        title: defaultTitle || id,
        category,
        visible: false,
        dock: 'floating',
        pos: { x: 200, y: 150 },
      };
      if (!this.dockOrder['floating'].includes(id)) {
        this.dockOrder['floating'].push(id);
      }
    }
    return this.toolbars[id];
  }

  private loadState() {
    try {
      const qDock = localStorage.getItem('chemdraw_quick_dock') as DockPosition;
      if (qDock) this.quickToolbarDock = qDock;

      const qPos = localStorage.getItem('chemdraw_quick_pos');
      if (qPos) this.quickToolbarPos = JSON.parse(qPos);

      const qVis = localStorage.getItem('chemdraw_quick_visible');
      if (qVis !== null) this.quickToolbarVisible = qVis === 'true';

      const cadGuidesRaw = localStorage.getItem('chemdraw_cad_guides');
      if (cadGuidesRaw) {
        const parsedGuides = JSON.parse(cadGuidesRaw) as Partial<{
          showGrid: boolean;
          snapToGrid: boolean;
          snapToGuide: boolean;
          showRuler: boolean;
          showCrosshair: boolean;
        }>;
        if (typeof parsedGuides.showGrid === 'boolean') this.showGrid = parsedGuides.showGrid;
        if (typeof parsedGuides.snapToGrid === 'boolean') this.snapToGrid = parsedGuides.snapToGrid;
        if (typeof parsedGuides.snapToGuide === 'boolean') {
          this.snapToGuide = parsedGuides.snapToGuide;
        }
        if (typeof parsedGuides.showRuler === 'boolean') this.showRuler = parsedGuides.showRuler;
        if (typeof parsedGuides.showCrosshair === 'boolean') {
          this.showCrosshair = parsedGuides.showCrosshair;
        }
      }

      const hudAnchor = localStorage.getItem('chemdraw_quick_hud_anchor') as QuickHudAnchor | null;
      if (
        hudAnchor === 'top-center' ||
        hudAnchor === 'bottom-center' ||
        hudAnchor === 'top-right' ||
        hudAnchor === 'free'
      ) {
        this.quickHudAnchor = hudAnchor;
      }
      const hudOffsetRaw = localStorage.getItem('chemdraw_quick_hud_offset');
      if (hudOffsetRaw) {
        const parsedOffset = JSON.parse(hudOffsetRaw) as { x?: number; y?: number };
        if (typeof parsedOffset.x === 'number' && typeof parsedOffset.y === 'number') {
          this.quickHudFreeOffset = { x: parsedOffset.x, y: parsedOffset.y };
        }
      }

      const mainAnchor = localStorage.getItem('chemdraw_main_tools_anchor') as MainToolsDockAnchor | null;
      if (
        mainAnchor === 'left-center' ||
        mainAnchor === 'right-center' ||
        mainAnchor === 'bottom-center' ||
        mainAnchor === 'free'
      ) {
        this.mainToolsAnchor = mainAnchor;
      }
      const mainOffsetRaw = localStorage.getItem('chemdraw_main_tools_offset');
      if (mainOffsetRaw) {
        const parsedMain = JSON.parse(mainOffsetRaw) as { x?: number; y?: number };
        if (typeof parsedMain.x === 'number' && typeof parsedMain.y === 'number') {
          this.mainToolsFreeOffset = { x: parsedMain.x, y: parsedMain.y };
        }
      }
      const pinnedPodsRaw = localStorage.getItem('chemdraw_pinned_subtool_pods');
      if (pinnedPodsRaw) {
        const parsedPods = JSON.parse(pinnedPodsRaw) as unknown;
        if (Array.isArray(parsedPods)) {
          this.pinnedSubToolPods = parsedPods.filter(
            (p): p is PinnedSubToolPod =>
              Boolean(p) &&
              typeof (p as PinnedSubToolPod).groupId === 'string' &&
              typeof (p as PinnedSubToolPod).x === 'number' &&
              typeof (p as PinnedSubToolPod).y === 'number'
          );
        }
      }

      const cDock = localStorage.getItem('chemdraw_chem_dock') as DockPosition;
      if (cDock) this.chemToolsDock = cDock;

      const cPos = localStorage.getItem('chemdraw_chem_pos');
      if (cPos) this.chemToolsPos = JSON.parse(cPos);

      const cVis = localStorage.getItem('chemdraw_chem_visible');
      if (cVis !== null) this.chemToolsVisible = cVis === 'true';

      const tbRaw = localStorage.getItem('chemdraw_toolbars');
      if (tbRaw) {
        try {
          const parsed = JSON.parse(tbRaw) as Record<string, Partial<DockableToolbarConfig>>;
          for (const k in parsed) {
            if (k === 'main' || k === 'quick') {
              this.toolbars[k] = {
                ...this.toolbars[k],
                ...parsed[k],
                id: k,
              };
            } else if (!RETIRED_SUBTOOLBAR_IDS.has(k)) {
              this.savedPluginToolbarPrefs[k] = parsed[k];
            }
          }
        } catch {
          // ignore
        }
      }


      if (this.toolbars['main']) {
        this.toolbars['main'].dock = 'floating';
        this.toolbars['main'].pos = this.chemToolsPos || { x: 310, y: 80 };
        this.toolbars['main'].visible = this.chemToolsVisible;
        if (!this.toolbars['main'].size?.width) {
          this.toolbars['main'].size = { ...this.toolbars['main'].size, width: 68 };
        }
        if (this.toolbars['main'].size?.height && this.toolbars['main'].size.height > 440) {
          delete this.toolbars['main'].size.height;
        }
      }

      if (this.toolbars['quick']) {
        this.toolbars['quick'].dock = 'floating';
        this.toolbars['quick'].pos = this.quickToolbarPos || { x: 420, y: 48 };
        this.toolbars['quick'].visible = this.quickToolbarVisible;
        if (this.toolbars['quick'].size?.height && this.toolbars['quick'].size.height > 200) {
          delete this.toolbars['quick'].size.height;
        }
      }

      // Ensure all toolbars default to floating (no canvas edge dock)
      for (const id in this.toolbars) {
        this.toolbars[id].dock = 'floating';
        if (!this.dockOrder['floating'].includes(id)) {
          this.dockOrder['floating'].push(id);
        }
      }

      const dOrderRaw = localStorage.getItem('chemdraw_dock_order');
      if (dOrderRaw) {
        try {
          const parsed = JSON.parse(dOrderRaw);
          for (const d of ['top', 'bottom', 'left', 'right', 'floating'] as DockPosition[]) {
            if (Array.isArray(parsed[d])) {
              this.dockOrder[d] = parsed[d];
            }
          }
        } catch {
          // ignore
        }
      }

      const lp = localStorage.getItem('chemdraw_layout_preset') as LayoutPreset;
      if (lp) this.layoutPreset = lp;

      const aVis = localStorage.getItem('chemdraw_activity_visible');
      if (aVis !== null) this.activityBarVisible = aVis === 'true';

      const aLoc = localStorage.getItem('chemdraw_activity_bar_loc') as ActivityBarLocation;
      if (aLoc) this.activityBarLocation = aLoc;

      const aAlign = localStorage.getItem('chemdraw_activity_bar_align') as ActivityBarAlign;
      if (aAlign) this.activityBarAlign = aAlign;

      const aPos = localStorage.getItem('chemdraw_activity_bar_pos') as ActivityBarPosition;
      if (aPos) this.activityBarPosition = aPos;

      const aCompact = localStorage.getItem('chemdraw_activity_bar_compact');
      if (aCompact !== null) this.activityBarCompact = aCompact === 'true';

      const sbVis = localStorage.getItem('chemdraw_sidebar_visible');
      if (sbVis !== null) this.sidebarVisible = sbVis === 'true';

      const sbW = localStorage.getItem('chemdraw_sidebar_width');
      if (sbW) this.sidebarWidth = parseInt(sbW, 10) || 260;

      const secVis = localStorage.getItem('chemdraw_sec_sidebar_visible');
      if (secVis !== null) this.secondarySidebarVisible = secVis === 'true';

      const secW = localStorage.getItem('chemdraw_sec_sidebar_width');
      if (secW) this.secondarySidebarWidth = parseInt(secW, 10) || 280;

      const bpVis = localStorage.getItem('chemdraw_bottom_panel_visible');
      if (bpVis !== null) this.bottomPanelVisible = bpVis === 'true';

      const bpH = localStorage.getItem('chemdraw_bottom_panel_height');
      if (bpH) this.bottomPanelHeight = Math.max(120, Math.min(parseInt(bpH, 10) || 220, 600));

      const lShelfW = localStorage.getItem('chemdraw_left_dock_width');
      if (lShelfW) this.leftDockShelfWidth = parseInt(lShelfW, 10) || 84;

      const rShelfW = localStorage.getItem('chemdraw_right_dock_width');
      if (rShelfW) this.rightDockShelfWidth = parseInt(rShelfW, 10) || 84;

      const installedRaw = localStorage.getItem('chemdraw_installed_plugins');
      const installedTabs: string[] = [];
      if (installedRaw) {
        try {
          const list = JSON.parse(installedRaw);
          for (const item of list) {
            const id = typeof item === 'string' ? item : item?.id;
            if (id) {
              installedTabs.push(id.replace('chemdraw.plugin.', ''));
            }
          }
        } catch {
          // ignore
        }
      }

      const aTabs = localStorage.getItem('chemdraw_activity_bar_tabs');
      if (aTabs) {
        try {
          const parsed = JSON.parse(aTabs);
          this.activityBarTabs = { ...this.activityBarTabs, ...parsed };
        } catch {
          // ignore
        }
      }
      for (const t of installedTabs) {
        this.activityBarTabs[t] = true;
      }

      const allowedTabs: ActivityTab[] = ['explorer', 'search', ...installedTabs.filter(t => t !== 'explorer' && t !== 'search')];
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

      const actTab = localStorage.getItem('chemdraw_active_activity_tab') as ActivityTab;
      if (actTab && this.activityBarTabOrder.includes(actTab)) {
        this.activeActivityTab = actTab;
      } else {
        this.activeActivityTab = 'explorer';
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

  public notify() {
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
    return Boolean(this.toolbars[id]?.visible);
  }

  
  public getToolbarTitle(id: string): string {
    const tb = this.toolbars[id];
    if (id === 'main') return t('toolbar.main_tools', 'Tools');
    if (id === 'quick') return t('toolbar.quick_bar', 'Quick CAD Bar');
    if (id === 'periodic_table_window') return t('toolbar.periodic_table', 'Elements');
    if (!tb) return t(`toolbar_title.${id}`, id);
    return t(`toolbar_title.${id}`, tb.title || id);
  }

  public getToolbar(id: string): DockableToolbarConfig | undefined {
    return this.toolbars[id];
  }

  public findBestEmptyPosition(
    toolbarId: string,
    width = 132,
    height = 160
  ): { x: number; y: number } {
    if (typeof window === 'undefined') return { x: 300, y: 120 };

    const isPrimaryLeft = this.activityBarPosition !== 'right';
    const primaryW = this.sidebarVisible ? this.sidebarWidth : 50;
    const secondaryW = this.secondarySidebarVisible ? this.secondarySidebarWidth : 0;
    const bottomH = this.bottomPanelVisible ? this.bottomPanelHeight : 30;

    const minX = isPrimaryLeft ? primaryW + 16 : 60;
    const maxX = Math.max(minX + 80, (isPrimaryLeft ? window.innerWidth - secondaryW : window.innerWidth - primaryW) - width - 20);
    const minY = 56;
    const maxY = Math.max(minY + 60, window.innerHeight - bottomH - height - 20);

    const occupiedBoxes: Array<{ left: number; top: number; right: number; bottom: number }> = [];
    for (const tid in this.toolbars) {
      if (tid === toolbarId) continue;
      const tb = this.toolbars[tid];
      if (tb.visible && tb.dock === 'floating' && tb.pos) {
        const w = tb.size?.width || (tid === 'main' ? 68 : 132);
        const h = tb.size?.height || (tid === 'main' ? 600 : 160);
        occupiedBoxes.push({
          left: tb.pos.x - 8,
          top: tb.pos.y - 8,
          right: tb.pos.x + w + 8,
          bottom: tb.pos.y + h + 8,
        });
      }
    }

    const doesOverlap = (cx: number, cy: number): boolean => {
      const box = { left: cx, top: cy, right: cx + width, bottom: cy + height };
      return occupiedBoxes.some(
        b => !(box.right <= b.left || box.left >= b.right || box.bottom <= b.top || box.top >= b.bottom)
      );
    };

    // Candidate slots across clear canvas zone:
    // 1. Right column (CAD tool shelf convention)
    for (let y = minY; y <= maxY; y += 40) {
      const x = Math.max(minX, maxX - 20);
      if (!doesOverlap(x, y)) return { x, y };
    }

    // 2. Left column next to chem tools
    for (let y = minY; y <= maxY; y += 40) {
      const x = Math.min(maxX, minX + 80);
      if (!doesOverlap(x, y)) return { x, y };
    }

    // 3. Grid scan across canvas interior
    for (let y = minY; y <= maxY; y += 45) {
      for (let x = minX; x <= maxX; x += 60) {
        if (!doesOverlap(x, y)) return { x, y };
      }
    }

    // Fallback: cascade with small staggered offset
    const count = occupiedBoxes.length;
    const fallbackX = Math.min(maxX, minX + 24 * (count % 8));
    const fallbackY = Math.min(maxY, minY + 24 * (count % 8));
    return { x: fallbackX, y: fallbackY };
  }

  public setToolbarVisible(id: string, visible: boolean) {
    const tb = this.toolbars[id];
    if (!tb) return;
    tb.visible = visible;
    if (visible && (!tb.pos || !tb.hasCustomPos)) {
      tb.pos = this.findBestEmptyPosition(id, tb.size?.width, tb.size?.height);
    }
    if (id === 'main') this.chemToolsVisible = visible;
    if (id === 'quick') this.quickToolbarVisible = visible;
    this.saveToolbarsState();
    syncMenuChecked(`toggle_toolbar_${id}`, visible);
    this.notify();
  }

  public toggleToolbar(id: string) {
    const tb = this.toolbars[id];
    if (!tb) return;
    this.setToolbarVisible(id, !tb.visible);
  }

  public setToolbarDock(
    id: string,
    dock: DockPosition,
    targetIndex?: number,
    relativeToId?: { before?: string; after?: string }
  ) {
    const tb = this.ensureToolbar(id);
    tb.dock = dock;
    if (id === 'main') this.chemToolsDock = dock;
    if (id === 'quick') this.quickToolbarDock = dock;

    for (const d of ['top', 'bottom', 'left', 'right', 'floating'] as DockPosition[]) {
      this.dockOrder[d] = this.dockOrder[d].filter(item => item !== id);
    }

    if (relativeToId?.before) {
      const idx = this.dockOrder[dock].indexOf(relativeToId.before);
      if (idx !== -1) {
        this.dockOrder[dock].splice(idx, 0, id);
      } else {
        this.dockOrder[dock].unshift(id);
      }
    } else if (relativeToId?.after) {
      const idx = this.dockOrder[dock].indexOf(relativeToId.after);
      if (idx !== -1) {
        this.dockOrder[dock].splice(idx + 1, 0, id);
      } else {
        this.dockOrder[dock].push(id);
      }
    } else if (targetIndex !== undefined && targetIndex >= 0 && targetIndex <= this.dockOrder[dock].length) {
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

  public registerDynamicToolbar(
    config: DockableToolbarConfig,
    options?: { restoreVisibility?: boolean }
  ) {
    const saved = this.savedPluginToolbarPrefs[config.id];
    const resolvedVisible = options?.restoreVisibility ? Boolean(saved?.visible) : false;
    this.toolbars[config.id] = {
      ...config,
      pos: saved?.pos || config.pos,
      hasCustomPos: saved?.hasCustomPos ?? config.hasCustomPos,
      size: saved?.size || config.size,
      collapsed: saved?.collapsed ?? config.collapsed,
      dock: 'floating',
      visible: resolvedVisible,
    };
    if (!this.dockOrder['floating'].includes(config.id)) {
      this.dockOrder['floating'].push(config.id);
    }
    this.saveToolbarsState();
    syncMenuChecked(`toggle_toolbar_${config.id}`, this.toolbars[config.id].visible);
    this.notify();
  }

  public unregisterDynamicToolbar(id: string) {
    const existing = this.toolbars[id];
    if (existing) {
      this.savedPluginToolbarPrefs[id] = {
        ...existing,
        visible: false,
      };
    }
    delete this.toolbars[id];
    for (const d of ['top', 'bottom', 'left', 'right', 'floating'] as DockPosition[]) {
      this.dockOrder[d] = this.dockOrder[d].filter((item) => item !== id);
    }
    syncMenuChecked(`toggle_toolbar_${id}`, false);
    this.saveToolbarsState();
    this.notify();
  }

  public setToolbarPos(id: string, pos: { x: number; y: number }) {
    const tb = this.ensureToolbar(id);
    tb.pos = pos;
    tb.hasCustomPos = true;
    if (id === 'main') this.chemToolsPos = pos;
    if (id === 'quick') this.quickToolbarPos = pos;
    this.saveToolbarsState();
    this.notify();
  }

  public ensureActivityBarTab(tabId: string) {
    if (!this.activityBarTabOrder.includes(tabId as ActivityTab)) {
      this.activityBarTabOrder.push(tabId as ActivityTab);
    }
    this.activityBarTabs[tabId as keyof ActivityBarTabsVisibility] = true;
    try {
      localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
      localStorage.setItem('chemdraw_activity_bar_tab_order', JSON.stringify(this.activityBarTabOrder));
    } catch {
      // ignore
    }
    this.notify();
  }

  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  public scheduleSaveToolbarsState() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saveToolbarsState();
    }, 150);
  }

  public flushToolbarsState() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.saveToolbarsState();
  }

  public setToolbarSize(id: string, size: { width?: number; height?: number }) {
    const tb = this.ensureToolbar(id);
    tb.size = { ...tb.size, ...size };
    this.scheduleSaveToolbarsState();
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
    const tb = this.ensureToolbar(id);
    const current = this.dockOrder['floating'] || [];
    if (current.length > 0 && current[current.length - 1] === tb.id) {
      return;
    }
    const list = current.filter(item => item !== id);
    list.push(tb.id);
    this.dockOrder['floating'] = list;
    this.saveToolbarsState();
    this.notify();
  }

  public toggleCollapse(id: string) {
    const tb = this.ensureToolbar(id);
    tb.collapsed = !tb.collapsed;
    this.saveToolbarsState();
    this.notify();
  }

  public saveToolbarsState() {
    try {
      const mergedToSave: Record<string, Partial<DockableToolbarConfig>> = {
        ...this.savedPluginToolbarPrefs,
      };
      for (const [k, v] of Object.entries(this.toolbars)) {
        mergedToSave[k] = v;
        if (k !== 'main' && k !== 'quick') {
          this.savedPluginToolbarPrefs[k] = v;
        }
      }
      localStorage.setItem('chemdraw_toolbars', JSON.stringify(mergedToSave));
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

  private persistCadGuides() {
    try {
      localStorage.setItem(
        'chemdraw_cad_guides',
        JSON.stringify({
          showGrid: this.showGrid,
          snapToGrid: this.snapToGrid,
          snapToGuide: this.snapToGuide,
          showRuler: this.showRuler,
          showCrosshair: this.showCrosshair,
        })
      );
    } catch {
      // ignore
    }
  }

  public toggleGrid() {
    this.showGrid = !this.showGrid;
    this.persistCadGuides();
    syncMenuChecked('view.toggle_grid', this.showGrid);
    this.notify();
  }

  public toggleSnapToGrid() {
    this.snapToGrid = !this.snapToGrid;
    this.persistCadGuides();
    syncMenuChecked('view.snap_to_grid', this.snapToGrid);
    this.notify();
  }

  public toggleSnapToGuide() {
    this.snapToGuide = !this.snapToGuide;
    this.persistCadGuides();
    syncMenuChecked('view.snap_to_guide', this.snapToGuide);
    this.notify();
  }

  public toggleRuler() {
    this.showRuler = !this.showRuler;
    this.persistCadGuides();
    syncMenuChecked('view.toggle_rulers', this.showRuler);
    this.notify();
  }

  public toggleCrosshair() {
    this.showCrosshair = !this.showCrosshair;
    this.persistCadGuides();
    syncMenuChecked('view.toggle_crosshair', this.showCrosshair);
    this.notify();
  }

  public setQuickHudPlacement(anchor: QuickHudAnchor, freeOffset?: { x: number; y: number }) {
    this.quickHudAnchor = anchor;
    if (freeOffset) {
      this.quickHudFreeOffset = {
        x: Math.round(freeOffset.x),
        y: Math.round(freeOffset.y),
      };
    }
    try {
      localStorage.setItem('chemdraw_quick_hud_anchor', this.quickHudAnchor);
      localStorage.setItem('chemdraw_quick_hud_offset', JSON.stringify(this.quickHudFreeOffset));
    } catch {
      // ignore
    }
    this.notify();
  }

  public resetQuickHudPlacement() {
    this.setQuickHudPlacement('top-center', { x: 24, y: 12 });
  }

  public setMainToolsPlacement(anchor: MainToolsDockAnchor, freeOffset?: { x: number; y: number }) {
    this.mainToolsAnchor = anchor;
    if (freeOffset) {
      this.mainToolsFreeOffset = {
        x: Math.round(freeOffset.x),
        y: Math.round(freeOffset.y),
      };
    }
    try {
      localStorage.setItem('chemdraw_main_tools_anchor', this.mainToolsAnchor);
      localStorage.setItem('chemdraw_main_tools_offset', JSON.stringify(this.mainToolsFreeOffset));
    } catch {
      // ignore
    }
    this.notify();
  }

  public resetMainToolsPlacement() {
    this.setMainToolsPlacement('left-center', { x: 12, y: 56 });
  }

  private persistPinnedSubToolPods() {
    try {
      localStorage.setItem('chemdraw_pinned_subtool_pods', JSON.stringify(this.pinnedSubToolPods));
    } catch {
      // ignore
    }
  }

  public isSubToolGroupPinned(groupId: string): boolean {
    return this.pinnedSubToolPods.some((p) => p.groupId === groupId);
  }

  public togglePinSubToolGroup(groupId: string, initialPos?: { x: number; y: number }) {
    if (this.isSubToolGroupPinned(groupId)) {
      this.pinnedSubToolPods = this.pinnedSubToolPods.filter((p) => p.groupId !== groupId);
    } else {
      const idx = this.pinnedSubToolPods.length;
      const defaultPos = initialPos ?? { x: 96, y: 64 + idx * 46 };
      this.pinnedSubToolPods = [
        ...this.pinnedSubToolPods,
        { groupId, x: Math.round(defaultPos.x), y: Math.round(defaultPos.y) },
      ];
    }
    this.persistPinnedSubToolPods();
    this.notify();
  }

  public unpinSubToolGroup(groupId: string) {
    if (!this.isSubToolGroupPinned(groupId)) return;
    this.pinnedSubToolPods = this.pinnedSubToolPods.filter((p) => p.groupId !== groupId);
    this.persistPinnedSubToolPods();
    this.notify();
  }

  public movePinnedSubToolPod(groupId: string, pos: { x: number; y: number }) {
    this.pinnedSubToolPods = this.pinnedSubToolPods.map((p) =>
      p.groupId === groupId ? { ...p, x: Math.round(pos.x), y: Math.round(pos.y) } : p
    );
    this.persistPinnedSubToolPods();
    this.notify();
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

  public setBottomPanelVisible(visible: boolean) {
    this.bottomPanelVisible = visible;
    localStorage.setItem('chemdraw_bottom_panel_visible', String(visible));
    syncMenuChecked('toggle_bottom_panel', visible);
    this.notify();
  }

  public toggleBottomPanel() {
    this.setBottomPanelVisible(!this.bottomPanelVisible);
  }

  public setBottomPanelHeight(height: number) {
    this.bottomPanelHeight = Math.max(100, Math.min(height, 800));
    localStorage.setItem('chemdraw_bottom_panel_height', String(this.bottomPanelHeight));
    this.notify();
  }

  public setLeftDockShelfWidth(width: number) {
    this.leftDockShelfWidth = Math.max(48, Math.min(width, 600));
    localStorage.setItem('chemdraw_left_dock_width', String(this.leftDockShelfWidth));
    this.notify();
  }

  public setRightDockShelfWidth(width: number) {
    this.rightDockShelfWidth = Math.max(48, Math.min(width, 600));
    localStorage.setItem('chemdraw_right_dock_width', String(this.rightDockShelfWidth));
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

  private layoutPresetHandler?: (preset: LayoutPreset) => void;

  public registerLayoutPresetHandler(handler: (preset: LayoutPreset) => void) {
    this.layoutPresetHandler = handler;
  }

  public applyLayoutPreset(preset: LayoutPreset) {
    this.layoutPreset = preset;
    try {
      localStorage.setItem('chemdraw_layout_preset', preset);
    } catch {
      // ignore
    }
    if (this.layoutPresetHandler) {
      this.layoutPresetHandler(preset);
      return;
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-apply-preset', { detail: preset }));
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

  public toggleActivityBarTab(tab: string) {
    this.activityBarTabs = {
      ...this.activityBarTabs,
      [tab]: !this.activityBarTabs[tab],
    };
    localStorage.setItem('chemdraw_activity_bar_tabs', JSON.stringify(this.activityBarTabs));
    this.notify();
  }

  public setActivityBarTabVisible(tab: string, visible: boolean) {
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

  public installPluginSidebarTab(tab: string) {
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

  public uninstallPluginSidebarTab(tab: string) {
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
    const installedTabs: string[] = [];
    if (installedRaw) {
      try {
        const list = JSON.parse(installedRaw);
        for (const item of list) {
          const id = typeof item === 'string' ? item : item?.id;
          if (id) {
            installedTabs.push(id.replace('chemdraw.plugin.', ''));
          }
        }
      } catch {
        // ignore
      }
    }

    this.activityBarLocation = 'left';
    this.activityBarAlign = 'top';
    this.activityBarPosition = 'left';
    this.activityBarCompact = false;
    this.activityBarTabs = {
      explorer: true,
      search: true,
      terminal: true,
      problems: true,
      output: true,
      inspector: true,
    };
    for (const t of installedTabs) {
      this.activityBarTabs[t] = true;
    }

    const standardTabs: ActivityTab[] = ['explorer', 'search', 'terminal', 'problems', 'output', 'inspector'];
    const order: ActivityTab[] = [
      ...standardTabs,
      ...installedTabs.filter(t => !standardTabs.includes(t as ActivityTab)),
    ];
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

  public resetToDefaults() {
    this.layoutPreset = 'default';
    this.setActivityBarVisible(true);
    this.resetActivityBar();
    this.setStatusBarVisible(true);

    for (const id in this.toolbars) {
      const tb = this.toolbars[id];
      if (id === 'main') {
        tb.visible = true;
        tb.dock = 'floating';
        tb.hasCustomPos = false;
        delete tb.size;
        tb.pos = this.findBestEmptyPosition('main', 132, 160);
      } else if (id === 'quick') {
        tb.visible = true;
        tb.dock = 'top';
        tb.hasCustomPos = false;
        delete tb.size;
        tb.pos = { x: 420, y: 48 };
      } else {
        tb.visible = false;
        tb.hasCustomPos = false;
        delete tb.size;
      }
    }
    this.chemToolsVisible = true;
    this.quickToolbarVisible = true;
    this.chemToolsDock = 'floating';
    this.quickToolbarDock = 'top';

    this.sidebarVisible = true;
    this.sidebarWidth = 260;
    this.secondarySidebarVisible = true;
    this.secondarySidebarWidth = 316;
    this.bottomPanelVisible = false;
    this.bottomPanelHeight = 220;

    try {
      localStorage.setItem('chemdraw_layout_preset', 'default');
      localStorage.setItem('chemdraw_sidebar_visible', 'true');
      localStorage.setItem('chemdraw_sidebar_width', '260');
      localStorage.setItem('chemdraw_sec_sidebar_visible', 'true');
      localStorage.setItem('chemdraw_sec_sidebar_width', '316');
      localStorage.setItem('chemdraw_bottom_panel_visible', 'false');
      localStorage.setItem('chemdraw_bottom_panel_height', '220');
      this.saveToolbarsState();
    } catch {
      // ignore
    }
    this.notify();
  }

  public resetAppearance() {
    this.setActivityBarVisible(true);
    this.resetActivityBar();
    this.setStatusBarVisible(true);
    this.setQuickToolbarVisible(true);
    this.resetQuickHudPlacement();
    this.setChemToolsVisible(true);
    this.resetMainToolsPlacement();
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
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__CHEMDRAW_TOOLBOX_STORE__ = toolboxStore;
}

export function useToolboxStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return toolboxStore.subscribe(() => {
      setTick(t => t + 1);
    });
  }, []);

  return toolboxStore;
}
