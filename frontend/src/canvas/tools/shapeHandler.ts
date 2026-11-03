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

export async function commitInlineText(
  text: string,
  wx: number,
  wy: number,
  targetAtomId: number | null,
  ctx: ToolContext,
  targetTextId?: number | null
): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  const font = ctx.store.currentFont;
  const color = ctx.store.currentColor;

  // 1. If modifying an existing text annotation
  if (targetTextId != null) {
    await ctx.store.applyChemTool(
      {
        action: 'TextOperation',
        payload: {
          op: {
            type: 'UpdateText',
            payload: {
              id: targetTextId,
              text: trimmed,
            },
          },
        },
      },
      ctx.targetDocId
    );
    ctx.requestRepaint();
    return;
  }

  const elemData = getElement(trimmed);
  const isElement = !!elemData;
  const normalizedElem = (elemData?.symbol || 'C') as ElementSymbol;

  // 2. If modifying an atom's label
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
    // 3. In blank space: check if user typed an element symbol or chemical label
    if (isElement && ctx.store.activeTool !== 'text') {
      ctx.store.addAtom(normalizedElem, [Math.round(wx), Math.round(wy)], ctx.targetDocId);
    } else if (trimmed.includes(' ') || trimmed.length > 5 || trimmed.includes(':') || trimmed.includes('%') || ctx.store.activeTool === 'text') {
      // Authoritative backend text creation
      await ctx.store.applyChemTool(
        {
          action: 'TextOperation',
          payload: {
            op: {
              type: 'InsertText',
              payload: {
                pos: [Math.round(wx), Math.round(wy)],
                text: trimmed,
                font_family: font.family,
                font_size: font.size,
                color,
                bold: font.bold,
                italic: font.italic,
                alignment: font.alignment || 'left',
              },
            },
          },
        },
        ctx.targetDocId
      );
    } else {
      const newId = ctx.store.addAtom('C', [Math.round(wx), Math.round(wy)], ctx.targetDocId);
      const mol = ctx.store.getMolecule(ctx.targetDocId);
      const updated = mol.atoms.map((a: Atom) => (a.id === newId ? { ...a, custom_label: trimmed } : a));
      ctx.store.setMolecule({ ...mol, atoms: updated }, true, ctx.targetDocId);
    }
  }
  ctx.requestRepaint();
}
