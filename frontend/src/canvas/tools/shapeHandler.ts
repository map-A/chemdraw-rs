import { getElement } from '@/constants';
import type { ElementSymbol, ReactionArrow, DrawingBracket, Atom } from '../../types/chem';
import type { ToolContext, DragArrowState, DragBracketState } from './toolTypes';

export function finalizeDragArrow(
  dragArrow: DragArrowState,
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const dx = wx - dragArrow.start[0];
  const dy = wy - dragArrow.start[1];
  if (Math.sqrt(dx * dx + dy * dy) > 10) {
    ctx.store.addArrow(dragArrow.start, [wx, wy], dragArrow.type, ctx.targetDocId);
  }
  ctx.requestRepaint();
}

export function finalizeDragBracket(
  dragBracket: DragBracketState,
  wx: number,
  wy: number,
  ctx: ToolContext
): void {
  const dx = wx - dragBracket.start[0];
  const dy = wy - dragBracket.start[1];
  if (Math.sqrt(dx * dx + dy * dy) > 10) {
    ctx.store.addBracket(dragBracket.start, [wx, wy], dragBracket.type, undefined, ctx.targetDocId);
  }
  ctx.requestRepaint();
}

export function commitInlineText(
  text: string,
  wx: number,
  wy: number,
  targetAtomId: number | null,
  ctx: ToolContext
): void {
  const trimmed = text.trim();
  if (!trimmed) return;

  const elemData = getElement(trimmed);
  const isElement = !!elemData;
  const normalizedElem = (elemData?.symbol || 'C') as ElementSymbol;

  if (targetAtomId !== null) {
    const mol = ctx.store.getMolecule(ctx.targetDocId);
    const updated = mol.atoms.map((a: Atom) => {
      if (a.id !== targetAtomId) return a;
      if (isElement) {
        return { ...a, element: normalizedElem, custom_label: undefined };
      }
      return { ...a, custom_label: trimmed };
    });
    ctx.store.setMolecule({ ...mol, atoms: updated }, true, ctx.targetDocId);
  } else {
    if (isElement) {
      ctx.store.addAtom(normalizedElem, [Math.round(wx), Math.round(wy)], ctx.targetDocId);
    } else if (trimmed.includes(' ') || trimmed.length > 5 || trimmed.includes(':') || trimmed.includes('%')) {
      ctx.store.addTextAnnotation({ text: trimmed, pos: [Math.round(wx), Math.round(wy)] }, ctx.targetDocId);
    } else {
      const newId = ctx.store.addAtom('C', [Math.round(wx), Math.round(wy)], ctx.targetDocId);
      const mol = ctx.store.getMolecule(ctx.targetDocId);
      const updated = mol.atoms.map((a: Atom) => (a.id === newId ? { ...a, custom_label: trimmed } : a));
      ctx.store.setMolecule({ ...mol, atoms: updated }, true, ctx.targetDocId);
    }
  }
  ctx.requestRepaint();
}
