import { describe, expect, it } from 'vitest';
import { menuRegistry } from './menuRegistry';

describe('menuRegistry streamlined File menu', () => {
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
});
