import type { ReactionArrow, DrawingBracket, Molecule } from '../../types/chem';
import type { ToolContext, DragArrowState, DragBracketState, MarqueeBox } from './toolTypes';
import {
  handleRingToolClick,
  handleChargeToolClick,
  handleAtomToolClick,
  handleBondToolClick,
  parseBondType,
} from './chemToolHandler';
import {
  handleEraserClick,
  handleSelectionDrag,
  finalizeMarqueeSelection,
} from './selectHandler';
import {
  finalizeDragArrow,
  finalizeDragBracket,
} from './shapeHandler';

export interface CanvasInteractiveState {
  isPanning: boolean;
  panStart: [number, number];
  dragStartAtom: number | null;
  dragCurrentPos: [number, number] | null;
  cursorPos: [number, number] | null;
  isMarquee: boolean;
  marqueeBox: MarqueeBox | null;
  draggingSelection: boolean;
  selectionDragStart: [number, number];
  dragArrow: DragArrowState | null;
  dragBracket: DragBracketState | null;
  selectionInitialMolecule: Molecule | null;
}

export interface DispatcherActions {
  setState: React.Dispatch<React.SetStateAction<CanvasInteractiveState>>;
  setPan: (pan: [number, number]) => void;
  openContextMenu: (x: number, y: number, targetAtomId?: number | null, targetBondId?: number | null) => void;
  closeContextMenu: () => void;
}

/**
 * Dispatches MouseDown events to specific tool handlers based on activeTool.
 */
export async function dispatchMouseDown(
  e: React.MouseEvent<HTMLCanvasElement>,
  wx: number,
  wy: number,
  state: CanvasInteractiveState,
  actions: DispatcherActions,
  ctx: ToolContext
): Promise<void> {
  const { store, targetDocId } = ctx;
  if (store.activeDocId !== targetDocId) {
    store.setActiveDocument(targetDocId);
  }

  actions.closeContextMenu();

  // Middle-click or Alt+LeftClick triggers viewport Pan
  if (e.button === 1 || (e.button === 0 && e.altKey)) {
    actions.setState(prev => ({
      ...prev,
      isPanning: true,
      panStart: [e.clientX - ctx.pan[0], e.clientY - ctx.pan[1]],
    }));
    return;
  }

  // Right-click opens Context Menu
  if (e.button === 2) {
    const atom = ctx.findAtomNear(wx, wy);
    const bond = ctx.findBondNear(wx, wy);
    actions.openContextMenu(e.clientX, e.clientY, atom?.id, bond?.id);
    return;
  }

  if (e.button !== 0) return;

  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  const hitShape = ctx.findShapeNear(wx, wy);
  const tool = store.activeTool;

  // 1. Text Annotation Tool
  if (tool === 'text') {
    if (hitAtom) {
      ctx.openInlineEditor({
        wx: hitAtom.pos[0],
        wy: hitAtom.pos[1],
        targetAtomId: hitAtom.id,
        initialText: hitAtom.custom_label || hitAtom.element,
      });
    } else {
      ctx.openInlineEditor({
        wx,
        wy,
        targetAtomId: null,
        initialText: '',
      });
    }
    return;
  }

  // 2. Marquee & Lasso Select Tools
  if (tool === 'marquee' || tool === 'lasso') {
    if (hitAtom) {
      if (!store.selectedAtomIds.has(hitAtom.id)) {
        if (!e.shiftKey) store.clearSelection();
        store.setSelection([hitAtom.id], []);
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
      }));
    } else if (hitShape) {
      if (!store.selectedShapeIds.has(hitShape.id)) {
        if (!e.shiftKey) store.clearSelection();
        store.setSelection([], [], [], [], [], [hitShape.id], targetDocId);
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
      }));
    } else {
      if (!e.shiftKey) store.clearSelection();
      actions.setState(prev => ({
        ...prev,
        isMarquee: true,
        marqueeBox: { x1: wx, y1: wy, x2: wx, y2: wy },
      }));
    }
    return;
  }

  // 3. Eraser Tool
  if (tool === 'eraser') {
    handleEraserClick(wx, wy, ctx);
    return;
  }

  // 4. Ring Tools
  if (tool.startsWith('ring_')) {
    await handleRingToolClick(tool, wx, wy, ctx);
    return;
  }

  // 5. Arrow Tools
  if (tool.startsWith('arrow_')) {
    const arrowType = tool.replace('arrow_', '') as ReactionArrow['arrow_type'];
    actions.setState(prev => ({
      ...prev,
      dragArrow: { start: [wx, wy], current: [wx, wy], type: arrowType },
    }));
    return;
  }

  // 6. Bracket Tools
  if (tool.startsWith('bracket')) {
    const bType =
      tool === 'bracket_polymer'
        ? 'polymer'
        : tool === 'bracket_curve'
        ? 'curve'
        : 'square';
    actions.setState(prev => ({
      ...prev,
      dragBracket: { start: [wx, wy], current: [wx, wy], type: bType },
    }));
    return;
  }

  // 7. Charges and Symbols
  if (
    tool.startsWith('charge_') ||
    tool === 'radical' ||
    tool === 'lone_pair' ||
    tool === 'delta_plus' ||
    tool === 'delta_minus'
  ) {
    if (hitAtom) {
      await handleChargeToolClick(tool, hitAtom.id, wx, wy, ctx);
    }
    return;
  }

  // 8. Atom Placement
  if (tool.startsWith('atom_')) {
    await handleAtomToolClick(tool, hitAtom?.id, wx, wy, ctx);
    return;
  }

  // 9. Bond Placement
  if (tool.startsWith('bond_')) {
    if (hitAtom) {
      actions.setState(prev => ({
        ...prev,
        dragStartAtom: hitAtom.id,
        dragCurrentPos: [wx, wy],
      }));
    } else if (hitBond) {
      await handleBondToolClick(tool, hitBond.id, wx, wy, ctx);
    } else {
      const newAtomId = store.addAtom('C', [Math.round(wx), Math.round(wy)], targetDocId);
      actions.setState(prev => ({
        ...prev,
        dragStartAtom: newAtomId,
        dragCurrentPos: [wx, wy],
      }));
      ctx.requestRepaint();
    }
    return;
  }

  // 10. Template Stamp Tool (Accessories, BioDraw, and Chemistry Templates)
  if (tool === 'template') {
    const tmpl = store.activeTemplate;
    if (tmpl && tmpl.molecule) {
      store.stampMolecule(tmpl.molecule, [Math.round(wx), Math.round(wy)], tmpl.name);
      ctx.requestRepaint();
    }
    return;
  }
}

/**
 * Dispatches MouseMove events to specific tool handlers.
 */
export function dispatchMouseMove(
  e: React.MouseEvent<HTMLCanvasElement>,
  wx: number,
  wy: number,
  state: CanvasInteractiveState,
  actions: DispatcherActions,
  ctx: ToolContext
): void {
  actions.setState(prev => ({ ...prev, cursorPos: [wx, wy] }));

  if (state.isPanning) {
    const nextPan: [number, number] = [
      e.clientX - state.panStart[0],
      e.clientY - state.panStart[1],
    ];
    actions.setPan(nextPan);
    ctx.store.setPanZoom(nextPan, ctx.zoom);
    ctx.requestRepaint();
    return;
  }

  if (state.dragArrow) {
    actions.setState(prev => ({
      ...prev,
      dragArrow: prev.dragArrow ? { ...prev.dragArrow, current: [wx, wy] } : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.dragBracket) {
    actions.setState(prev => ({
      ...prev,
      dragBracket: prev.dragBracket ? { ...prev.dragBracket, current: [wx, wy] } : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.isMarquee && state.marqueeBox) {
    actions.setState(prev => ({
      ...prev,
      marqueeBox: prev.marqueeBox ? { ...prev.marqueeBox, x2: wx, y2: wy } : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.draggingSelection) {
    const dx = wx - state.selectionDragStart[0];
    const dy = wy - state.selectionDragStart[1];
    handleSelectionDrag(dx, dy, ctx);
    actions.setState(prev => ({ ...prev, selectionDragStart: [wx, wy] }));
    return;
  }

  if (state.dragStartAtom !== null) {
    actions.setState(prev => ({ ...prev, dragCurrentPos: [wx, wy] }));
    ctx.requestRepaint();
    return;
  }

  // Hover detection
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  ctx.store.setHovered(hitAtom?.id ?? null, hitBond?.id ?? null);
  ctx.requestRepaint();
}

/**
 * Dispatches MouseUp events to finalize active drag or creation operation.
 */
export async function dispatchMouseUp(
  wx: number,
  wy: number,
  state: CanvasInteractiveState,
  actions: DispatcherActions,
  ctx: ToolContext
): Promise<void> {
  if (state.isPanning) {
    actions.setState(prev => ({ ...prev, isPanning: false }));
    return;
  }

  if (state.dragArrow) {
    finalizeDragArrow(state.dragArrow, wx, wy, ctx);
    actions.setState(prev => ({ ...prev, dragArrow: null }));
    return;
  }

  if (state.dragBracket) {
    finalizeDragBracket(state.dragBracket, wx, wy, ctx);
    actions.setState(prev => ({ ...prev, dragBracket: null }));
    return;
  }

  if (state.isMarquee && state.marqueeBox) {
    actions.setState(prev => ({ ...prev, isMarquee: false, marqueeBox: null }));
    finalizeMarqueeSelection(state.marqueeBox, ctx);
    return;
  }

  if (state.draggingSelection) {
    const initialMol = state.selectionInitialMolecule;
    actions.setState(prev => ({ ...prev, draggingSelection: false, selectionInitialMolecule: null }));
    const currentMol = ctx.store.getMolecule(ctx.targetDocId);
    if (initialMol) {
      ctx.store.setMoleculeWithPrev(currentMol, initialMol, ctx.targetDocId);
    } else {
      ctx.store.setMolecule(currentMol, true, ctx.targetDocId);
    }
    ctx.requestRepaint();
    return;
  }

  if (state.dragStartAtom !== null) {
    const hitAtom = ctx.findAtomNear(wx, wy);
    const bType = parseBondType(ctx.store.activeTool);

    if (hitAtom && hitAtom.id !== state.dragStartAtom) {
      const handled = await ctx.store.applyToolActionWithBackend(
        ctx.store.activeTool,
        [Math.round(wx), Math.round(wy)],
        hitAtom.id,
        undefined,
        state.dragStartAtom,
        ctx.targetDocId
      );
      if (!handled) {
        ctx.store.addBond(state.dragStartAtom, hitAtom.id, bType, ctx.targetDocId);
      }
    } else if (!hitAtom) {
      const handled = await ctx.store.applyToolActionWithBackend(
        ctx.store.activeTool,
        [Math.round(wx), Math.round(wy)],
        undefined,
        undefined,
        state.dragStartAtom,
        ctx.targetDocId
      );
      if (!handled) {
        ctx.store.addAtomAndBond('C', [Math.round(wx), Math.round(wy)], state.dragStartAtom, bType, ctx.targetDocId);
      }
    }

    actions.setState(prev => ({
      ...prev,
      dragStartAtom: null,
      dragCurrentPos: null,
    }));
    ctx.requestRepaint();
  }
}
