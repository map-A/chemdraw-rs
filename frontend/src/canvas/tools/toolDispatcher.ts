import type { ReactionArrow, DrawingBracket, Molecule } from '../../types/chem';
import type { ToolContext, DragArrowState, DragBracketState, DragPlacementState, MarqueeBox, LassoPolygon } from './toolTypes';
import {
  handleRingToolClick,
  handlePrimitivePlacement,
  handleChargeToolClick,
  handleAtomToolClick,
  handleBondToolClick,
  parseBondType,
} from './chemToolHandler';
import { primitiveRegistry } from './primitiveRegistry';
import {
  handleEraserClick,
  handleSelectionDrag,
  finalizeMarqueeSelection,
  finalizeLassoSelection,
  getConnectedFragment,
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
  isLasso: boolean;
  lassoPolygon: LassoPolygon | null;
  selectionShift: boolean;
  draggingSelection: boolean;
  selectionDragStart: [number, number];
  dragArrow: DragArrowState | null;
  dragBracket: DragBracketState | null;
  dragPlacement: DragPlacementState | null;
  placementRotation: number;
  placementScale: number;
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
  const hitText = ctx.findTextNear(wx, wy);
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
    } else if (hitText) {
      ctx.openInlineEditor({
        wx: hitText.pos[0],
        wy: hitText.pos[1],
        targetAtomId: null,
        targetTextId: hitText.id,
        initialText: hitText.text,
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
    // ChemDraw Double Click / Fast Click behavior on an atom or bond: Select Entire Connected Fragment / Molecule
    if (e.detail === 2) {
      if (hitAtom) {
        const frag = getConnectedFragment(store.getMolecule(targetDocId), hitAtom.id);
        if (e.shiftKey) {
          const combinedA = new Set([...store.selectedAtomIds, ...frag.atomIds]);
          const combinedB = new Set([...store.selectedBondIds, ...frag.bondIds]);
          store.setSelection(Array.from(combinedA), Array.from(combinedB), [], [], [], [], targetDocId);
        } else {
          store.setSelection(frag.atomIds, frag.bondIds, [], [], [], [], targetDocId);
        }
        ctx.requestRepaint();
        return;
      }
      if (hitBond) {
        const frag = getConnectedFragment(store.getMolecule(targetDocId), undefined, hitBond.id);
        if (e.shiftKey) {
          const combinedA = new Set([...store.selectedAtomIds, ...frag.atomIds]);
          const combinedB = new Set([...store.selectedBondIds, ...frag.bondIds]);
          store.setSelection(Array.from(combinedA), Array.from(combinedB), [], [], [], [], targetDocId);
        } else {
          store.setSelection(frag.atomIds, frag.bondIds, [], [], [], [], targetDocId);
        }
        ctx.requestRepaint();
        return;
      }
    }

    if (hitAtom) {
      if (!store.selectedAtomIds.has(hitAtom.id)) {
        if (!e.shiftKey) {
          store.setSelection([hitAtom.id], [], [], [], [], [], targetDocId);
        } else {
          const nextA = new Set(store.selectedAtomIds);
          nextA.add(hitAtom.id);
          store.setSelection(Array.from(nextA), Array.from(store.selectedBondIds), [], [], [], [], targetDocId);
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
      }));
    } else if (hitBond) {
      if (!store.selectedBondIds.has(hitBond.id)) {
        if (!e.shiftKey) {
          store.setSelection([hitBond.source, hitBond.target], [hitBond.id], [], [], [], [], targetDocId);
        } else {
          const nextA = new Set(store.selectedAtomIds);
          const nextB = new Set(store.selectedBondIds);
          nextA.add(hitBond.source);
          nextA.add(hitBond.target);
          nextB.add(hitBond.id);
          store.setSelection(Array.from(nextA), Array.from(nextB), [], [], [], [], targetDocId);
        }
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
    } else if (hitText) {
      if (!store.selectedTextIds.has(hitText.id)) {
        if (!e.shiftKey) store.clearSelection();
        store.setSelection([], [], [], [], [hitText.id], [], targetDocId);
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
      }));
    } else {
      // Empty background: initiate box (marquee) or polygon (lasso) drag
      if (!e.shiftKey) store.clearSelection();

      if (tool === 'lasso') {
        actions.setState(prev => ({
          ...prev,
          isLasso: true,
          lassoPolygon: [[wx, wy]],
          selectionShift: e.shiftKey,
        }));
      } else {
        actions.setState(prev => ({
          ...prev,
          isMarquee: true,
          marqueeBox: { x1: wx, y1: wy, x2: wx, y2: wy },
          selectionShift: e.shiftKey,
        }));
      }
    }
    return;
  }

  // 3. Eraser Tool
  if (tool === 'eraser') {
    handleEraserClick(wx, wy, ctx);
    return;
  }

  // 4. Universal Rotatable & Scalable Primitives (Rings or any registered custom primitive)
  if (primitiveRegistry.has(tool) || tool.startsWith('ring_')) {
    actions.setState(prev => ({
      ...prev,
      dragPlacement: {
        start: [wx, wy],
        current: [wx, wy],
        startScreen: [e.clientX, e.clientY],
        tool,
        angle: 0,
        scale: 1.0,
      },
      placementRotation: 0,
      placementScale: 1.0,
    }));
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

  // 10. Template Stamp Tool (Accessories, BioDraw, and Chemistry Templates with mouse rotation and horizontal scaling)
  if (tool === 'template') {
    const tmpl = store.activeTemplate;
    if (tmpl && tmpl.molecule) {
      actions.setState(prev => ({
        ...prev,
        dragPlacement: {
          start: [wx, wy],
          current: [wx, wy],
          startScreen: [e.clientX, e.clientY],
          tool: 'template',
          template: tmpl,
          angle: 0,
          scale: 1.0,
        },
        placementRotation: 0,
        placementScale: 1.0,
      }));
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

  if (state.dragPlacement) {
    const [sx, sy] = state.dragPlacement.start;
    const dx = wx - sx;
    const dy = wy - sy;
    const dist = Math.hypot(dx, dy);

    // Distance from the initial placement center
    const baseRadius = 40; // Default standard primitive radius (e.g. 6-membered ring)

    // Compute continuous rotation angle
    let angle = 0;
    if (dist > 5) {
      const rawAngle = Math.atan2(dy, dx) + Math.PI / 2;
      // If Shift key held, snap to 15-degree increments (π/12)
      if (e.shiftKey) {
        const step = Math.PI / 12;
        angle = Math.round(rawAngle / step) * step;
      } else {
        angle = rawAngle;
      }
    }

    // Support radial distance scaling:
    // Dragging outward in any direction scales the primitive up proportionally to the drag radius,
    // solving the issue of being near the right (or any) canvas border.
    // If dragged within a small deadzone (dist <= 15), scale stays 1.0 (default click-to-place).
    let scale = 1.0;
    if (dist > 15) {
      scale = Math.max(0.1, Math.round((dist / baseRadius) * 100) / 100);
    }

    actions.setState(prev => ({
      ...prev,
      dragPlacement: prev.dragPlacement
        ? { ...prev.dragPlacement, current: [wx, wy], angle, scale }
        : null,
      placementRotation: angle,
      placementScale: scale,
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

  if (state.isLasso && state.lassoPolygon) {
    const poly = state.lassoPolygon;
    const last = poly[poly.length - 1];
    const dx = wx - last[0];
    const dy = wy - last[1];
    // Throttle adding points slightly for smooth curved lasso contours
    if (dx * dx + dy * dy >= 9) {
      actions.setState(prev => ({
        ...prev,
        lassoPolygon: prev.lassoPolygon ? [...prev.lassoPolygon, [wx, wy]] : [[wx, wy]],
      }));
      ctx.requestRepaint();
    }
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

  if (state.dragPlacement) {
    const placement = state.dragPlacement;
    const [cx, cy] = placement.start;
    const rotationAngle = placement.angle || 0;
    const scale = placement.scale || 1.0;

    actions.setState(prev => ({
      ...prev,
      dragPlacement: null,
      placementRotation: 0,
      placementScale: 1.0,
    }));

    if (primitiveRegistry.has(placement.tool) || placement.tool.startsWith('ring_')) {
      const handled = await handlePrimitivePlacement(placement.tool, cx, cy, ctx, rotationAngle, scale);
      if (!handled && placement.tool.startsWith('ring_')) {
        await handleRingToolClick(placement.tool, cx, cy, ctx, rotationAngle, scale);
      }
    } else if (placement.tool === 'template' && placement.template?.molecule) {
      ctx.store.stampMolecule(
        placement.template.molecule,
        [Math.round(cx), Math.round(cy)],
        placement.template.name,
        rotationAngle,
        scale
      );
      ctx.requestRepaint();
    }
    return;
  }

  if (state.isMarquee && state.marqueeBox) {
    const isShift = state.selectionShift;
    actions.setState(prev => ({ ...prev, isMarquee: false, marqueeBox: null }));
    finalizeMarqueeSelection(state.marqueeBox, ctx, isShift);
    return;
  }

  if (state.isLasso && state.lassoPolygon) {
    const isShift = state.selectionShift;
    actions.setState(prev => ({ ...prev, isLasso: false, lassoPolygon: null }));
    finalizeLassoSelection(state.lassoPolygon, ctx, isShift);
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
