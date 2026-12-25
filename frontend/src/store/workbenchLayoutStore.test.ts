import { describe, expect, it } from 'vitest';
import { workbenchLayoutStore } from './workbenchLayoutStore';

describe('workbenchLayoutStore resize and drag lifecycle', () => {
  it('updates sidebar width with clamping and flushes state cleanly', () => {
    const initial = workbenchLayoutStore.primarySidebarWidth;
    try {
      workbenchLayoutStore.setPrimarySidebarWidth(900);
      expect(workbenchLayoutStore.primarySidebarWidth).toBe(600);

      workbenchLayoutStore.setPrimarySidebarWidth(100);
      expect(workbenchLayoutStore.primarySidebarWidth).toBe(180);

      workbenchLayoutStore.setPrimarySidebarWidth(300);
      workbenchLayoutStore.flushSaveState();
      expect(workbenchLayoutStore.primarySidebarWidth).toBe(300);
      expect(localStorage.getItem('chemdraw_bsp_layout_tree')).toContain('"size":300');
    } finally {
      workbenchLayoutStore.setPrimarySidebarWidth(initial);
      workbenchLayoutStore.flushSaveState();
    }
  });

  it('cancels active view drag cleanly', () => {
    workbenchLayoutStore.startViewDrag('explorer', 'primary_sidebar', 10, 10, 1);
    expect(workbenchLayoutStore.activeViewDrag?.viewId).toBe('explorer');
    workbenchLayoutStore.cancelViewDrag();
    expect(workbenchLayoutStore.activeViewDrag).toBeNull();
  });

  it('supports VS Code Editor Groups splitting, focused pane opening, 2x2 grid, and lossless single-column merge', () => {
    workbenchLayoutStore.resetLayout();
    workbenchLayoutStore.openDocument('alpha');
    expect(workbenchLayoutStore.getCentralPaneCount()).toBe(1);

    // 1. Splitting a single-tab pane creates a focused empty second Editor Group
    workbenchLayoutStore.splitEditor('right');
    expect(workbenchLayoutStore.getCentralPaneCount()).toBe(2);
    const panesAfterSplit1 = workbenchLayoutStore.getCentralPanes();
    expect(panesAfterSplit1[0]?.tabs).toEqual(['doc_alpha']);
    expect(panesAfterSplit1[1]?.tabs).toEqual([]);
    expect(workbenchLayoutStore.activePaneId).toBe(panesAfterSplit1[1]?.id);

    // 2. Opening a file from Explorer opens directly into the focused second Editor Group
    workbenchLayoutStore.openDocument('beta');
    const panesWithBeta = workbenchLayoutStore.getCentralPanes();
    expect(panesWithBeta[0]?.tabs).toEqual(['doc_alpha']);
    expect(panesWithBeta[1]?.tabs).toEqual(['doc_beta']);

    // 3. Opening a second tab in Group 2 and splitting down moves the active tab into Group 3
    workbenchLayoutStore.openDocument('gamma');
    expect(workbenchLayoutStore.getCentralPanes()[1]?.tabs).toEqual(['doc_beta', 'doc_gamma']);
    workbenchLayoutStore.splitEditor('down');
    expect(workbenchLayoutStore.getCentralPaneCount()).toBe(3);
    const panes3 = workbenchLayoutStore.getCentralPanes();
    expect(panes3.map((p) => p.tabs)).toEqual([['doc_alpha'], ['doc_beta'], ['doc_gamma']]);

    // 4. 2x2 Grid distributes across 4 panes; Single Column merges all tabs without losing any
    workbenchLayoutStore.applyEditorGridLayout('grid_2x2');
    expect(workbenchLayoutStore.getCentralPaneCount()).toBe(4);

    workbenchLayoutStore.applyEditorGridLayout('single');
    expect(workbenchLayoutStore.getCentralPaneCount()).toBe(1);
    expect(workbenchLayoutStore.getCentralPanes()[0]?.tabs).toEqual([
      'doc_alpha',
      'doc_beta',
      'doc_gamma',
    ]);
  });
});
