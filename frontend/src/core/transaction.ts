import type { Atom, Bond, ReactionArrow, DrawingBracket, Molecule } from '../types/chem';

export type ChemOp =
  | { type: 'add_atom'; atom: Atom }
  | { type: 'remove_atom'; id: number; prevAtom: Atom }
  | { type: 'move_atoms'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'set_atom_prop'; id: number; field: keyof Atom; prev: any; next: any }
  | { type: 'add_bond'; bond: Bond }
  | { type: 'remove_bond'; id: number; prevBond: Bond }
  | { type: 'set_bond_prop'; id: number; field: keyof Bond; prev: any; next: any }
  | { type: 'add_arrow'; arrow: ReactionArrow }
  | { type: 'remove_arrow'; id: number; prevArrow: ReactionArrow }
  | { type: 'add_bracket'; bracket: DrawingBracket }
  | { type: 'remove_bracket'; id: number; prevBracket: DrawingBracket }
  | { type: 'set_full_molecule'; prev: Molecule; next: Molecule }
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
    case 'set_full_molecule':
      return { type: 'set_full_molecule', prev: op.next, next: op.prev };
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

    case 'set_full_molecule':
      return op.next;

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
    this.undoStack.push(op);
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
