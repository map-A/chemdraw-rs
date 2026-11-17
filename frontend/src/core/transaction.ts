import type {
  Atom,
  Bond,
  ReactionArrow,
  DrawingBracket,
  TextAnnotation,
  DrawingShape,
  ElementGroup,
  Molecule,
} from '../types/chem';

export type ChemOp =
  | { type: 'add_atom'; atom: Atom }
  | { type: 'remove_atom'; id: number; prevAtom: Atom; removedBonds?: Bond[] }
  | { type: 'move_atoms'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'set_atom_prop'; id: number; field: keyof Atom; prev: any; next: any }
  | { type: 'add_bond'; bond: Bond }
  | { type: 'remove_bond'; id: number; prevBond: Bond }
  | { type: 'set_bond_prop'; id: number; field: keyof Bond; prev: any; next: any }
  | { type: 'add_arrow'; arrow: ReactionArrow }
  | { type: 'remove_arrow'; id: number; prevArrow: ReactionArrow }
  | { type: 'add_bracket'; bracket: DrawingBracket }
  | { type: 'remove_bracket'; id: number; prevBracket: DrawingBracket }
  | { type: 'add_text'; text: TextAnnotation }
  | { type: 'remove_text'; id: number; prevText: TextAnnotation }
  | { type: 'move_texts'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'set_text_prop'; id: number; field: keyof TextAnnotation; prev: any; next: any }
  | { type: 'add_shape'; shape: DrawingShape }
  | { type: 'remove_shape'; id: number; prevShape: DrawingShape }
  | { type: 'move_shapes'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'set_shape_prop'; id: number; field: keyof DrawingShape; prev: any; next: any }
  | { type: 'add_group'; group: ElementGroup }
  | { type: 'remove_group'; id: number; prevGroup: ElementGroup }
  | { type: 'set_full_molecule'; prev: Molecule; next: Molecule }
  | {
      type: 'rotate_atoms_3d';
      deltas: Array<{ id: number; prevPos3d: [number, number, number]; nextPos3d: [number, number, number] }>;
    }
  | {
      type: 'set_perspective';
      atomIds: number[];
      bondIds: number[];
      prevShow: boolean;
      nextShow: boolean;
    }
  | {
      type: 'flatten_atoms';
      atoms: Array<{ id: number; prevPos3d: [number, number, number]; nextPos2d: [number, number] }>;
    }
  | { type: 'batch'; ops: ChemOp[] };

/**
 * Computes the exact mathematical inverse of a ChemOp.
 * Applying an operation followed by its inverse results in the exact identity state.
 */
export function invertOp(op: ChemOp): ChemOp {
  switch (op.type) {
    case 'add_atom':
      return { type: 'remove_atom', id: op.atom.id, prevAtom: op.atom };
    case 'remove_atom':
      if (op.removedBonds && op.removedBonds.length > 0) {
        return {
          type: 'batch',
          ops: [
            { type: 'add_atom', atom: op.prevAtom },
            ...op.removedBonds.map((bond: Bond) => ({ type: 'add_bond' as const, bond })),
          ],
        };
      }
      return { type: 'add_atom', atom: op.prevAtom };
    case 'move_atoms':
      return {
        type: 'move_atoms',
        deltas: op.deltas.map(d => ({ id: d.id, dx: -d.dx, dy: -d.dy })),
      };
    case 'set_atom_prop':
      return { type: 'set_atom_prop', id: op.id, field: op.field, prev: op.next, next: op.prev };
    case 'add_bond':
      return { type: 'remove_bond', id: op.bond.id, prevBond: op.bond };
    case 'remove_bond':
      return { type: 'add_bond', bond: op.prevBond };
    case 'set_bond_prop':
      return { type: 'set_bond_prop', id: op.id, field: op.field, prev: op.next, next: op.prev };
    case 'add_arrow':
      return { type: 'remove_arrow', id: op.arrow.id, prevArrow: op.arrow };
    case 'remove_arrow':
      return { type: 'add_arrow', arrow: op.prevArrow };
    case 'add_bracket':
      return { type: 'remove_bracket', id: op.bracket.id, prevBracket: op.bracket };
    case 'remove_bracket':
      return { type: 'add_bracket', bracket: op.prevBracket };
    case 'add_text':
      return { type: 'remove_text', id: op.text.id, prevText: op.text };
    case 'remove_text':
      return { type: 'add_text', text: op.prevText };
    case 'move_texts':
      return {
        type: 'move_texts',
        deltas: op.deltas.map(d => ({ id: d.id, dx: -d.dx, dy: -d.dy })),
      };
    case 'set_text_prop':
      return { type: 'set_text_prop', id: op.id, field: op.field, prev: op.next, next: op.prev };
    case 'add_shape':
      return { type: 'remove_shape', id: op.shape.id, prevShape: op.shape };
    case 'remove_shape':
      return { type: 'add_shape', shape: op.prevShape };
    case 'move_shapes':
      return {
        type: 'move_shapes',
        deltas: op.deltas.map(d => ({ id: d.id, dx: -d.dx, dy: -d.dy })),
      };
    case 'set_shape_prop':
      return { type: 'set_shape_prop', id: op.id, field: op.field, prev: op.next, next: op.prev };
    case 'add_group':
      return { type: 'remove_group', id: op.group.id, prevGroup: op.group };
    case 'remove_group':
      return { type: 'add_group', group: op.prevGroup };
    case 'set_full_molecule':
      return { type: 'set_full_molecule', prev: op.next, next: op.prev };
    case 'rotate_atoms_3d':
      return {
        type: 'rotate_atoms_3d',
        deltas: op.deltas.map(d => ({ id: d.id, prevPos3d: d.nextPos3d, nextPos3d: d.prevPos3d })),
      };
    case 'set_perspective':
      return {
        type: 'set_perspective',
        atomIds: op.atomIds,
        bondIds: op.bondIds,
        prevShow: op.nextShow,
        nextShow: op.prevShow,
      };
    case 'flatten_atoms':
      return {
        type: 'rotate_atoms_3d',
        deltas: op.atoms.map(a => ({
          id: a.id,
          prevPos3d: [a.nextPos2d[0], a.nextPos2d[1], 0],
          nextPos3d: a.prevPos3d,
        })),
      };
    case 'batch':
      return {
        type: 'batch',
        ops: [...op.ops].reverse().map(invertOp),
      };
  }
}

/**
 * Applies a ChemOp to a Molecule, producing a new Molecule reference without full deep cloning.
 */
export function applyOp(mol: Molecule, op: ChemOp): Molecule {
  switch (op.type) {
    case 'add_atom':
      return {
        ...mol,
        atoms: [...mol.atoms.filter(a => a.id !== op.atom.id), op.atom],
      };

    case 'remove_atom':
      return {
        ...mol,
        atoms: mol.atoms.filter(a => a.id !== op.id),
        // Cascading remove connected bonds
        bonds: mol.bonds.filter(b => b.source !== op.id && b.target !== op.id),
      };

    case 'move_atoms': {
      const deltaMap = new Map<number, { dx: number; dy: number }>();
      for (const d of op.deltas) {
        deltaMap.set(d.id, { dx: d.dx, dy: d.dy });
      }
      return {
        ...mol,
        atoms: mol.atoms.map(a => {
          const d = deltaMap.get(a.id);
          if (d) {
            return { ...a, pos: [a.pos[0] + d.dx, a.pos[1] + d.dy] as [number, number] };
          }
          return a;
        }),
      };
    }

    case 'set_atom_prop':
      return {
        ...mol,
        atoms: mol.atoms.map(a => (a.id === op.id ? { ...a, [op.field]: op.next } : a)),
      };

    case 'add_bond':
      return {
        ...mol,
        bonds: [...mol.bonds.filter(b => b.id !== op.bond.id), op.bond],
      };

    case 'remove_bond':
      return {
        ...mol,
        bonds: mol.bonds.filter(b => b.id !== op.id),
      };

    case 'set_bond_prop':
      return {
        ...mol,
        bonds: mol.bonds.map(b => (b.id === op.id ? { ...b, [op.field]: op.next } : b)),
      };

    case 'add_arrow':
      return {
        ...mol,
        arrows: [...(mol.arrows || []).filter(a => a.id !== op.arrow.id), op.arrow],
      };

    case 'remove_arrow':
      return {
        ...mol,
        arrows: (mol.arrows || []).filter(a => a.id !== op.id),
      };

    case 'add_bracket':
      return {
        ...mol,
        brackets: [...(mol.brackets || []).filter(b => b.id !== op.bracket.id), op.bracket],
      };

    case 'remove_bracket':
      return {
        ...mol,
        brackets: (mol.brackets || []).filter(b => b.id !== op.id),
      };

    case 'add_text':
      return {
        ...mol,
        texts: [...(mol.texts || []).filter(t => t.id !== op.text.id), op.text],
      };

    case 'remove_text':
      return {
        ...mol,
        texts: (mol.texts || []).filter(t => t.id !== op.id),
      };

    case 'move_texts': {
      const deltaMap = new Map<number, { dx: number; dy: number }>();
      for (const d of op.deltas) {
        deltaMap.set(d.id, { dx: d.dx, dy: d.dy });
      }
      return {
        ...mol,
        texts: (mol.texts || []).map(t => {
          const d = deltaMap.get(t.id);
          if (d) {
            return { ...t, pos: [t.pos[0] + d.dx, t.pos[1] + d.dy] as [number, number] };
          }
          return t;
        }),
      };
    }

    case 'set_text_prop':
      return {
        ...mol,
        texts: (mol.texts || []).map(t => (t.id === op.id ? { ...t, [op.field]: op.next } : t)),
      };

    case 'add_shape':
      return {
        ...mol,
        shapes: [...(mol.shapes || []).filter(s => s.id !== op.shape.id), op.shape],
      };

    case 'remove_shape':
      return {
        ...mol,
        shapes: (mol.shapes || []).filter(s => s.id !== op.id),
      };

    case 'move_shapes': {
      const deltaMap = new Map<number, { dx: number; dy: number }>();
      for (const d of op.deltas) {
        deltaMap.set(d.id, { dx: d.dx, dy: d.dy });
      }
      return {
        ...mol,
        shapes: (mol.shapes || []).map(s => {
          const d = deltaMap.get(s.id);
          if (d) {
            return {
              ...s,
              start_pos: [s.start_pos[0] + d.dx, s.start_pos[1] + d.dy] as [number, number],
              end_pos: [s.end_pos[0] + d.dx, s.end_pos[1] + d.dy] as [number, number],
            };
          }
          return s;
        }),
      };
    }

    case 'set_shape_prop':
      return {
        ...mol,
        shapes: (mol.shapes || []).map(s => (s.id === op.id ? { ...s, [op.field]: op.next } : s)),
      };

    case 'add_group':
      return {
        ...mol,
        groups: [...(mol.groups || []).filter(g => g.id !== op.group.id), op.group],
      };

    case 'remove_group':
      return {
        ...mol,
        groups: (mol.groups || []).filter(g => g.id !== op.id),
      };

    case 'set_full_molecule':
      return structuredClone(op.next);

    case 'rotate_atoms_3d': {
      const deltaMap = new Map<number, [number, number, number]>();
      for (const d of op.deltas) {
        deltaMap.set(d.id, d.nextPos3d);
      }
      return {
        ...mol,
        atoms: mol.atoms.map(a => {
          const next = deltaMap.get(a.id);
          if (next) {
            return {
              ...a,
              pos: [next[0], next[1]],
              pos_z: next[2],
              showPerspective: true,
            };
          }
          return a;
        }),
      };
    }

    case 'set_perspective': {
      const atomSet = new Set(op.atomIds);
      const bondSet = new Set(op.bondIds);
      return {
        ...mol,
        atoms: mol.atoms.map(a => (atomSet.has(a.id) ? { ...a, showPerspective: op.nextShow } : a)),
        bonds: mol.bonds.map(b => (bondSet.has(b.id) ? { ...b, showPerspective: op.nextShow } : b)),
      };
    }

    case 'flatten_atoms': {
      const posMap = new Map<number, [number, number]>();
      for (const a of op.atoms) {
        posMap.set(a.id, a.nextPos2d);
      }
      return {
        ...mol,
        atoms: mol.atoms.map(a => {
          const next2d = posMap.get(a.id);
          if (next2d) {
            return {
              ...a,
              pos: next2d,
              pos_z: null,
            };
          }
          return a;
        }),
      };
    }

    case 'batch': {
      let current = mol;
      for (const subOp of op.ops) {
        current = applyOp(current, subOp);
      }
      return current;
    }
  }
}

const MAX_HISTORY_STEPS = 2000;

/**
 * High-performance transaction history manager for professional CAD operations.
 * Stores invertible delta operations instead of JSON strings.
 */
export class TransactionHistory {
  private undoStack: ChemOp[] = [];
  private redoStack: ChemOp[] = [];

  public get canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  public get canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  public get undoCount(): number {
    return this.undoStack.length;
  }

  public get redoCount(): number {
    return this.redoStack.length;
  }

  public push(op: ChemOp): void {
    this.undoStack.push(structuredClone(op));
    if (this.undoStack.length > MAX_HISTORY_STEPS) {
      this.undoStack.shift();
    }
    this.redoStack = [];
  }

  public undo(currentMol: Molecule): Molecule | null {
    const op = this.undoStack.pop();
    if (!op) return null;
    const inv = invertOp(op);
    this.redoStack.push(op);
    return applyOp(currentMol, inv);
  }

  public redo(currentMol: Molecule): Molecule | null {
    const op = this.redoStack.pop();
    if (!op) return null;
    this.undoStack.push(op);
    return applyOp(currentMol, op);
  }

  public clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }
}
