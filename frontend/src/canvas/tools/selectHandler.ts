import type { Atom, Bond, DrawingShape, TextAnnotation, ReactionArrow, DrawingBracket } from '../../types/chem';
import type { ToolContext, MarqueeBox, LassoPolygon } from './toolTypes';
import { isTauri } from '../../api/modules/common';

export function handleEraserClick(
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);
  const hitText = ctx.findTextNear(wx, wy);
  const hitArrow = ctx.findArrowNear ? ctx.findArrowNear(wx, wy) : null;
  const hitBracket = ctx.findBracketNear ? ctx.findBracketNear(wx, wy) : null;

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
  } else if (hitArrow) {
    ctx.store.setSelection([], [], [hitArrow.id], [], [], [], ctx.targetDocId);
    ctx.store.deleteSelected(ctx.targetDocId);
  } else if (hitBracket) {
    ctx.store.setSelection([], [], [], [hitBracket.id], [], [], ctx.targetDocId);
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
      const movedBBox = t.boundingBox
        ? ([t.boundingBox[0] + dx, t.boundingBox[1] + dy, t.boundingBox[2] + dx, t.boundingBox[3] + dy] as [number, number, number, number])
        : undefined;
      return {
        ...t,
        pos: [t.pos[0] + dx, t.pos[1] + dy] as [number, number],
        boundingBox: movedBBox,
      };
    }
    return t;
  });

  const movedArrows = (mol.arrows || []).map((arr: ReactionArrow) => {
    if (ctx.store.selectedArrowIds.has(arr.id)) {
      return {
        ...arr,
        start_pos: [arr.start_pos[0] + dx, arr.start_pos[1] + dy] as [number, number],
        end_pos: [arr.end_pos[0] + dx, arr.end_pos[1] + dy] as [number, number],
      };
    }
    return arr;
  });

  const movedBrackets = (mol.brackets || []).map((b: DrawingBracket) => {
    if (ctx.store.selectedBracketIds.has(b.id)) {
      return {
        ...b,
        start_pos: [b.start_pos[0] + dx, b.start_pos[1] + dy] as [number, number],
        end_pos: [b.end_pos[0] + dx, b.end_pos[1] + dy] as [number, number],
      };
    }
    return b;
  });

  const updatedMol = {
    ...mol,
    atoms: movedAtoms,
    shapes: movedShapes,
    texts: movedTexts,
    arrows: movedArrows,
    brackets: movedBrackets,
  };
  type StoreWithTransient = typeof ctx.store & {
    setTransientMolecule?: (m: typeof updatedMol, docId?: string) => void;
  };
  const storeWithTransient = ctx.store as StoreWithTransient;
  if (typeof storeWithTransient.setTransientMolecule === 'function') {
    storeWithTransient.setTransientMolecule(updatedMol, ctx.targetDocId);
  } else {
    ctx.store.setMolecule(updatedMol, false, ctx.targetDocId);
  }
  ctx.requestRepaint();
}

export function applySelectionResult(
  result: { atom_ids: number[]; bond_ids: number[]; graphic_ids: number[]; text_ids: number[] },
  ctx: ToolContext,
  isShift: boolean
): void {
  const mol = ctx.store.getMolecule(ctx.targetDocId);
  const molShapeIds = new Set((mol.shapes || []).map(s => s.id));
  const molArrowIds = new Set((mol.arrows || []).map(a => a.id));
  const molBracketIds = new Set((mol.brackets || []).map(b => b.id));

  const shapes: number[] = [];
  const arrows: number[] = [];
  const brackets: number[] = [];
  for (const gid of result.graphic_ids) {
    if (molArrowIds.has(gid)) arrows.push(gid);
    else if (molBracketIds.has(gid)) brackets.push(gid);
    else shapes.push(gid);
  }

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...result.atom_ids]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...result.bond_ids]);
    for (const b of mol.bonds) {
      if (combinedAtoms.has(b.source) && combinedAtoms.has(b.target)) {
        combinedBonds.add(b.id);
      }
    }
    const combinedArrows = new Set([...ctx.store.selectedArrowIds, ...arrows]);
    const combinedBrackets = new Set([...ctx.store.selectedBracketIds, ...brackets]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...result.text_ids]);
    const combinedShapes = new Set([...ctx.store.selectedShapeIds, ...shapes]);

    ctx.store.setSelection(
      Array.from(combinedAtoms),
      Array.from(combinedBonds),
      Array.from(combinedArrows),
      Array.from(combinedBrackets),
      Array.from(combinedTexts),
      Array.from(combinedShapes),
      ctx.targetDocId
    );
  } else {
    ctx.store.setSelection(
      result.atom_ids,
      result.bond_ids,
      arrows,
      brackets,
      result.text_ids,
      shapes,
      ctx.targetDocId
    );
  }
  ctx.requestRepaint();
}

export async function finalizePointSelection(
  wx: number,
  wy: number,
  ctx: ToolContext,
  isShift = false
): Promise<void> {
  if (isTauri) {
    try {
      const result = await ctx.store.selectAtPointWithBackend(ctx.targetDocId, wx, wy, 8.0);
      if (result) {
        applySelectionResult(result, ctx, isShift);
        return;
      }
    } catch (e) {
      console.warn('Backend selectAtPoint failed, falling back to local hit-testing:', e);
    }
  }

  // Fallback: local hit testing
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);
  const hitText = ctx.findTextNear(wx, wy);
  const hitArrow = ctx.findArrowNear ? ctx.findArrowNear(wx, wy) : null;
  const hitBracket = ctx.findBracketNear ? ctx.findBracketNear(wx, wy) : null;

  const atomIds = hitAtom ? [hitAtom.id] : [];
  const bondIds = hitBond ? [hitBond.id] : [];
  const shapeIds = hitShape ? [hitShape.id] : [];
  const textIds = hitText ? [hitText.id] : [];
  const arrowIds = hitArrow ? [hitArrow.id] : [];
  const bracketIds = hitBracket ? [hitBracket.id] : [];

  if (isShift) {
    const combinedA = new Set([...ctx.store.selectedAtomIds, ...atomIds]);
    const combinedB = new Set([...ctx.store.selectedBondIds, ...bondIds]);
    const combinedArr = new Set([...ctx.store.selectedArrowIds, ...arrowIds]);
    const combinedBr = new Set([...ctx.store.selectedBracketIds, ...bracketIds]);
    const combinedT = new Set([...ctx.store.selectedTextIds, ...textIds]);
    const combinedS = new Set([...ctx.store.selectedShapeIds, ...shapeIds]);
    ctx.store.setSelection(
      Array.from(combinedA),
      Array.from(combinedB),
      Array.from(combinedArr),
      Array.from(combinedBr),
      Array.from(combinedT),
      Array.from(combinedS),
      ctx.targetDocId
    );
  } else {
    ctx.store.setSelection(
      atomIds,
      bondIds,
      arrowIds,
      bracketIds,
      textIds,
      shapeIds,
      ctx.targetDocId
    );
  }
  ctx.requestRepaint();
}

export async function finalizeMarqueeSelection(
  box: MarqueeBox,
  ctx: ToolContext,
  isShift = false
): Promise<void> {
  const minX = Math.min(box.x1, box.x2);
  const maxX = Math.max(box.x1, box.x2);
  const minY = Math.min(box.y1, box.y2);
  const maxY = Math.max(box.y1, box.y2);

  if (isTauri) {
    try {
      const result = await ctx.store.selectInRectWithBackend(ctx.targetDocId, [minX, minY, maxX, maxY]);
      if (result) {
        applySelectionResult(result, ctx, isShift);
        return;
      }
    } catch (e) {
      console.warn('Backend selectInRect failed, falling back to local marquee:', e);
    }
  }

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

  const selectedShapes = (mol.shapes || [])
    .filter((s: DrawingShape) =>
      (s.start_pos[0] >= minX && s.start_pos[0] <= maxX && s.start_pos[1] >= minY && s.start_pos[1] <= maxY) ||
      (s.end_pos[0] >= minX && s.end_pos[0] <= maxX && s.end_pos[1] >= minY && s.end_pos[1] <= maxY)
    )
    .map((s: DrawingShape) => s.id);

  const selectedArrows = (mol.arrows || [])
    .filter((a: ReactionArrow) =>
      (a.start_pos[0] >= minX && a.start_pos[0] <= maxX && a.start_pos[1] >= minY && a.start_pos[1] <= maxY) ||
      (a.end_pos[0] >= minX && a.end_pos[0] <= maxX && a.end_pos[1] >= minY && a.end_pos[1] <= maxY)
    )
    .map((a: ReactionArrow) => a.id);

  const selectedBrackets = (mol.brackets || [])
    .filter((b: DrawingBracket) =>
      (b.start_pos[0] >= minX && b.start_pos[0] <= maxX && b.start_pos[1] >= minY && b.start_pos[1] <= maxY) ||
      (b.end_pos[0] >= minX && b.end_pos[0] <= maxX && b.end_pos[1] >= minY && b.end_pos[1] <= maxY)
    )
    .map((b: DrawingBracket) => b.id);

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...selectedAtoms]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...selectedBonds]);
    for (const b of mol.bonds) {
      if (combinedAtoms.has(b.source) && combinedAtoms.has(b.target)) {
        combinedBonds.add(b.id);
      }
    }
    const combinedArrows = new Set([...ctx.store.selectedArrowIds, ...selectedArrows]);
    const combinedBrackets = new Set([...ctx.store.selectedBracketIds, ...selectedBrackets]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...selectedTexts]);
    const combinedShapes = new Set([...ctx.store.selectedShapeIds, ...selectedShapes]);
    ctx.store.setSelection(
      Array.from(combinedAtoms),
      Array.from(combinedBonds),
      Array.from(combinedArrows),
      Array.from(combinedBrackets),
      Array.from(combinedTexts),
      Array.from(combinedShapes),
      ctx.targetDocId
    );
  } else {
    ctx.store.setSelection(
      selectedAtoms,
      selectedBonds,
      selectedArrows,
      selectedBrackets,
      selectedTexts,
      selectedShapes,
      ctx.targetDocId
    );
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

export async function finalizeLassoSelection(
  polygon: LassoPolygon,
  ctx: ToolContext,
  isShift = false
): Promise<void> {
  if (polygon.length < 3) return;

  if (isTauri) {
    try {
      const result = await ctx.store.selectInPolygonWithBackend(ctx.targetDocId, polygon);
      if (result) {
        applySelectionResult(result, ctx, isShift);
        return;
      }
    } catch (e) {
      console.warn('Backend selectInPolygon failed, falling back to local lasso:', e);
    }
  }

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

  const selectedShapes = (mol.shapes || [])
    .filter((s: DrawingShape) => isPointInPolygon(s.start_pos, polygon) || isPointInPolygon(s.end_pos, polygon))
    .map((s: DrawingShape) => s.id);

  const selectedArrows = (mol.arrows || [])
    .filter((a: ReactionArrow) => isPointInPolygon(a.start_pos, polygon) || isPointInPolygon(a.end_pos, polygon))
    .map((a: ReactionArrow) => a.id);

  const selectedBrackets = (mol.brackets || [])
    .filter((b: DrawingBracket) => isPointInPolygon(b.start_pos, polygon) || isPointInPolygon(b.end_pos, polygon))
    .map((b: DrawingBracket) => b.id);

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...selectedAtoms]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...selectedBonds]);
    for (const b of mol.bonds) {
      if (combinedAtoms.has(b.source) && combinedAtoms.has(b.target)) {
        combinedBonds.add(b.id);
      }
    }
    const combinedArrows = new Set([...ctx.store.selectedArrowIds, ...selectedArrows]);
    const combinedBrackets = new Set([...ctx.store.selectedBracketIds, ...selectedBrackets]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...selectedTexts]);
    const combinedShapes = new Set([...ctx.store.selectedShapeIds, ...selectedShapes]);
    ctx.store.setSelection(
      Array.from(combinedAtoms),
      Array.from(combinedBonds),
      Array.from(combinedArrows),
      Array.from(combinedBrackets),
      Array.from(combinedTexts),
      Array.from(combinedShapes),
      ctx.targetDocId
    );
  } else {
    ctx.store.setSelection(
      selectedAtoms,
      selectedBonds,
      selectedArrows,
      selectedBrackets,
      selectedTexts,
      selectedShapes,
      ctx.targetDocId
    );
  }
  ctx.requestRepaint();
}
