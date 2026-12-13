/**
 * ChemScript Host Bridge
 * Provides access to ChemDraw-RS Document Store and actions.
 */

interface HostMoleculeAtom {
  id: number;
  element: string;
  pos: [number, number];
}

interface HostMolecule {
  atoms: HostMoleculeAtom[];
  bonds: Array<{ id: number; source: number; target: number; bond_type: string }>;
}

interface HostStore {
  activeDoc?: { id: string; molecule?: HostMolecule } | null;
  undo?: (docId?: string) => Promise<void> | void;
  redo?: (docId?: string) => Promise<void> | void;
}

interface HostWindow extends Window {
  __CHEMDRAW_DOCUMENT_STORE__?: HostStore;
  __CHEMDRAW_SDK__?: { stampSmiles?: (smiles: string, pos?: [number, number], name?: string) => void };
  __CHEMDRAW_EXECUTE_ACTION__?: (commandId: string, args?: Record<string, unknown>) => Promise<unknown>;
  __CHEMDRAW_STAMP_SMILES__?: (smiles: string, pos?: [number, number], name?: string) => void;
}

export interface ChemdrawScriptHost {
  getActiveMolecule(): HostMolecule;
  getFormula(): string;
  getMolecularWeight(): number;
  stampSmiles(smiles: string, name?: string): void;
  cleanUp2D(): Promise<void>;
  undo(): void;
  redo(): void;
  notify(msg: string, type?: 'info' | 'success' | 'warning' | 'error'): void;
}

export function getChemScriptHost(): ChemdrawScriptHost {
  const hostWin = typeof window !== 'undefined' ? (window as HostWindow) : undefined;
  const store = hostWin?.__CHEMDRAW_DOCUMENT_STORE__ ?? null;
  const sdk = hostWin?.__CHEMDRAW_SDK__ ?? null;
  const exec = hostWin?.__CHEMDRAW_EXECUTE_ACTION__ ?? null;

  return {
    getActiveMolecule: () => {
      return store?.activeDoc?.molecule || { atoms: [], bonds: [] };
    },
    getFormula: () => {
      const mol = store?.activeDoc?.molecule;
      if (!mol || !mol.atoms || mol.atoms.length === 0) return 'N/A';
      const counts: Record<string, number> = {};
      mol.atoms.forEach((a) => {
        counts[a.element] = (counts[a.element] || 0) + 1;
      });
      const parts: string[] = [];
      if (counts['C']) parts.push(`C${counts['C'] > 1 ? counts['C'] : ''}`);
      if (counts['H']) parts.push(`H${counts['H'] > 1 ? counts['H'] : ''}`);
      Object.keys(counts).sort().forEach(k => {
        if (k !== 'C' && k !== 'H') parts.push(`${k}${counts[k] > 1 ? counts[k] : ''}`);
      });
      return parts.join('') || '未知';
    },
    getMolecularWeight: () => {
      const weights: Record<string, number> = {
        H: 1.008, C: 12.011, N: 14.007, O: 15.999, F: 18.998,
        P: 30.974, S: 32.06, Cl: 35.45, Br: 79.904, I: 126.90
      };
      const mol = store?.activeDoc?.molecule;
      if (!mol || !mol.atoms) return 0;
      let mw = 0;
      mol.atoms.forEach((a) => {
        mw += weights[a.element] || 12.0;
      });
      return Math.round(mw * 1000) / 1000;
    },
    stampSmiles: (smiles: string, name?: string) => {
      if (typeof hostWin?.__CHEMDRAW_STAMP_SMILES__ === 'function') {
        hostWin.__CHEMDRAW_STAMP_SMILES__(smiles, undefined, name);
      } else if (sdk?.stampSmiles) {
        sdk.stampSmiles(smiles, undefined, name);
      } else {
        window.dispatchEvent(
          new CustomEvent('chemdraw-notification', {
            detail: { message: `放置结构: ${name || smiles}`, type: 'info' }
          })
        );
      }
    },
    cleanUp2D: async () => {
      if (typeof exec === 'function') {
        await exec('struct.cleanup');
      } else {
        window.dispatchEvent(new CustomEvent('chemdraw-clean-up-2d'));
      }
    },
    undo: () => {
      if (store?.activeDoc) {
        store.undo?.(store.activeDoc.id);
      }
    },
    redo: () => {
      if (store?.activeDoc) {
        store.redo?.(store.activeDoc.id);
      }
    },
    notify: (msg: string, type = 'info') => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: msg, type }
        })
      );
    }
  };
}
