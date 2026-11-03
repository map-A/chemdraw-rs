import type { Atom, Bond, DrawingShape, TextAnnotation } from '../../types/chem';
import type { ToolContext, MarqueeBox, LassoPolygon } from './toolTypes';

export function handleEraserClick(
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);
  const hitText = ctx.findTextNear(wx, wy);

  if (hitAtom) {
    ctx.store.setSelection([hitAtom.id], [], [], [], [], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitBond) {
    ctx.store.setSelection([], [hitBond.id], [], [], [], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitShape) {
    ctx.store.setSelection([], [], [], [], [], [hitShape.id], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitText) {
    ctx.store.setSelection([], [], [], [], [hitText.id], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  }
  ctx.requestRepaint();
}

/**
 * ChemDraw structure auto-expansion:
 * Finds the entire connected chemical component (all reachable atoms & bonds) starting from an atom or bond.
 */
export function getConnectedFragment(
  mol: { atoms: Atom[]; bonds: Bond[] },
  startAtomId?: number,
  startBondId?: number
): { atomIds: number[]; bondIds: number[] } {
  const adj = new Map<number, Set<number>>();
  const atomBonds = new Map<number, Set<number>>();

  for (const a of mol.atoms) {
    adj.set(a.id, new Set());
    atomBonds.set(a.id, new Set());
  }

  for (const b of mol.bonds) {
    if (!adj.has(b.source)) adj.set(b.source, new Set());
    if (!adj.has(b.target)) adj.set(b.target, new Set());
    if (!atomBonds.has(b.source)) atomBonds.set(b.source, new Set());
    if (!atomBonds.has(b.target)) atomBonds.set(b.target, new Set());

    adj.get(b.source)!.add(b.target);
    adj.get(b.target)!.add(b.source);
    atomBonds.get(b.source)!.add(b.id);
    atomBonds.get(b.target)!.add(b.id);
  }

  const visitedAtoms = new Set<number>();
  const visitedBonds = new Set<number>();
  const queue: number[] = [];

  if (startAtomId != null && adj.has(startAtomId)) {
    visitedAtoms.add(startAtomId);
    queue.push(startAtomId);
  } else if (startBondId != null) {
    const b = mol.bonds.find(x => x.id === startBondId);
    if (b) {
      visitedBonds.add(b.id);
      visitedAtoms.add(b.source);
      visitedAtoms.add(b.target);
      queue.push(b.source, b.target);
    }
  }

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const bSet = atomBonds.get(cur);
    if (bSet) {
      for (const bid of bSet) {
        visitedBonds.add(bid);
      }
    }

    const nbrs = adj.get(cur);
    if (nbrs) {
      for (const n of nbrs) {
        if (!visitedAtoms.has(n)) {
          visitedAtoms.add(n);
          queue.push(n);
        }
      }
    }
  }

  return {
    atomIds: Array.from(visitedAtoms),
    bondIds: Array.from(visitedBonds),
  };
}

export function handleSelectionDrag(
  dx: number,
  dy: number,
  ctx: ToolContext
): void {
  if (dx === 0 && dy === 0) return;
  const mol = ctx.store.getMolecule(ctx.targetDocId);

  // If bonds are selected, ensure their endpoint atoms also move
  const selectedAtoms = new Set(ctx.store.selectedAtomIds);
  for (const b of mol.bonds) {
    if (ctx.store.selectedBondIds.has(b.id)) {
      selectedAtoms.add(b.source);
      selectedAtoms.add(b.target);
    }
  }

  const movedAtoms = mol.atoms.map((a: Atom) => {
    if (selectedAtoms.has(a.id)) {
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

  const movedTexts = (mol.texts || []).map((t: TextAnnotation) => {
    if (ctx.store.selectedTextIds.has(t.id)) {
      return {
        ...t,
        pos: [t.pos[0] + dx, t.pos[1] + dy] as [number, number],
      };
    }
    return t;
  });

  ctx.store.setMolecule(
    { ...mol, atoms: movedAtoms, shapes: movedShapes, texts: movedTexts },
    false,
    ctx.targetDocId
  );
  ctx.requestRepaint();
}

export function finalizeMarqueeSelection(
  box: MarqueeBox,
  ctx: ToolContext,
  isShift = false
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

  const selectedTexts = (mol.texts || [])
    .filter((t: TextAnnotation) => t.pos[0] >= minX && t.pos[0] <= maxX && t.pos[1] >= minY && t.pos[1] <= maxY)
    .map((t: TextAnnotation) => t.id);

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...selectedAtoms]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...selectedBonds]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...selectedTexts]);
    ctx.store.setSelection(Array.from(combinedAtoms), Array.from(combinedBonds), [], [], Array.from(combinedTexts), [], ctx.targetDocId);
  } else {
    ctx.store.setSelection(selectedAtoms, selectedBonds, [], [], selectedTexts, [], ctx.targetDocId);
  }
  ctx.requestRepaint();
}

/**
 * Ray-casting algorithm to test if a 2D point is inside an arbitrary polygon.
 */
export function isPointInPolygon(point: [number, number], polygon: LassoPolygon): boolean {
  if (polygon.length < 3) return false;
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];

    const intersect = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 0.00001) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function finalizeLassoSelection(
  polygon: LassoPolygon,
  ctx: ToolContext,
  isShift = false
): void {
  if (polygon.length < 3) return;
  const mol = ctx.store.getMolecule(ctx.targetDocId);

  const selectedAtoms = mol.atoms
    .filter((a: Atom) => isPointInPolygon(a.pos, polygon))
    .map((a: Atom) => a.id);

  const selectedBonds = mol.bonds
    .filter((b: Bond) => selectedAtoms.includes(b.source) && selectedAtoms.includes(b.target))
    .map((b: Bond) => b.id);

  const selectedTexts = (mol.texts || [])
    .filter((t: TextAnnotation) => isPointInPolygon(t.pos, polygon))
    .map((t: TextAnnotation) => t.id);

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...selectedAtoms]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...selectedBonds]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...selectedTexts]);
    ctx.store.setSelection(Array.from(combinedAtoms), Array.from(combinedBonds), [], [], Array.from(combinedTexts), [], ctx.targetDocId);
  } else {
    ctx.store.setSelection(selectedAtoms, selectedBonds, [], [], selectedTexts, [], ctx.targetDocId);
  }
  ctx.requestRepaint();
}
