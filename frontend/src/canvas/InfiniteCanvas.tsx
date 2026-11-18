import { t } from '../i18n';
import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { useDocumentStore } from '../store';
import { cleanUpStructure } from '@/plugin/structureActions';
import type { Atom, Bond, DrawingShape, TextAnnotation } from '../types/chem';
import { ChemSpatialIndex } from '@/core';


// Modular WebGPU Layer
import { createWgpuChemRenderer, packMoleculeForGpu, type WgpuChemCanvas } from './wgpu';

// Modular 2D Renderers
import {
  renderBackground,
  renderArrows,
  renderBrackets,
  renderShapesAndTexts,
  renderBonds2DFallback,
  renderAtoms,
  renderGhosts,
  renderTemporaryBond,
  renderMarqueeBox,
  renderLassoPath,
  renderCrosshair,
  renderCadRuler,
  renderChemicalWarnings,
  renderReactionInterpretation,
} from './renderers';
import { renderCdxmlDocumentToCanvas } from './cdxml';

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
} from './tools';

// Modular Overlays
import {
  CanvasContextMenu,
  CanvasInlineEditor,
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
        const minX = Math.min(s.start_pos[0], s.end_pos[0]);
        const maxX = Math.max(s.start_pos[0], s.end_pos[0]);
        const minY = Math.min(s.start_pos[1], s.end_pos[1]);
        const maxY = Math.max(s.start_pos[1], s.end_pos[1]);
        if (wx >= minX - pad && wx <= maxX + pad && wy >= minY - pad && wy <= maxY + pad) {
          return s;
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

    const hasCdxml = !!targetDoc?.cdxmlDoc || !!targetDoc?.nativeRenderResult;

    // 1. WebGPU Accelerated Geometry Pass (active for ultra-scale molecules > 1500 atoms)
    const isUltraScale = mol.atoms.length > 1500;
    const wgpuRenderer = !hasCdxml && isUltraScale ? wgpuRendererRef.current : null;
    if (hasCdxml) {
      if (wgpuRendererRef.current && gpuCanvasRef.current) {
        wgpuRendererRef.current.update_geometry(new Float32Array(0), new Float32Array(0));
        try { wgpuRendererRef.current.render(); } catch {}
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    } else if (wgpuRenderer && gpuCanvasRef.current) {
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

    if (targetDoc?.nativeRenderResult?.imageBitmap && !targetDoc.isDirty) {
      // Bit-perfect ChemDraw Native Raster Pass (chemdraw-bridge)
      const bmp = targetDoc.nativeRenderResult.imageBitmap;
      const [minX, minY, maxX, maxY] = targetDoc.nativeRenderResult.bounds;
      const w = maxX - minX;
      const h = maxY - minY;

      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;
      ctx.fillRect(minX, minY, w, h);
      ctx.restore();

      ctx.drawImage(bmp, minX, minY, w, h);

      // Selection Halos for selected atoms on top of native bitmap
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

      // Hover indicator for hovered atom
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

      // Hover indicator for hovered bond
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

      // Selection indicators for selected bonds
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

      // Real-time feedback if an atom is being dragged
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

      // Render interactive drag overlays or CAD annotations added during session
      if (interactiveState.dragArrow) {
        renderArrows(ctx, [], interactiveState.dragArrow);
      }
      if (interactiveState.dragBracket) {
        renderBrackets(ctx, [], interactiveState.dragBracket);
      }
      if (mol.arrows && mol.arrows.length > 0) {
        renderArrows(ctx, mol.arrows, null);
      }
      if (mol.brackets && mol.brackets.length > 0) {
        renderBrackets(ctx, mol.brackets, null);
      }
      if (mol.shapes && mol.shapes.length > 0) {
        renderShapesAndTexts(ctx, mol.shapes, targetDoc.selectedShapeIds, [], new Set());
      }
      if (mol.texts && mol.texts.length > 0) {
        renderShapesAndTexts(ctx, [], new Set(), mol.texts, targetDoc.selectedTextIds);
      }
    } else if (hasCdxml && targetDoc?.cdxmlDoc) {
      // GPUI-aligned faithful CDXML Vector Renderer
      renderCdxmlDocumentToCanvas(ctx, {
        doc: targetDoc.cdxmlDoc,
        moleculeOverride: mol,
        selectedAtomIds: targetDoc.selectedAtomIds,
        selectedBondIds: targetDoc.selectedBondIds,
        hoveredAtomId: targetDoc.hoveredAtomId,
        hoveredBondId: targetDoc.hoveredBondId,
        showGrid,
        zoom,
      });

      // Render interactive drag overlays or CAD annotations added during session
      if (interactiveState.dragArrow) {
        renderArrows(ctx, [], interactiveState.dragArrow);
      }
      if (interactiveState.dragBracket) {
        renderBrackets(ctx, [], interactiveState.dragBracket);
      }
      if (mol.arrows && mol.arrows.length > 0) {
        const baseArrowIds = new Set(targetDoc.cdxmlDoc.graphics.filter((g) => g.type === 'arrow').map((g) => g.id));
        const extraArrows = mol.arrows.filter((a) => !baseArrowIds.has(a.id));
        if (extraArrows.length > 0) {
          renderArrows(ctx, extraArrows, null);
        }
      }
      if (mol.brackets && mol.brackets.length > 0) {
        const baseBracketIds = new Set(targetDoc.cdxmlDoc.graphics.filter((g) => g.type === 'bracket').map((g) => g.id));
        const extraBrackets = mol.brackets.filter((b) => !baseBracketIds.has(b.id));
        if (extraBrackets.length > 0) {
          renderBrackets(ctx, extraBrackets, null);
        }
      }
      if (mol.shapes && mol.shapes.length > 0) {
        const baseShapeIds = new Set(targetDoc.cdxmlDoc.graphics.filter((g) => g.type === 'rectangle' || g.type === 'circle').map((g) => g.id));
        const extraShapes = mol.shapes.filter((s) => !baseShapeIds.has(s.id));
        if (extraShapes.length > 0) {
          renderShapesAndTexts(ctx, extraShapes, targetDoc.selectedShapeIds, [], new Set());
        }
      }
      if (mol.texts && mol.texts.length > 0) {
        const baseTextIds = new Set(targetDoc.cdxmlDoc.graphics.filter((g) => g.type === 'textBox').map((g) => g.id));
        const extraTexts = mol.texts.filter((t) => !baseTextIds.has(t.id));
        if (extraTexts.length > 0) {
          renderShapesAndTexts(ctx, [], new Set(), extraTexts, targetDoc.selectedTextIds);
        }
      }
    } else {
      // 2. CAD Objects & Reaction Elements
      renderArrows(ctx, mol.arrows, interactiveState.dragArrow);
      renderBrackets(ctx, mol.brackets, interactiveState.dragBracket);
      renderShapesAndTexts(ctx, mol.shapes, targetDoc.selectedShapeIds, mol.texts, targetDoc.selectedTextIds);

      // 3. Fallback Bonds (when WGPU is inactive)
      if (!wgpuRenderer) {
        renderBonds2DFallback(ctx, {
          bonds: mol.bonds,
          atomMap,
          selectedBondIds: targetDoc.selectedBondIds,
          hoveredBondId: targetDoc.hoveredBondId,
          viewBounds,
        });
      }

      // 5. Atoms & Text Labels
      renderAtoms(ctx, {
        atoms: mol.atoms,
        selectedAtomIds: targetDoc.selectedAtomIds,
        hoveredAtomId: targetDoc.hoveredAtomId,
        atomDegreeMap,
        zoom,
        isWgpuActive: !!wgpuRenderer,
        defaultFont: store.currentFont,
        defaultColor: store.currentColor,
        viewBounds,
      });
    }

    // 4. Temporary Bond Line during drag
    renderTemporaryBond(ctx, interactiveState.dragStartAtom, interactiveState.dragCurrentPos, atomMap);

    // 6. Tool Ghost Previews (supports live rotation and horizontal scaling during mouse drag)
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
      ghostScale
    );

    // 7. Marquee Selection Box & Lasso Polygon
    renderMarqueeBox(ctx, interactiveState.isMarquee ? interactiveState.marqueeBox : null);
    renderLassoPath(ctx, interactiveState.isLasso ? interactiveState.lassoPolygon : null);

    // 8. Chemical Warnings Overlay
    if (showChemicalWarnings) {
      renderChemicalWarnings(ctx, mol, atomMap);
    }

    // 8.1 Reaction Interpretation Overlay
    if (showReactionInterpretation) {
      renderReactionInterpretation(ctx, mol);
    }

    // 9. Crosshair Overlay
    if (showCrosshair && interactiveState.cursorPos) {
      renderCrosshair(ctx, interactiveState.cursorPos, viewBounds, zoom);
    }

    ctx.restore(); // Restore from world coordinate space

    // 10. CAD Ruler Overlay (Screen Space)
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
    showChemicalWarnings,
    showReactionInterpretation,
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
      requestRepaint: render,
      openInlineEditor: ({ wx, wy, targetAtomId, targetTextId, initialText }) => {
        setEditorText(initialText || '');
        setInlineEditor({ visible: true, wx, wy, targetAtomId: targetAtomId ?? null, targetTextId: targetTextId ?? null });
      },
    }),
    [store, store.activeTool, targetDocId, pan, zoom, screenToWorld, findAtomNear, findBondNear, findShapeNear, findTextNear, render]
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
        cleanUpStructure();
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
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetDocId, store]);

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
