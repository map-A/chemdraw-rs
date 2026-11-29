import { t } from '../i18n';
import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { useDocumentStore } from '../store';
import type { Atom, Bond, DrawingShape, TextAnnotation, ReactionArrow, DrawingBracket } from '../types/chem';
import { ChemSpatialIndex } from '@/core';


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
  const store = useDocumentStore();
  const currentDoc = (docId ? store.getDocument(docId) : null) || store.activeDoc;
  const targetDocId = docId || store.activeDocId;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gpuCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wgpuRendererRef = useRef<WgpuChemCanvas | null>(null);
  const [isWebGpuActive, setIsWebGpuActive] = useState(false);

  // Pan / Zoom state synced with active document tab
  const [pan, setPan] = useState<[number, number]>(() => currentDoc?.pan || [0, 0]);
  const [zoom, setZoom] = useState<number>(() => currentDoc?.zoom || 1.0);

  // Track current docId to ensure pan/zoom state is isolated per document
  const prevDocIdRef = useRef<string>(targetDocId);
  useEffect(() => {
    if (prevDocIdRef.current !== targetDocId) {
      prevDocIdRef.current = targetDocId;
      if (currentDoc) {
        setPan(currentDoc.pan || [0, 0]);
        setZoom(currentDoc.zoom || 1.0);
      }
    }
  }, [targetDocId, currentDoc]);

  useEffect(() => {
    if (currentDoc && prevDocIdRef.current === targetDocId) {
      currentDoc.pan = pan;
      currentDoc.zoom = zoom;
    }
  }, [pan, zoom, currentDoc, targetDocId]);

  useEffect(() => {
    if (
      currentDoc &&
      !currentDoc.nativeRenderResult &&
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
    currentDoc?.nativeRenderResult,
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
  }>({ visible: false, wx: 0, wy: 0, targetAtomId: null, targetTextId: null });

  const [inputPopover, setInputPopover] = useState<{
    visible: boolean;
    wx: number;
    wy: number;
    type: 'table' | 'chain';
    chainType?: 'chain_acyclic' | 'chain_snaking';
  }>({ visible: false, wx: 0, wy: 0, type: 'table' });
  const [editorText, setEditorText] = useState('');
  const inlineInputRef = useRef<HTMLInputElement>(null);

  // CAD Guide Settings
  const [showGrid, setShowGrid] = useState(true);
  const [showCrosshair, setShowCrosshair] = useState(false);
  const [showRuler, setShowRuler] = useState(false);
  const [showChemicalWarnings, setShowChemicalWarnings] = useState(true);
  const [showReactionInterpretation, setShowReactionInterpretation] = useState(false);
  const [isSplitView, setIsSplitView] = useState(false);

  const spatialIndexRef = useRef(new ChemSpatialIndex(64));

  // Listen to Global Menu CAD Commands
  useEffect(() => {
    const handleToggleGrid = () => setShowGrid(prev => !prev);
    const handleToggleCrosshair = () => setShowCrosshair(prev => !prev);
    const handleToggleRuler = () => setShowRuler(prev => !prev);
    const handleToggleWarnings = () => setShowChemicalWarnings(prev => !prev);
    const handleToggleReactionInterpretation = () => setShowReactionInterpretation(prev => !prev);
    const handleToggleSplitter = () => setIsSplitView(prev => !prev);

    window.addEventListener('chemdraw-toggle-grid', handleToggleGrid);
    window.addEventListener('chemdraw-toggle-crosshair', handleToggleCrosshair);
    window.addEventListener('chemdraw-toggle-ruler', handleToggleRuler);
    window.addEventListener('chemdraw-toggle-warnings', handleToggleWarnings);
    window.addEventListener('chemdraw-toggle-reaction-interpretation', handleToggleReactionInterpretation);
    window.addEventListener('chemdraw-toggle-splitter', handleToggleSplitter);

    return () => {
      window.removeEventListener('chemdraw-toggle-grid', handleToggleGrid);
      window.removeEventListener('chemdraw-toggle-crosshair', handleToggleCrosshair);
      window.removeEventListener('chemdraw-toggle-ruler', handleToggleRuler);
      window.removeEventListener('chemdraw-toggle-warnings', handleToggleWarnings);
      window.removeEventListener('chemdraw-toggle-reaction-interpretation', handleToggleReactionInterpretation);
      window.removeEventListener('chemdraw-toggle-splitter', handleToggleSplitter);
    };
  }, []);

  // Coordinate Conversion: Screen -> World
  const screenToWorld = useCallback(
    (sx: number, sy: number): [number, number] => {
      return [(sx - pan[0]) / zoom, (sy - pan[1]) / zoom];
    },
    [pan, zoom]
  );

  // Fast Spatial Picking Helpers
  const findAtomNear = useCallback(
    (wx: number, wy: number, threshold = 14): Atom | null => {
      const maxDist = threshold / zoom;
      return spatialIndexRef.current.findAtomNear(wx, wy, maxDist);
    },
    [zoom]
  );

  const findBondNear = useCallback(
    (wx: number, wy: number, threshold = 10): Bond | null => {
      const maxDist = threshold / zoom;
      return spatialIndexRef.current.findBondNear(wx, wy, maxDist);
    },
    [zoom]
  );

  const findShapeNear = useCallback(
    (wx: number, wy: number, threshold = 10): DrawingShape | null => {
      const targetDoc = currentDoc;
      const shapes = targetDoc?.molecule.shapes;
      if (!shapes || shapes.length === 0) return null;
      const pad = threshold / zoom;
      for (let i = shapes.length - 1; i >= 0; i--) {
        const s = shapes[i];
        const [x1, y1] = s.start_pos;
        const [x2, y2] = s.end_pos;
        const minX = Math.min(x1, x2);
        const maxX = Math.max(x1, x2);
        const minY = Math.min(y1, y2);
        const maxY = Math.max(y1, y2);
        const isFilled = Boolean(s.fill || (s.fill_color && s.fill_color !== 'none') || (s.fill_type && s.fill_type !== 'none'));

        if (s.shape_type === 'line') {
          const dx = x2 - x1;
          const dy = y2 - y1;
          const lenSq = dx * dx + dy * dy;
          let dist = Infinity;
          if (lenSq === 0) {
            dist = Math.hypot(wx - x1, wy - y1);
          } else {
            const t = Math.max(0, Math.min(1, ((wx - x1) * dx + (wy - y1) * dy) / lenSq));
            dist = Math.hypot(wx - (x1 + t * dx), wy - (y1 + t * dy));
          }
          if (dist <= pad) return s;
        } else if (s.shape_type === 'rectangle' || s.shape_type === 'table') {
          if (isFilled) {
            if (wx >= minX - pad && wx <= maxX + pad && wy >= minY - pad && wy <= maxY + pad) {
              return s;
            }
          } else {
            const nearLeft = Math.abs(wx - minX) <= pad && wy >= minY - pad && wy <= maxY + pad;
            const nearRight = Math.abs(wx - maxX) <= pad && wy >= minY - pad && wy <= maxY + pad;
            const nearTop = Math.abs(wy - minY) <= pad && wx >= minX - pad && wx <= maxX + pad;
            const nearBottom = Math.abs(wy - maxY) <= pad && wx >= minX - pad && wx <= maxX + pad;
            if (nearLeft || nearRight || nearTop || nearBottom) return s;
          }
        } else if (s.shape_type === 'oval') {
          const cx = (x1 + x2) / 2;
          const cy = (y1 + y2) / 2;
          const rx = Math.max(1, (maxX - minX) / 2);
          const ry = Math.max(1, (maxY - minY) / 2);
          const normDist = Math.hypot((wx - cx) / rx, (wy - cy) / ry);
          const radPad = pad / Math.min(rx, ry);
          if (isFilled) {
            if (normDist <= 1 + radPad) return s;
          } else {
            if (Math.abs(normDist - 1) <= radPad) return s;
          }
        } else {
          if (wx >= minX - pad && wx <= maxX + pad && wy >= minY - pad && wy <= maxY + pad) {
            return s;
          }
        }
      }
      return null;
    },
    [zoom, currentDoc]
  );

  const findTextNear = useCallback(
    (wx: number, wy: number, threshold = 12): TextAnnotation | null => {
      const targetDoc = currentDoc;
      const texts = targetDoc?.molecule.texts;
      if (!texts || texts.length === 0) return null;
      const pad = threshold / zoom;
      for (let i = texts.length - 1; i >= 0; i--) {
        const t = texts[i];
        if (t.boundingBox) {
          const [bx0, by0, bx1, by1] = t.boundingBox;
          const minX = Math.min(bx0, bx1);
          const maxX = Math.max(bx0, bx1);
          const minY = Math.min(by0, by1);
          const maxY = Math.max(by0, by1);
          if (wx >= minX - pad && wx <= maxX + pad && wy >= minY - pad && wy <= maxY + pad) {
            return t;
          }
        } else {
          const fontSize = t.fontSize || 14;
          const lines = (t.text || '').split('\n');
          const estWidth = Math.max(...lines.map(l => l.length * fontSize * 0.65), 24);
          const estHeight = Math.max(lines.length * fontSize * 1.3, 16);
          const offsetX = t.alignment === 'center' ? -estWidth / 2 : t.alignment === 'right' ? -estWidth : 0;
          const minX = t.pos[0] + offsetX;
          const maxX = minX + estWidth;
          const minY = t.pos[1];
          const maxY = minY + estHeight;

          if (wx >= minX - pad && wx <= maxX + pad && wy >= minY - pad && wy <= maxY + pad) {
            return t;
          }
        }
      }
      return null;
    },
    [zoom, currentDoc]
  );

  const findArrowNear = useCallback(
    (wx: number, wy: number, threshold = 10): ReactionArrow | null => {
      const targetDoc = currentDoc;
      const arrows = targetDoc?.molecule.arrows;
      if (!arrows || arrows.length === 0) return null;
      const pad = threshold / zoom;
      for (let i = arrows.length - 1; i >= 0; i--) {
        const arr = arrows[i];
        const [x1, y1] = arr.start_pos;
        const [x2, y2] = arr.end_pos;
        if (arr.arrow_type === 'curved' || arr.arrow_type === 'curved_half') {
          const dx = x2 - x1;
          const dy = y2 - y1;
          const midX = (x1 + x2) / 2 - dy * 0.35;
          const midY = (y1 + y2) / 2 + dx * 0.35;
          let minD = Infinity;
          let prevX = x1;
          let prevY = y1;
          for (let step = 1; step <= 8; step++) {
            const t = step / 8;
            const curPx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
            const curPy = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
            const segDx = curPx - prevX;
            const segDy = curPy - prevY;
            const segLenSq = segDx * segDx + segDy * segDy;
            const u = segLenSq === 0 ? 0 : Math.max(0, Math.min(1, ((wx - prevX) * segDx + (wy - prevY) * segDy) / segLenSq));
            const d = Math.hypot(wx - (prevX + u * segDx), wy - (prevY + u * segDy));
            if (d < minD) minD = d;
            prevX = curPx;
            prevY = curPy;
          }
          if (minD <= pad) return arr;
        } else {
          const dx = x2 - x1;
          const dy = y2 - y1;
          const lenSq = dx * dx + dy * dy;
          let dist = Infinity;
          if (lenSq === 0) {
            dist = Math.hypot(wx - x1, wy - y1);
          } else {
            const t = Math.max(0, Math.min(1, ((wx - x1) * dx + (wy - y1) * dy) / lenSq));
            const projX = x1 + t * dx;
            const projY = y1 + t * dy;
            dist = Math.hypot(wx - projX, wy - projY);
          }
          if (dist <= pad) {
            return arr;
          }
        }
      }
      return null;
    },
    [zoom, currentDoc]
  );

  const findBracketNear = useCallback(
    (wx: number, wy: number, threshold = 10): DrawingBracket | null => {
      const targetDoc = currentDoc;
      const brackets = targetDoc?.molecule.brackets;
      if (!brackets || brackets.length === 0) return null;
      const pad = threshold / zoom;
      const cap = 12;
      for (let i = brackets.length - 1; i >= 0; i--) {
        const b = brackets[i];
        const minX = Math.min(b.start_pos[0], b.end_pos[0]);
        const maxX = Math.max(b.start_pos[0], b.end_pos[0]);
        const minY = Math.min(b.start_pos[1], b.end_pos[1]);
        const maxY = Math.max(b.start_pos[1], b.end_pos[1]);

        if (wy >= minY - pad && wy <= maxY + pad) {
          // Near left vertical stroke
          if (Math.abs(wx - minX) <= pad) return b;
          // Near right vertical stroke
          if (Math.abs(wx - maxX) <= pad) return b;
        }
        // Near top/bottom caps
        if (
          ((wx >= minX - pad && wx <= minX + cap + pad) || (wx >= maxX - cap - pad && wx <= maxX + pad)) &&
          (Math.abs(wy - minY) <= pad || Math.abs(wy - maxY) <= pad)
        ) {
          return b;
        }
      }
      return null;
    },
    [zoom, currentDoc]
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

    // Fast O(1) atom lookup table
    const atomMap = new Map<number, Atom>();
    for (const a of mol.atoms) {
      atomMap.set(a.id, a);
    }

    // Rebuild spatial grid index for picking
    spatialIndexRef.current.rebuild(mol.atoms, mol.bonds);

    // 1. WebGPU Accelerated Geometry Pass (active for ultra-scale molecules > 1500 atoms)
    const isNativeRasterActive = Boolean(targetDoc?.nativeRenderResult?.imageBitmap);
    const isUltraScale = mol.atoms.length > 1500;
    const wgpuRenderer = !isNativeRasterActive && isUltraScale ? wgpuRendererRef.current : null;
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
      // 2D Publisher-Grade Background & Grid
      renderBackground(ctx, width, height, pan, zoom, showGrid, dpr, store.currentStyle.bg_color, store.currentPageSetup);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.translate(pan[0], pan[1]);
    ctx.scale(zoom, zoom);

    // Viewport Culling Bounds
    const viewMargin = 80 / zoom;
    const viewBounds = {
      minX: -pan[0] / zoom - viewMargin,
      maxX: (width - pan[0]) / zoom + viewMargin,
      minY: -pan[1] / zoom - viewMargin,
      maxY: (height - pan[1]) / zoom + viewMargin,
    };

    // Connected bond degree map for lone carbon handling
    const atomDegreeMap = new Map<number, number>();
    for (const b of mol.bonds) {
      atomDegreeMap.set(b.source, (atomDegreeMap.get(b.source) || 0) + 1);
      atomDegreeMap.set(b.target, (atomDegreeMap.get(b.target) || 0) + 1);
    }

    const hoveredAtom = interactiveState.cursorPos
      ? findAtomNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
      : (targetDoc.hoveredAtomId ? atomMap.get(targetDoc.hoveredAtomId) : null);
    const hoveredBond = interactiveState.cursorPos
      ? findBondNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
      : (targetDoc.hoveredBondId ? mol.bonds.find((b) => b.id === targetDoc.hoveredBondId) : null);

    // 1. Bit-perfect ChemDraw Native Raster Pass (chemdraw-bridge Skia raster)
    if (targetDoc.nativeRenderResult?.imageBitmap) {
      const bmp = targetDoc.nativeRenderResult.imageBitmap;
      const [minX, minY, maxX, maxY] = targetDoc.nativeRenderResult.bounds;
      const w = maxX - minX;
      const h = maxY - minY;

      let liveDx = 0;
      let liveDy = 0;
      if (
        interactiveState.draggingSelection &&
        interactiveState.selectionMoved &&
        interactiveState.selectionDragOrigin &&
        interactiveState.cursorPos
      ) {
        const allAtomsSelected =
          mol.atoms.length === 0 || targetDoc.selectedAtomIds.size === mol.atoms.length;
        const allShapesSelected =
          (mol.shapes || []).length === 0 ||
          (targetDoc.selectedShapeIds?.size || 0) === (mol.shapes || []).length;
        if (allAtomsSelected && allShapesSelected) {
          liveDx = interactiveState.cursorPos[0] - interactiveState.selectionDragOrigin[0];
          liveDy = interactiveState.cursorPos[1] - interactiveState.selectionDragOrigin[1];
        }
      }

      ctx.drawImage(bmp, minX + liveDx, minY + liveDy, w, h);
    }

    // 1b. Web-only fallback Drawing Shapes Layer (skipped when authoritative Skia nativeRenderResult is active
    // so flat Path2D fills never overwrite 3D Shaded/FadePercent gradients and Z-ordered BioShapes!)
    if (!isNativeRasterActive) {
      for (const shape of mol.shapes || []) {
        const minX = Math.min(shape.start_pos[0], shape.end_pos[0]);
        const minY = Math.min(shape.start_pos[1], shape.end_pos[1]);
        const maxX = Math.max(shape.start_pos[0], shape.end_pos[0]);
        const maxY = Math.max(shape.start_pos[1], shape.end_pos[1]);
        const sw = Math.max(1, maxX - minX);
        const sh = Math.max(1, maxY - minY);

        ctx.save();
        if (shape.svg_path) {
          ctx.translate(minX, minY);
          const p = new Path2D(shape.svg_path);
          if (shape.fill_color && shape.fill_color !== 'none') {
            ctx.fillStyle = shape.fill_color;
            ctx.fill(p);
          }
          if (shape.stroke_color && shape.stroke_color !== 'none') {
            ctx.strokeStyle = shape.stroke_color;
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke(p);
          } else if (!shape.fill_color || shape.fill_color === 'none') {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke(p);
          }
        } else if (shape.shape_type === 'oval') {
          const cx = minX + sw / 2;
          const cy = minY + sh / 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, sw / 2, sh / 2, 0, 0, Math.PI * 2);
          if (shape.fill_color && shape.fill_color !== 'none') {
            ctx.fillStyle = shape.fill_color;
            ctx.fill();
          }
          if (shape.stroke_color && shape.stroke_color !== 'none') {
            ctx.strokeStyle = shape.stroke_color;
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke();
          } else if (!shape.fill_color || shape.fill_color === 'none') {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke();
          }
        } else if (shape.shape_type === 'line') {
          ctx.beginPath();
          ctx.moveTo(shape.start_pos[0], shape.start_pos[1]);
          ctx.lineTo(shape.end_pos[0], shape.end_pos[1]);
          ctx.strokeStyle = shape.stroke_color || '#0f172a';
          ctx.lineWidth = shape.line_width || 1.0;
          ctx.lineCap = 'round';
          ctx.stroke();
        } else if (shape.shape_type === 'rectangle') {
          ctx.beginPath();
          if (shape.corner_radius && shape.corner_radius > 0) {
            ctx.roundRect(minX, minY, sw, sh, shape.corner_radius);
          } else {
            ctx.rect(minX, minY, sw, sh);
          }
          if (shape.fill_color && shape.fill_color !== 'none') {
            ctx.fillStyle = shape.fill_color;
            ctx.fill();
          }
          if (shape.stroke_color && shape.stroke_color !== 'none') {
            ctx.strokeStyle = shape.stroke_color;
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke();
          } else if (!shape.fill_color || shape.fill_color === 'none') {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    // 2. Selection Halos for selected atoms on top of native bitmap
    for (const atomId of targetDoc.selectedAtomIds) {
      const atom = atomMap.get(atomId);
      if (atom) {
        ctx.save();
        ctx.strokeStyle = '#0284c7';
        ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(atom.pos[0], atom.pos[1], 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Hover indicator for hovered atom
    if (hoveredAtom && !targetDoc.selectedAtomIds.has(hoveredAtom.id)) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(hoveredAtom.pos[0], hoveredAtom.pos[1], 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 4. Hover indicator for hovered bond
    if (hoveredBond && !targetDoc.selectedBondIds.has(hoveredBond.id)) {
      const a1 = atomMap.get(hoveredBond.source);
      const a2 = atomMap.get(hoveredBond.target);
      if (a1 && a2) {
        ctx.save();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(a1.pos[0], a1.pos[1]);
        ctx.lineTo(a2.pos[0], a2.pos[1]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Selection indicators for selected bonds
    for (const bond of mol.bonds) {
      if (targetDoc.selectedBondIds.has(bond.id)) {
        const a1 = atomMap.get(bond.source);
        const a2 = atomMap.get(bond.target);
        if (a1 && a2) {
          ctx.save();
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
          ctx.lineWidth = 8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a1.pos[0], a1.pos[1]);
          ctx.lineTo(a2.pos[0], a2.pos[1]);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Track entities belonging to a selected ElementGroup so we render ONE unified figure frame per group
    const groupedArrowIds = new Set<number>();
    const groupedBracketIds = new Set<number>();
    const groupedShapeIds = new Set<number>();
    const groupedTextIds = new Set<number>();

    if (mol.groups && mol.groups.length > 0) {
      const shapeById = new Map((mol.shapes || []).map(s => [s.id, s]));
      const arrowById = new Map((mol.arrows || []).map(a => [a.id, a]));
      const bracketById = new Map((mol.brackets || []).map(b => [b.id, b]));
      const textById = new Map((mol.texts || []).map(t => [t.id, t]));

      for (const g of mol.groups) {
        const isGroupSelected =
          (g.shape_ids || []).some(id => targetDoc.selectedShapeIds?.has(id)) ||
          (g.arrow_ids || []).some(id => targetDoc.selectedArrowIds?.has(id)) ||
          (g.bracket_ids || []).some(id => targetDoc.selectedBracketIds?.has(id)) ||
          (g.text_ids || []).some(id => targetDoc.selectedTextIds?.has(id)) ||
          (g.atom_ids || []).some(id => targetDoc.selectedAtomIds.has(id));
        if (!isGroupSelected) continue;

        let gx0 = Infinity;
        let gy0 = Infinity;
        let gx1 = -Infinity;
        let gy1 = -Infinity;

        for (const id of g.atom_ids || []) {
          const a = atomMap.get(id);
          if (a) {
            gx0 = Math.min(gx0, a.pos[0] - 8);
            gy0 = Math.min(gy0, a.pos[1] - 8);
            gx1 = Math.max(gx1, a.pos[0] + 8);
            gy1 = Math.max(gy1, a.pos[1] + 8);
          }
        }
        for (const id of g.shape_ids || []) {
          groupedShapeIds.add(id);
          const s = shapeById.get(id);
          if (s) {
            gx0 = Math.min(gx0, s.start_pos[0], s.end_pos[0]);
            gy0 = Math.min(gy0, s.start_pos[1], s.end_pos[1]);
            gx1 = Math.max(gx1, s.start_pos[0], s.end_pos[0]);
            gy1 = Math.max(gy1, s.start_pos[1], s.end_pos[1]);
          }
        }
        for (const id of g.arrow_ids || []) {
          groupedArrowIds.add(id);
          const arr = arrowById.get(id);
          if (arr) {
            gx0 = Math.min(gx0, arr.start_pos[0], arr.end_pos[0]);
            gy0 = Math.min(gy0, arr.start_pos[1], arr.end_pos[1]);
            gx1 = Math.max(gx1, arr.start_pos[0], arr.end_pos[0]);
            gy1 = Math.max(gy1, arr.start_pos[1], arr.end_pos[1]);
          }
        }
        for (const id of g.bracket_ids || []) {
          groupedBracketIds.add(id);
          const br = bracketById.get(id);
          if (br) {
            gx0 = Math.min(gx0, br.start_pos[0], br.end_pos[0]);
            gy0 = Math.min(gy0, br.start_pos[1], br.end_pos[1]);
            gx1 = Math.max(gx1, br.start_pos[0], br.end_pos[0]);
            gy1 = Math.max(gy1, br.start_pos[1], br.end_pos[1]);
          }
        }
        for (const id of g.text_ids || []) {
          groupedTextIds.add(id);
          const tb = textById.get(id);
          if (tb) {
            const [bx0, by0, bx1, by1] = tb.boundingBox || [tb.pos[0], tb.pos[1], tb.pos[0] + 36, tb.pos[1] + 16];
            gx0 = Math.min(gx0, bx0, bx1);
            gy0 = Math.min(gy0, by0, by1);
            gx1 = Math.max(gx1, bx0, bx1);
            gy1 = Math.max(gy1, by0, by1);
          }
        }

        if (isFinite(gx0) && isFinite(gy0)) {
          const pad = 5;
          const rx = gx0 - pad;
          const ry = gy0 - pad;
          const rw = gx1 - gx0 + pad * 2;
          const rh = gy1 - gy0 + pad * 2;
          ctx.save();
          ctx.strokeStyle = '#0284c7';
          ctx.fillStyle = 'rgba(14, 165, 233, 0.05)';
          ctx.lineWidth = 1.5 / zoom;
          ctx.setLineDash([5 / zoom, 3 / zoom]);
          ctx.fillRect(rx, ry, rw, rh);
          ctx.strokeRect(rx, ry, rw, rh);
          ctx.setLineDash([]);
          ctx.fillStyle = '#ffffff';
          const hs = 5 / zoom;
          for (const [hx, hy] of [
            [rx, ry],
            [rx + rw, ry],
            [rx, ry + rh],
            [rx + rw, ry + rh],
          ]) {
            ctx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
            ctx.strokeRect(hx - hs / 2, hy - hs / 2, hs, hs);
          }
          ctx.restore();
        }
      }
    }

    // 6. Selection indicators for selected reaction arrows
    for (const arrow of mol.arrows || []) {
      if (targetDoc.selectedArrowIds?.has(arrow.id) && !groupedArrowIds.has(arrow.id)) {
        ctx.save();
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(arrow.start_pos[0], arrow.start_pos[1]);
        ctx.lineTo(arrow.end_pos[0], arrow.end_pos[1]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 7. Selection indicators for selected brackets
    for (const bracket of mol.brackets || []) {
      if (targetDoc.selectedBracketIds?.has(bracket.id) && !groupedBracketIds.has(bracket.id)) {
        const minBX = Math.min(bracket.start_pos[0], bracket.end_pos[0]);
        const maxBX = Math.max(bracket.start_pos[0], bracket.end_pos[0]);
        const minBY = Math.min(bracket.start_pos[1], bracket.end_pos[1]);
        const maxBY = Math.max(bracket.start_pos[1], bracket.end_pos[1]);
        ctx.save();
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 2]);
        ctx.strokeRect(minBX - 4, minBY - 4, (maxBX - minBX) + 8, (maxBY - minBY) + 8);
        ctx.restore();
      }
    }

    // 8. Selection indicators for selected ungrouped shapes
    for (const shape of mol.shapes || []) {
      if (targetDoc.selectedShapeIds?.has(shape.id) && !groupedShapeIds.has(shape.id)) {
        const minSX = Math.min(shape.start_pos[0], shape.end_pos[0]);
        const maxSX = Math.max(shape.start_pos[0], shape.end_pos[0]);
        const minSY = Math.min(shape.start_pos[1], shape.end_pos[1]);
        const maxSY = Math.max(shape.start_pos[1], shape.end_pos[1]);
        ctx.save();
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 2]);
        ctx.strokeRect(minSX - 4, minSY - 4, (maxSX - minSX) + 8, (maxSY - minSY) + 8);
        ctx.restore();
      }
    }

    // 9. Selection indicators for selected ungrouped texts
    for (const text of mol.texts || []) {
      if (targetDoc.selectedTextIds?.has(text.id) && !groupedTextIds.has(text.id)) {
        const [bx0, by0, bx1, by1] = text.boundingBox || [text.pos[0], text.pos[1], text.pos[0] + 40, text.pos[1] + 20];
        ctx.save();
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.5)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 2]);
        ctx.strokeRect(Math.min(bx0, bx1) - 3, Math.min(by0, by1) - 3, Math.abs(bx1 - bx0) + 6, Math.abs(by1 - by0) + 6);
        ctx.restore();
      }
    }

    // 10. Real-time feedback if an atom is being dragged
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

    // 13. Tool Ghost Previews (supports live rotation and horizontal scaling during mouse drag)
    const ghostPos = interactiveState.dragPlacement
      ? interactiveState.dragPlacement.start
      : interactiveState.cursorPos;
    const ghostAngle = interactiveState.dragPlacement?.angle || interactiveState.placementRotation || 0;
    const ghostScale = interactiveState.dragPlacement?.scale || interactiveState.placementScale || 1.0;

    renderGhosts(
      ctx,
      ghostPos,
      store.activeTool,
      interactiveState.dragStartAtom !== null || interactiveState.isPanning || interactiveState.isMarquee,
      store.activeTemplate,
      ghostAngle,
      ghostScale,
      interactiveState.structurePreview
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

  // Synchronous auto-repaint on any update
  useEffect(() => {
    render();
  });

  // Direct subscription to store mutations guarantees instant repaint
  useEffect(() => {
    return store.subscribe(() => {
      render();
    });
  }, [store, render]);

  // Handle Window Resize
  useEffect(() => {
    const handleResize = () => render();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [render]);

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
      requestRepaint: render,
      openInlineEditor: ({ wx, wy, targetAtomId, targetTextId, initialText }) => {
        setEditorText(initialText || '');
        setInlineEditor({ visible: true, wx, wy, targetAtomId: targetAtomId ?? null, targetTextId: targetTextId ?? null });
      },
      openInputPopover: ({ wx, wy, type, chainType }) => {
        setInputPopover({ visible: true, wx, wy, type, chainType });
      },
    }),
    [store, store.activeTool, targetDocId, pan, zoom, screenToWorld, findAtomNear, findBondNear, findShapeNear, findTextNear, findArrowNear, findBracketNear, render]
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

  // Mouse Handlers
  const handleMouseDown = async (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (targetDocId && store.activeDocId !== targetDocId) {
      store.setActiveDocument(targetDocId);
    }
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [wx, wy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    await dispatchMouseDown(e, wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [wx, wy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    dispatchMouseMove(e, wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  const handleMouseUp = async (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const [wx, wy] = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
    await dispatchMouseUp(wx, wy, interactiveState, dispatcherActions, toolContext);
  };

  // Zoom with Wheel
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const newZoom = Math.min(Math.max(zoom * zoomFactor, 0.2), 5.0);

    const newPanX = sx - (sx - pan[0]) * (newZoom / zoom);
    const newPanY = sy - (sy - pan[1]) * (newZoom / zoom);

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

      const key = e.key.toLowerCase();
      if ((e.metaKey || e.ctrlKey) && key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          store.redo(targetDocId);
        } else {
          store.undo(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && key === 'y') {
        e.preventDefault();
        store.redo(targetDocId);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        store.deleteSelected(targetDocId);
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        store.selectAll(targetDocId);
      } else if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        if (e.shiftKey) {
          store.saveCurrentFileAs(undefined, targetDocId);
        } else {
          store.saveCurrentFile(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        store.cleanUpStructure(targetDocId);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setInlineEditor({ visible: false, wx: 0, wy: 0, targetAtomId: null });
        setContextMenu({ visible: false, x: 0, y: 0 });
        setInteractiveState(prev => ({
          ...prev,
          isMarquee: false,
          marqueeBox: null,
          isDragging: false,
          dragStartAtom: null,
          dragCurrentPos: null,
          cursorPos: null,
        }));
        store.resetToSelectTool(targetDocId);
        render();
      }

      // ChemDraw Hover Hotkeys on Bonds:
      // [H] or [Shift+W]: Hashed Wedged Bond (toggle/flip if already Hashed Wedged)
      // [Shift+H]: Hashed Bond (Parallel)
      const activeTag = (document.activeElement as HTMLElement)?.tagName;
      if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        // [Shift+X]: Acyclic Chain Tool (ChemDraw default hotkey [Shift+X])
        if (e.shiftKey && (e.key === 'x' || e.key === 'X') && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          const hoveredAtom = interactiveState.cursorPos
            ? findAtomNear(interactiveState.cursorPos[0], interactiveState.cursorPos[1])
            : null;
          if (hoveredAtom) {
            store.applyStructureTool('chain_acyclic', { type: 'Atom', id: hoveredAtom.id }, 0, 1.0, targetDocId);
            render();
          } else {
            store.setActiveTool('chain_acyclic');
          }
          return;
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
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetDocId, store, interactiveState.cursorPos, findBondNear, render]);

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
        onChangeText={setEditorText}
        onCommit={async () => {
          if (!inlineEditor.visible) return;
          const currentText = editorText;
          const { wx, wy, targetAtomId, targetTextId } = inlineEditor;
          setInlineEditor(prev => ({ ...prev, visible: false }));
          await commitInlineText(currentText, wx, wy, targetAtomId, toolContext, targetTextId);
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

      {/* Viewport Splitter Indicator & Controls */}
      {isSplitView && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-slate-300 flex items-center gap-2.5 text-xs text-slate-700 z-30 select-none animate-in fade-in slide-in-from-top-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold">◫ {t('canvas.split_view_active', 'Split View Active')}</span>
          <span className="text-[10px] text-slate-400">{t('canvas.split_view_desc', 'Independent roaming viewport enabled')}</span>
          <button
            onClick={() => setIsSplitView(false)}
            className="text-slate-400 hover:text-slate-700 p-0.5 rounded transition font-bold ml-1"
            title={t('canvas.close_split_view', 'Close split view')}
          >
            ✕
          </button>
        </div>
      )}

      {/* WGPU Graphics Engine Status Badge */}
      <WgpuStatusBadge isWebGpuActive={isWebGpuActive} />
    </div>
  );
};
