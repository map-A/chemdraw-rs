import type { ToolContext, MarqueeBox, LassoPolygon } from './toolTypes';
import { isTauri } from '../../api/modules/common';
import { docSelectConnectedComponent } from '../../api/modules/domainCalculations';
import type { SelectionResultDto } from '../../api/modules/documentSession';

export interface EraserSweepBucket {
  atomIds: Set<number>;
  bondIds: Set<number>;
  arrowIds: Set<number>;
  bracketIds: Set<number>;
  textIds: Set<number>;
  shapeIds: Set<number>;
}

export function collectEraserHitIntoBucket(
  wx: number,
  wy: number,
  ctx: ToolContext,
  bucket: EraserSweepBucket
): boolean {
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);
  const hitText = ctx.findTextNear(wx, wy);
  const hitArrow = ctx.findArrowNear ? ctx.findArrowNear(wx, wy) : null;
  const hitBracket = ctx.findBracketNear ? ctx.findBracketNear(wx, wy) : null;

  if (hitAtom) {
    bucket.atomIds.add(hitAtom.id);
    return true;
  }
  if (hitBond) {
    bucket.bondIds.add(hitBond.id);
    return true;
  }
  if (hitShape) {
    bucket.shapeIds.add(hitShape.id);
    return true;
  }
  if (hitText) {
    bucket.textIds.add(hitText.id);
    return true;
  }
  if (hitArrow) {
    bucket.arrowIds.add(hitArrow.id);
    return true;
  }
  if (hitBracket) {
    bucket.bracketIds.add(hitBracket.id);
    return true;
  }
  return false;
}

export function handleEraserClick(
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const bucket: EraserSweepBucket = {
    atomIds: new Set(),
    bondIds: new Set(),
    arrowIds: new Set(),
    bracketIds: new Set(),
    textIds: new Set(),
    shapeIds: new Set(),
  };
  if (collectEraserHitIntoBucket(wx, wy, ctx, bucket)) {
    ctx.store.setSelection(
      Array.from(bucket.atomIds),
      Array.from(bucket.bondIds),
      Array.from(bucket.arrowIds),
      Array.from(bucket.bracketIds),
      Array.from(bucket.textIds),
      Array.from(bucket.shapeIds),
      ctx.targetDocId
    );
    ctx.store.deleteSelected(ctx.targetDocId);
  }
  ctx.requestRepaint();
}

/**
 * Selects the full connected molecular component via Rust backend BFS (`doc_select_connected_component`).
 */
export async function selectConnectedFragmentWithBackend(
  docId: string,
  startAtomId?: number,
  startBondId?: number
): Promise<{ atomIds: number[]; bondIds: number[] }> {
  if (!isTauri) return { atomIds: [], bondIds: [] };
  const res = await docSelectConnectedComponent(docId, startAtomId ?? null, startBondId ?? null);
  return {
    atomIds: res?.atom_ids || [],
    bondIds: res?.bond_ids || [],
  };
}

export function handleSelectionDrag(
  _dx: number,
  _dy: number,
  ctx: ToolContext
): void {
  // Visual live translation offset is applied directly on the viewport layer;
  // authoritative geometry translation commits once on mouseUp via `docTranslateSelection`.
  ctx.requestRepaint();
}

export function applySelectionResult(
  result: SelectionResultDto,
  ctx: ToolContext,
  isShift = false
): void {
  const mol = ctx.store.getMolecule(ctx.targetDocId);
  const arrowSet = new Set((mol.arrows || []).map((a) => a.id));
  const bracketSet = new Set((mol.brackets || []).map((b) => b.id));
  const textSet = new Set((mol.texts || []).map((t) => t.id));

  const arrows: number[] = [];
  const brackets: number[] = [];
  const shapes: number[] = [];
  const texts: number[] = [...(result.text_ids || [])];

  for (const gid of result.graphic_ids || []) {
    if (arrowSet.has(gid)) {
      arrows.push(gid);
    } else if (bracketSet.has(gid)) {
      brackets.push(gid);
    } else if (textSet.has(gid)) {
      if (!texts.includes(gid)) texts.push(gid);
    } else {
      shapes.push(gid);
    }
  }

  if (isShift) {
    const combinedAtoms = new Set([...ctx.store.selectedAtomIds, ...result.atom_ids]);
    const combinedBonds = new Set([...ctx.store.selectedBondIds, ...result.bond_ids]);
    const combinedArrows = new Set([...ctx.store.selectedArrowIds, ...arrows]);
    const combinedBrackets = new Set([...ctx.store.selectedBracketIds, ...brackets]);
    const combinedTexts = new Set([...ctx.store.selectedTextIds, ...texts]);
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
      texts,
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
  if (!isTauri) return;
  try {
    const result = await ctx.store.selectAtPointWithBackend(ctx.targetDocId, wx, wy, 8.0);
    if (result) {
      applySelectionResult(result, ctx, isShift);
    }
  } catch (e) {
    console.warn('Backend selectAtPoint failed:', e);
  }
}

export async function finalizeMarqueeSelection(
  box: MarqueeBox,
  ctx: ToolContext,
  isShift = false
): Promise<void> {
  if (!isTauri) return;
  const minX = Math.min(box.x1, box.x2);
  const maxX = Math.max(box.x1, box.x2);
  const minY = Math.min(box.y1, box.y2);
  const maxY = Math.max(box.y1, box.y2);

  try {
    const result = await ctx.store.selectInRectWithBackend(ctx.targetDocId, [minX, minY, maxX, maxY]);
    if (result) {
      applySelectionResult(result, ctx, isShift);
    }
  } catch (e) {
    console.warn('Backend selectInRect failed:', e);
  }
}

export async function finalizeLassoSelection(
  polygon: LassoPolygon,
  ctx: ToolContext,
  isShift = false
): Promise<void> {
  if (!isTauri || polygon.length < 3) return;
  try {
    const result = await ctx.store.selectInPolygonWithBackend(ctx.targetDocId, polygon);
    if (result) {
      applySelectionResult(result, ctx, isShift);
    }
  } catch (e) {
    console.warn('Backend selectInPolygon failed:', e);
  }
}
