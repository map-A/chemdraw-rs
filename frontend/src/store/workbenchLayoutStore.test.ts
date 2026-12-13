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
});
