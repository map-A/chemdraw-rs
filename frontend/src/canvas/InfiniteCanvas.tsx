import { useTranslation } from '../i18n';
import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { useDocumentStore, useToolboxStore } from '../store';
import {
  getEditableTextElement,
  isExplorerTreeFocused,
  wasEditActionRecentlyHandled,
} from '../menus/editFocusRouter';
import { activateOrCycleToolByHotkey } from '@/components/toolbars/chem_tools';
import type { Atom, Bond, DrawingShape, ElementSymbol, FontSettings, TextAnnotation, TextRun, ReactionArrow, DrawingBracket } from '../types/chem';
import { buildInitialRuns } from '../utils/richTextRuns';


// Modular WebGPU Layer
import { createWgpuChemRenderer, packMoleculeForGpu, type WgpuChemCanvas } from './wgpu';

// Modular 2D Renderers
import {
  renderBackground,
  renderGhosts,
  renderTemporaryBond,
  renderMarqueeBox,
  renderLassoPath,
  renderCrosshair,
  renderCadRuler,
  renderVectorScene,
  hitTestSceneLocal,
  type LiveSceneTransform,
} from './renderers';

// Modular Tool Handlers & Dispatcher
import type {
  ToolContext,
  CanvasInteractiveState,
  DispatcherActions,
} from './tools';
import {
  dispatchMouseDown,
  dispatchMouseMove,
  dispatchMouseUp,
  commitInlineText,
  resolveStructureTarget,
} from './tools';

// Modular Overlays
import {
  CanvasContextMenu,
  CanvasInlineEditor,
  CanvasInputPopover,
  WgpuStatusBadge,
} from './overlays';

export interface InfiniteCanvasProps {
  docId?: string;
}

export const InfiniteCanvas: React.FC<InfiniteCanvasProps> = ({ docId }) => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const currentDoc = (docId ? store.getDocument(docId) : null) || store.activeDoc;
  const targetDocId = docId || store.activeDocId;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gpuCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wgpuRendererRef = useRef<WgpuChemCanvas | null>(null);
  const [isWebGpuActive, setIsWebGpuActive] = useState(false);

  // Pan / Zoom state synced with active document tab
  const [pan, setPan] = useState<[number, number]>(() => currentDoc?.pan || [0, 0]);
  const [zoom, setZoom] = useState<number>(() => currentDoc?.zoom || 1.0);

  // Track current docId & store-driven viewport changes (fitToPage / fitToScreen / menu zoom)
  const prevDocIdRef = useRef<string>(targetDocId);
  const syncingFromStoreRef = useRef(false);
  useEffect(() => {
    if (prevDocIdRef.current !== targetDocId) {
      prevDocIdRef.current = targetDocId;
      if (currentDoc) {
        syncingFromStoreRef.current = true;
        setPan(currentDoc.pan || [0, 0]);
        setZoom(Math.max(0.1, Number.isFinite(currentDoc.zoom) ? currentDoc.zoom : 1.0));
      }
    }
  }, [targetDocId, currentDoc]);

  useEffect(() => {
    return store.subscribeViewport(() => {
      const doc = (docId ? store.getDocument(docId) : null) || store.activeDoc;
      if (!doc) return;
      const nextZoom = Math.max(0.1, Number.isFinite(doc.zoom) ? doc.zoom : 1.0);
      const nextPan: [number, number] = [
        Number.isFinite(doc.pan[0]) ? doc.pan[0] : 0,
        Number.isFinite(doc.pan[1]) ? doc.pan[1] : 0,
      ];
      syncingFromStoreRef.current = true;
      setPan((prev) => (prev[0] === nextPan[0] && prev[1] === nextPan[1] ? prev : nextPan));
      setZoom((prev) => (Math.abs(prev - nextZoom) < 1e-5 ? prev : nextZoom));
    });
  }, [store, docId]);

  useEffect(() => {
    if (syncingFromStoreRef.current) {
      syncingFromStoreRef.current = false;
      return;
    }
    if (currentDoc && prevDocIdRef.current === targetDocId) {
      currentDoc.pan = pan;
      currentDoc.zoom = zoom;
    }
  }, [pan, zoom, currentDoc, targetDocId]);

  useEffect(() => {
    if (
      currentDoc &&
      !currentDoc.renderScene &&
      (currentDoc.molecule.atoms.length > 0 ||
        (currentDoc.molecule.shapes && currentDoc.molecule.shapes.length > 0) ||
        (currentDoc.molecule.texts && currentDoc.molecule.texts.length > 0) ||
        (currentDoc.molecule.arrows && currentDoc.molecule.arrows.length > 0) ||
        (currentDoc.molecule.brackets && currentDoc.molecule.brackets.length > 0))
    ) {
      store.refreshNativeRaster(currentDoc.id);
    }
  }, [
    currentDoc?.id,
    currentDoc?.renderScene,
    currentDoc?.molecule?.atoms.length,
    currentDoc?.molecule?.shapes?.length,
    currentDoc?.molecule?.texts?.length,
    currentDoc?.molecule?.arrows?.length,
    currentDoc?.molecule?.brackets?.length,
    store,
  ]);

  // Unified Viewport Interaction State
  const [interactiveState, setInteractiveState] = useState<CanvasInteractiveState>({
    isPanning: false,
    panStart: [0, 0],
    dragStartAtom: null,
    dragCurrentPos: null,
    cursorPos: null,
    isMarquee: false,
    marqueeBox: null,
    isLasso: false,
    lassoPolygon: null,
    selectionShift: false,
    draggingSelection: false,
    selectionDragStart: [0, 0],
    dragArrow: null,
    dragBracket: null,
    dragPlacement: null,
    placementRotation: 0,
    placementScale: 1.0,
    selectionInitialMolecule: null,
    isRotating3D: false,
    rotate3DStart: [0, 0],
    rotate3DInitialAtoms: null,
    rotate3DCentroid: null,
  });

  // Overlays State
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    targetAtomId?: number | null;
    targetBondId?: number | null;
  }>({ visible: false, x: 0, y: 0 });

  const [inlineEditor, setInlineEditor] = useState<{
    visible: boolean;
    wx: number;
    wy: number;
    targetAtomId: number | null;
    targetTextId?: number | null;
    maxWidth?: number | null;
    rotationDeg?: number | null;
  }>({ visible: false, wx: 0, wy: 0, targetAtomId: null, targetTextId: null, maxWidth: null, rotationDeg: null });

  const [inputPopover, setInputPopover] = useState<{
    visible: boolean;
    wx: number;
    wy: number;
    type: 'table' | 'chain';
    chainType?: 'chain_acyclic' | 'chain_snaking';
  }>({ visible: false, wx: 0, wy: 0, type: 'table' });
  const [editorText, setEditorText] = useState('');
  const [editorRuns, setEditorRuns] = useState<TextRun[]>([]);
  const inlineInputRef = useRef<HTMLTextAreaElement>(null);

  // CAD Guide Settings (Reactive with ToolboxStore and Quick CAD HUD)
  const showGrid = toolbox.showGrid;
  const snapToGrid = toolbox.snapToGrid;
  const showCrosshair = toolbox.showCrosshair;
  const showRuler = toolbox.showRuler;

  const cachedHitRef = useRef<{
    mol: unknown;
    scene: unknown;
    wx: number;
    wy: number;
    zoom: number;
    hit: ReturnType<typeof hitTestSceneLocal>;
  } | null>(null);

  // Coordinate Conversion: Screen -> World
  const safeCanvasZoom = Math.max(0.05, Number.isFinite(zoom) ? zoom : 1.0);
  const screenToWorld = useCallback(
    (sx: number, sy: number): [number, number] => {
      return [(sx - pan[0]) / safeCanvasZoom, (sy - pan[1]) / safeCanvasZoom];
    },
    [pan, safeCanvasZoom]
  );

  // 0ms Synchronous Spatial Hit-Testing Helpers (using in-memory Molecule + RenderScene hit_boxes)
  const getLocalHit = useCallback(
    (wx: number, wy: number) => {
      if (!currentDoc) return null;
      const cached = cachedHitRef.current;
      if (
        cached &&
        cached.mol === currentDoc.molecule &&
        cached.scene === currentDoc.renderScene &&
        cached.wx === wx &&
        cached.wy === wy &&
        cached.zoom === zoom
      ) {
        return cached.hit;
      }
      const hit = hitTestSceneLocal(currentDoc.molecule, currentDoc.renderScene, wx, wy, zoom);
      cachedHitRef.current = {
        mol: currentDoc.molecule,
        scene: currentDoc.renderScene,
        wx,
        wy,
        zoom,
        hit,
      };
      return hit;
    },
    [currentDoc, zoom]
  );

  const findAtomNear = useCallback(
    (wx: number, wy: number): Atom | null => {
      const id = getLocalHit(wx, wy)?.atomId;
      if (id == null || !currentDoc) return null;
      return currentDoc.molecule.atoms.find((a) => a.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  const findBondNear = useCallback(
    (wx: number, wy: number): Bond | null => {
      const id = getLocalHit(wx, wy)?.bondId;
      if (id == null || !currentDoc) return null;
      return currentDoc.molecule.bonds.find((b) => b.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  const findShapeNear = useCallback(
    (wx: number, wy: number): DrawingShape | null => {
      const id = getLocalHit(wx, wy)?.shapeId;
      if (id == null || !currentDoc?.molecule.shapes) return null;
      return currentDoc.molecule.shapes.find((s) => s.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  const findTextNear = useCallback(
    (wx: number, wy: number): TextAnnotation | null => {
      const id = getLocalHit(wx, wy)?.textId;
      if (id == null || !currentDoc?.molecule.texts) return null;
      return currentDoc.molecule.texts.find((tx) => tx.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  const findArrowNear = useCallback(
    (wx: number, wy: number): ReactionArrow | null => {
      const id = getLocalHit(wx, wy)?.arrowId;
      if (id == null || !currentDoc?.molecule.arrows) return null;
      return currentDoc.molecule.arrows.find((arr) => arr.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  const findBracketNear = useCallback(
    (wx: number, wy: number): DrawingBracket | null => {
      const id = getLocalHit(wx, wy)?.bracketId;
      if (id == null || !currentDoc?.molecule.brackets) return null;
      return currentDoc.molecule.brackets.find((br) => br.id === id) || null;
    },
    [currentDoc, getLocalHit]
  );

  // Initialize Rust WGPU Engine (via crates/chem-render)
  useEffect(() => {
    let mounted = true;
    if (gpuCanvasRef.current) {
      createWgpuChemRenderer(gpuCanvasRef.current).then(renderer => {
        if (mounted && renderer) {
          wgpuRendererRef.current = renderer;
          setIsWebGpuActive(true);
        }
      });
    }
    return () => {
      mounted = false;
      if (wgpuRendererRef.current) {
        try {
          wgpuRendererRef.current.free();
        } catch {
          // cleanup
        }
        wgpuRendererRef.current = null;
      }
    };
  }, []);

  // Main Render Loop
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (width > 50 && height > 50 && (store.viewportSize[0] !== width || store.viewportSize[1] !== height)) {
      store.setViewportSize(width, height);
    }

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    const targetDoc = (docId ? store.getDocument(docId) : null) || store.activeDoc;
    if (!targetDoc) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const mol = targetDoc.molecule;

    // Fast O(1) atom lookup table for rendering selection/hover overlays
    const atomMap = new Map<number, Atom>();
    for (const a of mol.atoms) {
      atomMap.set(a.id, a);
    }

    // 1. WebGPU Accelerated Geometry Pass (active for ultra-scale molecules > 1500 atoms)
    const isNativeSceneActive = Boolean(targetDoc?.renderScene);
    const isUltraScale = mol.atoms.length > 1500;
    const wgpuRenderer = !isNativeSceneActive && isUltraScale ? wgpuRendererRef.current : null;
    if (wgpuRenderer && gpuCanvasRef.current) {
      const gpuCanvas = gpuCanvasRef.current;
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (gpuCanvas.width !== targetW || gpuCanvas.height !== targetH) {
        gpuCanvas.width = targetW;
        gpuCanvas.height = targetH;
        wgpuRenderer.resize(targetW, targetH);
      }

      const hoveredAtom = interactiveState.cursorPos
        ? findAtomNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
        : null;
      const hoveredBond = interactiveState.cursorPos
        ? findBondNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
        : null;

      const { atomsData, bondsData } = packMoleculeForGpu(
        mol,
        targetDoc.selectedAtomIds,
        targetDoc.selectedBondIds,
        hoveredAtom?.id,
        hoveredBond?.id
      );

      wgpuRenderer.set_viewport(pan[0] * dpr, pan[1] * dpr, zoom * dpr);
      wgpuRenderer.update_geometry(atomsData, bondsData);
      try {
        wgpuRenderer.render();
      } catch (err) {
        console.error('WGPU Render failed:', err);
      }

      ctx.clearRect(0, 0, width, height);
    } else {
      if (wgpuRendererRef.current && gpuCanvasRef.current) {
        // Clear background GPU canvas when using 2D publisher-grade pipeline
        wgpuRendererRef.current.update_geometry(new Float32Array(0), new Float32Array(0));
        try { wgpuRendererRef.current.render(); } catch {}
      }
      // 2D Publisher-Grade Paper-on-Pasteboard Background & Grid
      renderBackground(ctx, width, height, pan, zoom, showGrid, dpr, targetDoc.style.bg_color, targetDoc.pageSetup);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.translate(pan[0], pan[1]);
    ctx.scale(zoom, zoom);

    // Viewport Culling Bounds
    const activeZoom = Math.max(0.05, Number.isFinite(zoom) ? zoom : 1.0);
    const viewMargin = 80 / activeZoom;
    const viewBounds = {
      minX: -pan[0] / activeZoom - viewMargin,
      maxX: (width - pan[0]) / activeZoom + viewMargin,
      minY: -pan[1] / activeZoom - viewMargin,
      maxY: (height - pan[1]) / activeZoom + viewMargin,
    };

    const hoveredAtom = interactiveState.cursorPos
      ? findAtomNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
      : (targetDoc.hoveredAtomId ? atomMap.get(targetDoc.hoveredAtomId) : null);
    const hoveredBond = interactiveState.cursorPos
      ? findBondNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
      : (targetDoc.hoveredBondId ? mol.bonds.find((b) => b.id === targetDoc.hoveredBondId) : null);

    const isSelectionDragging = Boolean(
      interactiveState.draggingSelection &&
      interactiveState.selectionMoved &&
      interactiveState.selectionDragOrigin &&
      interactiveState.cursorPos
    );
    const liveSelectionDx = isSelectionDragging
      ? interactiveState.cursorPos![0] - interactiveState.selectionDragOrigin![0]
      : 0;
    const liveSelectionDy = isSelectionDragging
      ? interactiveState.cursorPos![1] - interactiveState.selectionDragOrigin![1]
      : 0;

    const transformDrag = interactiveState.selectionTransformDrag;
    let liveTransform: LiveSceneTransform | null = null;
    if (isSelectionDragging || transformDrag) {
      const selectedGraphicIds = new Set<number>();
      for (const id of targetDoc.selectedShapeIds) selectedGraphicIds.add(id);
      for (const id of targetDoc.selectedArrowIds) selectedGraphicIds.add(id);
      for (const id of targetDoc.selectedBracketIds) selectedGraphicIds.add(id);

      liveTransform = transformDrag
        ? {
            mode: transformDrag.mode,
            dx: 0,
            dy: 0,
            pivot: transformDrag.pivot,
            scale: transformDrag.scale,
            angleRad: transformDrag.angleRad,
            selectedAtomIds: targetDoc.selectedAtomIds,
            selectedBondIds: targetDoc.selectedBondIds,
            selectedGraphicIds,
            selectedTextIds: targetDoc.selectedTextIds,
            mol,
            strokeWidth: targetDoc.style.bond_stroke_width || 1.0,
          }
        : {
            mode: 'translate',
            dx: liveSelectionDx,
            dy: liveSelectionDy,
            pivot: [0, 0],
            scale: 1.0,
            angleRad: 0,
            selectedAtomIds: targetDoc.selectedAtomIds,
            selectedBondIds: targetDoc.selectedBondIds,
            selectedGraphicIds,
            selectedTextIds: targetDoc.selectedTextIds,
            mol,
            strokeWidth: targetDoc.style.bond_stroke_width || 1.0,
          };
    }

    // 1. Authoritative XCDX / Vector RenderScene Layout Pass (120fps Path2D + Live Transform)
    if (targetDoc.renderScene) {
      renderVectorScene(ctx, targetDoc.renderScene, liveTransform, viewBounds);
    }

    // 2. Clean ChemDraw Unified Selection Frame (8 handles + top rotation handle)
    const unifiedSelBounds = store.getSelectionBounds(targetDoc.id);
    if (unifiedSelBounds) {
      const zoomSafe = Math.max(0.4, zoom);
      const pad = 5 / zoomSafe;
      let rx = unifiedSelBounds[0] - pad;
      let ry = unifiedSelBounds[1] - pad;
      let rw = Math.max(12 / zoomSafe, unifiedSelBounds[2] - unifiedSelBounds[0] + pad * 2);
      let rh = Math.max(12 / zoomSafe, unifiedSelBounds[3] - unifiedSelBounds[1] + pad * 2);

      ctx.save();
      if (transformDrag?.mode === 'scale') {
        const [px, py] = transformDrag.pivot;
        rx = px + (rx - px) * transformDrag.scale;
        ry = py + (ry - py) * transformDrag.scale;
        rw *= transformDrag.scale;
        rh *= transformDrag.scale;
      } else if (transformDrag?.mode === 'rotate') {
        const [px, py] = transformDrag.pivot;
        ctx.translate(px, py);
        ctx.rotate(transformDrag.angleRad);
        ctx.translate(-px, -py);
      } else if (isSelectionDragging) {
        rx += liveSelectionDx;
        ry += liveSelectionDy;
      }

      ctx.fillStyle = 'rgba(14, 165, 233, 0.045)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.2 / zoom;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);

      // Top circular rotation handle + stem
      const rotHx = rx + rw * 0.5;
      const rotHy = ry - 18 / zoomSafe;
      ctx.beginPath();
      ctx.moveTo(rotHx, ry);
      ctx.lineTo(rotHx, rotHy);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(rotHx, rotHy, 4 / zoomSafe, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 8 crisp ChemDraw resize/frame handles
      const hs = 5 / zoom;
      const handlePts: [number, number][] = [
        [rx, ry],
        [rx + rw * 0.5, ry],
        [rx + rw, ry],
        [rx + rw, ry + rh * 0.5],
        [rx + rw, ry + rh],
        [rx + rw * 0.5, ry + rh],
        [rx, ry + rh],
        [rx, ry + rh * 0.5],
      ];
      for (const [hx, hy] of handlePts) {
        ctx.fillRect(hx - hs * 0.5, hy - hs * 0.5, hs, hs);
        ctx.strokeRect(hx - hs * 0.5, hy - hs * 0.5, hs, hs);
      }
      ctx.restore();
    }

    // 3. ChemDraw sky-blue hover indicator for hovered atom
    if (hoveredAtom && !targetDoc.selectedAtomIds.has(hoveredAtom.id) && !isSelectionDragging && !transformDrag) {
      const boxHalf = 7.5 / Math.max(0.5, zoom);
      const cornerR = 2.5 / Math.max(0.5, zoom);
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
      ctx.lineWidth = 1.2 / zoom;
      ctx.beginPath();
      ctx.roundRect(
        hoveredAtom.pos[0] - boxHalf,
        hoveredAtom.pos[1] - boxHalf,
        boxHalf * 2,
        boxHalf * 2,
        cornerR
      );
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 4. ChemDraw sky-blue hover indicator for hovered bond
    if (hoveredBond && !targetDoc.selectedBondIds.has(hoveredBond.id) && !isSelectionDragging && !transformDrag) {
      const a1 = atomMap.get(hoveredBond.source);
      const a2 = atomMap.get(hoveredBond.target);
      if (a1 && a2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.28)';
        ctx.lineWidth = 7 / Math.max(0.5, zoom);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a1.pos[0], a1.pos[1]);
        ctx.lineTo(a2.pos[0], a2.pos[1]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Real-time feedback if an atom is being dragged
    if (interactiveState.dragStartAtom !== null && interactiveState.dragCurrentPos) {
      const draggedAtom = atomMap.get(interactiveState.dragStartAtom);
      if (draggedAtom) {
        const [curX, curY] = interactiveState.dragCurrentPos;
        ctx.save();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        for (const b of mol.bonds) {
          let neighborId: number | null = null;
          if (b.source === draggedAtom.id) neighborId = b.target;
          else if (b.target === draggedAtom.id) neighborId = b.source;
          if (neighborId !== null) {
            const nAtom = atomMap.get(neighborId);
            if (nAtom) {
              ctx.beginPath();
              ctx.moveTo(nAtom.pos[0], nAtom.pos[1]);
              ctx.lineTo(curX, curY);
              ctx.stroke();
            }
          }
        }
        ctx.fillStyle = 'rgba(14, 165, 233, 0.3)';
        ctx.beginPath();
        ctx.arc(curX, curY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 11. Interactive drag preview for arrow or bracket
    if (interactiveState.dragArrow) {
      const { start, current } = interactiveState.dragArrow;
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(start[0], start[1]);
      ctx.lineTo(current[0], current[1]);
      ctx.stroke();
      ctx.restore();
    }
    if (interactiveState.dragBracket) {
      const { start, current } = interactiveState.dragBracket;
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(
        Math.min(start[0], current[0]),
        Math.min(start[1], current[1]),
        Math.abs(current[0] - start[0]),
        Math.abs(current[1] - start[1])
      );
      ctx.restore();
    }
    if (interactiveState.dragTextBox) {
      const { start, current } = interactiveState.dragTextBox;
      const minX = Math.min(start[0], current[0]);
      const minY = Math.min(start[1], current[1]);
      const w = Math.abs(current[0] - start[0]);
      const h = Math.max(20 / activeZoom, Math.abs(current[1] - start[1]));
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.fillStyle = 'rgba(2, 132, 199, 0.06)';
      ctx.lineWidth = 1.4 / activeZoom;
      ctx.setLineDash([4 / activeZoom, 4 / activeZoom]);
      ctx.fillRect(minX, minY, w, h);
      ctx.strokeRect(minX, minY, w, h);
      ctx.restore();
    }

    if (interactiveState.dragShape) {
      const { shapeType, start, current, filled, dashed } = interactiveState.dragShape;
      const minX = Math.min(start[0], current[0]);
      const minY = Math.min(start[1], current[1]);
      const w = Math.abs(current[0] - start[0]);
      const h = Math.abs(current[1] - start[1]);
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.fillStyle = filled ? 'rgba(2, 132, 199, 0.22)' : 'rgba(2, 132, 199, 0.06)';
      ctx.lineWidth = 1.4 / activeZoom;
      if (dashed !== false) {
        ctx.setLineDash([4 / activeZoom, 4 / activeZoom]);
      }
      if (shapeType === 'line') {
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(current[0], current[1]);
        ctx.stroke();
      } else if (shapeType === 'oval' || shapeType === 'circle') {
        ctx.beginPath();
        const rx = shapeType === 'circle' ? Math.max(w, h) * 0.5 : w * 0.5;
        const ry = shapeType === 'circle' ? rx : h * 0.5;
        ctx.ellipse(minX + rx, minY + ry, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (shapeType === 'round_rectangle' && typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(minX, minY, w, h, 6);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(minX, minY, w, h);
        ctx.strokeRect(minX, minY, w, h);
      }
      ctx.restore();
    }

    // Interactive drag preview for Table
    if (interactiveState.dragTable) {
      const { start, current, rows, cols } = interactiveState.dragTable;
      const minX = Math.min(start[0], current[0]);
      const maxX = Math.max(start[0], current[0]);
      const minY = Math.min(start[1], current[1]);
      const maxY = Math.max(start[1], current[1]);
      const w = maxX - minX;
      const h = maxY - minY;
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(minX, minY, w, h);
      for (let r = 1; r < rows; r++) {
        const y = minY + (h * r) / rows;
        ctx.beginPath();
        ctx.moveTo(minX, y);
        ctx.lineTo(maxX, y);
        ctx.stroke();
      }
      for (let c = 1; c < cols; c++) {
        const x = minX + (w * c) / cols;
        ctx.beginPath();
        ctx.moveTo(x, minY);
        ctx.lineTo(x, maxY);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Interactive drag preview for Chain
    if (interactiveState.dragChain) {
      const { points } = interactiveState.dragChain;
      if (points && points.length > 1) {
        ctx.save();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i][0], points[i][1]);
        }
        ctx.stroke();
        for (const pt of points) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 4, 0, Math.PI * 2);
          ctx.fillStyle = '#0284c7';
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 12. Temporary Bond Line during drag
    renderTemporaryBond(ctx, interactiveState.dragStartAtom, interactiveState.dragCurrentPos, atomMap);

    // 12b. Live Eraser Sweep Highlight
    if (interactiveState.isErasing && interactiveState.eraserBucket) {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.8)';
      ctx.lineWidth = 1.5;
      for (const aid of interactiveState.eraserBucket.atomIds) {
        const a = atomMap.get(aid);
        if (a) {
          ctx.beginPath();
          ctx.arc(a.pos[0], a.pos[1], 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      for (const bid of interactiveState.eraserBucket.bondIds) {
        const b = mol.bonds.find(x => x.id === bid);
        const a1 = b ? atomMap.get(b.source) : undefined;
        const a2 = b ? atomMap.get(b.target) : undefined;
        if (a1 && a2) {
          ctx.save();
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.42)';
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a1.pos[0], a1.pos[1]);
          ctx.lineTo(a2.pos[0], a2.pos[1]);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // 13. Tool Ghost Previews (ring/chain/structure ghosts appear only while mouse is held down)
    const ghostPos = interactiveState.dragPlacement
      ? interactiveState.dragPlacement.start
      : interactiveState.cursorPos;
    const ghostAngle = interactiveState.dragPlacement?.angle ?? interactiveState.placementRotation ?? 0;
    const ghostScale = interactiveState.dragPlacement?.scale ?? interactiveState.placementScale ?? 1.0;
    const requiresDragForGhost =
      store.activeTool.startsWith('ring_') ||
      store.activeTool.startsWith('chain_') ||
      (store.activeTool === 'template' && !store.activeTemplate?.isFigure);

    renderGhosts(
      ctx,
      ghostPos,
      store.activeTool,
      (requiresDragForGhost && !interactiveState.dragPlacement) ||
        interactiveState.dragStartAtom !== null ||
        interactiveState.isPanning ||
        interactiveState.isMarquee ||
        Boolean(interactiveState.isErasing),
      store.activeTemplate,
      ghostAngle,
      ghostScale,
      interactiveState.dragPlacement ? interactiveState.structurePreview : null
    );

    // 14. Marquee Selection Box & Lasso Polygon
    renderMarqueeBox(ctx, interactiveState.isMarquee ? interactiveState.marqueeBox : null);
    renderLassoPath(ctx, interactiveState.isLasso ? interactiveState.lassoPolygon : null);

    // 15. Crosshair Overlay
    if (showCrosshair && interactiveState.cursorPos) {
      renderCrosshair(ctx, interactiveState.cursorPos, viewBounds, zoom);
    }

    ctx.restore(); // Restore from world coordinate space

    // 16. CAD Ruler Overlay (Screen Space)
    if (showRuler) {
      renderCadRuler(ctx, width, height, pan, zoom, interactiveState.cursorPos);
    }
  }, [
    pan,
    zoom,
    store,
    docId,
    interactiveState,
    showCrosshair,
    showRuler,
    showGrid,
    findAtomNear,
    findBondNear,
  ]);

  const renderRef = useRef<() => void>(() => {});
  renderRef.current = render;
  const requestStableRepaint = useCallback(() => {
    renderRef.current();
  }, []);

  useEffect(() => {
    renderRef.current();
  }, [render]);

  // Direct subscription to store structural/viewport/hover updates guarantees instant repaint without listener churn
  useEffect(() => {
    const unsubDoc = store.subscribe(() => renderRef.current());
    const unsubViewport = store.subscribeViewport(() => renderRef.current());
    const unsubHover = store.subscribeHover(() => renderRef.current());
    return () => {
      unsubDoc();
      unsubViewport();
      unsubHover();
    };
  }, [store]);

  // Handle Window Resize
  useEffect(() => {
    const handleResize = () => renderRef.current();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Construct ToolContext
  const toolContext: ToolContext = useMemo(
    () => ({
      store,
      targetDocId,
      pan,
      zoom,
      get canvasSize(): [number, number] {
        const c = canvasRef.current;
        return c ? [c.clientWidth || 1200, c.clientHeight || 800] : [1200, 800];
      },
      screenToWorld,
      findAtomNear,
      findBondNear,
      findShapeNear,
      findTextNear,
      findArrowNear,
      findBracketNear,
      requestRepaint: requestStableRepaint,
      openInlineEditor: ({
        wx,
        wy,
        targetAtomId,
        targetTextId,
        initialText,
        initialRuns,
        maxWidth,
        initialAlignment,
        initialLineSpacing,
        rotationDeg,
      }) => {
        const nextFont: Partial<FontSettings> = {};
        if (initialAlignment) nextFont.alignment = initialAlignment;
        if (typeof initialLineSpacing === 'number' && initialLineSpacing > 0) {
          nextFont.lineSpacing = initialLineSpacing;
        }
        if (Object.keys(nextFont).length > 0) {
          store.currentFont = { ...store.currentFont, ...nextFont };
        }
        setEditorText(initialText || '');
        setEditorRuns(
          buildInitialRuns(initialText || '', initialRuns, store.currentFont, store.currentColor)
        );
        setInlineEditor({
          visible: true,
          wx,
          wy,
          targetAtomId: targetAtomId ?? null,
          targetTextId: targetTextId ?? null,
          maxWidth: maxWidth ?? null,
          rotationDeg: rotationDeg ?? null,
        });
      },
      openInputPopover: ({ wx, wy, type, chainType }) => {
        setInputPopover({ visible: true, wx, wy, type, chainType });
      },
    }),
    [store, store.activeTool, targetDocId, pan, zoom, screenToWorld, findAtomNear, findBondNear, findShapeNear, findTextNear, findArrowNear, findBracketNear, requestStableRepaint]
  );

  // Dispatcher Actions
  const dispatcherActions: DispatcherActions = useMemo(
    () => ({
      setState: setInteractiveState,
      setPan,
      openContextMenu: (x, y, targetAtomId, targetBondId) => {
        setContextMenu({ visible: true, x, y, targetAtomId, targetBondId });
      },
      closeContextMenu: () => {
        setContextMenu({ visible: false, x: 0, y: 0 });
      },
    }),
    []
  );

  // Snap world coordinates to 12.5pt (half of 25pt CAD dot grid) when Snap to Grid is enabled,
  // preserving exact hit-testing on existing atoms/bonds/graphics and allowing Alt/Option bypass.
  const resolvePointerWorld = (
    rawWx: number,
    rawWy: number,
    altBypass: boolean
  ): [number, number] => {
    if (!snapToGrid || altBypass) {
      return [rawWx, rawWy];
    }
    const isMarqueeOrLassoSelecting =
      (interactiveState.isMarquee || interactiveState.isLasso) &&
      !interactiveState.draggingSelection;
    if (
      isMarqueeOrLassoSelecting ||
      interactiveState.isPanning ||
      store.activeTool === 'eraser'
    ) {
      return [rawWx, rawWy];
    }
    const isActivelyTransforming =
      interactiveState.draggingSelection ||
      Boolean(interactiveState.dragShape) ||
      Boolean(interactiveState.dragArrow) ||
      Boolean(interactiveState.dragBracket);
    if (!isActivelyTransforming && getLocalHit(rawWx, rawWy)) {
      return [rawWx, rawWy];
    }
    const GRID_SNAP_STEP = 12.5;
    return [
      Math.round(rawWx / GRID_SNAP_STEP) * GRID_SNAP_STEP,
      Math.round(rawWy / GRID_SNAP_STEP) * GRID_SNAP_STEP,
    ];
  };

  // Mouse Handlers (0ms local hit-testing — zero IPC on mousemove/mousedown/mouseup)
  const handleMouseDown = async (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (targetDocId && store.activeDocId !== targetDocId) {
      store.setActiveDocument(targetDocId);
    }
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [rawWx, rawWy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    const [wx, wy] = resolvePointerWorld(rawWx, rawWy, e.altKey);
    await dispatchMouseDown(e, wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [rawWx, rawWy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    const [wx, wy] = resolvePointerWorld(rawWx, rawWy, e.altKey);
    dispatchMouseMove(e, wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  const handleMouseUp = async (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [rawWx, rawWy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    const [wx, wy] = resolvePointerWorld(rawWx, rawWy, false);
    await dispatchMouseUp(wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  // Zoom with Wheel
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const safePrevZoom = Math.max(0.05, Number.isFinite(zoom) ? zoom : 1.0);
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const newZoom = Math.min(Math.max(safePrevZoom * zoomFactor, 0.2), 5.0);

    const newPanX = sx - (sx - pan[0]) * (newZoom / safePrevZoom);
    const newPanY = sy - (sy - pan[1]) * (newZoom / safePrevZoom);

    setZoom(newZoom);
    setPan([newPanX, newPanY]);
    if (currentDoc) {
      currentDoc.pan = [newPanX, newPanY];
      currentDoc.zoom = newZoom;
    }
    store.setPanZoom([newPanX, newPanY], newZoom, targetDocId);
  };

  // Global Keyboard Shortcuts & Event Listeners
  useEffect(() => {
    const handleOpenInline = (e: Event) => {
      const custom = e as CustomEvent<{ wx: number; wy: number; targetAtomId?: number | null; targetTextId?: number | null; initialText?: string }>;
      if (custom.detail) {
        setEditorText(custom.detail.initialText || '');
        setInlineEditor({
          visible: true,
          wx: custom.detail.wx,
          wy: custom.detail.wy,
          targetAtomId: custom.detail.targetAtomId ?? null,
          targetTextId: custom.detail.targetTextId ?? null,
        });
      }
    };
    window.addEventListener('chemdraw-open-inline-editor', handleOpenInline);
    return () => window.removeEventListener('chemdraw-open-inline-editor', handleOpenInline);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (store.activeDocId !== targetDocId) return;

      // Yield all keyboard shortcuts when focus is inside an editable text field or Explorer file tree
      if (getEditableTextElement(e.target) || isExplorerTreeFocused(e.target)) {
        return;
      }

      const key = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          if (!wasEditActionRecentlyHandled('edit.redo')) {
            void store.redo(targetDocId);
          }
        } else if (!wasEditActionRecentlyHandled('edit.undo')) {
          void store.undo(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && key === 'y') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.repeat')) {
          void store.repeatLastAction(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && key === 'c') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.copy')) {
          void store.copy(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && key === 'x') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.cut')) {
          void store.cut(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && key === 'v') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.paste')) {
          void store.paste(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && !e.altKey && key === 'i') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.invert_selection')) {
          store.invertSelection(targetDocId);
        }
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.clear')) {
          store.deleteSelected(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        if (!wasEditActionRecentlyHandled('edit.select_all')) {
          store.selectAll(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        if (e.altKey) {
          void import('../plugin/structureActions').then((m) => m.toggleStructurePerspective());
        } else if (e.shiftKey) {
          store.saveCurrentFileAs(undefined, targetDocId);
        } else {
          store.saveCurrentFile(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (e.shiftKey) {
          void import('../plugin/structureActions').then((m) => m.checkValenceAndStructure());
        } else if (e.altKey) {
          void import('../plugin/structureActions').then((m) => m.toggleAromaticDisplay());
        } else {
          store.cleanUpStructure(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        void import('../plugin/structureActions').then((m) => m.generateConformer3D());
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'x' || e.key === 'X')) {
        e.preventDefault();
        void import('../plugin/structureActions').then((m) => m.cleanUpReaction());
      } else if (
        (e.metaKey || e.ctrlKey) &&
        (e.shiftKey || e.altKey) &&
        (e.key === 'n' || e.key === 'N')
      ) {
        e.preventDefault();
        if (e.altKey) {
          void import('../plugin/structureActions').then((m) => m.convertStructureToName());
        } else {
          void import('../components/inspector/inspectorEvents').then((m) =>
            m.focusInspectorSection('naming')
          );
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setInlineEditor({ visible: false, wx: 0, wy: 0, targetAtomId: null });
        setContextMenu({ visible: false, x: 0, y: 0 });
        setInteractiveState(prev => ({
          ...prev,
          isMarquee: false,
          marqueeBox: null,
          draggingSelection: false,
          dragStartAtom: null,
          dragCurrentPos: null,
          dragPlacement: null,
          dragShape: null,
          selectionTransformDrag: null,
          cursorPos: null,
        }));
        store.resetToSelectTool(targetDocId);
        render();
      }

      // ChemDraw Hover Hotkeys on Atoms & Bonds
      const activeTag = (document.activeElement as HTMLElement)?.tagName;
      if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        const hoveredAtom = interactiveState.cursorPos
          ? findAtomNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
          : null;

        // [Shift+X]: Acyclic Chain Tool (ChemDraw default hotkey [Shift+X])
        if (e.shiftKey && (e.key === 'x' || e.key === 'X') && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          if (hoveredAtom) {
            store.applyStructureTool('chain_acyclic', { type: 'Atom', id: hoveredAtom.id }, 0, 1.0, targetDocId);
            render();
          } else {
            store.setActiveTool('chain_acyclic');
          }
          return;
        }

        // Hovered-Atom Element Relabeling & Inline Formula Editor ([Enter] or [/])
        if ((hoveredAtom || store.selectedAtomIds.size > 0) && e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          if (hoveredAtom) {
            store.setSelection([hoveredAtom.id], [], [], [], [], [], targetDocId);
          }
          void import('../components/inspector/inspectorEvents').then((m) =>
            m.focusInspectorSection('structure_props')
          );
          return;
        }
        if (hoveredAtom && !e.metaKey && !e.ctrlKey && !e.altKey) {
          if (e.key === 'Enter') {
            e.preventDefault();
            setEditorText(hoveredAtom.custom_label || hoveredAtom.element);
            setInlineEditor({
              visible: true,
              wx: hoveredAtom.pos[0],
              wy: hoveredAtom.pos[1],
              targetAtomId: hoveredAtom.id,
              targetTextId: null,
            });
            return;
          }
          if (!e.shiftKey) {
            const atomHotkeys: Record<string, ElementSymbol> = {
              c: 'C',
              h: 'H',
              o: 'O',
              n: 'N',
              s: 'S',
              p: 'P',
              f: 'F',
              i: 'I',
              b: 'B',
              k: 'K',
            };
            const elemSym = atomHotkeys[key];
            if (elemSym) {
              e.preventDefault();
              void store.updateAtom(
                hoveredAtom.id,
                { element: elemSym, custom_label: undefined },
                targetDocId
              );
              return;
            }
          }
        }

        const hoveredBond = interactiveState.cursorPos
          ? findBondNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
          : null;
        if (hoveredBond && !e.metaKey && !e.ctrlKey && !e.altKey) {
          if ((e.key === 'h' || e.key === 'H') && e.shiftKey) {
            // Shift+H: Hashed Bond (Parallel)
            e.preventDefault();
            store.applyChemTool(
              {
                action: 'ModifyBond',
                payload: { bond_id: hoveredBond.id, new_bond_type: 'hash_parallel' },
              },
              targetDocId
            );
            render();
            return;
          } else if (e.key === 'h' || e.key === 'H' || (e.shiftKey && (e.key === 'w' || e.key === 'W'))) {
            // H or Shift+W: Hashed Wedged Bond (flips wide/narrow if already hash)
            e.preventDefault();
            store.applyChemTool(
              {
                action: 'ModifyBond',
                payload: { bond_id: hoveredBond.id, new_bond_type: 'hash' },
              },
              targetDocId
            );
            render();
            return;
          } else if (!e.shiftKey && (e.key === 'b' || e.key === 'B')) {
            // B: Bold Bond
            e.preventDefault();
            store.applyChemTool(
              {
                action: 'ModifyBond',
                payload: { bond_id: hoveredBond.id, new_bond_type: 'bold' },
              },
              targetDocId
            );
            render();
            return;
          } else if (!e.shiftKey && (e.key === 'w' || e.key === 'W')) {
            // W: Wedged Bond (flips wide/narrow if already wedge)
            e.preventDefault();
            store.applyChemTool(
              {
                action: 'ModifyBond',
                payload: { bond_id: hoveredBond.id, new_bond_type: 'wedge' },
              },
              targetDocId
            );
            render();
            return;
          } else if (!e.shiftKey && (e.key === 'y' || e.key === 'Y')) {
            // Y: Wavy Bond (ChemDraw default hotkey [Y])
            e.preventDefault();
            store.applyChemTool(
              {
                action: 'ModifyBond',
                payload: { bond_id: hoveredBond.id, new_bond_type: 'wavy' },
              },
              targetDocId
            );
            render();
            return;
          }
        }

        // Blank-Space Single-Key CAD Tool Activation & Sub-Tool Cycling (V, E, T, 1, 2, W, R, A, G)
        if (!hoveredAtom && !hoveredBond && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
          if (activateOrCycleToolByHotkey(key, store)) {
            e.preventDefault();
            render();
            return;
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetDocId, store, interactiveState.cursorPos, findAtomNear, findBondNear, render]);

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-white select-none"
      onPointerDownCapture={() => {
        if (docId && store.activeDocId !== docId) {
          store.setActiveDocument(docId);
        }
      }}
    >
      {/* Background WebGPU Canvas */}
      <canvas
        ref={gpuCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Foreground 2D Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className={
          'absolute inset-0 w-full h-full ' +
          (interactiveState.isRotating3D
            ? 'cursor-grabbing'
            : store.activeTool === 'rotate_3d'
            ? 'cursor-grab'
            : store.activeTool === 'marquee' || store.activeTool === 'lasso'
            ? 'cursor-default'
            : store.activeTool === 'text'
            ? 'cursor-text'
            : store.activeTool === 'eraser'
            ? 'cursor-pointer'
            : store.activeTool === 'template'
            ? 'cursor-copy'
            : 'cursor-crosshair')
        }
        style={{ zIndex: 1 }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setInteractiveState(prev => ({ ...prev, cursorPos: null }));
          store.setHovered(null, null);
          render();
        }}
        onWheel={handleWheel}
        onContextMenu={e => e.preventDefault()}
      />

      {/* Right-click Context Menu */}
      <CanvasContextMenu
        visible={contextMenu.visible}
        x={contextMenu.x}
        y={contextMenu.y}
        targetAtomId={contextMenu.targetAtomId}
        targetBondId={contextMenu.targetBondId}
        docId={targetDocId}
        store={store}
        onClose={() => setContextMenu({ visible: false, x: 0, y: 0 })}
      />

      {/* Inline Text / Atom Editor Overlay */}
      <CanvasInlineEditor
        visible={inlineEditor.visible}
        wx={inlineEditor.wx}
        wy={inlineEditor.wy}
        pan={pan}
        zoom={zoom}
        text={editorText}
        runs={editorRuns}
        baseFont={store.currentFont}
        baseColor={store.currentColor}
        maxWidth={inlineEditor.maxWidth}
        isAtomTarget={inlineEditor.targetAtomId !== null}
        onChangeTextAndRuns={(nextText, nextRuns) => {
          setEditorText(nextText);
          setEditorRuns(nextRuns);
        }}
        onCommit={async () => {
          if (!inlineEditor.visible) return;
          const currentText = editorText;
          const currentRuns = editorRuns;
          const { wx, wy, targetAtomId, targetTextId, maxWidth, rotationDeg } = inlineEditor;
          setInlineEditor(prev => ({ ...prev, visible: false }));
          await commitInlineText(
            currentText,
            wx,
            wy,
            targetAtomId,
            toolContext,
            targetTextId,
            currentRuns,
            maxWidth,
            rotationDeg
          );
        }}
        onCancel={() => setInlineEditor(prev => ({ ...prev, visible: false }))}
        inputRef={inlineInputRef}
      />

      {/* Table & Chain Input Popover Overlay */}
      <CanvasInputPopover
        visible={inputPopover.visible}
        wx={inputPopover.wx}
        wy={inputPopover.wy}
        pan={pan}
        zoom={zoom}
        type={inputPopover.type}
        chainType={inputPopover.chainType}
        onCommitTable={async (rows, cols) => {
          setInputPopover(prev => ({ ...prev, visible: false }));
          const cellW = 60;
          const cellH = 26;
          const bounds: [number, number, number, number] = [
            inputPopover.wx,
            inputPopover.wy,
            inputPopover.wx + cols * cellW,
            inputPopover.wy + rows * cellH,
          ];
          await store.applyChemTool(
            {
              action: 'AddTable',
              payload: {
                bounds,
                rows,
                cols,
                stroke_width: 1.0,
              },
            },
            targetDocId
          );
          render();
        }}
        onCommitChain={async (carbons) => {
          setInputPopover(prev => ({ ...prev, visible: false }));
          const toolId = `${inputPopover.chainType || 'chain_acyclic'}:${carbons}`;
          const target = resolveStructureTarget(inputPopover.wx, inputPopover.wy, toolContext);
          await store.applyStructureTool(toolId, target, 0, 1.0, targetDocId);
          render();
        }}
        onCancel={() => setInputPopover(prev => ({ ...prev, visible: false }))}
      />

      {/* WGPU Graphics Engine Status Badge */}
      <WgpuStatusBadge isWebGpuActive={isWebGpuActive} />
    </div>
  );
};
