import { useState, useEffect } from 'react';
import { syncMenuChecked } from '../api';
import { toolboxStore, type LayoutPreset } from './toolboxStore';

export type DockSlot = 'primary_sidebar' | 'central_area' | 'secondary_sidebar' | 'bottom_panel';
export type SplitDirection = 'horizontal' | 'vertical';
export type DropZone = 'center' | 'left' | 'right' | 'top' | 'bottom';
export type EditorSplitDirection = 'right' | 'down' | 'left' | 'up';
export type EditorGridLayout = 'single' | 'two_columns' | 'two_rows' | 'grid_2x2';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DockPane {
  id: number;
  tabs: string[];
  activeTabIdx: number;
  tabScrollOffset: number;
}

export type DockNode =
  | {
      type: 'leaf';
      pane: DockPane;
    }
  | {
      type: 'split';
      id: number;
      direction: SplitDirection;
      ratio: number; // 0.05 .. 0.95
      first: DockNode;
      second: DockNode;
    };

export interface SlotLayout {
  root: DockNode | null;
  open: boolean;
  size: number;
  minSize: number;
}

export interface DropTargetInfo {
  slot: DockSlot;
  paneId: number;
  zone: DropZone;
  rect: Rect;
  insertIndex?: number;
}

export interface ViewDragSession {
  viewId: string;
  sourceSlot: DockSlot;
  sourcePaneId?: number;
  currentMousePos: { x: number; y: number };
  target: DropTargetInfo | null;
}

export const SASH_THICKNESS = 3;

/**
 * 5-Way DropZone Detection (Direct port of chemdraw-gpui/src/layout/geometry.rs)
 */
export function detectDropZone(paneRect: Rect, mousePos: [number, number]): DropZone | null {
  const [mx, my] = mousePos;
  if (
    mx < paneRect.x ||
    mx > paneRect.x + paneRect.width ||
    my < paneRect.y ||
    my > paneRect.y + paneRect.height
  ) {
    return null;
  }

  if (paneRect.width <= 0 || paneRect.height <= 0) {
    return 'center';
  }

  const u = (mx - paneRect.x) / paneRect.width;
  const v = (my - paneRect.y) / paneRect.height;

  // Middle 50% core zone => add as tab
  if (u >= 0.25 && u <= 0.75 && v >= 0.25 && v <= 0.75) {
    return 'center';
  }

  // Outer 25% edge => split towards nearest edge
  const distLeft = u;
  const distRight = 1.0 - u;
  const distTop = v;
  const distBottom = 1.0 - v;
  const minDist = Math.min(distLeft, distRight, distTop, distBottom);

  if (Math.abs(minDist - distLeft) < 1e-5) return 'left';
  if (Math.abs(minDist - distRight) < 1e-5) return 'right';
  if (Math.abs(minDist - distTop) < 1e-5) return 'top';
  return 'bottom';
}

/**
 * Calculate drop preview highlight rectangle (Direct port of chemdraw-gpui)
 */
export function calculateDropPreviewRect(paneRect: Rect, zone: DropZone): Rect {
  switch (zone) {
    case 'center':
      return paneRect;
    case 'left':
      return {
        x: paneRect.x,
        y: paneRect.y,
        width: paneRect.width * 0.5,
        height: paneRect.height,
      };
    case 'right':
      return {
        x: paneRect.x + paneRect.width * 0.5,
        y: paneRect.y,
        width: paneRect.width * 0.5,
        height: paneRect.height,
      };
    case 'top':
      return {
        x: paneRect.x,
        y: paneRect.y,
        width: paneRect.width,
        height: paneRect.height * 0.5,
      };
    case 'bottom':
      return {
        x: paneRect.x,
        y: paneRect.y + paneRect.height * 0.5,
        width: paneRect.width,
        height: paneRect.height * 0.5,
      };
  }
}

/**
 * Recursive hit testing on a DockNode to identify target pane and 5-way drop zone
 */
export function hitTestNode(
  node: DockNode,
  rect: Rect,
  mouseX: number,
  mouseY: number,
  slot: DockSlot
): DropTargetInfo | null {
  const { x, y, width: w, height: h } = rect;

  if (node.type === 'leaf') {
    const zone = detectDropZone(rect, [mouseX, mouseY]) || 'center';
    const previewRect = calculateDropPreviewRect(rect, zone);
    return {
      slot,
      paneId: node.pane.id,
      zone,
      rect: previewRect,
    };
  }

  const { direction, ratio, first, second } = node;
  const r = Math.max(0.05, Math.min(0.95, ratio));
  const sash = SASH_THICKNESS;

  if (direction === 'vertical') {
    const netW = Math.max(0, w - sash);
    const w1 = Math.round(netW * r);
    const w2 = Math.max(0, netW - w1);
    if (mouseX <= x + w1 + sash * 0.5) {
      return hitTestNode(first, { x, y, width: w1, height: h }, mouseX, mouseY, slot);
    } else {
      return hitTestNode(second, { x: x + w1 + sash, y, width: w2, height: h }, mouseX, mouseY, slot);
    }
  } else {
    const netH = Math.max(0, h - sash);
    const h1 = Math.round(netH * r);
    const h2 = Math.max(0, netH - h1);
    if (mouseY <= y + h1 + sash * 0.5) {
      return hitTestNode(first, { x, y, width: w, height: h1 }, mouseX, mouseY, slot);
    } else {
      return hitTestNode(second, { x, y: y + h1 + sash, width: w, height: h2 }, mouseX, mouseY, slot);
    }
  }
}

// Tree helper functions
export function findPane(node: DockNode | null, paneId: number): DockPane | null {
  if (!node) return null;
  if (node.type === 'leaf') {
    return node.pane.id === paneId ? node.pane : null;
  }
  return findPane(node.first, paneId) || findPane(node.second, paneId);
}

export function findPaneWithView(node: DockNode | null, viewId: string): DockPane | null {
  if (!node) return null;
  if (node.type === 'leaf') {
    return node.pane.tabs.includes(viewId) ? node.pane : null;
  }
  return findPaneWithView(node.first, viewId) || findPaneWithView(node.second, viewId);
}

export function forEachPane(node: DockNode | null, fn: (pane: DockPane) => void): void {
  if (!node) return;
  if (node.type === 'leaf') {
    fn(node.pane);
  } else {
    forEachPane(node.first, fn);
    forEachPane(node.second, fn);
  }
}

export function collectAllViews(node: DockNode | null): string[] {
  const views: string[] = [];
  forEachPane(node, (pane) => {
    views.push(...pane.tabs);
  });
  return views;
}

export function pruneEmpty(node: DockNode | null): DockNode | null {
  if (!node) return null;
  if (node.type === 'leaf') {
    return node.pane.tabs.length === 0 ? null : node;
  }
  const p1 = pruneEmpty(node.first);
  const p2 = pruneEmpty(node.second);

  if (p1 && p2) {
    return {
      ...node,
      first: p1,
      second: p2,
    };
  }
  if (p1) return p1;
  if (p2) return p2;
  return null;
}

export function splitPane(
  node: DockNode,
  targetPaneId: number,
  direction: SplitDirection,
  placeSecond: boolean,
  newPane: DockPane,
  splitId: number
): boolean {
  if (node.type === 'leaf') {
    if (node.pane.id === targetPaneId) {
      const oldPane = { ...node.pane };
      const nodeA: DockNode = { type: 'leaf', pane: oldPane };
      const nodeB: DockNode = { type: 'leaf', pane: newPane };
      const [first, second] = placeSecond ? [nodeA, nodeB] : [nodeB, nodeA];

      Object.assign(node, {
        type: 'split',
        id: splitId,
        direction,
        ratio: 0.5,
        first,
        second,
      });
      return true;
    }
    return false;
  }

  return (
    splitPane(node.first, targetPaneId, direction, placeSecond, newPane, splitId) ||
    splitPane(node.second, targetPaneId, direction, placeSecond, newPane, splitId)
  );
}

export function removeViewFromNode(node: DockNode, viewId: string): boolean {
  if (node.type === 'leaf') {
    const idx = node.pane.tabs.indexOf(viewId);
    if (idx !== -1) {
      node.pane.tabs.splice(idx, 1);
      if (node.pane.tabs.length > 0) {
        if (node.pane.activeTabIdx >= node.pane.tabs.length) {
          node.pane.activeTabIdx = node.pane.tabs.length - 1;
        } else if (idx < node.pane.activeTabIdx) {
          node.pane.activeTabIdx = Math.max(0, node.pane.activeTabIdx - 1);
        }
      } else {
        node.pane.activeTabIdx = 0;
      }
      return true;
    }
    return false;
  }
  const r1 = removeViewFromNode(node.first, viewId);
  const r2 = removeViewFromNode(node.second, viewId);
  return r1 || r2;
}

export function updateSplitRatio(node: DockNode, splitId: number, ratio: number): boolean {
  if (node.type === 'leaf') return false;
  if (node.id === splitId) {
    node.ratio = Math.max(0.05, Math.min(0.95, ratio));
    return true;
  }
  return updateSplitRatio(node.first, splitId, ratio) || updateSplitRatio(node.second, splitId, ratio);
}

class WorkbenchLayoutManager {
  private listeners = new Set<() => void>();
  private nextId = 100;

  public slots: Record<DockSlot, SlotLayout> = {
    primary_sidebar: {
      root: {
        type: 'leaf',
        pane: { id: 1, tabs: ['explorer', 'search'], activeTabIdx: 0, tabScrollOffset: 0 },
      },
      open: true,
      size: 260,
      minSize: 180,
    },
    central_area: {
      root: {
        type: 'leaf',
        pane: { id: 2, tabs: [], activeTabIdx: 0, tabScrollOffset: 0 },
      },
      open: true,
      size: 600,
      minSize: 200,
    },
    secondary_sidebar: {
      root: {
        type: 'leaf',
        pane: { id: 3, tabs: ['inspector'], activeTabIdx: 0, tabScrollOffset: 0 },
      },
      open: true,
      size: 316,
      minSize: 180,
    },
    bottom_panel: {
      root: {
        type: 'leaf',
        pane: { id: 4, tabs: ['terminal', 'jupyter', 'problems', 'output'], activeTabIdx: 0, tabScrollOffset: 0 },
      },
      open: false,
      size: 220,
      minSize: 100,
    },
  };

  public activeViewDrag: ViewDragSession | null = null;
  public activePaneId: number | null = 2; // Default central pane

  constructor() {
    this.loadState();
    queueMicrotask(() => {
      toolboxStore?.registerLayoutPresetHandler?.((preset) => {
        this.applyLayoutPreset(preset);
      });
    });
    if (typeof window !== 'undefined') {
      window.addEventListener('chemdraw-selection-context-changed', () => {
        this.focusContextualInspectorOnSelection();
      });
    }
  }

  public allocateId(): number {
    return this.nextId++;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private dragCleanup: (() => void) | null = null;

  private scheduleSaveState() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saveState();
    }, 150);
  }

  public flushSaveState() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    this.saveState();
  }

  private saveState() {
    try {
      localStorage.setItem('chemdraw_bsp_layout_tree', JSON.stringify(this.slots));
      localStorage.setItem('chemdraw_bsp_next_id', String(this.nextId));
    } catch {
      // ignore
    }
  }

  private loadState() {
    try {
      const raw = localStorage.getItem('chemdraw_bsp_layout_tree');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
            if (parsed[s]) {
              this.slots[s] = parsed[s];
            }
          }
        }
      }
      const nid = localStorage.getItem('chemdraw_bsp_next_id');
      if (nid) this.nextId = Math.max(100, parseInt(nid, 10) || 100);

      // Upgrade persisted layout once to enable PPT-style always-ready contextual right panel
      if (localStorage.getItem('chemdraw_contextual_inspector_v2') !== '1') {
        if (!this.findSlotForView('inspector')) {
          this.slots.secondary_sidebar.root = {
            type: 'leaf',
            pane: { id: 3, tabs: ['inspector'], activeTabIdx: 0, tabScrollOffset: 0 },
          };
        }
        this.slots.secondary_sidebar.open = true;
        this.slots.secondary_sidebar.size = Math.max(310, this.slots.secondary_sidebar.size || 316);
        localStorage.setItem('chemdraw_contextual_inspector_v2', '1');
        this.saveState();
      }
      toolboxStore.secondarySidebarVisible = this.slots.secondary_sidebar.open;
      toolboxStore.secondarySidebarWidth = this.slots.secondary_sidebar.size;
    } catch {
      // ignore
    }
  }

  // Find which slot currently holds the view
  public findSlotForView(viewId: string): DockSlot | null {
    for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      if (collectAllViews(this.slots[s].root).includes(viewId)) {
        return s;
      }
    }
    return null;
  }

  public findPaneWithView(viewId: string): DockPane | null {
    for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      const pane = findPaneWithView(this.slots[s].root, viewId);
      if (pane) return pane;
    }
    return null;
  }

  // Removes a view from anywhere in the tree and auto-prunes
  public removeViewEverywhere(viewId: string): boolean {
    let changed = false;
    for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      const slot = this.slots[s];
      if (slot.root && removeViewFromNode(slot.root, viewId)) {
        changed = true;
        slot.root = pruneEmpty(slot.root);
        if (slot.root === null) {
          if (s === 'primary_sidebar') {
            slot.open = false;
            toolboxStore.sidebarVisible = false;
            syncMenuChecked('toggle_sidebar', false);
          } else if (s === 'bottom_panel') {
            slot.open = false;
            toolboxStore.bottomPanelVisible = false;
            syncMenuChecked('toggle_bottom_panel', false);
          } else if (s === 'secondary_sidebar') {
            slot.open = false;
            toolboxStore.secondarySidebarVisible = false;
            syncMenuChecked('toggle_inspector', false);
          }
        }
      }
    }
    if (changed) {
      this.saveState();
      this.notify();
    }
    return changed;
  }

  // 5-way Drop View into target slot and target pane
  public dropView(viewId: string, target: DropTargetInfo) {
    this.removeViewEverywhere(viewId);

    const targetSlot = target.slot;
    const targetPaneId = target.paneId;
    const zone = target.zone;
    const slot = this.slots[targetSlot];

    slot.open = true;
    if (targetSlot === 'primary_sidebar') {
      toolboxStore.sidebarVisible = true;
      syncMenuChecked('toggle_sidebar', true);
    } else if (targetSlot === 'bottom_panel') {
      toolboxStore.bottomPanelVisible = true;
      syncMenuChecked('toggle_bottom_panel', true);
    } else if (targetSlot === 'secondary_sidebar') {
      toolboxStore.secondarySidebarVisible = true;
      syncMenuChecked('toggle_inspector', true);
    }

    const newPaneId = this.allocateId();
    const newSplitId = this.allocateId();

    if (!slot.root) {
      slot.root = {
        type: 'leaf',
        pane: {
          id: newPaneId,
          tabs: [viewId],
          activeTabIdx: 0,
          tabScrollOffset: 0,
        },
      };
      this.activePaneId = newPaneId;
    } else {
      switch (zone) {
        case 'center': {
          let targetPane = findPane(slot.root, targetPaneId);
          if (!targetPane) {
            // Fallback to first pane
            forEachPane(slot.root, (p) => {
              if (!targetPane) targetPane = p;
            });
          }
          if (targetPane) {
            if (target.insertIndex !== undefined && target.insertIndex >= 0 && target.insertIndex <= targetPane.tabs.length) {
              targetPane.tabs.splice(target.insertIndex, 0, viewId);
              targetPane.activeTabIdx = target.insertIndex;
            } else {
              targetPane.tabs.push(viewId);
              targetPane.activeTabIdx = targetPane.tabs.length - 1;
            }
            this.activePaneId = targetPane.id;
          }
          break;
        }
        case 'left': {
          const newPane: DockPane = {
            id: newPaneId,
            tabs: [viewId],
            activeTabIdx: 0,
            tabScrollOffset: 0,
          };
          splitPane(slot.root, targetPaneId, 'vertical', false, newPane, newSplitId);
          this.activePaneId = newPaneId;
          break;
        }
        case 'right': {
          const newPane: DockPane = {
            id: newPaneId,
            tabs: [viewId],
            activeTabIdx: 0,
            tabScrollOffset: 0,
          };
          splitPane(slot.root, targetPaneId, 'vertical', true, newPane, newSplitId);
          this.activePaneId = newPaneId;
          break;
        }
        case 'top': {
          const newPane: DockPane = {
            id: newPaneId,
            tabs: [viewId],
            activeTabIdx: 0,
            tabScrollOffset: 0,
          };
          splitPane(slot.root, targetPaneId, 'horizontal', false, newPane, newSplitId);
          this.activePaneId = newPaneId;
          break;
        }
        case 'bottom': {
          const newPane: DockPane = {
            id: newPaneId,
            tabs: [viewId],
            activeTabIdx: 0,
            tabScrollOffset: 0,
          };
          splitPane(slot.root, targetPaneId, 'horizontal', true, newPane, newSplitId);
          this.activePaneId = newPaneId;
          break;
        }
      }
    }

    if (targetSlot === 'primary_sidebar') {
      toolboxStore.ensureActivityBarTab(viewId);
      this.setActiveTab('primary_sidebar', viewId);
    }

    this.saveState();
    this.notify();
  }

  // Simplified moveView for compatibility (equivalent to dropping in center)
  public moveView(viewId: string, targetSlot: DockSlot) {
    const slot = this.slots[targetSlot];
    let targetPaneId = 0;
    if (slot.root) {
      forEachPane(slot.root, (p) => {
        if (!targetPaneId) targetPaneId = p.id;
      });
    }
    this.dropView(viewId, {
      slot: targetSlot,
      paneId: targetPaneId,
      zone: 'center',
      rect: { x: 0, y: 0, width: 0, height: 0 },
    });
  }

  public setActiveTab(slot: DockSlot, viewId: string) {
    const s = this.slots[slot];
    if (!s.root) return;

    let changed = false;
    forEachPane(s.root, (pane) => {
      const idx = pane.tabs.indexOf(viewId);
      if (idx !== -1) {
        if (pane.activeTabIdx !== idx || this.activePaneId !== pane.id) {
          pane.activeTabIdx = idx;
          this.activePaneId = pane.id;
          changed = true;
          if (viewId.startsWith('doc_')) {
            const docId = viewId.replace('doc_', '');
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
            }
          }
        }
      }
    });

    if (!s.open) {
      s.open = true;
      changed = true;
    }
    if (slot === 'primary_sidebar') {
      if (!toolboxStore.sidebarVisible) {
        toolboxStore.sidebarVisible = true;
        syncMenuChecked('toggle_sidebar', true);
        changed = true;
      }
    } else if (slot === 'bottom_panel') {
      if (!toolboxStore.bottomPanelVisible) {
        toolboxStore.bottomPanelVisible = true;
        syncMenuChecked('toggle_bottom_panel', true);
        changed = true;
      }
    } else if (slot === 'secondary_sidebar') {
      if (!toolboxStore.secondarySidebarVisible) {
        toolboxStore.secondarySidebarVisible = true;
        syncMenuChecked('toggle_inspector', true);
        changed = true;
      }
    }

    if (changed) {
      this.saveState();
      this.notify();
    }
  }

  public setPaneActiveTab(paneId: number, tabIdx: number) {
    for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      const pane = findPane(this.slots[s].root, paneId);
      if (pane) {
        if (tabIdx >= 0 && tabIdx < pane.tabs.length) {
          if (pane.activeTabIdx === tabIdx && this.activePaneId === paneId) {
            return;
          }
          pane.activeTabIdx = tabIdx;
          this.activePaneId = paneId;
          const activeViewId = pane.tabs[tabIdx];
          if (activeViewId && activeViewId.startsWith('doc_')) {
            const docId = activeViewId.replace('doc_', '');
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
            }
          }
          this.saveState();
          this.notify();
          return;
        }
      }
    }
  }

  public closeTab(paneId: number, viewId: string) {
    this.removeViewEverywhere(viewId);
    if (viewId.startsWith('doc_')) {
      const docId = viewId.replace('doc_', '');
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-tab-closed-from-ui', { detail: docId }));
      }
    }
  }

  public setSplitRatio(splitId: number, ratio: number) {
    for (const s of ['primary_sidebar', 'central_area', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      const slot = this.slots[s];
      if (slot.root && updateSplitRatio(slot.root, splitId, ratio)) {
        this.scheduleSaveState();
        this.notify();
        return;
      }
    }
  }

  public updateSplitRatioAll(node: DockNode | null, ratio = 0.5): void {
    if (!node || node.type === 'leaf') return;
    node.ratio = ratio;
    this.updateSplitRatioAll(node.first, ratio);
    this.updateSplitRatioAll(node.second, ratio);
  }

  public getCentralPanes(): DockPane[] {
    const panes: DockPane[] = [];
    forEachPane(this.slots.central_area.root, (p) => panes.push(p));
    return panes;
  }

  public getCentralPaneCount(): number {
    return this.getCentralPanes().length;
  }

  public focusCentralPane(paneId: number) {
    const pane = findPane(this.slots.central_area.root, paneId);
    if (!pane) return;
    const changed = this.activePaneId !== paneId;
    this.activePaneId = paneId;
    const activeViewId = pane.tabs[pane.activeTabIdx] || pane.tabs[0];
    if (activeViewId && activeViewId.startsWith('doc_') && typeof window !== 'undefined') {
      const docId = activeViewId.replace('doc_', '');
      window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
    }
    if (changed) {
      this.notify();
    }
  }

  /**
   * VS Code-style Editor Group Split:
   * - If the target pane has >= 2 tabs, moves the active tab into the new split pane.
   * - If the target pane has <= 1 tab, creates an empty focused split pane showing quick open/new watermark,
   *   so opening any file from Explorer opens directly into the new split group.
   */
  public splitEditor(direction: EditorSplitDirection = 'right', sourcePaneId?: number) {
    const centerSlot = this.slots.central_area;
    centerSlot.open = true;

    const panes = this.getCentralPanes();
    if (panes.length === 0 || !centerSlot.root) {
      const p1 = this.allocateId();
      const p2 = this.allocateId();
      const sId = this.allocateId();
      const splitDir: SplitDirection =
        direction === 'left' || direction === 'right' ? 'vertical' : 'horizontal';
      const placeSecond = direction === 'right' || direction === 'down';
      const firstPane: DockPane = { id: p1, tabs: [], activeTabIdx: 0, tabScrollOffset: 0 };
      const secondPane: DockPane = { id: p2, tabs: [], activeTabIdx: 0, tabScrollOffset: 0 };
      centerSlot.root = {
        type: 'split',
        id: sId,
        direction: splitDir,
        ratio: 0.5,
        first: { type: 'leaf', pane: placeSecond ? firstPane : secondPane },
        second: { type: 'leaf', pane: placeSecond ? secondPane : firstPane },
      };
      this.activePaneId = p2;
      this.saveState();
      this.notify();
      return;
    }

    let targetPane: DockPane | null = null;
    if (sourcePaneId !== undefined) {
      targetPane = findPane(centerSlot.root, sourcePaneId);
    }
    if (!targetPane && this.activePaneId !== null) {
      targetPane = findPane(centerSlot.root, this.activePaneId);
    }
    if (!targetPane) {
      targetPane = panes[0];
    }

    let newPaneTabs: string[] = [];
    if (targetPane.tabs.length >= 2) {
      const idx = Math.max(0, Math.min(targetPane.activeTabIdx, targetPane.tabs.length - 1));
      const [movedTab] = targetPane.tabs.splice(idx, 1);
      if (movedTab) {
        newPaneTabs = [movedTab];
      }
      targetPane.activeTabIdx = Math.max(0, Math.min(idx, targetPane.tabs.length - 1));
    }

    const newPaneId = this.allocateId();
    const newSplitId = this.allocateId();
    const newPane: DockPane = {
      id: newPaneId,
      tabs: newPaneTabs,
      activeTabIdx: 0,
      tabScrollOffset: 0,
    };

    const splitDir: SplitDirection =
      direction === 'left' || direction === 'right' ? 'vertical' : 'horizontal';
    const placeSecond = direction === 'right' || direction === 'down';

    splitPane(centerSlot.root, targetPane.id, splitDir, placeSecond, newPane, newSplitId);
    this.activePaneId = newPaneId;

    if (newPaneTabs[0]?.startsWith('doc_') && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-doc-tab-selected', {
          detail: newPaneTabs[0].replace('doc_', ''),
        })
      );
    }

    this.saveState();
    this.notify();
  }

  /**
   * Closes a central split pane without losing any open tabs (merges remaining tabs into sibling pane).
   */
  public closeCentralPane(paneId: number) {
    const panes = this.getCentralPanes();
    if (panes.length <= 1) return;

    const closingPane = panes.find((p) => p.id === paneId);
    const survivorPane = panes.find((p) => p.id !== paneId);
    if (!closingPane || !survivorPane) return;

    for (const tab of closingPane.tabs) {
      if (!survivorPane.tabs.includes(tab)) {
        survivorPane.tabs.push(tab);
      }
    }
    closingPane.tabs = [];

    const removePaneById = (node: DockNode | null): DockNode | null => {
      if (!node) return null;
      if (node.type === 'leaf') {
        return node.pane.id === paneId ? null : node;
      }
      const f = removePaneById(node.first);
      const s = removePaneById(node.second);
      if (f && s) return { ...node, first: f, second: s };
      return f || s;
    };

    this.slots.central_area.root = removePaneById(this.slots.central_area.root);
    this.activePaneId = survivorPane.id;
    const activeView =
      survivorPane.tabs[survivorPane.activeTabIdx] || survivorPane.tabs[0];
    if (activeView?.startsWith('doc_') && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-doc-tab-selected', {
          detail: activeView.replace('doc_', ''),
        })
      );
    }

    this.saveState();
    this.notify();
  }

  /**
   * Applies VS Code-style preset editor grid layouts (Single, Two Columns, Two Rows, 2x2 Grid),
   * preserving all open document tabs across panes.
   */
  public applyEditorGridLayout(layout: EditorGridLayout) {
    const centerSlot = this.slots.central_area;
    centerSlot.open = true;

    const allTabs: string[] = [];
    for (const tab of collectAllViews(centerSlot.root)) {
      if (!allTabs.includes(tab)) {
        allTabs.push(tab);
      }
    }

    const bucketTabs = (bucketCount: number): string[][] => {
      const buckets: string[][] = Array.from({ length: bucketCount }, () => []);
      allTabs.forEach((tab, idx) => {
        buckets[Math.min(idx, bucketCount - 1)].push(tab);
      });
      return buckets;
    };

    const makeLeaf = (tabs: string[]): { node: DockNode; id: number } => {
      const id = this.allocateId();
      return {
        id,
        node: {
          type: 'leaf',
          pane: {
            id,
            tabs,
            activeTabIdx: Math.max(0, tabs.length - 1),
            tabScrollOffset: 0,
          },
        },
      };
    };

    if (layout === 'single') {
      const leaf = makeLeaf(allTabs);
      centerSlot.root = leaf.node;
      this.activePaneId = leaf.id;
    } else if (layout === 'two_columns' || layout === 'two_rows') {
      const [b0, b1] = bucketTabs(2);
      const l0 = makeLeaf(b0);
      const l1 = makeLeaf(b1);
      centerSlot.root = {
        type: 'split',
        id: this.allocateId(),
        direction: layout === 'two_columns' ? 'vertical' : 'horizontal',
        ratio: 0.5,
        first: l0.node,
        second: l1.node,
      };
      this.activePaneId = b1.length === 0 ? l1.id : l0.id;
    } else {
      const [b0, b1, b2, b3] = bucketTabs(4);
      const l0 = makeLeaf(b0);
      const l1 = makeLeaf(b1);
      const l2 = makeLeaf(b2);
      const l3 = makeLeaf(b3);
      centerSlot.root = {
        type: 'split',
        id: this.allocateId(),
        direction: 'horizontal',
        ratio: 0.5,
        first: {
          type: 'split',
          id: this.allocateId(),
          direction: 'vertical',
          ratio: 0.5,
          first: l0.node,
          second: l1.node,
        },
        second: {
          type: 'split',
          id: this.allocateId(),
          direction: 'vertical',
          ratio: 0.5,
          first: l2.node,
          second: l3.node,
        },
      };
      this.activePaneId = b1.length === 0 ? l1.id : l0.id;
    }

    this.saveState();
    this.notify();
  }

  public resetEditorSplitRatios() {
    this.updateSplitRatioAll(this.slots.central_area.root, 0.5);
    this.saveState();
    this.notify();
  }

  // Document Integration
  public openDocument(docId: string) {
    const viewId = `doc_${docId}`;
    const curSlot = this.findSlotForView(viewId);
    if (curSlot) {
      this.setActiveTab(curSlot, viewId);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
      }
      return;
    }

    const centerSlot = this.slots.central_area;
    centerSlot.open = true;

    let targetPane: DockPane | null = null;
    if (this.activePaneId) {
      targetPane = findPane(centerSlot.root, this.activePaneId);
    }
    if (!targetPane && centerSlot.root) {
      forEachPane(centerSlot.root, (p) => {
        if (!targetPane) targetPane = p;
      });
    }

    if (!targetPane) {
      const newPaneId = this.allocateId();
      centerSlot.root = {
        type: 'leaf',
        pane: {
          id: newPaneId,
          tabs: [viewId],
          activeTabIdx: 0,
          tabScrollOffset: 0,
        },
      };
      this.activePaneId = newPaneId;
    } else {
      if (!targetPane.tabs.includes(viewId)) {
        targetPane.tabs.push(viewId);
      }
      targetPane.activeTabIdx = targetPane.tabs.indexOf(viewId);
      this.activePaneId = targetPane.id;
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
    }

    this.saveState();
    this.notify();
  }

  public replaceDocumentTab(oldDocId: string, newDocId: string): boolean {
    const oldViewId = `doc_${oldDocId}`;
    const newViewId = `doc_${newDocId}`;
    let replaced = false;

    for (const s of ['central_area', 'primary_sidebar', 'secondary_sidebar', 'bottom_panel'] as DockSlot[]) {
      const root = this.slots[s].root;
      if (!root) continue;
      forEachPane(root, (pane) => {
        const idx = pane.tabs.indexOf(oldViewId);
        if (idx !== -1) {
          if (pane.tabs.includes(newViewId)) {
            pane.tabs.splice(idx, 1);
            pane.activeTabIdx = pane.tabs.indexOf(newViewId);
          } else {
            pane.tabs[idx] = newViewId;
            pane.activeTabIdx = idx;
          }
          this.activePaneId = pane.id;
          replaced = true;
        }
      });
    }

    if (replaced) {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: newDocId }));
      }
      this.saveState();
      this.notify();
    }
    return replaced;
  }

  public openDocumentToSide(docId: string) {
    const viewId = `doc_${docId}`;
    const centerSlot = this.slots.central_area;
    centerSlot.open = true;

    let targetPane: DockPane | null = null;
    if (this.activePaneId) {
      targetPane = findPane(centerSlot.root, this.activePaneId);
    }
    if (!targetPane && centerSlot.root) {
      forEachPane(centerSlot.root, (p) => {
        if (!targetPane) targetPane = p;
      });
    }

    if (!targetPane) {
      this.openDocument(docId);
      return;
    }

    const otherTabsCount = targetPane.tabs.filter((t) => t !== viewId).length;
    if (otherTabsCount === 0) {
      this.openDocument(docId);
      return;
    }

    this.dropView(viewId, {
      slot: 'central_area',
      paneId: targetPane.id,
      zone: 'right',
      rect: { x: 0, y: 0, width: 0, height: 0 },
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
    }
  }

  public hitTestCentralDropTarget(mouseX: number, mouseY: number): DropTargetInfo | null {
    if (typeof document === 'undefined') return null;
    const paneElements = document.querySelectorAll<HTMLElement>(
      '[data-dock-pane-id][data-dock-slot="central_area"]'
    );
    for (let i = 0; i < paneElements.length; i++) {
      const el = paneElements[i];
      const r = el.getBoundingClientRect();
      if (mouseX >= r.left && mouseX <= r.right && mouseY >= r.top && mouseY <= r.bottom) {
        const paneId = parseInt(el.getAttribute('data-dock-pane-id') || '0', 10);
        const zone =
          detectDropZone({ x: r.left, y: r.top, width: r.width, height: r.height }, [
            mouseX,
            mouseY,
          ]) || 'center';
        const previewRect = calculateDropPreviewRect(
          { x: r.left, y: r.top, width: r.width, height: r.height },
          zone
        );
        return {
          slot: 'central_area',
          paneId,
          zone,
          rect: previewRect,
        };
      }
    }

    const centralContainer = document.getElementById('layout-slot-central');
    if (centralContainer) {
      const r = centralContainer.getBoundingClientRect();
      if (mouseX >= r.left && mouseX <= r.right && mouseY >= r.top && mouseY <= r.bottom) {
        return {
          slot: 'central_area',
          paneId: 0,
          zone: 'center',
          rect: { x: r.left, y: r.top, width: r.width, height: r.height },
        };
      }
    }
    return null;
  }

  public closeDocument(docId: string) {
    const viewId = `doc_${docId}`;
    this.removeViewEverywhere(viewId);
    const centerSlot = this.slots.central_area;
    if (centerSlot.root) {
      let activeDoc: string | null = null;
      forEachPane(centerSlot.root, (p) => {
        if (!activeDoc && p.tabs.length > 0) {
          const tab = p.tabs[p.activeTabIdx] || p.tabs[0];
          if (tab && tab.startsWith('doc_')) {
            activeDoc = tab.replace('doc_', '');
          }
        }
      });
      if (activeDoc && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: activeDoc }));
      }
    }
  }

  public focusView(viewId: string) {
    let slot = this.findSlotForView(viewId);
    if (!slot) {
      if (viewId === 'jupyter') {
        this.moveView('jupyter', 'bottom_panel');
        slot = 'bottom_panel';
      }
    }
    if (slot) {
      this.slots[slot].open = true;
      this.setActiveTab(slot, viewId);
      if (viewId.startsWith('doc_')) {
        const docId = viewId.replace('doc_', '');
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('chemdraw-doc-tab-selected', { detail: docId }));
        }
      }
      this.notify();
    }
  }

  // Slot Visibility & Sizes
  public get primarySidebarVisible(): boolean {
    return this.slots.primary_sidebar.open && collectAllViews(this.slots.primary_sidebar.root).length > 0;
  }

  public get primarySidebarWidth(): number {
    return this.slots.primary_sidebar.size;
  }

  public togglePrimarySidebar(visible?: boolean) {
    if (collectAllViews(this.slots.primary_sidebar.root).length === 0) {
      this.slots.primary_sidebar.open = false;
      toolboxStore.sidebarVisible = false;
      syncMenuChecked('toggle_sidebar', false);
      this.notify();
      return;
    }
    this.slots.primary_sidebar.open = visible ?? !this.slots.primary_sidebar.open;
    toolboxStore.sidebarVisible = this.slots.primary_sidebar.open;
    syncMenuChecked('toggle_sidebar', this.slots.primary_sidebar.open);
    this.saveState();
    this.notify();
  }

  public setPrimarySidebarWidth(width: number) {
    this.slots.primary_sidebar.size = Math.max(180, Math.min(width, 600));
    toolboxStore.sidebarWidth = this.slots.primary_sidebar.size;
    this.scheduleSaveState();
    this.notify();
  }

  public get bottomPanelVisible(): boolean {
    return this.slots.bottom_panel.open && collectAllViews(this.slots.bottom_panel.root).length > 0;
  }

  public get bottomPanelHeight(): number {
    return this.slots.bottom_panel.size;
  }

  public toggleBottomPanel(visible?: boolean) {
    if (collectAllViews(this.slots.bottom_panel.root).length === 0) {
      this.slots.bottom_panel.open = false;
      toolboxStore.bottomPanelVisible = false;
      syncMenuChecked('toggle_bottom_panel', false);
      this.notify();
      return;
    }
    this.slots.bottom_panel.open = visible ?? !this.slots.bottom_panel.open;
    toolboxStore.bottomPanelVisible = this.slots.bottom_panel.open;
    syncMenuChecked('toggle_bottom_panel', this.slots.bottom_panel.open);
    this.saveState();
    this.notify();
  }

  public setBottomPanelHeight(height: number) {
    this.slots.bottom_panel.size = Math.max(100, Math.min(height, 800));
    toolboxStore.bottomPanelHeight = this.slots.bottom_panel.size;
    this.scheduleSaveState();
    this.notify();
  }

  public get secondarySidebarVisible(): boolean {
    return this.slots.secondary_sidebar.open && collectAllViews(this.slots.secondary_sidebar.root).length > 0;
  }

  public get secondarySidebarWidth(): number {
    return this.slots.secondary_sidebar.size;
  }

  public focusContextualInspectorOnSelection() {
    const slot = this.findSlotForView('inspector');
    if (slot === 'secondary_sidebar') {
      // Respect user's manual hide state; when visible, switch to contextual inspector tab immediately
      if (this.slots.secondary_sidebar.open) {
        this.setActiveTab('secondary_sidebar', 'inspector');
      }
    } else if (slot && this.slots[slot].open) {
      this.setActiveTab(slot, 'inspector');
    }
  }

  public toggleSecondarySidebar(visible?: boolean) {
    if (collectAllViews(this.slots.secondary_sidebar.root).length === 0) {
      this.slots.secondary_sidebar.open = false;
      toolboxStore.secondarySidebarVisible = false;
      syncMenuChecked('toggle_inspector', false);
      this.notify();
      return;
    }
    this.slots.secondary_sidebar.open = visible ?? !this.slots.secondary_sidebar.open;
    toolboxStore.secondarySidebarVisible = this.slots.secondary_sidebar.open;
    syncMenuChecked('toggle_inspector', this.slots.secondary_sidebar.open);
    this.saveState();
    this.notify();
  }

  public setSecondarySidebarWidth(width: number) {
    this.slots.secondary_sidebar.size = Math.max(180, Math.min(width, 600));
    toolboxStore.secondarySidebarWidth = this.slots.secondary_sidebar.size;
    this.scheduleSaveState();
    this.notify();
  }

  // Compatibility getters for slotViews and activeTabs
  public get slotViews(): Record<DockSlot, string[]> {
    return {
      primary_sidebar: collectAllViews(this.slots.primary_sidebar.root),
      central_area: collectAllViews(this.slots.central_area.root),
      secondary_sidebar: collectAllViews(this.slots.secondary_sidebar.root),
      bottom_panel: collectAllViews(this.slots.bottom_panel.root),
    };
  }

  public get activeTabs(): Record<DockSlot, string> {
    const getActive = (slot: DockSlot): string => {
      const root = this.slots[slot].root;
      if (!root) return '';
      let active = '';
      forEachPane(root, (p) => {
        if (!active && p.tabs[p.activeTabIdx]) {
          active = p.tabs[p.activeTabIdx];
        }
      });
      return active;
    };

    return {
      primary_sidebar: getActive('primary_sidebar'),
      central_area: getActive('central_area'),
      secondary_sidebar: getActive('secondary_sidebar'),
      bottom_panel: getActive('bottom_panel'),
    };
  }

  public applyLayoutPreset(preset: LayoutPreset) {
    toolboxStore.layoutPreset = preset;
    try {
      localStorage.setItem('chemdraw_layout_preset', preset);
    } catch {
      // ignore
    }

    switch (preset) {
      case 'default':
        if (!collectAllViews(this.slots.primary_sidebar.root).length) {
          this.moveView('explorer', 'primary_sidebar');
          this.moveView('search', 'primary_sidebar');
        }
        if (!collectAllViews(this.slots.secondary_sidebar.root).includes('inspector')) {
          this.moveView('inspector', 'secondary_sidebar');
        }
        this.slots.primary_sidebar.open = true;
        this.slots.secondary_sidebar.open = true;
        this.slots.bottom_panel.open = false;

        toolboxStore.sidebarVisible = true;
        toolboxStore.secondarySidebarVisible = true;
        toolboxStore.bottomPanelVisible = false;
        toolboxStore.activityBarVisible = true;
        toolboxStore.statusBarVisible = true;
        toolboxStore.setQuickToolbarVisible(true);
        toolboxStore.setQuickToolbarDock('top');
        toolboxStore.setChemToolsVisible(true);
        toolboxStore.setChemToolsDock('floating');

        syncMenuChecked('toggle_sidebar', true);
        syncMenuChecked('toggle_bottom_panel', false);
        syncMenuChecked('toggle_inspector', true);
        syncMenuChecked('toggle_status_bar', true);
        break;

      case 'drawing':
        this.slots.primary_sidebar.open = false;
        this.slots.secondary_sidebar.open = false;
        this.slots.bottom_panel.open = false;

        toolboxStore.sidebarVisible = false;
        toolboxStore.secondarySidebarVisible = false;
        toolboxStore.bottomPanelVisible = false;
        toolboxStore.activityBarVisible = true;
        toolboxStore.statusBarVisible = true;
        toolboxStore.setQuickToolbarVisible(true);
        toolboxStore.setQuickToolbarDock('top');
        toolboxStore.setChemToolsVisible(true);
        toolboxStore.setChemToolsDock('floating');

        syncMenuChecked('toggle_sidebar', false);
        syncMenuChecked('toggle_bottom_panel', false);
        syncMenuChecked('toggle_inspector', false);
        syncMenuChecked('toggle_status_bar', true);
        break;

      case 'analysis':
        if (!collectAllViews(this.slots.primary_sidebar.root).length) {
          this.moveView('explorer', 'primary_sidebar');
        }
        if (!collectAllViews(this.slots.secondary_sidebar.root).includes('inspector')) {
          this.moveView('inspector', 'secondary_sidebar');
        }
        if (!collectAllViews(this.slots.bottom_panel.root).length) {
          this.moveView('terminal', 'bottom_panel');
        }
        this.slots.primary_sidebar.open = true;
        this.slots.secondary_sidebar.open = true;
        this.slots.bottom_panel.open = true;

        this.setActiveTab('secondary_sidebar', 'inspector');
        const bottomViews = collectAllViews(this.slots.bottom_panel.root);
        if (bottomViews.length > 0) {
          this.setActiveTab('bottom_panel', bottomViews[0]);
        }

        toolboxStore.sidebarVisible = true;
        toolboxStore.secondarySidebarVisible = true;
        toolboxStore.bottomPanelVisible = true;
        toolboxStore.activityBarVisible = true;
        toolboxStore.statusBarVisible = true;
        toolboxStore.setQuickToolbarVisible(true);
        toolboxStore.setChemToolsVisible(true);

        syncMenuChecked('toggle_sidebar', true);
        syncMenuChecked('toggle_bottom_panel', true);
        syncMenuChecked('toggle_inspector', true);
        syncMenuChecked('toggle_status_bar', true);
        break;

      case 'zen':
        this.slots.primary_sidebar.open = false;
        this.slots.secondary_sidebar.open = false;
        this.slots.bottom_panel.open = false;

        toolboxStore.sidebarVisible = false;
        toolboxStore.secondarySidebarVisible = false;
        toolboxStore.bottomPanelVisible = false;
        toolboxStore.activityBarVisible = false;
        toolboxStore.statusBarVisible = false;
        toolboxStore.setQuickToolbarVisible(false);
        toolboxStore.setChemToolsVisible(false);

        syncMenuChecked('toggle_sidebar', false);
        syncMenuChecked('toggle_bottom_panel', false);
        syncMenuChecked('toggle_inspector', false);
        syncMenuChecked('toggle_status_bar', false);
        break;
    }

    this.saveState();
    toolboxStore.saveToolbarsState();
    toolboxStore.notify();
    this.notify();
  }

  public resetLayout() {
    const existingDocTabs = collectAllViews(this.slots.central_area.root).filter(v => v.startsWith('doc_'));

    this.slots = {
      primary_sidebar: {
        root: {
          type: 'leaf',
          pane: { id: 1, tabs: ['explorer', 'search'], activeTabIdx: 0, tabScrollOffset: 0 },
        },
        open: true,
        size: 260,
        minSize: 180,
      },
      central_area: {
        root: {
          type: 'leaf',
          pane: {
            id: 2,
            tabs: existingDocTabs,
            activeTabIdx: Math.max(0, existingDocTabs.length - 1),
            tabScrollOffset: 0,
          },
        },
        open: true,
        size: 600,
        minSize: 200,
      },
      secondary_sidebar: {
        root: {
          type: 'leaf',
          pane: { id: 3, tabs: ['inspector'], activeTabIdx: 0, tabScrollOffset: 0 },
        },
        open: true,
        size: 316,
        minSize: 180,
      },
      bottom_panel: {
        root: {
          type: 'leaf',
          pane: { id: 4, tabs: ['terminal', 'jupyter', 'problems', 'output'], activeTabIdx: 0, tabScrollOffset: 0 },
        },
        open: false,
        size: 220,
        minSize: 100,
      },
    };
    this.nextId = 100;

    toolboxStore.resetToDefaults();

    syncMenuChecked('toggle_sidebar', true);
    syncMenuChecked('toggle_bottom_panel', false);
    syncMenuChecked('toggle_inspector', false);
    syncMenuChecked('toggle_status_bar', true);

    this.saveState();
    this.notify();
  }

  public cancelViewDrag() {
    if (this.dragCleanup) {
      this.dragCleanup();
      this.dragCleanup = null;
    }
    if (this.activeViewDrag) {
      this.activeViewDrag = null;
      this.notify();
    }
  }

  // Interactive 5-Way Drag & Drop Session
  public startViewDrag(viewId: string, sourceSlot: DockSlot, mouseX: number, mouseY: number, sourcePaneId?: number) {
    this.cancelViewDrag();
    this.activeViewDrag = {
      viewId,
      sourceSlot,
      sourcePaneId,
      currentMousePos: { x: mouseX, y: mouseY },
      target: null,
    };
    this.notify();

    const handleMouseMove = (e: MouseEvent) => {
      if (!this.activeViewDrag) return;

      // Spatial hit test across active DOM panes
      const paneElements = document.querySelectorAll<HTMLElement>('[data-dock-pane-id]');
      let hitTarget: DropTargetInfo | null = null;

      for (let i = 0; i < paneElements.length; i++) {
        const el = paneElements[i];
        const r = el.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          const paneId = parseInt(el.getAttribute('data-dock-pane-id') || '0', 10);
          const slot = (el.getAttribute('data-dock-slot') || 'central_area') as DockSlot;
          const zone = detectDropZone(
            { x: r.left, y: r.top, width: r.width, height: r.height },
            [e.clientX, e.clientY]
          ) || 'center';
          const previewRect = calculateDropPreviewRect(
            { x: r.left, y: r.top, width: r.width, height: r.height },
            zone
          );
          hitTarget = {
            slot,
            paneId,
            zone,
            rect: previewRect,
          };
          break;
        }
      }

      // If outside existing panes, check outer slots (activity bar, primary sidebar, collapsed bottom panel, collapsed right sidebar)
      if (!hitTarget) {
        const activityBarEl = document.getElementById('activity-bar');
        const primarySlotEl = document.getElementById('layout-slot-primary');
        const bottomSlotEl = document.getElementById('layout-slot-bottom');
        const secondarySlotEl = document.getElementById('layout-slot-secondary');
        const workbenchEl = document.getElementById('workbench-root');

        if (activityBarEl && isMouseInside(activityBarEl, e)) {
          const primarySlot = this.slots.primary_sidebar;
          let paneId = 1;
          if (primarySlot.root) {
            forEachPane(primarySlot.root, (p) => {
              if (!paneId || paneId === 1) paneId = p.id;
            });
          }
          hitTarget = {
            slot: 'primary_sidebar',
            paneId,
            zone: 'center',
            rect: getElementRect(activityBarEl),
          };
        } else if (primarySlotEl && isMouseInside(primarySlotEl, e)) {
          const primarySlot = this.slots.primary_sidebar;
          let paneId = 1;
          if (primarySlot.root) {
            forEachPane(primarySlot.root, (p) => {
              if (!paneId || paneId === 1) paneId = p.id;
            });
          }
          hitTarget = {
            slot: 'primary_sidebar',
            paneId,
            zone: 'center',
            rect: getElementRect(primarySlotEl),
          };
        } else if (bottomSlotEl && isMouseInside(bottomSlotEl, e)) {
          hitTarget = {
            slot: 'bottom_panel',
            paneId: 0,
            zone: 'center',
            rect: getElementRect(bottomSlotEl),
          };
        } else if (secondarySlotEl && isMouseInside(secondarySlotEl, e)) {
          hitTarget = {
            slot: 'secondary_sidebar',
            paneId: 0,
            zone: 'center',
            rect: getElementRect(secondarySlotEl),
          };
        } else if (workbenchEl && isMouseInside(workbenchEl, e)) {
          const wr = workbenchEl.getBoundingClientRect();
          if (e.clientY >= wr.bottom - 160) {
            hitTarget = {
              slot: 'bottom_panel',
              paneId: 0,
              zone: 'center',
              rect: { x: wr.left, y: wr.bottom - 220, width: wr.width, height: 220 },
            };
          }
        }
      }

      this.activeViewDrag = {
        ...this.activeViewDrag,
        currentMousePos: { x: e.clientX, y: e.clientY },
        target: hitTarget,
      };
      this.notify();
    };

    const cleanupListeners = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleCancel);
      this.dragCleanup = null;
    };

    const handleCancel = () => {
      cleanupListeners();
      if (this.activeViewDrag) {
        this.activeViewDrag = null;
        this.notify();
      }
    };

    const handleMouseUp = () => {
      cleanupListeners();

      if (this.activeViewDrag && this.activeViewDrag.target) {
        this.dropView(this.activeViewDrag.viewId, this.activeViewDrag.target);
      }
      this.activeViewDrag = null;
      this.notify();
    };

    this.dragCleanup = cleanupListeners;
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('blur', handleCancel);
  }
}

function isMouseInside(el: HTMLElement, e: MouseEvent): boolean {
  const r = el.getBoundingClientRect();
  return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
}

function getElementRect(el: HTMLElement): Rect {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, width: r.width, height: r.height };
}

export const workbenchLayoutStore = new WorkbenchLayoutManager();

export function useWorkbenchLayout() {
  const [state, setState] = useState(() => ({
    slots: workbenchLayoutStore.slots,
    slotViews: workbenchLayoutStore.slotViews,
    activeTabs: workbenchLayoutStore.activeTabs,
    primarySidebarVisible: workbenchLayoutStore.primarySidebarVisible,
    primarySidebarWidth: workbenchLayoutStore.primarySidebarWidth,
    bottomPanelVisible: workbenchLayoutStore.bottomPanelVisible,
    bottomPanelHeight: workbenchLayoutStore.bottomPanelHeight,
    secondarySidebarVisible: workbenchLayoutStore.secondarySidebarVisible,
    secondarySidebarWidth: workbenchLayoutStore.secondarySidebarWidth,
    activeViewDrag: workbenchLayoutStore.activeViewDrag,
    activePaneId: workbenchLayoutStore.activePaneId,
  }));

  useEffect(() => {
    return workbenchLayoutStore.subscribe(() => {
      setState({
        slots: { ...workbenchLayoutStore.slots },
        slotViews: { ...workbenchLayoutStore.slotViews },
        activeTabs: { ...workbenchLayoutStore.activeTabs },
        primarySidebarVisible: workbenchLayoutStore.primarySidebarVisible,
        primarySidebarWidth: workbenchLayoutStore.primarySidebarWidth,
        bottomPanelVisible: workbenchLayoutStore.bottomPanelVisible,
        bottomPanelHeight: workbenchLayoutStore.bottomPanelHeight,
        secondarySidebarVisible: workbenchLayoutStore.secondarySidebarVisible,
        secondarySidebarWidth: workbenchLayoutStore.secondarySidebarWidth,
        activeViewDrag: workbenchLayoutStore.activeViewDrag,
        activePaneId: workbenchLayoutStore.activePaneId,
      });
    });
  }, []);

  return state;
}
