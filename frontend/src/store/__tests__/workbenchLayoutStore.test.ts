import { describe, it, expect, beforeEach } from 'vitest';
import {
  workbenchLayoutStore,
  detectDropZone,
  calculateDropPreviewRect,
  pruneEmpty,
  splitPane,
  type DockNode,
  type DockPane,
} from '../workbenchLayoutStore';

describe('workbenchLayoutStore GPUI BSP Tree Engine Tests', () => {
  beforeEach(() => {
    workbenchLayoutStore.resetLayout();
  });

  describe('5-Way DropZone Detection', () => {
    const paneRect = { x: 100, y: 100, width: 200, height: 200 };

    it('detects Center for middle 50% coordinates', () => {
      // center is at x=200, y=200
      expect(detectDropZone(paneRect, [200, 200])).toBe('center');
      expect(detectDropZone(paneRect, [160, 160])).toBe('center');
      expect(detectDropZone(paneRect, [240, 240])).toBe('center');
    });

    it('detects Left for left 25% coordinates', () => {
      expect(detectDropZone(paneRect, [110, 200])).toBe('left');
    });

    it('detects Right for right 25% coordinates', () => {
      expect(detectDropZone(paneRect, [290, 200])).toBe('right');
    });

    it('detects Top for top 25% coordinates', () => {
      expect(detectDropZone(paneRect, [200, 110])).toBe('top');
    });

    it('detects Bottom for bottom 25% coordinates', () => {
      expect(detectDropZone(paneRect, [200, 290])).toBe('bottom');
    });

    it('returns null when outside pane bounds', () => {
      expect(detectDropZone(paneRect, [50, 50])).toBeNull();
      expect(detectDropZone(paneRect, [350, 350])).toBeNull();
    });

    it('calculates correct drop preview rectangles', () => {
      const centerRect = calculateDropPreviewRect(paneRect, 'center');
      expect(centerRect).toEqual(paneRect);

      const leftRect = calculateDropPreviewRect(paneRect, 'left');
      expect(leftRect).toEqual({ x: 100, y: 100, width: 100, height: 200 });

      const rightRect = calculateDropPreviewRect(paneRect, 'right');
      expect(rightRect).toEqual({ x: 200, y: 100, width: 100, height: 200 });

      const topRect = calculateDropPreviewRect(paneRect, 'top');
      expect(topRect).toEqual({ x: 100, y: 100, width: 200, height: 100 });

      const bottomRect = calculateDropPreviewRect(paneRect, 'bottom');
      expect(bottomRect).toEqual({ x: 100, y: 200, width: 200, height: 100 });
    });
  });

  describe('BSP Tree Splitting and Self-Healing Pruning', () => {
    it('splits a pane horizontally and balances on tab closure', () => {
      const p1: DockPane = { id: 1, tabs: ['terminal'], activeTabIdx: 0, tabScrollOffset: 0 };
      const rootNode: DockNode = { type: 'leaf', pane: p1 };

      const p2: DockPane = { id: 2, tabs: ['output'], activeTabIdx: 0, tabScrollOffset: 0 };
      const splitOk = splitPane(rootNode, 1, 'horizontal', true, p2, 50);

      expect(splitOk).toBe(true);
      const splitNode = rootNode as DockNode;
      expect(splitNode.type).toBe('split');
      if (splitNode.type === 'split') {
        expect(splitNode.direction).toBe('horizontal');
        expect(splitNode.first.type).toBe('leaf');
        expect(splitNode.second.type).toBe('leaf');
      }

      // If p2's tabs are emptied, pruneEmpty collapses split back into single leaf p1
      p2.tabs = [];
      const pruned = pruneEmpty(rootNode);
      expect(pruned).not.toBeNull();
      expect(pruned?.type).toBe('leaf');
      if (pruned?.type === 'leaf') {
        expect(pruned.pane.id).toBe(1);
        expect(pruned.pane.tabs).toEqual(['terminal']);
      }
    });
  });

  describe('Workbench Multi-Slot Operations', () => {
    it('initializes with standard GPUI slot views', () => {
      expect(workbenchLayoutStore.slotViews.primary_sidebar).toContain('explorer');
      expect(workbenchLayoutStore.slotViews.primary_sidebar).toContain('search');
      expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('terminal');
      expect(workbenchLayoutStore.slotViews.secondary_sidebar).toContain('inspector');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
    });

    it('moves explorer from primary sidebar to bottom panel', () => {
      workbenchLayoutStore.moveView('explorer', 'bottom_panel');

      // 1. Removed from primary sidebar
      expect(workbenchLayoutStore.slotViews.primary_sidebar).not.toContain('explorer');
      expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual(['search']);

      // 2. Added to bottom panel
      expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('explorer');
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);
    });

    it('splits bottom panel with 5-way dropView', () => {
      // Drop 'output' to the right of bottom panel (split vertically)
      const bottomSlot = workbenchLayoutStore.slots.bottom_panel;
      const initialPaneId = bottomSlot.root?.type === 'leaf' ? bottomSlot.root.pane.id : 4;

      workbenchLayoutStore.dropView('output', {
        slot: 'bottom_panel',
        paneId: initialPaneId,
        zone: 'right',
        rect: { x: 0, y: 0, width: 400, height: 200 },
      });

      expect(bottomSlot.root?.type).toBe('split');
      if (bottomSlot.root?.type === 'split') {
        expect(bottomSlot.root.direction).toBe('vertical');
      }
      expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('output');
    });

    it('automatically collapses primary sidebar when all its views are moved away', () => {
      workbenchLayoutStore.moveView('explorer', 'bottom_panel');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);

      // Move the last remaining view ('search') to bottom panel as well
      workbenchLayoutStore.moveView('search', 'bottom_panel');
      expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual([]);
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(false);

      expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('explorer');
      expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('search');
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);
    });

    it('handles document opening, active tab switching, and closing in central area', () => {
      workbenchLayoutStore.openDocument('sample_doc_1');
      expect(workbenchLayoutStore.slotViews.central_area).toContain('doc_sample_doc_1');

      workbenchLayoutStore.openDocument('sample_doc_2');
      expect(workbenchLayoutStore.slotViews.central_area).toContain('doc_sample_doc_2');

      // Close sample_doc_1
      workbenchLayoutStore.closeDocument('sample_doc_1');
      expect(workbenchLayoutStore.slotViews.central_area).not.toContain('doc_sample_doc_1');
      expect(workbenchLayoutStore.slotViews.central_area).toContain('doc_sample_doc_2');

      // Close sample_doc_2 => empty central area
      workbenchLayoutStore.closeDocument('sample_doc_2');
      expect(workbenchLayoutStore.slotViews.central_area).toEqual([]);
    });

    it('resets layout to defaults', () => {
      workbenchLayoutStore.moveView('explorer', 'bottom_panel');
      workbenchLayoutStore.resetLayout();

      expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual(['explorer', 'search']);
      expect(workbenchLayoutStore.slotViews.bottom_panel).toEqual(['terminal', 'jupyter', 'problems', 'output']);
      expect(workbenchLayoutStore.slotViews.secondary_sidebar).toEqual(['inspector']);
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
      expect(workbenchLayoutStore.secondarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(false);
    });

    it('switches between preset layouts correctly', () => {
      // 1. Drawing priority: sidebars & bottom panel collapsed
      workbenchLayoutStore.applyLayoutPreset('drawing');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.secondarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(false);

      // 2. Analysis preset: primary sidebar, secondary sidebar (inspector), and bottom panel open
      workbenchLayoutStore.applyLayoutPreset('analysis');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
      expect(workbenchLayoutStore.secondarySidebarVisible).toBe(true);
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);

      // 3. Zen mode: all sidebars, bottom panel, and bars hidden
      workbenchLayoutStore.applyLayoutPreset('zen');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.secondarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(false);

      // 4. Default workbench: primary sidebar open, others closed
      workbenchLayoutStore.applyLayoutPreset('default');
      expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
      expect(workbenchLayoutStore.secondarySidebarVisible).toBe(false);
      expect(workbenchLayoutStore.bottomPanelVisible).toBe(false);
    });
  });
});
