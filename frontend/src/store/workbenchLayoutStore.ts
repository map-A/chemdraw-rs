import { useState, useEffect } from 'react';
import { syncMenuChecked } from '../api';
import { toolboxStore } from './toolboxStore';

export type DockSlot = 'primary_sidebar' | 'bottom_panel' | 'secondary_sidebar' | 'central_area';

export interface ViewDragSession {
  viewId: string;
  sourceSlot: DockSlot;
  currentMousePos: { x: number; y: number };
  targetSlot: DockSlot | null;
}

class WorkbenchLayoutManager {
  private listeners = new Set<() => void>();

  // Slot View Allocations directly modeled after GPUI PartGrid/SlotLayout
  public slotViews: Record<DockSlot, string[]> = {
    primary_sidebar: ['explorer', 'search'],
    bottom_panel: ['terminal', 'problems', 'output'],
    secondary_sidebar: ['inspector'],
    central_area: [],
  };

  // Currently active tab within each slot
  public activeTabs: Record<DockSlot, string> = {
    primary_sidebar: 'explorer',
    bottom_panel: 'terminal',
    secondary_sidebar: 'inspector',
    central_area: '',
  };

  // Dimensions and visibility
  public primarySidebarVisible = true;
  public primarySidebarWidth = 260;

  public bottomPanelVisible = false;
  public bottomPanelHeight = 220;

  public secondarySidebarVisible = false;
  public secondarySidebarWidth = 280;

  // Active View Drag Session
  public activeViewDrag: ViewDragSession | null = null;

  constructor() {
    this.loadState();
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

  private saveState() {
    try {
      localStorage.setItem('chemdraw_layout_slot_views', JSON.stringify(this.slotViews));
      localStorage.setItem('chemdraw_layout_active_tabs', JSON.stringify(this.activeTabs));
      localStorage.setItem('chemdraw_layout_primary_visible', String(this.primarySidebarVisible));
      localStorage.setItem('chemdraw_layout_primary_width', String(this.primarySidebarWidth));
      localStorage.setItem('chemdraw_layout_bottom_visible', String(this.bottomPanelVisible));
      localStorage.setItem('chemdraw_layout_bottom_height', String(this.bottomPanelHeight));
      localStorage.setItem('chemdraw_layout_sec_visible', String(this.secondarySidebarVisible));
      localStorage.setItem('chemdraw_layout_sec_width', String(this.secondarySidebarWidth));
    } catch {
      // ignore
    }
  }

  private loadState() {
    try {
      const svRaw = localStorage.getItem('chemdraw_layout_slot_views');
      if (svRaw) {
        const parsed = JSON.parse(svRaw);
        if (parsed && typeof parsed === 'object') {
          for (const s of ['primary_sidebar', 'bottom_panel', 'secondary_sidebar'] as DockSlot[]) {
            if (Array.isArray(parsed[s])) {
              this.slotViews[s] = parsed[s];
            }
          }
        }
      }

      const atRaw = localStorage.getItem('chemdraw_layout_active_tabs');
      if (atRaw) {
        const parsed = JSON.parse(atRaw);
        if (parsed && typeof parsed === 'object') {
          this.activeTabs = { ...this.activeTabs, ...parsed };
        }
      }

      const pVis = localStorage.getItem('chemdraw_layout_primary_visible');
      if (pVis !== null) this.primarySidebarVisible = pVis === 'true';

      const pW = localStorage.getItem('chemdraw_layout_primary_width');
      if (pW) this.primarySidebarWidth = Math.max(180, Math.min(parseInt(pW, 10) || 260, 600));

      const bVis = localStorage.getItem('chemdraw_layout_bottom_visible');
      if (bVis !== null) this.bottomPanelVisible = bVis === 'true';

      const bH = localStorage.getItem('chemdraw_layout_bottom_height');
      if (bH) this.bottomPanelHeight = Math.max(100, Math.min(parseInt(bH, 10) || 220, 800));

      const sVis = localStorage.getItem('chemdraw_layout_sec_visible');
      if (sVis !== null) this.secondarySidebarVisible = sVis === 'true';

      const sW = localStorage.getItem('chemdraw_layout_sec_width');
      if (sW) this.secondarySidebarWidth = Math.max(180, Math.min(parseInt(sW, 10) || 280, 600));
    } catch {
      // ignore
    }
  }

  // Find which slot currently holds the view
  public findViewSlot(viewId: string): DockSlot | null {
    for (const [slot, list] of Object.entries(this.slotViews)) {
      if (list.includes(viewId)) {
        return slot as DockSlot;
      }
    }
    return null;
  }

  // Focus a view by viewId: activates it and opens its slot
  public focusView(viewId: string) {
    const slot = this.findViewSlot(viewId);
    if (slot) {
      this.setActiveTab(slot, viewId);
    }
  }

  // Move View between slots (e.g. move 'explorer' from 'primary_sidebar' to 'bottom_panel')
  public moveView(viewId: string, targetSlot: DockSlot, targetIndex?: number) {
    const curSlot = this.findViewSlot(viewId);
    if (curSlot === targetSlot && targetIndex === undefined) return;

    // 1. Remove from source slot
    if (curSlot) {
      this.slotViews[curSlot] = this.slotViews[curSlot].filter(id => id !== viewId);
      // Auto-switch active tab in source slot
      if (this.activeTabs[curSlot] === viewId) {
        this.activeTabs[curSlot] = this.slotViews[curSlot][0] || '';
      }
      // If source slot is now empty, cleanly collapse it
      if (this.slotViews[curSlot].length === 0) {
        if (curSlot === 'primary_sidebar') {
          this.primarySidebarVisible = false;
          toolboxStore.sidebarVisible = false;
          syncMenuChecked('toggle_sidebar', false);
        } else if (curSlot === 'bottom_panel') {
          this.bottomPanelVisible = false;
          toolboxStore.bottomPanelVisible = false;
          syncMenuChecked('toggle_bottom_panel', false);
        } else if (curSlot === 'secondary_sidebar') {
          this.secondarySidebarVisible = false;
          toolboxStore.secondarySidebarVisible = false;
          syncMenuChecked('toggle_inspector', false);
        }
      }
    }

    // 2. Add to target slot
    if (!this.slotViews[targetSlot].includes(viewId)) {
      if (targetIndex !== undefined && targetIndex >= 0 && targetIndex <= this.slotViews[targetSlot].length) {
        this.slotViews[targetSlot].splice(targetIndex, 0, viewId);
      } else {
        this.slotViews[targetSlot].push(viewId);
      }
    }

    // 3. Set active in target slot and ensure target slot is opened
    this.activeTabs[targetSlot] = viewId;
    if (targetSlot === 'primary_sidebar') {
      this.primarySidebarVisible = true;
      toolboxStore.sidebarVisible = true;
      syncMenuChecked('toggle_sidebar', true);
    } else if (targetSlot === 'bottom_panel') {
      this.bottomPanelVisible = true;
      toolboxStore.bottomPanelVisible = true;
      syncMenuChecked('toggle_bottom_panel', true);
    } else if (targetSlot === 'secondary_sidebar') {
      this.secondarySidebarVisible = true;
      toolboxStore.secondarySidebarVisible = true;
      syncMenuChecked('toggle_inspector', true);
    }

    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public setActiveTab(slot: DockSlot, viewId: string) {
    if (this.slotViews[slot]?.includes(viewId)) {
      this.activeTabs[slot] = viewId;
      if (slot === 'primary_sidebar') {
        this.primarySidebarVisible = true;
        toolboxStore.sidebarVisible = true;
        syncMenuChecked('toggle_sidebar', true);
      } else if (slot === 'bottom_panel') {
        this.bottomPanelVisible = true;
        toolboxStore.bottomPanelVisible = true;
        syncMenuChecked('toggle_bottom_panel', true);
      } else if (slot === 'secondary_sidebar') {
        this.secondarySidebarVisible = true;
        toolboxStore.secondarySidebarVisible = true;
        syncMenuChecked('toggle_inspector', true);
      }
      toolboxStore.notify();
      this.saveState();
      this.notify();
    }
  }

  public togglePrimarySidebar(visible?: boolean) {
    if (this.slotViews.primary_sidebar.length === 0) {
      // Nothing to show in primary sidebar
      this.primarySidebarVisible = false;
      toolboxStore.sidebarVisible = false;
      syncMenuChecked('toggle_sidebar', false);
      this.notify();
      return;
    }
    this.primarySidebarVisible = visible ?? !this.primarySidebarVisible;
    syncMenuChecked('toggle_sidebar', this.primarySidebarVisible);
    toolboxStore.sidebarVisible = this.primarySidebarVisible;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public setPrimarySidebarWidth(width: number) {
    this.primarySidebarWidth = Math.max(180, Math.min(width, 600));
    toolboxStore.sidebarWidth = this.primarySidebarWidth;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public toggleBottomPanel(visible?: boolean) {
    if (this.slotViews.bottom_panel.length === 0) {
      this.bottomPanelVisible = false;
      toolboxStore.bottomPanelVisible = false;
      syncMenuChecked('toggle_bottom_panel', false);
      this.notify();
      return;
    }
    this.bottomPanelVisible = visible ?? !this.bottomPanelVisible;
    syncMenuChecked('toggle_bottom_panel', this.bottomPanelVisible);
    toolboxStore.bottomPanelVisible = this.bottomPanelVisible;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public setBottomPanelHeight(height: number) {
    this.bottomPanelHeight = Math.max(100, Math.min(height, 800));
    toolboxStore.bottomPanelHeight = this.bottomPanelHeight;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public toggleSecondarySidebar(visible?: boolean) {
    if (this.slotViews.secondary_sidebar.length === 0) {
      this.secondarySidebarVisible = false;
      toolboxStore.secondarySidebarVisible = false;
      syncMenuChecked('toggle_inspector', false);
      this.notify();
      return;
    }
    this.secondarySidebarVisible = visible ?? !this.secondarySidebarVisible;
    syncMenuChecked('toggle_inspector', this.secondarySidebarVisible);
    toolboxStore.secondarySidebarVisible = this.secondarySidebarVisible;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public setSecondarySidebarWidth(width: number) {
    this.secondarySidebarWidth = Math.max(180, Math.min(width, 600));
    toolboxStore.secondarySidebarWidth = this.secondarySidebarWidth;
    toolboxStore.notify();
    this.saveState();
    this.notify();
  }

  public resetLayout() {
    this.slotViews = {
      primary_sidebar: ['explorer', 'search'],
      bottom_panel: ['terminal', 'problems', 'output'],
      secondary_sidebar: ['inspector'],
      central_area: [],
    };
    this.activeTabs = {
      primary_sidebar: 'explorer',
      bottom_panel: 'terminal',
      secondary_sidebar: 'inspector',
      central_area: '',
    };
    this.primarySidebarVisible = true;
    this.primarySidebarWidth = 260;
    this.bottomPanelVisible = false;
    this.bottomPanelHeight = 220;
    this.secondarySidebarVisible = false;
    this.secondarySidebarWidth = 280;

    toolboxStore.sidebarVisible = true;
    toolboxStore.sidebarWidth = 260;
    toolboxStore.bottomPanelVisible = false;
    toolboxStore.bottomPanelHeight = 220;
    toolboxStore.secondarySidebarVisible = false;
    toolboxStore.secondarySidebarWidth = 280;
    toolboxStore.notify();

    this.saveState();
    this.notify();
  }

  // Drag-and-drop session for moving view tabs across slots
  public startViewDrag(viewId: string, sourceSlot: DockSlot, mouseX: number, mouseY: number) {
    this.activeViewDrag = {
      viewId,
      sourceSlot,
      currentMousePos: { x: mouseX, y: mouseY },
      targetSlot: null,
    };
    this.notify();

    const handleMouseMove = (e: MouseEvent) => {
      if (!this.activeViewDrag) return;

      const primaryEl = document.getElementById('layout-slot-primary');
      const workbenchEl = document.getElementById('workbench-root');
      const bottomEl = document.getElementById('layout-slot-bottom');
      const secondaryEl = document.getElementById('layout-slot-secondary');

      let target: DockSlot | null = null;
      const isInside = (el: HTMLElement | null) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      };

      if (isInside(bottomEl)) {
        target = 'bottom_panel';
      } else if (isInside(primaryEl)) {
        target = 'primary_sidebar';
      } else if (isInside(secondaryEl)) {
        target = 'secondary_sidebar';
      } else if (isInside(workbenchEl)) {
        // If inside central workbench column, check if mouse is in the bottom region
        const r = workbenchEl!.getBoundingClientRect();
        if (e.clientY >= r.bottom - 160 || e.clientY >= r.top + r.height * 0.7) {
          target = 'bottom_panel';
        }
      }

      this.activeViewDrag = {
        ...this.activeViewDrag,
        currentMousePos: { x: e.clientX, y: e.clientY },
        targetSlot: target,
      };
      this.notify();
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      if (this.activeViewDrag && this.activeViewDrag.targetSlot) {
        this.moveView(this.activeViewDrag.viewId, this.activeViewDrag.targetSlot);
      }
      this.activeViewDrag = null;
      this.notify();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }
}

export const workbenchLayoutStore = new WorkbenchLayoutManager();

export function useWorkbenchLayout() {
  const [state, setState] = useState(() => ({
    slotViews: workbenchLayoutStore.slotViews,
    activeTabs: workbenchLayoutStore.activeTabs,
    primarySidebarVisible: workbenchLayoutStore.primarySidebarVisible,
    primarySidebarWidth: workbenchLayoutStore.primarySidebarWidth,
    bottomPanelVisible: workbenchLayoutStore.bottomPanelVisible,
    bottomPanelHeight: workbenchLayoutStore.bottomPanelHeight,
    secondarySidebarVisible: workbenchLayoutStore.secondarySidebarVisible,
    secondarySidebarWidth: workbenchLayoutStore.secondarySidebarWidth,
    activeViewDrag: workbenchLayoutStore.activeViewDrag,
  }));

  useEffect(() => {
    return workbenchLayoutStore.subscribe(() => {
      setState({
        slotViews: { ...workbenchLayoutStore.slotViews },
        activeTabs: { ...workbenchLayoutStore.activeTabs },
        primarySidebarVisible: workbenchLayoutStore.primarySidebarVisible,
        primarySidebarWidth: workbenchLayoutStore.primarySidebarWidth,
        bottomPanelVisible: workbenchLayoutStore.bottomPanelVisible,
        bottomPanelHeight: workbenchLayoutStore.bottomPanelHeight,
        secondarySidebarVisible: workbenchLayoutStore.secondarySidebarVisible,
        secondarySidebarWidth: workbenchLayoutStore.secondarySidebarWidth,
        activeViewDrag: workbenchLayoutStore.activeViewDrag,
      });
    });
  }, []);

  return state;
}
