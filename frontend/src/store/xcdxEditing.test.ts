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
      maxWidth: null,
      rotationDeg: null,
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
    expect(invokeMock).toHaveBeenCalledWith('doc_copy_selected', {
      docId,
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
    });

    invokeMock.mockClear();
    documentStore.setActiveDocument(docId);
    await documentStore.copyAs('inchi');
    expect(invokeMock).toHaveBeenCalledWith('doc_copy_as_format', {
      docId,
      format: 'inchi',
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
    });

    invokeMock.mockClear();
    await documentStore.repeatLastAction(docId);
    expect(invokeMock).toHaveBeenCalledWith('cmd_repeat', {
      docId,
      atomIds: [1, 2],
      bondIds: [10],
      graphicIds: [40, 20, 30],
      textIds: [50],
    });

    invokeMock.mockClear();
    await documentStore.pasteSpecial('mol_cdxml', [320, 240], docId);
    expect(invokeMock).toHaveBeenCalledWith('doc_paste_special', {
      docId,
      format: 'mol_cdxml',
      targetPos: [320, 240],
    });

    invokeMock.mockClear();
    await documentStore.clearCurrentCanvas(docId);
    expect(invokeMock).toHaveBeenCalledWith('doc_clear_document', { docId });
    expect(invokeMock).not.toHaveBeenCalledWith('doc_set_molecule', expect.anything());
  });

  it('syncs currentFont/currentColor on text selection and dispatches rich UpsertTextBox', async () => {
    const { documentStore } = await import('./documentStore');
    const docId = documentStore.createNewDocument('canvas');
    const doc = documentStore.getDocument(docId)!;

    doc.molecule = {
      atoms: [],
      bonds: [],
      texts: [
        {
          id: 50,
          pos: [120, 140],
          text: 'H2SO4',
          fontFamily: 'Times New Roman',
          fontSize: 16,
          bold: true,
          italic: false,
          color: '#dc2626',
          alignment: 'center',
          line_spacing: 24,
          max_width: 140,
          format: 'formula',
        },
      ],
    };

    invokeMock.mockClear();
    documentStore.setSelection([], [], [], [], [50], [], docId);
    expect(documentStore.currentFont.family).toBe('Times New Roman');
    expect(documentStore.currentFont.size).toBe(16);
    expect(documentStore.currentFont.bold).toBe(true);
    expect(documentStore.currentFont.alignment).toBe('center');
    expect(documentStore.currentFont.lineSpacing).toBe(1.5);
    expect(documentStore.currentColor).toBe('#dc2626');
    expect(invokeMock).not.toHaveBeenCalledWith('doc_apply_style_patch', expect.anything());

    await documentStore.upsertTextBox(
      {
        id: 50,
        pos: [120, 140],
        text: 'H2SO4',
        alignment: 'justify',
        maxWidth: 140,
        formulaMode: true,
        runs: [
          { text: 'H', is_bold: true, color: '#dc2626' },
          { text: '2', is_subscript: true },
          { text: 'SO' },
          { text: '4', is_subscript: true },
        ],
      },
      docId
    );
    expect(invokeMock).toHaveBeenCalledWith('cmd_dispatch', {
      docId,
      command: {
        cmd: 'UpsertTextBox',
        args: expect.objectContaining({
          id: 50,
          pos: [120, 140],
          text: 'H2SO4',
          justification: 'justify',
          max_width: 140,
          formula_mode: true,
          runs: expect.arrayContaining([
            expect.objectContaining({ text: 'H', bold: true, color: '#dc2626' }),
            expect.objectContaining({ text: '2', subscript: true }),
          ]),
        }),
      },
      txGroupId: null,
    });
  });

  it('formats range styles, edits, and chemical formula runs consistently', async () => {
    const {
      applyStyleToTextRange,
      formatChemicalFormulaRuns,
      syncRunsWithTextChange,
    } = await import('../utils/richTextRuns');

    const baseFont = {
      family: 'Arial',
      size: 12,
      bold: false,
      italic: false,
      underline: false,
      subscript: false,
      superscript: false,
      alignment: 'left' as const,
      lineSpacing: 1.2,
    };

    const runs = applyStyleToTextRange(
      [],
      'Ethanol',
      0,
      3,
      { bold: true },
      baseFont,
      '#0f172a',
      '#2563eb'
    );
    expect(runs).toHaveLength(2);
    expect(runs[0]).toMatchObject({ text: 'Eth', is_bold: true, color: '#2563eb' });
    expect(runs[1]).toMatchObject({ text: 'anol', is_bold: false });

    const edited = syncRunsWithTextChange(runs, 'Ethanol', 'Ethyl alcohol', baseFont, '#0f172a');
    expect(edited.map(r => r.text).join('')).toBe('Ethyl alcohol');
    expect(edited[0].is_bold).toBe(true);

    const formulaRuns = formatChemicalFormulaRuns('H2SO4 + Ca2+', baseFont, '#0f172a');
    expect(formulaRuns.find(r => r.text === '2' && r.is_subscript)).toBeTruthy();
    expect(formulaRuns.find(r => r.text === '4' && r.is_subscript)).toBeTruthy();
    expect(formulaRuns.find(r => r.text === '2+' && r.is_superscript)).toBeTruthy();
  });

  it('dispatches extended XCDX entity properties without legacy wasm setMolecule and switches PPT contextual sidebar titles', async () => {
    const { documentStore } = await import('./documentStore');
    const { executeWasmAction } = await import('../plugin/wasmDispatcher');
    const { resolveContextualInspectorTitle } = await import('./contextualInspectorTitle');
    const { workbenchLayoutStore } = await import('./workbenchLayoutStore');

    expect(workbenchLayoutStore.secondarySidebarVisible).toBe(true);

    const docId = documentStore.createNewDocument('canvas');
    const doc = documentStore.getDocument(docId)!;
    doc.molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [100, 100], charge: 0 },
        { id: 2, element: 'O', pos: [130, 100], charge: 0 },
      ],
      bonds: [{ id: 10, source: 1, target: 2, bond_type: 'Single' }],
      arrows: [{ id: 20, start_pos: [140, 100], end_pos: [220, 100], arrow_type: 'reaction' }],
      brackets: [{ id: 30, start_pos: [80, 80], end_pos: [120, 120], bracket_type: 'square' }],
      shapes: [{ id: 40, shape_type: 'rectangle', start_pos: [60, 60], end_pos: [240, 160] }],
      texts: [{ id: 50, pos: [180, 85], text: 'Pd/C' }],
    };

    const currentInspectorTitle = () =>
      resolveContextualInspectorTitle({
        atomCount: documentStore.selectedAtomIds.size,
        bondCount: documentStore.selectedBondIds.size,
        textCount: documentStore.selectedTextIds.size,
        arrowCount: documentStore.selectedArrowIds.size,
        bracketCount: documentStore.selectedBracketIds.size,
        shapeCount: documentStore.selectedShapeIds.size,
      });

    // Contextual right-sidebar title switches like Microsoft PowerPoint
    documentStore.clearSelection(docId);
    expect(currentInspectorTitle()).toBeTruthy();

    documentStore.setSelection([], [], [], [], [50], [], docId);
    const textTitle = currentInspectorTitle();
    documentStore.setSelection([1], [], [], [], [], [], docId);
    const structTitle = currentInspectorTitle();
    documentStore.setSelection([], [], [20], [], [], [], docId);
    const rxnTitle = currentInspectorTitle();
    documentStore.setSelection([1], [], [], [], [50], [], docId);
    const arrangeTitle = currentInspectorTitle();
    expect(new Set([textTitle, structTitle, rxnTitle, arrangeTitle]).size).toBe(4);

    // Extended atom/bond/bracket/arrow/shape properties dispatch native XcdxCommand
    invokeMock.mockClear();
    documentStore.updateAtom(1, { element: 'N', charge: 1, enhanced_stereo: 'OR', stereo_group: 1 }, docId);
    expect(invokeMock).toHaveBeenCalledWith('cmd_dispatch', {
      docId,
      command: {
        cmd: 'SetAtomExtendedProps',
        args: expect.objectContaining({
          atom_id: 1,
          element: 'N',
          charge: 1,
          enhanced_stereo: 'OR',
          stereo_group: 1,
        }),
      },
      txGroupId: null,
    });

    documentStore.updateBracket(30, { usage: 'Copolymer', subscript: 'm' }, docId);
    expect(invokeMock).toHaveBeenCalledWith('cmd_dispatch', {
      docId,
      command: {
        cmd: 'UpdateBracketProps',
        args: expect.objectContaining({ id: 30, usage: 'Copolymer', subscript: 'm' }),
      },
      txGroupId: null,
    });

    // Built-in menu actions run directly through XCDX without invoking legacy .wasm or doc_set_molecule
    invokeMock.mockClear();
    await executeWasmAction('struct.autonumber_reaction');
    expect(invokeMock).toHaveBeenCalledWith(
      'doc_apply_structure_action',
      expect.objectContaining({ action: 'autonumber_reaction' })
    );
    expect(invokeMock).not.toHaveBeenCalledWith('dispatch_wasm_plugin_command', expect.anything());
    expect(invokeMock).not.toHaveBeenCalledWith('doc_set_molecule', expect.anything());
  });
});
