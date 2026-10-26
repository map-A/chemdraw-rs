/**
 * ChemSDK: Standard execution context injected into AI scripts as `chem`.
 */

export interface AtomAST {
  id: number;
  element: string;
  pos: [number, number];
  charge?: number;
  isotope?: number;
  explicit_hydrogens?: number | null;
  custom_label?: string;
  color?: string;
}

export interface BondAST {
  id: number;
  source: number;
  target: number;
  bond_type: string;
  stereo?: string;
  color?: string;
}

export interface ChemMath {
  centroid(atoms: AtomAST[]): [number, number];
  boundingBox(atoms: AtomAST[]): {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
    width: number;
    height: number;
    center: [number, number];
  };
  rotatePoint(p: [number, number], center: [number, number], angleDeg: number): [number, number];
  scalePoint(p: [number, number], center: [number, number], factor: number): [number, number];
  translatePoint(p: [number, number], offset: [number, number]): [number, number];
  distance(p1: [number, number], p2: [number, number]): number;
}

export interface ChemCommands {
  cleanUp2D(): Promise<void>;
  undo(): void;
  redo(): void;
  selectAll(): void;
  clearSelection(): void;
}

export interface ChemContext {
  doc: any;
  selection: {
    hasSelection: boolean;
    selectedAtomIds: number[];
    selectedBondIds: number[];
  };
  getSelectedAtoms(): AtomAST[];
  getSelectedBonds(): BondAST[];
  updateAtom(id: number, patch: Partial<AtomAST>): void;
  updateAtoms(ids: number[], updater: (atom: AtomAST) => Partial<AtomAST>): void;
  addAtom(atom: { element: string; pos: [number, number]; charge?: number }): number;
  addBond(bond: { source: number; target: number; bond_type?: string }): number;
  updateBond(source: number, target: number, patch: Partial<BondAST>): void;
  deleteSelection(): void;
  deleteAtom(id: number): void;
  deleteBond(id: number): void;
  insertMolecule(smiles: string, pos?: [number, number], label?: string): Promise<void>;
  math: ChemMath;
  commands: ChemCommands;
  notify(message: string, type?: 'success' | 'info' | 'warning' | 'error'): void;
}

export function createChemContext(store: any): ChemContext {
  const doc = store.activeDoc;
  if (!doc) {
    throw new Error('当前画卷无活跃文档 (No Active Document)');
  }

  const selectedIds: Set<number> = doc.selectedAtomIds || new Set();
  const selectedBondIds: Set<number> = doc.selectedBondIds || new Set();
  const hasSelection = selectedIds.size > 0;

  const math: ChemMath = {
    centroid(atoms: AtomAST[]): [number, number] {
      if (atoms.length === 0) return [0, 0];
      const sumX = atoms.reduce((acc, a) => acc + a.pos[0], 0);
      const sumY = atoms.reduce((acc, a) => acc + a.pos[1], 0);
      return [
        Math.round((sumX / atoms.length) * 10) / 10,
        Math.round((sumY / atoms.length) * 10) / 10,
      ];
    },

    boundingBox(atoms: AtomAST[]) {
      if (atoms.length === 0) {
        return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, center: [0, 0] as [number, number] };
      }
      const xs = atoms.map(a => a.pos[0]);
      const ys = atoms.map(a => a.pos[1]);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      return {
        minX,
        minY,
        maxX,
        maxY,
        width: Math.round((maxX - minX) * 10) / 10,
        height: Math.round((maxY - minY) * 10) / 10,
        center: [
          Math.round(((minX + maxX) / 2) * 10) / 10,
          Math.round(((minY + maxY) / 2) * 10) / 10,
        ] as [number, number],
      };
    },

    rotatePoint(p: [number, number], center: [number, number], angleDeg: number): [number, number] {
      const rad = (angleDeg * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);
      const dx = p[0] - center[0];
      const dy = p[1] - center[1];
      return [
        Math.round((center[0] + dx * cosA - dy * sinA) * 10) / 10,
        Math.round((center[1] + dx * sinA + dy * cosA) * 10) / 10,
      ];
    },

    scalePoint(p: [number, number], center: [number, number], factor: number): [number, number] {
      const dx = p[0] - center[0];
      const dy = p[1] - center[1];
      return [
        Math.round((center[0] + dx * factor) * 10) / 10,
        Math.round((center[1] + dy * factor) * 10) / 10,
      ];
    },

    translatePoint(p: [number, number], offset: [number, number]): [number, number] {
      return [
        Math.round((p[0] + offset[0]) * 10) / 10,
        Math.round((p[1] + offset[1]) * 10) / 10,
      ];
    },

    distance(p1: [number, number], p2: [number, number]): number {
      const dx = p1[0] - p2[0];
      const dy = p1[1] - p2[1];
      return Math.round(Math.sqrt(dx * dx + dy * dy) * 10) / 10;
    },
  };

  const commands: ChemCommands = {
    async cleanUp2D() {
      const exec = (window as any).__CHEMDRAW_EXECUTE_ACTION__;
      if (typeof exec === 'function') {
        await exec('struct.cleanup');
      } else {
        const { cleanUpStructure } = await import('@plugins/structure/ui');
        await cleanUpStructure();
      }
    },
    undo() {
      store.undo?.(doc.id);
    },
    redo() {
      store.redo?.(doc.id);
    },
    selectAll() {
      store.selectAll?.();
    },
    clearSelection() {
      doc.selectedAtomIds?.clear();
      doc.selectedBondIds?.clear();
      store.notify?.();
    },
  };

  return {
    doc,
    selection: {
      hasSelection,
      selectedAtomIds: Array.from(selectedIds),
      selectedBondIds: Array.from(selectedBondIds),
    },

    getSelectedAtoms(): AtomAST[] {
      const atoms = doc.molecule?.atoms || [];
      if (hasSelection) {
        return atoms.filter((a: any) => selectedIds.has(a.id));
      }
      return atoms;
    },

    getSelectedBonds(): BondAST[] {
      const bonds = doc.molecule?.bonds || [];
      if (hasSelection) {
        return bonds.filter((b: any) => selectedIds.has(b.source) && selectedIds.has(b.target));
      }
      return bonds;
    },

    updateAtom(id: number, patch: Partial<AtomAST>) {
      store.updateAtom(id, patch);
    },

    updateAtoms(ids: number[], updater: (atom: AtomAST) => Partial<AtomAST>) {
      ids.forEach((id) => {
        const atom = doc.molecule?.atoms?.find((a: any) => a.id === id);
        if (atom) {
          const patch = updater(atom);
          store.updateAtom(id, patch);
        }
      });
    },

    addAtom(atomData: { element: string; pos: [number, number]; charge?: number }): number {
      const atoms = doc.molecule?.atoms || [];
      const newId = atoms.reduce((max: number, a: any) => Math.max(max, a.id), 0) + 1;
      const newAtom: AtomAST = {
        id: newId,
        element: atomData.element.toUpperCase(),
        pos: [Math.round(atomData.pos[0] * 10) / 10, Math.round(atomData.pos[1] * 10) / 10],
        charge: atomData.charge ?? 0,
      };
      doc.molecule.atoms.push(newAtom);
      doc.isDirty = true;
      store.notify?.();
      return newId;
    },

    addBond(bondData: { source: number; target: number; bond_type?: string }): number {
      const bonds = doc.molecule?.bonds || [];
      const newId = bonds.reduce((max: number, b: any) => Math.max(max, b.id), 0) + 1;
      const newBond: BondAST = {
        id: newId,
        source: bondData.source,
        target: bondData.target,
        bond_type: bondData.bond_type || 'Single',
      };
      doc.molecule.bonds.push(newBond);
      doc.isDirty = true;
      store.notify?.();
      return newId;
    },

    updateBond(source: number, target: number, patch: Partial<BondAST>) {
      const bond = doc.molecule?.bonds?.find(
        (b: any) => (b.source === source && b.target === target) || (b.source === target && b.target === source)
      );
      if (bond) {
        Object.assign(bond, patch);
        doc.isDirty = true;
        store.notify?.();
      }
    },

    deleteSelection() {
      if (!hasSelection) return;
      const remainingAtoms = doc.molecule.atoms.filter((a: any) => !selectedIds.has(a.id));
      const remainingBonds = doc.molecule.bonds.filter(
        (b: any) => !selectedIds.has(b.source) && !selectedIds.has(b.target)
      );
      store.setMolecule({ ...doc.molecule, atoms: remainingAtoms, bonds: remainingBonds }, true, doc.id);
      doc.selectedAtomIds.clear();
      doc.selectedBondIds.clear();
    },

    deleteAtom(id: number) {
      const remainingAtoms = doc.molecule.atoms.filter((a: any) => a.id !== id);
      const remainingBonds = doc.molecule.bonds.filter((b: any) => b.source !== id && b.target !== id);
      store.setMolecule({ ...doc.molecule, atoms: remainingAtoms, bonds: remainingBonds }, true, doc.id);
    },

    deleteBond(id: number) {
      const remainingBonds = doc.molecule.bonds.filter((b: any) => b.id !== id);
      store.setMolecule({ ...doc.molecule, bonds: remainingBonds }, true, doc.id);
    },

    async insertMolecule(smiles: string, pos?: [number, number], label?: string): Promise<void> {
      const stampFn = (window as any).__CHEMDRAW_STAMP_SMILES__;
      if (typeof stampFn === 'function') {
        await stampFn(smiles, pos, label);
      } else {
        const { stampSmiles } = await import('@plugins/structure/ui');
        await stampSmiles(smiles, pos, label);
      }
    },

    math,
    commands,

    notify(message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', { detail: { message, type } })
      );
    },
  };
}
