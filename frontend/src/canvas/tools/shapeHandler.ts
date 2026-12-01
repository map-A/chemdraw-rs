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

  // 2. If modifying an atom's label via authoritative backend op
  if (targetAtomId !== null) {
    if (isElement) {
      ctx.store.updateAtom(targetAtomId, { element: normalizedElem, custom_label: undefined }, ctx.targetDocId);
    } else {
      ctx.store.updateAtom(targetAtomId, { custom_label: trimmed }, ctx.targetDocId);
    }
  } else {
    // 3. In blank space: element atom, text annotation, or superatom
    if (isElement && ctx.store.activeTool !== 'text') {
      ctx.store.addAtom(normalizedElem, [Math.round(wx), Math.round(wy)], ctx.targetDocId);
    } else if (trimmed.includes(' ') || trimmed.length > 5 || trimmed.includes(':') || trimmed.includes('%') || ctx.store.activeTool === 'text') {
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
      await ctx.store.applyChemTool(
        {
          action: 'StampSuperatom',
          payload: {
            label: trimmed,
            target_pos: [Math.round(wx), Math.round(wy)],
          },
        },
        ctx.targetDocId
      );
    }
  }
  ctx.requestRepaint();
}
