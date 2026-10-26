import type { Atom, Bond, DrawingShape } from '../../types/chem';
import type { ToolContext, MarqueeBox } from './toolTypes';

export function handleEraserClick(
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);

  if (hitAtom) {
    ctx.store.setSelection([hitAtom.id], [], [], [], [], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitBond) {
    ctx.store.setSelection([], [hitBond.id], [], [], [], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitShape) {
    ctx.store.setSelection([], [], [], [], [], [hitShape.id], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  }
  ctx.requestRepaint();
}

export function handleSelectionDrag(
  dx: number,
  dy: number,
  ctx: ToolContext
): void {
  if (dx === 0 && dy === 0) return;
  const mol = ctx.store.getMolecule(ctx.targetDocId);

  const movedAtoms = mol.atoms.map((a: Atom) => {
    if (ctx.store.selectedAtomIds.has(a.id)) {
      return { ...a, pos: [a.pos[0] + dx, a.pos[1] + dy] as [number, number] };
    }
    return a;
  });

  const movedShapes = (mol.shapes || []).map((s: DrawingShape) => {
    if (ctx.store.selectedShapeIds.has(s.id)) {
      return {
        ...s,
        start_pos: [s.start_pos[0] + dx, s.start_pos[1] + dy] as [number, number],
        end_pos: [s.end_pos[0] + dx, s.end_pos[1] + dy] as [number, number],
      };
    }
    return s;
  });

  ctx.store.setMolecule(
    { ...mol, atoms: movedAtoms, shapes: movedShapes },
    false,
    ctx.targetDocId
  );
  ctx.requestRepaint();
}

export function finalizeMarqueeSelection(
  box: MarqueeBox,
  ctx: ToolContext
): void {
  const minX = Math.min(box.x1, box.x2);
  const maxX = Math.max(box.x1, box.x2);
  const minY = Math.min(box.y1, box.y2);
  const maxY = Math.max(box.y1, box.y2);

  const mol = ctx.store.getMolecule(ctx.targetDocId);
  const selectedAtoms = mol.atoms
    .filter((a: Atom) => a.pos[0] >= minX && a.pos[0] <= maxX && a.pos[1] >= minY && a.pos[1] <= maxY)
    .map((a: Atom) => a.id);

  const selectedBonds = mol.bonds
    .filter((b: Bond) => selectedAtoms.includes(b.source) && selectedAtoms.includes(b.target))
    .map((b: Bond) => b.id);

  ctx.store.setSelection(selectedAtoms, selectedBonds, [], [], [], [], ctx.targetDocId);
  ctx.requestRepaint();
}
