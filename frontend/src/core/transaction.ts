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

/**
 * Pure declarative operation contract mirrored to Rust `TransactionOp` via `docApplyOp` / `docBatchOps`.
 * All state mutations and inverse calculations are executed authoritatively in the Rust backend.
 */
export type ChemOp =
  | { type: 'add_atom'; atom: Atom }
  | { type: 'remove_atom'; id: number; prevAtom: Atom; removedBonds?: Bond[] }
  | { type: 'move_atoms'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'update_atom'; prev: Atom; next: Atom }
  | { type: 'add_bond'; bond: Bond }
  | { type: 'remove_bond'; id: number; prevBond: Bond }
  | { type: 'update_bond'; prev: Bond; next: Bond }
  | { type: 'add_arrow'; arrow: ReactionArrow }
  | { type: 'remove_arrow'; id: number; prevArrow: ReactionArrow }
  | { type: 'update_arrow'; prev: ReactionArrow; next: ReactionArrow }
  | { type: 'add_bracket'; bracket: DrawingBracket }
  | { type: 'remove_bracket'; id: number; prevBracket: DrawingBracket }
  | { type: 'update_bracket'; prev: DrawingBracket; next: DrawingBracket }
  | { type: 'add_text'; text: TextAnnotation }
  | { type: 'remove_text'; id: number; prevText: TextAnnotation }
  | { type: 'move_texts'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'update_text'; prev: TextAnnotation; next: TextAnnotation }
  | { type: 'add_shape'; shape: DrawingShape }
  | { type: 'remove_shape'; id: number; prevShape: DrawingShape }
  | { type: 'move_shapes'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'update_shape'; prev: DrawingShape; next: DrawingShape }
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
