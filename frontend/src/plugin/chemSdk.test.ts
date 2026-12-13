import { describe, expect, it } from 'vitest';
import { createChemContext, type ChemStoreHost } from '@standalone_plugins/chemdraw-ai-copilot/src/engine/chemSdk';

describe('ChemSDK Rust transaction routing', () => {
  it('routes atom/bond edits through store transaction methods without mutating doc.molecule directly', () => {
    const calls: string[] = [];
    const host: ChemStoreHost = {
      activeDoc: {
        id: 'doc_1',
        molecule: {
          atoms: [{ id: 1, element: 'C', pos: [0, 0] }],
          bonds: [{ id: 10, source: 1, target: 2, bond_type: 'Single' }],
        },
        selectedAtomIds: new Set([1]),
        selectedBondIds: new Set([10]),
      },
      addAtom(element, pos, docId) {
        calls.push(`addAtom:${element}:${pos.join(',')}:${docId}`);
        return 2;
      },
      addBond(source, target, bondType, docId) {
        calls.push(`addBond:${source}-${target}:${bondType}:${docId}`);
        return 11;
      },
      updateAtom(id, patch, docId) {
        calls.push(`updateAtom:${id}:${JSON.stringify(patch)}:${docId}`);
      },
      updateBond(id, patch, docId) {
        calls.push(`updateBond:${id}:${JSON.stringify(patch)}:${docId}`);
      },
      deleteSelected(docId) {
        calls.push(`deleteSelected:${docId}`);
      },
      deleteEntities(entities, docId) {
        calls.push(`deleteEntities:${JSON.stringify(entities)}:${docId}`);
      },
    };

    const chem = createChemContext(host);
    const createdId = chem.addAtom({ element: 'o', pos: [12.34, 56.78], charge: -1 });
    expect(createdId).toBe(2);
    expect(host.activeDoc?.molecule?.atoms?.length).toBe(1);

    chem.updateBond(1, 2, { bond_type: 'Double' });
    chem.deleteSelection();

    expect(calls).toEqual([
      'addAtom:O:12.3,56.8:doc_1',
      'updateAtom:2:{"charge":-1}:doc_1',
      'updateBond:10:{"bond_type":"Double"}:doc_1',
      'deleteSelected:doc_1',
    ]);
  });
});
