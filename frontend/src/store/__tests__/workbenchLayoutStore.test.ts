import { describe, it, expect, beforeEach } from 'vitest';
import { workbenchLayoutStore } from '../workbenchLayoutStore';

describe('workbenchLayoutStore GPUI Alignment Tests', () => {
  beforeEach(() => {
    workbenchLayoutStore.resetLayout();
  });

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
    expect(workbenchLayoutStore.activeTabs.primary_sidebar).toBe('search');

    // 2. Added to bottom panel
    expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('explorer');
    expect(workbenchLayoutStore.activeTabs.bottom_panel).toBe('explorer');
    expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);
  });

  it('automatically collapses primary sidebar when all its views are moved away', () => {
    workbenchLayoutStore.moveView('explorer', 'bottom_panel');
    expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);

    // Move the last remaining view ('search') to bottom panel as well
    workbenchLayoutStore.moveView('search', 'bottom_panel');
    expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual([]);
    expect(workbenchLayoutStore.primarySidebarVisible).toBe(false);

    // Bottom panel now contains both and is visible
    expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('explorer');
    expect(workbenchLayoutStore.slotViews.bottom_panel).toContain('search');
    expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);
  });

  it('re-opens primary sidebar when a view is moved back into it', () => {
    workbenchLayoutStore.moveView('explorer', 'bottom_panel');
    workbenchLayoutStore.moveView('search', 'bottom_panel');
    expect(workbenchLayoutStore.primarySidebarVisible).toBe(false);

    // Move explorer back into primary sidebar
    workbenchLayoutStore.moveView('explorer', 'primary_sidebar');
    expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
    expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual(['explorer']);
    expect(workbenchLayoutStore.activeTabs.primary_sidebar).toBe('explorer');
  });

  it('focuses view and activates its containing slot', () => {
    workbenchLayoutStore.focusView('problems');
    expect(workbenchLayoutStore.bottomPanelVisible).toBe(true);
    expect(workbenchLayoutStore.activeTabs.bottom_panel).toBe('problems');

    workbenchLayoutStore.focusView('inspector');
    expect(workbenchLayoutStore.secondarySidebarVisible).toBe(true);
    expect(workbenchLayoutStore.activeTabs.secondary_sidebar).toBe('inspector');
  });

  it('resets layout to defaults', () => {
    workbenchLayoutStore.moveView('explorer', 'bottom_panel');
    workbenchLayoutStore.resetLayout();

    expect(workbenchLayoutStore.slotViews.primary_sidebar).toEqual(['explorer', 'search']);
    expect(workbenchLayoutStore.slotViews.bottom_panel).toEqual(['terminal', 'problems', 'output']);
    expect(workbenchLayoutStore.slotViews.secondary_sidebar).toEqual(['inspector']);
    expect(workbenchLayoutStore.primarySidebarVisible).toBe(true);
    expect(workbenchLayoutStore.bottomPanelVisible).toBe(false);
  });
});
