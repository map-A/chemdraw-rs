import type { Molecule, Atom, ReactionArrow, DrawingBracket } from '../../types/chem';
import type {
  ToolContext,
  DragArrowState,
  DragBracketState,
  DragPlacementState,
  DragShapeState,
  DragTextBoxState,
  DragTableState,
  DragChainState,
  MarqueeBox,
  LassoPolygon,
  SelectionTransformDragState,
} from './toolTypes';
import type { StructurePreviewDto } from '../../api/modules/documentSession';
import {
  docSnapBondCursor,
  docPreviewChain,
  docRotate3DAtoms,
  docSproutOrConnectBond,
  docDeleteSelection,
} from '../../api/modules/domainCalculations';
import {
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
  applySelectionResult,
  collectEraserHitIntoBucket,
  type EraserSweepBucket,
  handleSelectionDrag,
  finalizeMarqueeSelection,
  finalizeLassoSelection,
  finalizePointSelection,
  selectConnectedFragmentWithBackend,
} from './selectHandler';
import {
  finalizeDragArrow,
  finalizeDragBracket,
} from './shapeHandler';

// Monotonic request epochs & deduplication keys to coalesce fast pointer-move RPCs
let rotate3DEpoch = 0;
let chainPreviewEpoch = 0;
let structurePreviewEpoch = 0;
let lastStructurePreviewKey = '';
let bondSnapEpoch = 0;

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
  isErasing?: boolean;
  eraserBucket?: EraserSweepBucket | null;
  dragShape?: DragShapeState | null;
  dragTextBox?: DragTextBoxState | null;
  selectionTransformDrag?: SelectionTransformDragState | null;
}

function selectWithGroupExpansion(
  ctx: ToolContext,
  seedAtoms: number[],
  seedBonds: number[],
  seedArrows: number[],
  seedBrackets: number[],
  seedTexts: number[],
  seedShapes: number[],
  shiftKey: boolean
): void {
  const mol = ctx.store.getMolecule(ctx.targetDocId);
  const aSet = new Set<number>(shiftKey ? ctx.store.selectedAtomIds : []);
  const bSet = new Set<number>(shiftKey ? ctx.store.selectedBondIds : []);
  const arrSet = new Set<number>(shiftKey ? ctx.store.selectedArrowIds : []);
  const brSet = new Set<number>(shiftKey ? ctx.store.selectedBracketIds : []);
  const txSet = new Set<number>(shiftKey ? ctx.store.selectedTextIds : []);
  const shSet = new Set<number>(shiftKey ? ctx.store.selectedShapeIds : []);

  for (const id of seedAtoms) aSet.add(id);
  for (const id of seedBonds) bSet.add(id);
  for (const id of seedArrows) arrSet.add(id);
  for (const id of seedBrackets) brSet.add(id);
  for (const id of seedTexts) txSet.add(id);
  for (const id of seedShapes) shSet.add(id);

  for (const g of mol.groups || []) {
    const hitGroup =
      (g.atom_ids || []).some(id => seedAtoms.includes(id)) ||
      (g.bond_ids || []).some(id => seedBonds.includes(id)) ||
      (g.arrow_ids || []).some(id => seedArrows.includes(id)) ||
      (g.bracket_ids || []).some(id => seedBrackets.includes(id)) ||
      (g.text_ids || []).some(id => seedTexts.includes(id)) ||
      (g.shape_ids || []).some(id => seedShapes.includes(id));
    if (hitGroup) {
      for (const id of g.atom_ids || []) aSet.add(id);
      for (const id of g.bond_ids || []) bSet.add(id);
      for (const id of g.arrow_ids || []) arrSet.add(id);
      for (const id of g.bracket_ids || []) brSet.add(id);
      for (const id of g.text_ids || []) txSet.add(id);
      for (const id of g.shape_ids || []) shSet.add(id);
    }
  }

  ctx.store.setSelection(
    Array.from(aSet),
    Array.from(bSet),
    Array.from(arrSet),
    Array.from(brSet),
    Array.from(txSet),
    Array.from(shSet),
    ctx.targetDocId
  );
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
      store.setSelection([hitAtom.id], [], [], [], [], [], targetDocId);
      ctx.openInlineEditor({
        wx: hitAtom.pos[0],
        wy: hitAtom.pos[1],
        targetAtomId: hitAtom.id,
        initialText: hitAtom.custom_label || hitAtom.element,
      });
    } else if (hitText) {
      store.setSelection([], [], [], [], [hitText.id], [], targetDocId);
      ctx.openInlineEditor({
        wx: hitText.pos[0],
        wy: hitText.pos[1],
        targetAtomId: null,
        targetTextId: hitText.id,
        initialText: hitText.text,
        initialRuns: hitText.runs,
        maxWidth: hitText.max_width ?? null,
        initialAlignment: hitText.alignment,
        initialLineSpacing:
          hitText.line_spacing && hitText.fontSize
            ? hitText.line_spacing / hitText.fontSize
            : undefined,
        rotationDeg: hitText.rotation_angle ?? null,
      });
    } else {
      actions.setState(prev => ({
        ...prev,
        dragTextBox: { start: [wx, wy], current: [wx, wy] },
      }));
    }
    return;
  }

  // 2. Marquee & Lasso Select Tools
  if (tool === 'marquee' || tool === 'lasso') {
    // ChemDraw Double Click / Fast Click behavior on an atom or bond: Select Entire Connected Fragment / Molecule
    if (e.detail === 2) {
      if (hitAtom) {
        const frag = await selectConnectedFragmentWithBackend(targetDocId, hitAtom.id);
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
        const frag = await selectConnectedFragmentWithBackend(targetDocId, undefined, hitBond.id);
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
      if (hitText) {
        store.setSelection([], [], [], [], [hitText.id], [], targetDocId);
        ctx.openInlineEditor({
          wx: hitText.pos[0],
          wy: hitText.pos[1],
          targetAtomId: null,
          targetTextId: hitText.id,
          initialText: hitText.text,
          initialRuns: hitText.runs,
          maxWidth: hitText.max_width ?? null,
          initialAlignment: hitText.alignment,
          initialLineSpacing:
            hitText.line_spacing && hitText.fontSize
              ? hitText.line_spacing / hitText.fontSize
              : undefined,
          rotationDeg: hitText.rotation_angle ?? null,
        });
        return;
      }
    }

    const beginSelectionDrag = () => {
      actions.setState(prev => ({
        ...prev,
        draggingSelection: true,
        selectionDragStart: [wx, wy],
        selectionDragOrigin: [wx, wy],
        selectionInitialMolecule: null,
        selectionMoved: false,
      }));
    };

    // Check unified selection frame Scale (4 corners) & Rotate (top stem) handles + inside-frame drag
    if (!e.shiftKey && e.detail < 2) {
      const selBounds = store.getSelectionBounds(targetDocId);
      if (selBounds) {
        const zoomSafe = Math.max(0.4, ctx.zoom);
        const pad = 5 / zoomSafe;
        const rx = selBounds[0] - pad;
        const ry = selBounds[1] - pad;
        const rw = Math.max(12 / zoomSafe, selBounds[2] - selBounds[0] + pad * 2);
        const rh = Math.max(12 / zoomSafe, selBounds[3] - selBounds[1] + pad * 2);
        const cx = rx + rw * 0.5;
        const cy = ry + rh * 0.5;
        const handleTol = 8 / zoomSafe;

        // Top circular rotation handle
        const rotHx = cx;
        const rotHy = ry - 18 / zoomSafe;
        if (Math.hypot(wx - rotHx, wy - rotHy) <= handleTol) {
          actions.setState(prev => ({
            ...prev,
            selectionTransformDrag: {
              mode: 'rotate',
              pivot: [cx, cy],
              startDist: 1,
              startAngle: Math.atan2(wy - cy, wx - cx),
              scale: 1.0,
              angleRad: 0,
            },
          }));
          return;
        }

        // 4 corner proportional scale handles
        const corners: [number, number][] = [
          [rx, ry],
          [rx + rw, ry],
          [rx + rw, ry + rh],
          [rx, ry + rh],
        ];
        for (const [chx, chy] of corners) {
          if (Math.hypot(wx - chx, wy - chy) <= handleTol) {
            actions.setState(prev => ({
              ...prev,
              selectionTransformDrag: {
                mode: 'scale',
                pivot: [cx, cy],
                startDist: Math.max(8, Math.hypot(wx - cx, wy - cy)),
                startAngle: 0,
                scale: 1.0,
                angleRad: 0,
              },
            }));
            return;
          }
        }

        if (wx >= rx && wx <= rx + rw && wy >= ry && wy <= ry + rh) {
          beginSelectionDrag();
          return;
        }
      }
    }

    if (hitAtom) {
      if (!store.selectedAtomIds.has(hitAtom.id)) {
        selectWithGroupExpansion(ctx, [hitAtom.id], [], [], [], [], [], e.shiftKey);
      }
      beginSelectionDrag();
    } else if (hitBond) {
      if (!store.selectedBondIds.has(hitBond.id)) {
        selectWithGroupExpansion(ctx, [hitBond.source, hitBond.target], [hitBond.id], [], [], [], [], e.shiftKey);
      }
      beginSelectionDrag();
    } else if (hitShape) {
      if (!store.selectedShapeIds.has(hitShape.id)) {
        selectWithGroupExpansion(ctx, [], [], [], [], [], [hitShape.id], e.shiftKey);
      }
      beginSelectionDrag();
    } else if (hitText) {
      if (!store.selectedTextIds.has(hitText.id)) {
        selectWithGroupExpansion(ctx, [], [], [], [], [hitText.id], [], e.shiftKey);
      }
      beginSelectionDrag();
    } else if (hitArrow) {
      if (!store.selectedArrowIds.has(hitArrow.id)) {
        selectWithGroupExpansion(ctx, [], [], [hitArrow.id], [], [], [], e.shiftKey);
      }
      beginSelectionDrag();
    } else if (hitBracket) {
      if (!store.selectedBracketIds.has(hitBracket.id)) {
        selectWithGroupExpansion(ctx, [], [], [], [hitBracket.id], [], [], e.shiftKey);
      }
      beginSelectionDrag();
    } else {
      // Authoritative backend XCDX scene hit-test (catches curves, BioShapes, captions, and <group>s!)
      const backendHit = await store.selectAtPointWithBackend(
        targetDocId,
        wx,
        wy,
        8.0 / Math.max(0.25, ctx.zoom)
      );
      const hasBackendHit =
        Boolean(backendHit) &&
        ((backendHit!.atom_ids?.length || 0) > 0 ||
          (backendHit!.bond_ids?.length || 0) > 0 ||
          (backendHit!.graphic_ids?.length || 0) > 0 ||
          (backendHit!.text_ids?.length || 0) > 0);
      if (hasBackendHit && backendHit) {
        applySelectionResult(backendHit, ctx, e.shiftKey);
        beginSelectionDrag();
        return;
      }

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
      const frag = await selectConnectedFragmentWithBackend(targetDocId, hitAtom?.id, hitBond?.id);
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

  // 4. Eraser Tool (supports click-to-erase and continuous drag-sweep erasing)
  if (tool === 'eraser') {
    const bucket: EraserSweepBucket = {
      atomIds: new Set(),
      bondIds: new Set(),
      arrowIds: new Set(),
      bracketIds: new Set(),
      textIds: new Set(),
      shapeIds: new Set(),
    };
    collectEraserHitIntoBucket(wx, wy, ctx, bucket);
    actions.setState(prev => ({
      ...prev,
      isErasing: true,
      eraserBucket: bucket,
    }));
    ctx.requestRepaint();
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

  // Atomic & Hybrid Orbitals (Direct 1-click stamp onto hovered atom or blank canvas)
  if (tool === 'orbital') {
    await store.stampOrbitalAt(
      store.activeOrbitalPreset,
      hitAtom ? hitAtom.id : null,
      [wx, wy],
      targetDocId
    );
    ctx.requestRepaint();
    return;
  }

  // Drawing Elements (Rectangles, Rounded Rects, Ovals, Circles, Lines)
  if (tool === 'shape_rect' || tool === 'shape_oval') {
    const preset = store.activeShapePreset;
    const resolvedShapeType =
      tool === 'shape_oval'
        ? preset.shapeType === 'circle'
          ? 'circle'
          : 'oval'
        : preset.shapeType === 'oval' || preset.shapeType === 'circle'
          ? 'rectangle'
          : preset.shapeType;
    actions.setState((prev) => ({
      ...prev,
      dragShape: {
        start: [wx, wy],
        current: [wx, wy],
        shapeType: resolvedShapeType,
        filled: preset.filled,
        dashed: preset.dashed,
      },
    }));
    return;
  }

  // 4. Universal Rotatable & Scalable Primitives (Rings, Chains, Templates, or registered custom primitives)
  if (isStructureTool(tool) || primitiveRegistry.has(tool)) {
    const snapTarget = isStructureTool(tool)
      ? resolveStructureTarget(wx, wy, ctx, tool, e.shiftKey)
      : undefined;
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
    if (snapTarget) {
      const reqTarget =
        snapTarget.type === 'BlankSpace'
          ? { type: 'BlankSpace' as const, id: [0, 0] as [number, number] }
          : snapTarget;
      const reqEpoch = ++structurePreviewEpoch;
      lastStructurePreviewKey = `${tool}:${reqTarget.type}:${Array.isArray(reqTarget.id) ? reqTarget.id.join(',') : reqTarget.id}:0:1`;
      void store.getStructurePreview(tool, reqTarget, 0, 1.0, targetDocId).then(preview => {
        if (reqEpoch !== structurePreviewEpoch) return;
        actions.setState(prev => (prev.dragPlacement ? { ...prev, structurePreview: preview } : prev));
        ctx.requestRepaint();
      });
    }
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
    const preset = store.activeBracketPreset;
    const bType: DrawingBracket['bracket_type'] =
      tool === 'bracket_polymer'
        ? 'polymer'
        : tool === 'bracket_square'
          ? 'square'
          : preset.bracketType === 'curly'
            ? 'curly'
            : 'curve';
    const subscript =
      bType === 'polymer' ? preset.subscript || 'n' : preset.subscript || undefined;
    actions.setState((prev) => ({
      ...prev,
      dragBracket: { start: [wx, wy], current: [wx, wy], type: bType, subscript },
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
      // ChemDraw canonical: clicking on blank space generates a standard C-C bond with document bond length
      await handleStructureToolClick(tool, wx, wy, ctx);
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

  if (state.isRotating3D && state.rotate3DInitialAtoms) {
    let dx = e.clientX - state.rotate3DStart[0];
    let dy = e.clientY - state.rotate3DStart[1];
    if (e.shiftKey) {
      if (Math.abs(dx) > Math.abs(dy)) dy = 0;
      else dx = 0;
    }
    const yaw = dx * 0.008;
    const pitch = -dy * 0.008;
    actions.setState((prev) => ({ ...prev, rotate3DStart: [e.clientX, e.clientY] }));
    const atomIds = state.rotate3DInitialAtoms.map((a) => a.id);
    const reqEpoch = ++rotate3DEpoch;
    void docRotate3DAtoms(ctx.targetDocId, atomIds, yaw, pitch, false).then((st) => {
      if (reqEpoch !== rotate3DEpoch) return;
      if (st) void ctx.store.syncBackendState(ctx.targetDocId, st, false);
    });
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

  if (state.selectionTransformDrag) {
    const tf = state.selectionTransformDrag;
    const [px, py] = tf.pivot;
    if (tf.mode === 'scale') {
      const curDist = Math.max(4, Math.hypot(wx - px, wy - py));
      const scale = Math.min(5.0, Math.max(0.2, curDist / tf.startDist));
      actions.setState(prev => ({
        ...prev,
        selectionTransformDrag: prev.selectionTransformDrag
          ? { ...prev.selectionTransformDrag, scale }
          : null,
      }));
    } else {
      let deltaAngle = Math.atan2(wy - py, wx - px) - tf.startAngle;
      if (e.shiftKey) {
        const step = Math.PI / 12;
        deltaAngle = Math.round(deltaAngle / step) * step;
      }
      actions.setState(prev => ({
        ...prev,
        selectionTransformDrag: prev.selectionTransformDrag
          ? { ...prev.selectionTransformDrag, angleRad: deltaAngle }
          : null,
      }));
    }
    ctx.requestRepaint();
    return;
  }

  if (state.dragTextBox) {
    actions.setState(prev => ({
      ...prev,
      dragTextBox: prev.dragTextBox ? { ...prev.dragTextBox, current: [wx, wy] } : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.dragShape) {
    const [sx, sy] = state.dragShape.start;
    let ex = wx;
    let ey = wy;
    if (e.shiftKey || state.dragShape.shapeType === 'circle') {
      if (state.dragShape.shapeType === 'line') {
        const dx = wx - sx;
        const dy = wy - sy;
        const len = Math.hypot(dx, dy);
        const snapRad = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
        ex = sx + Math.cos(snapRad) * len;
        ey = sy + Math.sin(snapRad) * len;
      } else {
        const side = Math.max(Math.abs(wx - sx), Math.abs(wy - sy));
        ex = sx + Math.sign(wx - sx || 1) * side;
        ey = sy + Math.sign(wy - sy || 1) * side;
      }
    }
    actions.setState((prev) => ({
      ...prev,
      dragShape: prev.dragShape ? { ...prev.dragShape, current: [ex, ey] } : null,
    }));
    ctx.requestRepaint();
    return;
  }

  if (state.isErasing && state.eraserBucket) {
    if (collectEraserHitIntoBucket(wx, wy, ctx, state.eraserBucket)) {
      ctx.requestRepaint();
    }
    return;
  }

  if (state.dragChain) {
    const startPt = state.dragChain.start;
    const mode = state.dragChain.chainType === 'chain_snaking' ? 'snaking' : 'acyclic';
    const docBondLen = ctx.store.getDocument(ctx.targetDocId)?.style.bond_length || 30.0;
    const reqEpoch = ++chainPreviewEpoch;
    void docPreviewChain(mode, startPt, [wx, wy], docBondLen).then((points) => {
      if (reqEpoch !== chainPreviewEpoch) return;
      actions.setState((prev) => ({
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
    });
    return;
  }

  if (state.dragPlacement) {
    const [sx, sy] = state.dragPlacement.start;
    const dx = wx - sx;
    const dy = wy - sy;
    const dist = Math.hypot(dx, dy);
    const snapTarget = state.dragPlacement.target;

    // Case A: Ring / Structure Fusion on an existing Bond — dragging across the bond flips the ring face!
    if (snapTarget?.type === 'Bond' && isStructureTool(state.dragPlacement.tool)) {
      const curMol = ctx.store.getMolecule(ctx.targetDocId);
      const targetBond = curMol.bonds.find(b => b.id === snapTarget.id);
      const a1 = targetBond ? curMol.atoms.find(a => a.id === targetBond.source) : undefined;
      const a2 = targetBond ? curMol.atoms.find(a => a.id === targetBond.target) : undefined;
      let flipAngle = 0;
      if (a1 && a2 && dist > 6) {
        const bdx = a2.pos[0] - a1.pos[0];
        const bdy = a2.pos[1] - a1.pos[1];
        const blen = Math.hypot(bdx, bdy) || 1.0;
        const nx = -bdy / blen;
        const ny = bdx / blen;
        const curSide = (wx - a1.pos[0]) * nx + (wy - a1.pos[1]) * ny;
        // Compare against default outward normal direction of existing preview if available
        if (state.structurePreview && state.structurePreview.points.length >= 3) {
          let cx = 0;
          let cy = 0;
          for (const pt of state.structurePreview.points) {
            cx += pt[0];
            cy += pt[1];
          }
          cx /= state.structurePreview.points.length;
          cy /= state.structurePreview.points.length;
          const prevSide = (cx - a1.pos[0]) * nx + (cy - a1.pos[1]) * ny;
          const baseSide = state.dragPlacement.angle ? -prevSide : prevSide;
          if (curSide * baseSide < 0 && Math.abs(curSide) > 4.0) {
            flipAngle = Math.PI;
          }
        }
      }
      if (flipAngle !== state.dragPlacement.angle) {
        const toolId = state.dragPlacement.tool;
        actions.setState(prev => ({
          ...prev,
          dragPlacement: prev.dragPlacement
            ? { ...prev.dragPlacement, current: [wx, wy], angle: flipAngle, scale: 1.0 }
            : null,
          placementRotation: flipAngle,
          placementScale: 1.0,
        }));
        const reqKey = `${toolId}:${snapTarget.type}:${snapTarget.id}:${flipAngle.toFixed(4)}:1`;
        if (reqKey !== lastStructurePreviewKey) {
          lastStructurePreviewKey = reqKey;
          const reqEpoch = ++structurePreviewEpoch;
          void ctx.store.getStructurePreview(toolId, snapTarget, flipAngle, 1.0, ctx.targetDocId).then(preview => {
            if (reqEpoch !== structurePreviewEpoch) return;
            actions.setState(prev => ({ ...prev, structurePreview: preview }));
            ctx.requestRepaint();
          });
        }
      }
      return;
    }

    // Case B: Substituent or Spiro Ring on an existing Atom — dragging rotates around the target atom!
    if ((snapTarget?.type === 'Atom' || snapTarget?.type === 'AtomSubstituent') && isStructureTool(state.dragPlacement.tool)) {
      const curMol = ctx.store.getMolecule(ctx.targetDocId);
      const targetAtom = curMol.atoms.find(a => a.id === snapTarget.id);
      const origin = targetAtom ? targetAtom.pos : [sx, sy];
      let angle = 0;
      if (dist > 6) {
        const rawAngle = Math.atan2(wy - origin[1], wx - origin[0]) + Math.PI / 2;
        const step = Math.PI / 12;
        angle = e.altKey ? rawAngle : Math.round(rawAngle / step) * step;
      }
      const toolId = state.dragPlacement.tool;
      if (Math.abs(angle - state.dragPlacement.angle) > 1e-4) {
        actions.setState(prev => ({
          ...prev,
          dragPlacement: prev.dragPlacement
            ? { ...prev.dragPlacement, current: [wx, wy], angle, scale: 1.0 }
            : null,
          placementRotation: angle,
          placementScale: 1.0,
        }));
      }
      const reqKey = `${toolId}:${snapTarget.type}:${snapTarget.id}:${angle.toFixed(4)}:1`;
      if (reqKey !== lastStructurePreviewKey) {
        lastStructurePreviewKey = reqKey;
        const reqEpoch = ++structurePreviewEpoch;
        void ctx.store.getStructurePreview(toolId, snapTarget, angle, 1.0, ctx.targetDocId).then(preview => {
          if (reqEpoch !== structurePreviewEpoch) return;
          actions.setState(prev => (prev.dragPlacement ? { ...prev, structurePreview: preview } : prev));
          ctx.requestRepaint();
        });
      }
      return;
    }

    // Case C: Blank space or Figure template — Authentic ChemDraw locks standard bond length (scale = 1.0)
    // and rotates in 15° steps; holding Alt unlocks free-angle & radial scaling!
    const docBondLen = ctx.store.getDocument(ctx.targetDocId)?.style.bond_length || 30.0;
    let baseRadius = Math.max(16, docBondLen);
    const isFigureTemplate = Boolean(state.dragPlacement.tool === 'template' && state.dragPlacement.template?.isFigure);
    if (state.dragPlacement.tool === 'template' && state.dragPlacement.template?.previewSvg) {
      const vb = String(state.dragPlacement.template.previewSvg).match(/viewBox="([^"]+)"/);
      if (vb) {
        const nums = vb[1].trim().split(/[\s,]+/).map(Number);
        if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
          baseRadius = Math.max(30, Math.hypot(nums[2], nums[3]) * 0.45);
        }
      }
    }

    let angle = 0;
    if (dist > 5 && !isFigureTemplate) {
      const rawAngle = Math.atan2(dy, dx) + Math.PI / 2;
      const step = Math.PI / 12;
      angle = e.altKey ? rawAngle : Math.round(rawAngle / step) * step;
    }

    let scale = 1.0;
    if ((e.altKey || isFigureTemplate) && dist > baseRadius * 0.65) {
      scale = Math.max(0.25, Math.round((dist / baseRadius) * 100) / 100);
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
    if (startAtom) {
      const hitAtom = ctx.findAtomNear(wx, wy);
      if (hitAtom && hitAtom.id !== state.dragStartAtom) {
        actions.setState((prev) => ({ ...prev, dragCurrentPos: hitAtom.pos }));
        ctx.requestRepaint();
      } else {
        const docBondLen = ctx.store.getDocument(ctx.targetDocId)?.style.bond_length || 30.0;
        const reqEpoch = ++bondSnapEpoch;
        void docSnapBondCursor(
          startAtom.pos,
          [wx, wy],
          ctx.store.fixed_angle,
          ctx.store.fixed_length,
          docBondLen
        ).then((snapped) => {
          if (reqEpoch !== bondSnapEpoch) return;
          actions.setState((prev) => ({ ...prev, dragCurrentPos: snapped }));
          ctx.requestRepaint();
        });
      }
    } else {
      actions.setState((prev) => ({ ...prev, dragCurrentPos: [wx, wy] }));
      ctx.requestRepaint();
    }
    return;
  }

  // Hover detection (Authentic ChemDraw: highlight hovered Atom/Bond only; no floating ghost ring until mouseDown!)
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

  if (state.selectionTransformDrag) {
    const tf = state.selectionTransformDrag;
    actions.setState(prev => ({ ...prev, selectionTransformDrag: null }));
    if (tf.mode === 'scale' && Math.abs(tf.scale - 1.0) > 0.01) {
      await ctx.store.scaleSelected(tf.scale);
    } else if (tf.mode === 'rotate' && Math.abs(tf.angleRad) > 0.005) {
      await ctx.store.rotateSelected(tf.angleRad);
    }
    ctx.requestRepaint();
    return;
  }

  if (state.dragTextBox) {
    const textDrag = state.dragTextBox;
    actions.setState(prev => ({ ...prev, dragTextBox: null }));
    const [sx, sy] = textDrag.start;
    const dx = Math.abs(wx - sx);
    if (dx >= 14) {
      const leftX = Math.min(sx, wx);
      const topY = Math.min(sy, wy);
      const baselineOffset = (ctx.store.currentFont.size || 12) * 0.85;
      ctx.openInlineEditor({
        wx: leftX,
        wy: topY + baselineOffset,
        targetAtomId: null,
        initialText: '',
        maxWidth: Math.max(36, Math.round(dx)),
      });
    } else {
      ctx.openInlineEditor({
        wx: sx,
        wy: sy,
        targetAtomId: null,
        initialText: '',
        maxWidth: null,
      });
    }
    ctx.requestRepaint();
    return;
  }

  if (state.dragShape) {
    const shapeDrag = state.dragShape;
    actions.setState((prev) => ({ ...prev, dragShape: null }));
    const [sx, sy] = shapeDrag.start;
    const [ex, ey] = shapeDrag.current;
    if (Math.hypot(ex - sx, ey - sy) > 4) {
      if (shapeDrag.shapeType === 'line') {
        ctx.store.addShape(
          [sx, sy],
          [ex, ey],
          'line',
          false,
          Boolean(shapeDrag.dashed),
          ctx.targetDocId
        );
      } else {
        ctx.store.addShape(
          [Math.min(sx, ex), Math.min(sy, ey)],
          [Math.max(sx, ex), Math.max(sy, ey)],
          shapeDrag.shapeType,
          Boolean(shapeDrag.filled),
          Boolean(shapeDrag.dashed),
          ctx.targetDocId
        );
      }
    }
    ctx.requestRepaint();
    return;
  }

  if (state.isErasing) {
    const bucket = state.eraserBucket;
    actions.setState(prev => ({ ...prev, isErasing: false, eraserBucket: null }));
    if (bucket) {
      collectEraserHitIntoBucket(wx, wy, ctx, bucket);
      const atomIds = Array.from(bucket.atomIds);
      const bondIds = Array.from(bucket.bondIds);
      const arrowIds = Array.from(bucket.arrowIds);
      const bracketIds = Array.from(bucket.bracketIds);
      const textIds = Array.from(bucket.textIds);
      const shapeIds = Array.from(bucket.shapeIds);
      if (
        atomIds.length > 0 ||
        bondIds.length > 0 ||
        arrowIds.length > 0 ||
        bracketIds.length > 0 ||
        textIds.length > 0 ||
        shapeIds.length > 0
      ) {
        ctx.store.clearSelection(ctx.targetDocId);
        const st = await docDeleteSelection(
          ctx.targetDocId,
          atomIds,
          bondIds,
          arrowIds,
          bracketIds,
          textIds,
          shapeIds
        );
        if (st) {
          await ctx.store.syncBackendState(ctx.targetDocId, st);
        }
      }
    }
    ctx.requestRepaint();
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
    } else if (chainState.points.length >= 2) {
      // Drag: commit exact dragged chain polyline (preserving angle & snaking bends)
      const startTarget = resolveStructureTarget(sx, sy, ctx);
      await ctx.store.applyChemTool(
        {
          action: 'ChainPoints',
          payload: {
            points: chainState.points,
            attach_atom_id: startTarget.type === 'Atom' ? startTarget.id : null,
          },
        },
        ctx.targetDocId
      );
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
      structurePreview: null,
      structurePreviewTargetKey: null,
    }));

    if (isStructureTool(placement.tool)) {
      await handleStructureToolClick(placement.tool, cx, cy, ctx, rotationAngle, scale, target);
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

      await ctx.store.translateSelectionWithBackend(
        ctx.targetDocId,
        atomIds,
        bondIds,
        graphicIds,
        textIds,
        totalDx,
        totalDy
      );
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
      await handleStructureToolClick(ctx.store.activeTool, wx, wy, ctx, 0, 1.0, {
        type: 'Atom',
        id: state.dragStartAtom,
      });
    } else if (hitAtom && hitAtom.id !== state.dragStartAtom && startAtom) {
      ctx.store.clearSelection(ctx.targetDocId);
      const res = await docSproutOrConnectBond(
        ctx.targetDocId,
        state.dragStartAtom,
        startAtom.pos,
        hitAtom.pos,
        hitAtom.id,
        bType,
        'C'
      );
      if (res?.document_state) {
        await ctx.store.syncBackendState(ctx.targetDocId, res.document_state);
      }
    } else if (!hitAtom && startAtom) {
      ctx.store.clearSelection(ctx.targetDocId);
      const docBondLen = ctx.store.getDocument(ctx.targetDocId)?.style.bond_length || 30.0;
      const snapped =
        state.dragCurrentPos ||
        (await docSnapBondCursor(startAtom.pos, [wx, wy], ctx.store.fixed_angle, ctx.store.fixed_length, docBondLen));
      const res = await docSproutOrConnectBond(
        ctx.targetDocId,
        state.dragStartAtom,
        startAtom.pos,
        snapped,
        null,
        bType,
        'C'
      );
      if (res?.document_state) {
        await ctx.store.syncBackendState(ctx.targetDocId, res.document_state);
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
