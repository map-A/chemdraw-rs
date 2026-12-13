import { beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();

vi.mock('@tauri-apps/api/core', () => ({
  invoke: invokeMock,
}));

vi.mock('../api/modules/common', () => ({
  isTauri: true,
}));

describe('XCDX editing command dispatch in documentStore', () => {
  beforeEach(() => {
    invokeMock.mockReset();
    invokeMock.mockResolvedValue(null);
  });

  it('dispatches native XcdxCommand IPCs for mixed selection layout, style, and clipboard', async () => {
    const { documentStore } = await import('./documentStore');
    const docId = documentStore.createNewDocument('canvas');
    const doc = documentStore.getDocument(docId)!;

    doc.molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [100, 100], charge: 0 },
        { id: 2, element: 'N', pos: [140, 100], charge: 0 },
      ],
      bonds: [{ id: 10, source: 1, target: 2, bond_type: 'Single' }],
      arrows: [{ id: 20, start_pos: [160, 100], end_pos: [220, 100], arrow_type: 'reaction' }],
      brackets: [
        { id: 30, start_pos: [90, 80], end_pos: [150, 120], bracket_type: 'square', subscript: 'n' },
      ],
      shapes: [
        { id: 40, shape_type: 'rectangle', start_pos: [80, 70], end_pos: [240, 140] },
      ],
      texts: [{ id: 50, pos: [190, 90], text: 'cat.' }],
    };
    doc.selectedAtomIds = new Set([1, 2]);
    doc.selectedBondIds = new Set([10]);
    doc.selectedArrowIds = new Set([20]);
    doc.selectedBracketIds = new Set([30]);
    doc.selectedShapeIds = new Set([40]);
    doc.selectedTextIds = new Set([50]);

    await documentStore.alignSelected('center_y');
    expect(invokeMock).toHaveBeenCalledWith('cmd_dispatch', {
      docId,
      command: {
        cmd: 'AlignEntities',
        args: {
          mode: 'center_y',
          atom_ids: [1, 2],
          graphic_ids: [40, 20, 30],
          text_ids: [50],
        },
      },
      txGroupId: null,
    });

    invokeMock.mockClear();
    await documentStore.flipSelected(true);
    expect(invokeMock).toHaveBeenCalledWith('doc_transform_selection', {
      docId,
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
      angleRad: 0,
      scale: 1,
      txGroupId: null,
      flipX: true,
      flipY: false,
    });

    invokeMock.mockClear();
    await documentStore.centerSelectedOnPage();
    expect(invokeMock).toHaveBeenCalledWith('doc_center_on_page', {
      docId,
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
    });

    invokeMock.mockClear();
    documentStore.bringToFront(docId);
    await Promise.resolve();
    expect(invokeMock).toHaveBeenCalledWith('doc_reorder_shapes', {
      docId,
      shapeIds: [40, 20, 30, 50],
      toFront: true,
    });

    invokeMock.mockClear();
    await documentStore.addFrame('round_rect');
    expect(invokeMock).toHaveBeenCalledWith('doc_add_frame', {
      docId,
      frameType: 'round_rect',
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
      color: documentStore.currentColor,
    });

    invokeMock.mockClear();
    documentStore.applyFillColor('#cffafe');
    await Promise.resolve();
    expect(invokeMock).toHaveBeenCalledWith('doc_apply_style_patch', {
      docId,
      atomIds: [],
      bondIds: [],
      shapeIds: [40, 20, 30],
      textIds: [],
      color: null,
      fillColor: '#cffafe',
      fontFamily: null,
      fontSize: null,
      bold: null,
      italic: null,
      underline: null,
      subscript: null,
      superscript: null,
      alignment: null,
      lineHeightPt: null,
      strokeStyle: null,
      arrowheadEnd: null,
      fillStyle: null,
      lineWidth: null,
    });

    invokeMock.mockClear();
    documentStore.setCurveSettings({ strokeStyle: 'dashed', arrowheadEnd: 'half_left' });
    await Promise.resolve();
    expect(invokeMock).toHaveBeenCalledWith(
      'doc_apply_style_patch',
      expect.objectContaining({
        docId,
        shapeIds: [20, 40],
        strokeStyle: 'dashed',
        arrowheadEnd: 'half_left',
      })
    );

    invokeMock.mockClear();
    await documentStore.copy(docId);
    expect(invokeMock).toHaveBeenCalledWith('doc_export_selection_clipboard', {
      docId,
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
    });

    invokeMock.mockClear();
    await documentStore.clearCurrentCanvas(docId);
    expect(invokeMock).toHaveBeenCalledWith('doc_clear_document', { docId });
    expect(invokeMock).not.toHaveBeenCalledWith('doc_set_molecule', expect.anything());
  });
});
