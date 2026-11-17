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
});
