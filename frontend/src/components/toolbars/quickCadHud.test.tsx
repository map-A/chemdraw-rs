import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QuickCadHud } from '@/components/toolbars/quick_toolbar';
import { documentStore } from '@/store/documentStore';
import { toolboxStore } from '@/store/toolboxStore';
import { i18nManager } from '@/i18n';

describe('QuickCadHud modern floating CAD capsule', () => {
  it('auto-hides on Markdown notes and morphs across Idle, Molecule Selection, and Pure Text modes', () => {
    i18nManager.setLocale('en-US');
    toolboxStore.setQuickToolbarVisible(true);
    toolboxStore.resetQuickHudPlacement();

    // 1. Markdown note tab -> auto-hidden
    const mdId = documentStore.createNewDocument('markdown');
    documentStore.setActiveDocument(mdId);
    const { rerender } = render(<QuickCadHud />);
    expect(screen.queryByRole('toolbar')).toBeNull();

    // 2. Canvas tab (Idle Drafting Mode) -> visible with precision pills & guides
    const canvasId = documentStore.createNewDocument('canvas');
    documentStore.setActiveDocument(canvasId);
    const doc = documentStore.getDocument(canvasId)!;
    documentStore.clearSelection(canvasId);
    rerender(<QuickCadHud />);

    expect(screen.getByRole('toolbar')).toBeDefined();
    expect(screen.getByTitle('Toggle Fixed Angle Snap')).toBeDefined();
    expect(screen.getByTitle('Toggle Fixed Bond Length')).toBeDefined();

    // 3. Toggling Snap to Grid + opening Magnetic Snapping popover for Snap to Guides + Zoom presets (25% / Custom Zoom)
    const initialSnap = toolboxStore.snapToGrid;
    fireEvent.click(screen.getByTitle('Snap to Grid (Hold ⌥ to bypass)'));
    expect(toolboxStore.snapToGrid).toBe(!initialSnap);

    const initialGuideSnap = toolboxStore.snapToGuide;
    fireEvent.click(screen.getByTitle('Magnetic Snapping'));
    fireEvent.click(screen.getByText('Snap to Guides'));
    expect(toolboxStore.snapToGuide).toBe(!initialGuideSnap);

    fireEvent.click(screen.getByTitle('Zoom Presets • Double-click for 100%'));
    expect(screen.getByText('25%')).toBeDefined();
    expect(screen.getByText('Custom Zoom...')).toBeDefined();

    // 4. Selecting >= 2 atoms reveals spatial CAD transforms + Join Selected Atoms
    doc.selectedAtomIds.add(1);
    doc.selectedAtomIds.add(2);
    documentStore.notify();
    rerender(<QuickCadHud />);

    expect(screen.getByTitle('Flip Horizontal')).toBeDefined();
    expect(screen.getByTitle('Rotate 90°')).toBeDefined();
    expect(screen.getByTitle('Join Selected Atoms (⌘J)')).toBeDefined();

    // 5. Pure Text Box selection morphs into inline Typography & Chemical Sub/Superscript controls
    doc.selectedAtomIds.clear();
    doc.selectedTextIds.add(50);
    documentStore.notify();
    rerender(<QuickCadHud />);

    expect(screen.getByTitle('Subscript (X₂)')).toBeDefined();
    expect(screen.getByTitle('Superscript (X²)')).toBeDefined();
    expect(screen.getByTitle('Chemical Formula Auto-Subscript (CH₄)')).toBeDefined();
    expect(screen.queryByTitle('Flip Horizontal')).toBeNull();
  });
});
