import { describe, it, expect, beforeEach } from 'vitest';
import { documentStore } from '../documentStore';
import type { Molecule } from '../../types/chem';

describe('documentStore Authoritative Mirror Tests', () => {
  beforeEach(() => {
    // Reset state before each test
    documentStore.documents.clear();
  });

  it('should initialize new document with correct reactive structure', () => {
    const docId = documentStore.createNewDocument();
    const doc = documentStore.getDocument(docId);

    expect(doc).toBeDefined();
    expect(doc?.id).toBe(docId);
    expect(doc?.molecule.atoms).toHaveLength(0);
    expect(doc?.molecule.bonds).toHaveLength(0);
    expect(doc?.isDirty).toBe(false);
  });

  it('should update active document selection cleanly', () => {
    const docId = documentStore.createNewDocument();
    const doc = documentStore.getDocument(docId)!;

    const sampleMol: Molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [100, 100], charge: 0 },
        { id: 2, element: 'O', pos: [150, 100], charge: 0 },
      ],
      bonds: [{ id: 10, source: 1, target: 2, bond_type: 'Single' }],
    };

    doc.molecule = sampleMol;

    expect(doc.selectedAtomIds.size).toBe(0);

    // Select atom 1
    doc.selectedAtomIds.add(1);
    expect(doc.selectedAtomIds.has(1)).toBe(true);
    expect(doc.selectedAtomIds.has(2)).toBe(false);

    // Clear selection
    doc.selectedAtomIds.clear();
    expect(doc.selectedAtomIds.size).toBe(0);
  });

  it('should support creating multimodal tabs: canvas and markdown', () => {
    // 1. Create default canvas doc
    const canvasDocId = documentStore.createNewDocument('canvas');
    const canvasDoc = documentStore.getDocument(canvasDocId);
    expect(canvasDoc?.surfaceKind).toBe('canvas');
    expect(canvasDoc?.format).toBe('xcdx');
    expect(canvasDoc?.fileName.endsWith('.cdxml')).toBe(true);

    // 2. Create markdown notebook doc
    const mdDocId = documentStore.createNewDocument('markdown');
    const mdDoc = documentStore.getDocument(mdDocId);
    expect(mdDoc?.surfaceKind).toBe('markdown');
    expect(mdDoc?.format).toBe('markdown');
    expect(mdDoc?.fileName.endsWith('.md')).toBe(true);
    expect(mdDoc?.markdownContent).toContain('Suzuki-Miyaura');
    expect(mdDoc?.markdownMode).toBe('split');

    // 3. Mutate markdown content and mode
    documentStore.setMarkdownContent(mdDocId, '# My Updated Lab Note');
    expect(mdDoc?.markdownContent).toBe('# My Updated Lab Note');
    expect(mdDoc?.isDirty).toBe(true);

    documentStore.setMarkdownMode(mdDocId, 'preview');
    expect(mdDoc?.markdownMode).toBe('preview');
  });

  it('should open custom markdown documents via openMarkdownDocument', () => {
    const mdDocId = documentStore.openMarkdownDocument('Synthesis_Aspirin.md', '# Synthesis of Aspirin');
    const doc = documentStore.getDocument(mdDocId);
    expect(doc?.surfaceKind).toBe('markdown');
    expect(doc?.fileName).toBe('Synthesis_Aspirin.md');
    expect(doc?.markdownContent).toBe('# Synthesis of Aspirin');
  });

  it('should stamp molecule structure onto active document with center positioning', () => {
    const docId = documentStore.createNewDocument();
    const doc = documentStore.getDocument(docId)!;
    expect(doc.molecule.atoms).toHaveLength(0);

    const aspirinMol: Molecule = {
      atoms: [
        { id: 1, element: 'C', pos: [-50, -50], charge: 0 },
        { id: 2, element: 'C', pos: [50, 50], charge: 0 },
      ],
      bonds: [{ id: 1, source: 1, target: 2, bond_type: 'Single' }],
    };

    documentStore.stampMolecule(aspirinMol, [400, 300]);

    expect(doc.molecule.atoms).toHaveLength(2);
    expect(doc.molecule.bonds).toHaveLength(1);
    // Verified centered around [400, 300]
    expect(doc.molecule.atoms[0].pos).toEqual([350, 250]);
    expect(doc.molecule.atoms[1].pos).toEqual([450, 350]);
    expect(doc.isDirty).toBe(true);
  });

  it('should paste smiles fallback when backend offline', async () => {
    const docId = documentStore.createNewDocument();
    const doc = documentStore.getDocument(docId)!;
    expect(doc.molecule.atoms).toHaveLength(0);

    const ok = await documentStore.pasteSmiles('c1ccccc1');
    expect(ok).toBe(true);
    expect(doc.molecule.atoms).toHaveLength(6);
    expect(doc.molecule.bonds).toHaveLength(6);
  });

  it('should intercept canvas actions from python stdout and update canvas', async () => {
    const { interceptCanvasActions } = await import('../../api/modules/pythonRuntime');
    const docId = documentStore.createNewDocument();
    const doc = documentStore.getDocument(docId)!;
    expect(doc.molecule.atoms).toHaveLength(0);

    const stdout = `Normal python log
__CHEMDRAW_CANVAS_ACTION__:{"action":"stamp_molecule","molecule":{"atoms":[{"id":1,"element":"C","pos":[0,0],"charge":0}],"bonds":[]}}
Done calculation!`;

    const cleanStdout = await interceptCanvasActions(stdout);
    expect(cleanStdout).toContain('🎨 [Canvas Layout] Inserted molecule structure onto active canvas.');
    expect(cleanStdout).toContain('Normal python log');
    expect(cleanStdout).toContain('Done calculation!');
    expect(cleanStdout).not.toContain('__CHEMDRAW_CANVAS_ACTION__');
    expect(doc.molecule.atoms).toHaveLength(1);
    expect(doc.molecule.atoms[0].element).toBe('C');
  });
});
