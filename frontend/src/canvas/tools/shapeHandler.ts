import { getElement } from '@/constants';
import type { ElementSymbol, ReactionArrow, DrawingBracket, Atom, TextRun } from '../../types/chem';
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
    const label =
      dragBracket.subscript !== undefined
        ? dragBracket.subscript || undefined
        : dragBracket.type === 'polymer'
          ? 'n'
          : undefined;
    ctx.store.addBracket(dragBracket.start, [wx, wy], dragBracket.type, label, ctx.targetDocId);
  }
  ctx.requestRepaint();
}

export async function commitInlineText(
  text: string,
  wx: number,
  wy: number,
  targetAtomId: number | null,
  ctx: ToolContext,
  targetTextId?: number | null,
  runs?: TextRun[],
  maxWidth?: number | null,
  rotationDeg?: number | null
): Promise<void> {
  const normalized = text.replace(/\r\n/g, '\n');
  const trimmed = normalized.trim();
  if (!trimmed) {
    if (targetTextId != null) {
      await ctx.store.deleteTextBoxById(targetTextId, ctx.targetDocId);
      ctx.requestRepaint();
    }
    return;
  }

  const font = ctx.store.currentFont;
  const color = ctx.store.currentColor;
  const alignment: 'left' | 'center' | 'right' | 'justify' =
    font.alignment === 'center' || font.alignment === 'right' || font.alignment === 'justify'
      ? font.alignment
      : 'left';
  const lineHeightPt =
    typeof font.lineSpacing === 'number' && font.lineSpacing > 0
      ? (font.size || 12) * font.lineSpacing
      : null;

  // 1. Editing an existing TextBox annotation (preserves/applies rich runs, wrap width, alignment, rotation)
  if (targetTextId != null) {
    await ctx.store.upsertTextBox(
      {
        id: targetTextId,
        pos: [wx, wy],
        text: normalized,
        fontFamily: font.family,
        fontSize: font.size,
        bold: Boolean(font.bold),
        italic: Boolean(font.italic),
        underline: Boolean(font.underline),
        subscript: Boolean(font.subscript),
        superscript: Boolean(font.superscript),
        formulaMode: Boolean(font.formula),
        alignment,
        lineHeightPt,
        maxWidth: maxWidth ?? null,
        rotationDeg: rotationDeg ?? null,
        color,
        runs,
      },
      ctx.targetDocId
    );
    ctx.requestRepaint();
    return;
  }

  const elemData = getElement(trimmed);
  const isElement = !!elemData;
  const normalizedElem = (elemData?.symbol || 'C') as ElementSymbol;

  // 2. Modifying an atom's label via authoritative backend op
  if (targetAtomId !== null) {
    if (isElement) {
      ctx.store.updateAtom(targetAtomId, { element: normalizedElem, custom_label: undefined }, ctx.targetDocId);
    } else {
      ctx.store.updateAtom(targetAtomId, { custom_label: trimmed }, ctx.targetDocId);
      if (font.formula) {
        await ctx.store.applyChemTool(
          {
            action: 'TextOperation',
            payload: { op: { type: 'FormatFormula', payload: { atom_id: targetAtomId } } },
          },
          ctx.targetDocId
        );
      }
    }
  } else {
    // 3. Blank space: element atom, rich TextBox, or structural superatom group
    if (isElement && ctx.store.activeTool !== 'text' && maxWidth == null && !normalized.includes('\n')) {
      ctx.store.addAtom(normalizedElem, [Math.round(wx), Math.round(wy)], ctx.targetDocId);
    } else if (
      ctx.store.activeTool === 'text' ||
      maxWidth != null ||
      normalized.includes('\n') ||
      trimmed.includes(' ') ||
      trimmed.length > 5 ||
      trimmed.includes(':') ||
      trimmed.includes('%')
    ) {
      await ctx.store.upsertTextBox(
        {
          id: null,
          pos: [Math.round(wx), Math.round(wy)],
          text: normalized,
          fontFamily: font.family,
          fontSize: font.size,
          bold: Boolean(font.bold),
          italic: Boolean(font.italic),
          underline: Boolean(font.underline),
          subscript: Boolean(font.subscript),
          superscript: Boolean(font.superscript),
          formulaMode: Boolean(font.formula),
          alignment,
          lineHeightPt,
          maxWidth: maxWidth ?? null,
          rotationDeg: rotationDeg ?? null,
          color,
          runs,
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
