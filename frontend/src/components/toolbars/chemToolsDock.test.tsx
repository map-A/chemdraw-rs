import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChemToolsBox, activateOrCycleToolByHotkey } from '@/components/toolbars/chem_tools';
import { documentStore } from '@/store/documentStore';
import { toolboxStore } from '@/store/toolboxStore';
import { menuRegistry } from '@/plugin/menuRegistry';
import { i18nManager } from '@/i18n';

describe('Modern ChemToolsBox semantic dock, sub-tool flyout, and pinned pods', () => {
  it('auto-hides on Markdown, exposes 18 grouped master slots, opens flyout, pins mini pods, and cycles sub-tools via hotkeys', () => {
    i18nManager.setLocale('en-US');
    toolboxStore.setChemToolsVisible(true);
    toolboxStore.resetMainToolsPlacement();
    toolboxStore.pinnedSubToolPods = [];

    // 1. Auto-hidden on Markdown note tab
    const mdId = documentStore.createNewDocument('markdown');
    documentStore.setActiveDocument(mdId);
    const { container, rerender } = render(<ChemToolsBox />);
    expect(screen.queryByRole('toolbar')).toBeNull();

    // 2. Visible on Canvas tab with exact 18 semantic master slots
    const canvasId = documentStore.createNewDocument('canvas');
    documentStore.setActiveDocument(canvasId);
    documentStore.setActiveTool('marquee');
    rerender(<ChemToolsBox />);

    expect(screen.getByRole('toolbar')).toBeDefined();
    const masterSlotBtns = container.querySelectorAll('button[data-chem-slot-btn="true"]');
    expect(masterSlotBtns.length).toBe(18);

    // 3. Activate Brackets slot, click again to open categorized flyout, pick Curly Braces { }, and Pin pod
    const bracketSlotBtn = Array.from(masterSlotBtns).find((b) =>
      b.getAttribute('title')?.includes('Polymer Repeat')
    ) as HTMLButtonElement | undefined;
    expect(bracketSlotBtn).toBeDefined();

    // First click activates slot; second click on active slot opens flyout
    fireEvent.click(bracketSlotBtn!);
    fireEvent.click(bracketSlotBtn!);

    const curlyOption = screen.getByText('Curly Braces { }');
    fireEvent.click(curlyOption);
    expect(documentStore.activeTool).toBe('bracket_curve');
    expect(documentStore.activeBracketPreset.bracketType).toBe('curly');

    // Reopen flyout and Pin as floating mini capsule
    fireEvent.click(bracketSlotBtn!);
    const pinBtn = screen.getByTitle('Pin as floating mini capsule on canvas');
    fireEvent.click(pinBtn);
    expect(toolboxStore.isSubToolGroupPinned('slot_brackets')).toBe(true);

    rerender(<ChemToolsBox />);
    expect(screen.getAllByRole('toolbar').length).toBe(2);

    // Unpin mini capsule
    fireEvent.click(screen.getByTitle('Unpin floating sub-toolbar'));
    expect(toolboxStore.isSubToolGroupPinned('slot_brackets')).toBe(false);

    // 4. Single-key blank-space cycling (V: marquee -> lasso -> marquee; G: hollow rect -> rounded rect)
    documentStore.setActiveTool('marquee');
    expect(activateOrCycleToolByHotkey('v', documentStore)).toBe(true);
    expect(documentStore.activeTool).toBe('lasso');
    expect(activateOrCycleToolByHotkey('v', documentStore)).toBe(true);
    expect(documentStore.activeTool).toBe('marquee');

    expect(activateOrCycleToolByHotkey('g', documentStore)).toBe(true);
    expect(documentStore.activeTool).toBe('shape_rect');
    expect(documentStore.activeShapePreset.shapeType).toBe('rectangle');
    expect(activateOrCycleToolByHotkey('g', documentStore)).toBe(true);
    expect(documentStore.activeShapePreset.shapeType).toBe('round_rectangle');

    // 5. View -> Toolbars menu is clean (no duplicate chem_tools or retired sub-toolbars)
    const viewSlot = menuRegistry.getMenuTree().find((n) => n.id === 'View');
    const toolbarsSub = viewSlot?.children?.find((c) => c.id === 'View.Toolbars');
    const toolbarIds = (toolbarsSub?.children ?? []).map((c) => c.id);
    expect(toolbarIds).toContain('toggle_toolbar_main');
    expect(toolbarIds).toContain('toggle_toolbar_quick');
    expect(toolbarIds).not.toContain('toggle_toolbar_chem_tools');
    expect(toolbarIds).not.toContain('toggle_toolbar_arrows');
    expect(toolbarIds).not.toContain('toggle_toolbar_fragments');
  });
});
