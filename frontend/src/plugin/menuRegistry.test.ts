import { describe, expect, it } from 'vitest';
import { menuRegistry } from './menuRegistry';
import { documentStore } from '../store/documentStore';
import { i18nManager } from '../i18n';

describe('menuRegistry streamlined File and Edit menus', () => {
  it('orders File menu cleanly in 4 sections without duplicate separators or sidebar redundancies', () => {
    const tree = menuRegistry.getMenuTree();
    const fileSlot = tree.find((n) => n.id === 'File');
    const objectSlot = tree.find((n) => n.id === 'Object');
    const helpSlot = tree.find((n) => n.id === 'Help');

    expect(fileSlot).toBeDefined();
    const fileChildren = fileSlot?.children ?? [];
    const nonSepIds = fileChildren.filter((c) => c.type !== 'separator').map((c) => c.id);

    expect(nonSepIds).toEqual([
      'file.new',
      'file.new_markdown',
      'File.New from Stationery',
      'file.open',
      'file.open_folder',
      'File.Open Recent',
      'file.save',
      'file.save_as',
      'file.revert',
      'File.Export As',
      'file.print',
      'file.close_editor',
      'file.close_workspace',
    ]);

    // Verify zero adjacent separators
    for (let i = 1; i < fileChildren.length; i++) {
      const prevIsSep = fileChildren[i - 1]?.type === 'separator';
      const currIsSep = fileChildren[i]?.type === 'separator';
      expect(prevIsSep && currIsSep).toBe(false);
    }

    // Export As contains only publication/image formats (PNG, SVG, PDF)
    const exportSub = fileChildren.find((c) => c.id === 'File.Export As');
    expect(exportSub?.children?.map((c) => c.id)).toEqual([
      'file.export_png',
      'file.export_svg',
      'file.export_pdf',
    ]);

    // Relocated items preserved in Object and Help menus
    expect(objectSlot?.children?.some((c) => c.id === 'object.clear_annotations')).toBe(true);
    expect(helpSlot?.children?.some((c) => c.id === 'Help.Open Samples')).toBe(true);
  });

  it('orders Edit menu without adjacent separators, deduplicates Show Clipboard, and reflects dynamic Undo/Selection state', () => {
    const doc = documentStore.ensureDoc('edit-menu-test');
    documentStore.setActiveDocument(doc.id);
    doc.canUndo = false;
    doc.canRedo = false;
    doc.canRepeat = false;
    doc.undoLabel = undefined;
    documentStore.clearSelection(doc.id);

    const treeInitial = menuRegistry.getMenuTree();
    const editSlot = treeInitial.find((n) => n.id === 'Edit');
    expect(editSlot).toBeDefined();
    const editChildren = editSlot?.children ?? [];
    const nonSepIds = editChildren.filter((c) => c.type !== 'separator').map((c) => c.id);

    expect(nonSepIds).toEqual([
      'edit.undo',
      'edit.redo',
      'edit.repeat',
      'edit.cut',
      'edit.copy',
      'edit.paste',
      'edit.clear',
      'edit.select_all',
      'edit.invert_selection',
      'Edit.Copy As',
      'Edit.Paste Special',
      'edit.show_clipboard',
    ]);

    // Zero adjacent separators
    for (let i = 1; i < editChildren.length; i++) {
      const prevIsSep = editChildren[i - 1]?.type === 'separator';
      const currIsSep = editChildren[i]?.type === 'separator';
      expect(prevIsSep && currIsSep).toBe(false);
    }

    // Copy As has all 8 formats; Paste Special has 5 converged items (merged MOL/CDXML)
    const copyAsSub = editChildren.find((c) => c.id === 'Edit.Copy As');
    expect(copyAsSub?.children?.map((c) => c.id)).toEqual([
      'edit.copy_smiles',
      'edit.copy_cdxml',
      'edit.copy_mol',
      'edit.copy_mol_v3000',
      'edit.copy_svg',
      'edit.copy_inchi',
      'edit.copy_inchikey',
      'edit.copy_png',
    ]);
    const pasteSpecialSub = editChildren.find((c) => c.id === 'Edit.Paste Special');
    expect(pasteSpecialSub?.children?.map((c) => c.id)).toEqual([
      'edit.paste_smiles',
      'edit.paste_name',
      'edit.paste_inchi',
      'edit.paste_mol_cdxml',
      'edit.paste_sequence',
    ]);

    // Disabled when stack & selection are empty
    expect(editChildren.find((c) => c.id === 'edit.undo')?.disabled).toBe(true);
    expect(editChildren.find((c) => c.id === 'edit.cut')?.disabled).toBe(true);
    expect(editChildren.find((c) => c.id === 'edit.copy')?.disabled).toBe(true);

    // Dynamic Undo/Repeat title & selection enablement
    i18nManager.setLocale('en-US');
    doc.canUndo = true;
    doc.undoLabel = 'PasteContent';
    doc.canRepeat = true;
    doc.repeatLabel = 'Rotate';
    doc.selectedAtomIds.add(1);

    const treeActive = menuRegistry.getMenuTree();
    const editActive = treeActive.find((n) => n.id === 'Edit')?.children ?? [];
    const undoNode = editActive.find((c) => c.id === 'edit.undo');
    const repeatNode = editActive.find((c) => c.id === 'edit.repeat');
    const copyNode = editActive.find((c) => c.id === 'edit.copy');

    expect(undoNode?.disabled).toBe(false);
    expect(undoNode?.label).toBe('Undo Paste');
    expect(repeatNode?.disabled).toBe(false);
    expect(repeatNode?.label).toBe('Repeat Rotate');
    expect(copyNode?.disabled).toBe(false);
  });
});
