import type { ReactionArrow, Molecule, Atom } from '../../types/chem';
import type { ToolContext, DragArrowState, DragBracketState, DragPlacementState, DragTableState, DragChainState, MarqueeBox, LassoPolygon } from './toolTypes';
import type { StructurePreviewDto } from '../../api/modules/documentSession';
import { rotatePoint3D } from './math3d';
import {
  handleRingToolClick,
  handleStructureToolClick,
  handlePrimitivePlacement,
  handleChargeToolClick,
  handleAtomToolClick,
  handleBondToolClick,
  parseBondType,
  isStructureTool,
  resolveStructureTarget,
} from './chemToolHandler';
import { primitiveRegistry } from './primitiveRegistry';
import {
  handleEraserClick,
  handleSelectionDrag,
  finalizeMarqueeSelection,
  finalizeLassoSelection,
  finalizePointSelection,
  getConnectedFragment,
} from './selectHandler';
import {
  finalizeDragArrow,
  finalizeDragBracket,
} from './shapeHandler';

/**
 * Snaps a drawn bond target to 15-degree standard angles and standard bond length (~42px).
 */
function snapBondPosition(
  origin: [number, number],
  current: [number, number],
  bondLength = 42.0
): [number, number] {
  const dx = current[0] - origin[0];
  const dy = current[1] - origin[1];
  const dist = Math.hypot(dx, dy);
  if (dist < 1.0) return current;

  let angle = Math.atan2(dy, dx);
  // Snap angle to 15 degrees (PI / 12)
  const angleStep = Math.PI / 12.0;
  const nearestAngle = Math.round(angle / angleStep) * angleStep;
  if (Math.abs(angle - nearestAngle) < 0.12) {
    angle = nearestAngle;
  }

  // Snap length to standard bond length ~42px if within 8px
  let finalDist = dist;
  if (Math.abs(dist - bondLength) < 8.0) {
    finalDist = bondLength;
  }

  return [
    Math.round(origin[0] + finalDist * Math.cos(angle)),
    Math.round(origin[1] + finalDist * Math.sin(angle)),
  ];
}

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
  selectionDragOrigin?: [number, number];
  dragArrow: DragArrowState | null;
  dragBracket: DragBracketState | null;
  dragTable?: DragTableState | null;
  dragChain?: DragChainState | null;
  dragPlacement: DragPlacementState | null;
  placementRotation: number;
  placementScale: number;
  selectionInitialMolecule: Molecule | null;
  selectionMoved?: boolean;
  isRotating3D: boolean;
  rotate3DStart: [number, number];
  rotate3DInitialAtoms: Array<{ id: number; pos3d: [number, number, number] }> | null;
  rotate3DCentroid: [number, number, number] | null;
  structurePreview?: StructurePreviewDto | null;
  structurePreviewTargetKey?: string | null;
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
  const hitArrow = ctx.findArrowNear ? ctx.findArrowNear(wx, wy) : null;
  const hitBracket = ctx.findBracketNear ? ctx.findBracketNear(wx, wy) : null;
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
          store.setSelection(
            Array.from(combinedA),
            Array.from(combinedB),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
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
          store.setSelection(
            Array.from(combinedA),
            Array.from(combinedB),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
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
          store.setSelection(
            Array.from(nextA),
            Array.from(store.selectedBondIds),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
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
          store.setSelection(
            Array.from(nextA),
            Array.from(nextB),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
      }));
    } else if (hitShape) {
      if (!store.selectedShapeIds.has(hitShape.id)) {
        if (!e.shiftKey) {
          store.setSelection([], [], [], [], [], [hitShape.id], targetDocId);
        } else {
          const nextS = new Set(store.selectedShapeIds);
          nextS.add(hitShape.id);
          store.setSelection(
            Array.from(store.selectedAtomIds),
            Array.from(store.selectedBondIds),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(nextS),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
      }));
    } else if (hitText) {
      if (!store.selectedTextIds.has(hitText.id)) {
        if (!e.shiftKey) {
          store.setSelection([], [], [], [], [hitText.id], [], targetDocId);
        } else {
          const nextT = new Set(store.selectedTextIds);
          nextT.add(hitText.id);
          store.setSelection(
            Array.from(store.selectedAtomIds),
            Array.from(store.selectedBondIds),
            Array.from(store.selectedArrowIds),
            Array.from(store.selectedBracketIds),
            Array.from(nextT),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
      }));
    } else if (hitArrow) {
      if (!store.selectedArrowIds.has(hitArrow.id)) {
        if (!e.shiftKey) {
          store.setSelection([], [], [hitArrow.id], [], [], [], targetDocId);
        } else {
          const nextArr = new Set(store.selectedArrowIds);
          nextArr.add(hitArrow.id);
          store.setSelection(
            Array.from(store.selectedAtomIds),
            Array.from(store.selectedBondIds),
            Array.from(nextArr),
            Array.from(store.selectedBracketIds),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
      }));
    } else if (hitBracket) {
      if (!store.selectedBracketIds.has(hitBracket.id)) {
        if (!e.shiftKey) {
          store.setSelection([], [], [], [hitBracket.id], [], [], targetDocId);
        } else {
          const nextB = new Set(store.selectedBracketIds);
          nextB.add(hitBracket.id);
          store.setSelection(
            Array.from(store.selectedAtomIds),
            Array.from(store.selectedBondIds),
            Array.from(store.selectedArrowIds),
            Array.from(nextB),
            Array.from(store.selectedTextIds),
            Array.from(store.selectedShapeIds),
            targetDocId
          );
        }
      }
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: structuredClone(store.getMolecule(targetDocId)),
        selectionMoved: false,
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

  // 3. Structure Perspective 3D Tool
  if (tool === 'rotate_3d') {
    const currentMol = store.getMolecule(targetDocId);
    let targetAtomIds: number[] = [];

    if (e.detail === 2 && (hitAtom || hitBond)) {
      // Double click selects whole connected fragment
      const frag = getConnectedFragment(currentMol, hitAtom?.id, hitBond?.id);
      targetAtomIds = frag.atomIds;
      store.setSelection(frag.atomIds, frag.bondIds, [], [], [], [], targetDocId);
    } else if (hitAtom) {
      if (!store.selectedAtomIds.has(hitAtom.id)) {
        if (!e.shiftKey) {
          store.setSelection([hitAtom.id], [], [], [], [], [], targetDocId);
          targetAtomIds = [hitAtom.id];
        } else {
          const nextA = new Set(store.selectedAtomIds);
          nextA.add(hitAtom.id);
          store.setSelection(Array.from(nextA), Array.from(store.selectedBondIds), [], [], [], [], targetDocId);
          targetAtomIds = Array.from(nextA);
        }
      } else {
        targetAtomIds = Array.from(store.selectedAtomIds);
      }
    } else if (hitBond) {
      if (!store.selectedBondIds.has(hitBond.id)) {
        if (!e.shiftKey) {
          store.setSelection([hitBond.source, hitBond.target], [hitBond.id], [], [], [], [], targetDocId);
          targetAtomIds = [hitBond.source, hitBond.target];
        } else {
          const nextB = new Set(store.selectedBondIds);
          nextB.add(hitBond.id);
          const nextA = new Set(store.selectedAtomIds);
          nextA.add(hitBond.source);
          nextA.add(hitBond.target);
          store.setSelection(Array.from(nextA), Array.from(nextB), [], [], [], [], targetDocId);
          targetAtomIds = Array.from(nextA);
        }
      } else {
        targetAtomIds = Array.from(store.selectedAtomIds);
      }
    } else {
      // Clicked on background: if selection exists, rotate selection; else select and rotate all atoms!
      if (store.selectedAtomIds.size > 0) {
        targetAtomIds = Array.from(store.selectedAtomIds);
      } else {
        targetAtomIds = currentMol.atoms.map(a => a.id);
        if (targetAtomIds.length > 0) {
          store.setSelection(targetAtomIds, currentMol.bonds.map(b => b.id), [], [], [], [], targetDocId);
        }
      }
    }

    if (targetAtomIds.length > 0) {
      const atomMap = new Map<number, Atom>(currentMol.atoms.map(a => [a.id, a]));
      const targetAtoms = targetAtomIds.map(id => atomMap.get(id)).filter((a): a is Atom => Boolean(a));

      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;

      const initialAtoms3D = targetAtoms.map(a => {
        const x = a.pos[0];
        const y = a.pos[1];
        const z = a.pos_z ?? 0;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
        return { id: a.id, pos3d: [x, y, z] as [number, number, number] };
      });

      const centroid: [number, number, number] = [
        (minX + maxX) / 2,
        (minY + maxY) / 2,
        (minZ + maxZ) / 2,
      ];

      actions.setState(prev => ({
        ...prev,
        isRotating3D: true,
        rotate3DStart: [e.clientX, e.clientY],
        rotate3DCentroid: centroid,
        rotate3DInitialAtoms: initialAtoms3D,
      }));
    }
    return;
  }

  // 4. Eraser Tool
  if (tool === 'eraser') {
    handleEraserClick(wx, wy, ctx);
    return;
  }

  // Table Tool
  if (tool === 'table') {
    actions.setState(prev => ({
      ...prev,
      dragTable: {
        start: [wx, wy],
        current: [wx, wy],
        rows: 2,
        cols: 2,
      },
    }));
    return;
  }

  // Chain Tools (Acyclic Chain & Snaking Chain)
  if (tool === 'chain_acyclic' || tool === 'chain_snaking') {
    actions.setState(prev => ({
      ...prev,
      dragChain: {
        start: [wx, wy],
        current: [wx, wy],
        points: [[wx, wy]],
        chainType: tool,
      },
    }));
    return;
  }

  // 4. Universal Rotatable & Scalable Primitives (Rings, Chains, Templates, or registered custom primitives)
  if (isStructureTool(tool) || primitiveRegistry.has(tool)) {
    const snapTarget = isStructureTool(tool) ? resolveStructureTarget(wx, wy, ctx) : undefined;
    actions.setState(prev => ({
      ...prev,
      dragPlacement: {
        start: [wx, wy],
        current: [wx, wy],
        startScreen: [e.clientX, e.clientY],
        tool,
        angle: 0,
        scale: 1.0,
        target: snapTarget,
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
      // ChemDraw canonical: clicking on blank space generates a standard 42px C-C bond
      await handleStructureToolClick('bond_solid', wx, wy, ctx);
    }
    return;
  }

  // 10. Template Stamp Tool (Accessories, BioDraw, and Chemistry Templates with spiro/fusion snap + drag scale/rotate)
  if (tool === 'template') {
    const tmpl = store.activeTemplate;
    if (tmpl && (tmpl.molecule || tmpl.cdxml)) {
      const resolvedTarget = !tmpl.isFigure && tmpl.id ? resolveStructureTarget(wx, wy, ctx) : undefined;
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
          target: resolvedTarget,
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

  if (state.isRotating3D && state.rotate3DInitialAtoms && state.rotate3DCentroid) {
    let dx = e.clientX - state.rotate3DStart[0];
    let dy = e.clientY - state.rotate3DStart[1];

    if (e.shiftKey) {
      if (Math.abs(dx) > Math.abs(dy)) {
        dy = 0;
      } else {
        dx = 0;
      }
    }

    const angleY = dx * 0.01;
    const angleX = -dy * 0.01;

    const centroid = state.rotate3DCentroid;
    const currentMol = ctx.store.getMolecule(ctx.targetDocId);
    const atomMap = new Map<number, [number, number, number]>();

    for (const init of state.rotate3DInitialAtoms) {
      const nextPos3d = rotatePoint3D(init.pos3d, centroid, angleX, angleY);
      atomMap.set(init.id, nextPos3d);
    }

    const updatedAtoms = currentMol.atoms.map(a => {
      const p3 = atomMap.get(a.id);
      if (p3) {
        return {
          ...a,
          pos: [p3[0], p3[1]] as [number, number],
          pos_z: p3[2],
          showPerspective: true,
        };
      }
      return a;
    });

    ctx.store.setMolecule({ ...currentMol, atoms: updatedAtoms }, false, ctx.targetDocId);
    ctx.requestRepaint();
    return;
  }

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

  if (state.dragTable) {
    const [sx, sy] = state.dragTable.start;
    const w = Math.abs(wx - sx);
    const h = Math.abs(wy - sy);
    const dynamicCols = Math.max(2, Math.min(10, Math.round(w / 50)));
    const dynamicRows = Math.max(2, Math.min(10, Math.round(h / 30)));
    actions.setState(prev => ({
      ...prev,
      dragTable: prev.dragTable
        ? {
            ...prev.dragTable,
            current: [wx, wy],
            rows: dynamicRows,
            cols: dynamicCols,
          }
        : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.dragChain) {
    const [sx, sy] = state.dragChain.start;
    const dx = wx - sx;
    const dy = wy - sy;
    const dist = Math.hypot(dx, dy);
    const bondLen = 42.0;
    const count = Math.max(2, Math.min(30, Math.round(dist / (bondLen * 0.866)) + 1));
    const baseAngle = Math.atan2(dy, dx);
    const angleStep = Math.PI / 12;
    const snappedBaseAngle = Math.round(baseAngle / angleStep) * angleStep;

    const points: [number, number][] = [[sx, sy]];
    let curX = sx;
    let curY = sy;
    const chainType = state.dragChain.chainType;

    for (let i = 1; i < count; i++) {
      let segmentAngle: number;
      if (chainType === 'chain_snaking') {
        const loopIdx = Math.floor((i - 1) / 6);
        const posInLoop = (i - 1) % 6;
        const forward = loopIdx % 2 === 0;
        const sign = (posInLoop % 2 === 0 ? 1 : -1) * (forward ? 1 : -1);
        segmentAngle = snappedBaseAngle + (forward ? 0 : Math.PI) + (sign * Math.PI) / 6;
      } else {
        const sign = i % 2 === 1 ? 1 : -1;
        segmentAngle = snappedBaseAngle + (sign * Math.PI) / 6;
      }
      curX += bondLen * Math.cos(segmentAngle);
      curY += bondLen * Math.sin(segmentAngle);
      points.push([curX, curY]);
    }

    actions.setState(prev => ({
      ...prev,
      dragChain: prev.dragChain
        ? {
            ...prev.dragChain,
            current: [wx, wy],
            points,
          }
        : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.dragPlacement) {
    const [sx, sy] = state.dragPlacement.start;
    const dx = wx - sx;
    const dy = wy - sy;
    const dist = Math.hypot(dx, dy);

    // Distance from the initial placement center (adaptive to template size so large BioDraw figures scale smoothly)
    let baseRadius = 40;
    if (state.dragPlacement.tool === 'template' && state.dragPlacement.template?.previewSvg) {
      const vb = String(state.dragPlacement.template.previewSvg).match(/viewBox="([^"]+)"/);
      if (vb) {
        const nums = vb[1].trim().split(/[\s,]+/).map(Number);
        if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
          baseRadius = Math.max(40, Math.hypot(nums[2], nums[3]) * 0.45);
        }
      }
    }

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
    if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
      handleSelectionDrag(dx, dy, ctx);
      actions.setState(prev => ({ ...prev, selectionDragStart: [wx, wy], selectionMoved: true }));
    }
    return;
  }

  if (state.dragStartAtom !== null) {
    const currentMol = ctx.store.getMolecule(ctx.targetDocId);
    const startAtom = currentMol.atoms.find((a: Atom) => a.id === state.dragStartAtom);
    const snapped: [number, number] = startAtom ? snapBondPosition(startAtom.pos, [wx, wy]) : [wx, wy];
    actions.setState(prev => ({ ...prev, dragCurrentPos: snapped }));
    ctx.requestRepaint();
    return;
  }

  // Hover detection
  const hitAtom = ctx.findAtomNear(wx, wy);
  const hitBond = ctx.findBondNear(wx, wy);
  ctx.store.setHovered(hitAtom?.id ?? null, hitBond?.id ?? null);

  const isChemTemplateActive =
    ctx.store.activeTool === 'template' &&
    Boolean(ctx.store.activeTemplate && !ctx.store.activeTemplate.isFigure && ctx.store.activeTemplate.id);

  if (isStructureTool(ctx.store.activeTool) || isChemTemplateActive) {
    const previewToolId = isChemTemplateActive
      ? ctx.store.activeTemplate!.id!
      : ctx.store.activeTool;
    const resolved = resolveStructureTarget(wx, wy, ctx);
    const targetKey = resolved.type === 'Bond'
      ? `bond_${resolved.id}`
      : resolved.type === 'Atom'
      ? `atom_${resolved.id}`
      : null;

    if (targetKey !== state.structurePreviewTargetKey) {
      actions.setState(prev => ({
        ...prev,
        structurePreviewTargetKey: targetKey,
      }));

      if (targetKey) {
        ctx.store.getStructurePreview(previewToolId, resolved, 0, 1.0, ctx.targetDocId).then(preview => {
          actions.setState(prev => {
            if (prev.structurePreviewTargetKey === targetKey) {
              return { ...prev, structurePreview: preview };
            }
            return prev;
          });
          ctx.requestRepaint();
        });
      } else {
        actions.setState(prev => ({
          ...prev,
          structurePreview: null,
          structurePreviewTargetKey: null,
        }));
      }
    }
  }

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
  if (state.isRotating3D) {
    const initialAtoms = state.rotate3DInitialAtoms;
    actions.setState(prev => ({
      ...prev,
      isRotating3D: false,
      rotate3DInitialAtoms: null,
      rotate3DCentroid: null,
    }));

    if (initialAtoms && initialAtoms.length > 0) {
      const currentMol = ctx.store.getMolecule(ctx.targetDocId);
      const atomMap = new Map<number, Atom>(currentMol.atoms.map(a => [a.id, a]));

      const deltas = initialAtoms.map(init => {
        const cur = atomMap.get(init.id);
        const curPos3d: [number, number, number] = cur
          ? [cur.pos[0], cur.pos[1], cur.pos_z ?? 0]
          : init.pos3d;
        return {
          id: init.id,
          prevPos3d: init.pos3d,
          nextPos3d: curPos3d,
        };
      }).filter(d => {
        const dx = d.nextPos3d[0] - d.prevPos3d[0];
        const dy = d.nextPos3d[1] - d.prevPos3d[1];
        const dz = d.nextPos3d[2] - d.prevPos3d[2];
        return Math.hypot(dx, dy, dz) > 1e-3;
      });

      if (deltas.length > 0) {
        ctx.store.applyTransaction(
          {
            type: 'rotate_atoms_3d',
            deltas,
          },
          ctx.targetDocId
        );
      }
    }
    ctx.requestRepaint();
    return;
  }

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

  if (state.dragTable) {
    const tableState = state.dragTable;
    actions.setState(prev => ({ ...prev, dragTable: null }));
    const [sx, sy] = tableState.start;
    const dx = Math.abs(wx - sx);
    const dy = Math.abs(wy - sy);
    if (dx < 6 && dy < 6) {
      // Single click: open in-place popover for rows x cols
      ctx.openInputPopover?.({
        wx: sx,
        wy: sy,
        type: 'table',
      });
    } else {
      // Drag: commit table with dragged bounding box and calculated rows/cols
      const minX = Math.min(sx, wx);
      const maxX = Math.max(sx, wx);
      const minY = Math.min(sy, wy);
      const maxY = Math.max(sy, wy);
      await ctx.store.applyChemTool(
        {
          action: 'AddTable',
          payload: {
            bounds: [minX, minY, maxX, maxY],
            rows: tableState.rows,
            cols: tableState.cols,
            stroke_width: 1.0,
          },
        },
        ctx.targetDocId
      );
      ctx.requestRepaint();
    }
    return;
  }

  if (state.dragChain) {
    const chainState = state.dragChain;
    actions.setState(prev => ({ ...prev, dragChain: null }));
    const [sx, sy] = chainState.start;
    const dx = Math.abs(wx - sx);
    const dy = Math.abs(wy - sy);
    if (dx < 6 && dy < 6) {
      // Single click: open in-place popover for carbons count
      ctx.openInputPopover?.({
        wx: sx,
        wy: sy,
        type: 'chain',
        chainType: chainState.chainType,
      });
    } else {
      // Drag: commit generated chain points
      const count = chainState.points.length;
      const toolId = `${chainState.chainType}:${count}`;
      const target = resolveStructureTarget(sx, sy, ctx);
      await handleStructureToolClick(toolId, sx, sy, ctx, 0, 1.0, target);
      ctx.requestRepaint();
    }
    return;
  }

  if (state.dragPlacement) {
    const placement = state.dragPlacement;
    const [cx, cy] = placement.start;
    const rotationAngle = placement.angle || 0;
    const scale = placement.scale || 1.0;
    const target = placement.target;

    actions.setState(prev => ({
      ...prev,
      dragPlacement: null,
      placementRotation: 0,
      placementScale: 1.0,
    }));

    if (isStructureTool(placement.tool)) {
      await handleStructureToolClick(placement.tool, cx, cy, ctx, rotationAngle, scale, target);
      // Immediately evaluate preview after placement so ghost preview doesn't jump to an un-snapped canonical ring
      const nextResolved = resolveStructureTarget(wx, wy, ctx);
      const nextTargetKey = nextResolved.type === 'Bond'
        ? `bond_${nextResolved.id}`
        : nextResolved.type === 'Atom'
        ? `atom_${nextResolved.id}`
        : null;

      actions.setState(prev => ({
        ...prev,
        structurePreviewTargetKey: nextTargetKey,
      }));

      if (nextTargetKey) {
        const preview = await ctx.store.getStructurePreview(placement.tool, nextResolved, 0, 1.0, ctx.targetDocId);
        actions.setState(prev => {
          if (prev.structurePreviewTargetKey === nextTargetKey) {
            return { ...prev, structurePreview: preview };
          }
          return prev;
        });
      } else {
        actions.setState(prev => ({
          ...prev,
          structurePreview: null,
          structurePreviewTargetKey: null,
        }));
      }
      ctx.requestRepaint();
    } else if (primitiveRegistry.has(placement.tool)) {
      actions.setState(prev => ({
        ...prev,
        structurePreview: null,
        structurePreviewTargetKey: null,
      }));
      const handled = await handlePrimitivePlacement(placement.tool, cx, cy, ctx, rotationAngle, scale);
      if (!handled) {
        await handleStructureToolClick(placement.tool, cx, cy, ctx, rotationAngle, scale, target);
      }
    } else if (placement.tool === 'template' && placement.template) {
      const tmpl = placement.template;
      actions.setState(prev => ({
        ...prev,
        structurePreview: null,
        structurePreviewTargetKey: null,
      }));
      if (
        !tmpl.isFigure &&
        tmpl.id &&
        target &&
        (target.type === 'Atom' || target.type === 'Bond')
      ) {
        await handleStructureToolClick(tmpl.id, cx, cy, ctx, rotationAngle, scale, target);
      } else {
        await ctx.store.stampTemplateItem(
          tmpl,
          [Math.round(cx), Math.round(cy)],
          rotationAngle,
          scale,
          ctx.targetDocId
        );
      }
      ctx.requestRepaint();
    } else {
      actions.setState(prev => ({
        ...prev,
        structurePreview: null,
        structurePreviewTargetKey: null,
      }));
    }
    return;
  }

  if (state.isMarquee && state.marqueeBox) {
    const isShift = state.selectionShift;
    const box = state.marqueeBox;
    actions.setState(prev => ({ ...prev, isMarquee: false, marqueeBox: null }));
    const dist = Math.hypot(box.x2 - box.x1, box.y2 - box.y1);
    if (dist < 3.0) {
      await finalizePointSelection(box.x1, box.y1, ctx, isShift);
    } else {
      await finalizeMarqueeSelection(box, ctx, isShift);
    }
    return;
  }

  if (state.isLasso && state.lassoPolygon) {
    const isShift = state.selectionShift;
    const poly = state.lassoPolygon;
    actions.setState(prev => ({ ...prev, isLasso: false, lassoPolygon: null }));
    if (poly.length < 3) {
      await finalizePointSelection(poly[0][0], poly[0][1], ctx, isShift);
    } else {
      await finalizeLassoSelection(poly, ctx, isShift);
    }
    return;
  }

  if (state.draggingSelection) {
    const wasMoved = !!state.selectionMoved;
    const initialMol = state.selectionInitialMolecule;
    const origin = state.selectionDragOrigin || state.selectionDragStart;
    const totalDx = wx - origin[0];
    const totalDy = wy - origin[1];

    actions.setState(prev => ({
      ...prev,
      draggingSelection: false,
      selectionInitialMolecule: null,
      selectionMoved: false,
      selectionDragOrigin: undefined,
    }));

    if (wasMoved && (Math.abs(totalDx) > 0.01 || Math.abs(totalDy) > 0.01)) {
      const atomIds = Array.from(ctx.store.selectedAtomIds);
      const bondIds = Array.from(ctx.store.selectedBondIds);
      const graphicIds = [
        ...Array.from(ctx.store.selectedShapeIds),
        ...Array.from(ctx.store.selectedArrowIds),
        ...Array.from(ctx.store.selectedBracketIds),
      ];
      const textIds = Array.from(ctx.store.selectedTextIds);

      const handled = await ctx.store.translateSelectionWithBackend(
        ctx.targetDocId,
        atomIds,
        bondIds,
        graphicIds,
        textIds,
        totalDx,
        totalDy
      );

      if (!handled && initialMol) {
        const currentMol = ctx.store.getMolecule(ctx.targetDocId);
        ctx.store.setMoleculeWithPrev(currentMol, initialMol, ctx.targetDocId);
      }
    }
    ctx.requestRepaint();
    return;
  }

  if (state.dragStartAtom !== null) {
    const hitAtom = ctx.findAtomNear(wx, wy);
    const bType = parseBondType(ctx.store.activeTool);
    const currentMol = ctx.store.getMolecule(ctx.targetDocId);
    const startAtom = currentMol.atoms.find((a: Atom) => a.id === state.dragStartAtom);
    const dragDist = startAtom ? Math.hypot(wx - startAtom.pos[0], wy - startAtom.pos[1]) : 0;

    if (dragDist < 6.0 && (!hitAtom || hitAtom.id === state.dragStartAtom)) {
      // ChemDraw canonical: single-click on existing atom sprouts a bond at optimal outward angle!
      await handleStructureToolClick('bond_solid', wx, wy, ctx, 0, 1.0, {
        type: 'Atom',
        id: state.dragStartAtom,
      });
    } else if (hitAtom && hitAtom.id !== state.dragStartAtom) {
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
    } else if (!hitAtom && startAtom) {
      const snapped = snapBondPosition(startAtom.pos, [wx, wy]);
      const handled = await ctx.store.applyToolActionWithBackend(
        ctx.store.activeTool,
        snapped,
        undefined,
        undefined,
        state.dragStartAtom,
        ctx.targetDocId
      );
      if (!handled) {
        ctx.store.addAtomAndBond('C', snapped, state.dragStartAtom, bType, ctx.targetDocId);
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
