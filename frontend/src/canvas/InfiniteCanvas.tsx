import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useMoleculeStore } from '../store/moleculeStore';
import type { Atom, Bond, ElementSymbol, BondType, ReactionArrow, DrawingBracket } from '../types/chem';
import { createWgpuChemRenderer, packMoleculeForGpu } from './WgpuChemBridge';
import type { WgpuChemCanvas } from '../wasm/chem-render/chem_render';
import { getElement, getElementColor } from '../constants/periodicTable';

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  targetAtomId?: number | null;
  targetBondId?: number | null;
}

const ELEMENT_COLORS: Partial<Record<string, string>> = {
  H: '#64748b',
  C: '#0f172a', // Rich black for carbon
  N: '#2563eb', // Royal Blue
  O: '#dc2626', // Chemical Red
  F: '#16a34a', // Vivid Green
  P: '#ea580c', // Orange
  S: '#d97706', // Amber Yellow
  Cl: '#16a34a', // Chlorine Green
  Br: '#991b1b', // Bromine Dark Red
  I: '#9333ea', // Iodine Purple
  B: '#db2777', // Boron Pink
  Si: '#475569', // Silicon Slate
  Fe: '#b45309', // Iron Brown
  Zn: '#0284c7', // Zinc Blue
};

export interface InfiniteCanvasProps {
  docId?: string;
}

export const InfiniteCanvas: React.FC<InfiniteCanvasProps> = ({ docId }) => {
  const store = useMoleculeStore();
  const currentDoc = (docId ? store.getDocument(docId) : null) || store.activeDoc;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gpuCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wgpuRendererRef = useRef<WgpuChemCanvas | null>(null);
  const [isWebGpuActive, setIsWebGpuActive] = useState(false);

  // Pan / Zoom state initialized from document
  const [pan, setPan] = useState<[number, number]>(() => currentDoc?.pan || [0, 0]);
  const [zoom, setZoom] = useState<number>(() => currentDoc?.zoom || 1.0);

  useEffect(() => {
    if (currentDoc) {
      currentDoc.pan = pan;
      currentDoc.zoom = zoom;
    }
  }, [pan, zoom, currentDoc]);

  useEffect(() => {
    if (currentDoc) {
      if (currentDoc.pan[0] !== pan[0] || currentDoc.pan[1] !== pan[1]) {
        setPan(currentDoc.pan);
      }
      if (currentDoc.zoom !== zoom) {
        setZoom(currentDoc.zoom);
      }
    }
  }, [currentDoc?.pan, currentDoc?.zoom]);

  // Interaction state
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<[number, number]>([0, 0]);
  
  // Dragging / Drawing state
  const [dragStartAtom, setDragStartAtom] = useState<number | null>(null);
  const [dragCurrentPos, setDragCurrentPos] = useState<[number, number] | null>(null);
  const [cursorPos, setCursorPos] = useState<[number, number] | null>(null);
  const [isMarquee, setIsMarquee] = useState(false);
  const [marqueeBox, setMarqueeBox] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  const [draggingSelection, setDraggingSelection] = useState(false);
  const [selectionDragStart, setSelectionDragStart] = useState<[number, number]>([0, 0]);

  // Arrow & Bracket drag state
  const [dragArrow, setDragArrow] = useState<{ start: [number, number]; current: [number, number]; type: ReactionArrow['arrow_type'] } | null>(null);
  const [dragBracket, setDragBracket] = useState<{ start: [number, number]; current: [number, number]; type: DrawingBracket['bracket_type'] } | null>(null);

  // Context Menu state
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({ visible: false, x: 0, y: 0 });

  // Coordinate transforms
  const screenToWorld = useCallback(
    (sx: number, sy: number): [number, number] => {
      return [(sx - pan[0]) / zoom, (sy - pan[1]) / zoom];
    },
    [pan, zoom]
  );

  // Find atom near world position with bounding box early reject
  const findAtomNear = useCallback(
    (wx: number, wy: number, threshold = 18): Atom | null => {
      const mol = (docId ? store.getDocument(docId)?.molecule : null) || store.molecule;
      const maxDist = threshold / zoom;
      const maxDistSq = maxDist * maxDist;

      for (const atom of mol.atoms) {
        if (Math.abs(atom.pos[0] - wx) > maxDist || Math.abs(atom.pos[1] - wy) > maxDist) {
          continue;
        }
        const dx = atom.pos[0] - wx;
        const dy = atom.pos[1] - wy;
        if (dx * dx + dy * dy <= maxDistSq) {
          return atom;
        }
      }
      return null;
    },
    [docId, store, zoom]
  );

  // Find bond near world position with O(1) atomMap and bounding box early reject
  const findBondNear = useCallback(
    (wx: number, wy: number, threshold = 12): Bond | null => {
      const mol = (docId ? store.getDocument(docId)?.molecule : null) || store.molecule;
      const maxDist = threshold / zoom;
      const maxDistSq = maxDist * maxDist;

      // Fast O(1) atom lookup table
      const atomMap = new Map<number, Atom>();
      for (const a of mol.atoms) {
        atomMap.set(a.id, a);
      }

      for (const bond of mol.bonds) {
        const a1 = atomMap.get(bond.source);
        const a2 = atomMap.get(bond.target);
        if (!a1 || !a2) continue;

        // Bounding box early reject
        const minX = Math.min(a1.pos[0], a2.pos[0]) - maxDist;
        const maxX = Math.max(a1.pos[0], a2.pos[0]) + maxDist;
        if (wx < minX || wx > maxX) continue;

        const minY = Math.min(a1.pos[1], a2.pos[1]) - maxDist;
        const maxY = Math.max(a1.pos[1], a2.pos[1]) + maxDist;
        if (wy < minY || wy > maxY) continue;

        const x1 = a1.pos[0], y1 = a1.pos[1];
        const x2 = a2.pos[0], y2 = a2.pos[1];

        const C = x2 - x1;
        const D = y2 - y1;
        const len_sq = C * C + D * D;
        if (len_sq === 0) continue;

        const A = wx - x1;
        const B = wy - y1;
        const dot = A * C + B * D;
        const param = Math.max(0, Math.min(1, dot / len_sq));

        const xx = x1 + param * C;
        const yy = y1 + param * D;
        const dx = wx - xx;
        const dy = wy - yy;

        if (dx * dx + dy * dy <= maxDistSq) {
          return bond;
        }
      }
      return null;
    },
    [docId, store, zoom]
  );

  // Initialize Rust WGPU Engine (via crates/chem-render) on mount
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

  // Helper to draw Arrow on canvas
  const drawArrow = (
    ctx: CanvasRenderingContext2D,
    start: [number, number],
    end: [number, number],
    type: ReactionArrow['arrow_type'],
    isGhost = false
  ) => {
    ctx.save();
    ctx.strokeStyle = isGhost ? 'rgba(2, 132, 199, 0.6)' : '#0f172a';
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len < 5) {
      ctx.restore();
      return;
    }

    const angle = Math.atan2(dy, dx);
    const headLen = 12;

    switch (type) {
      case 'equilibrium': {
        // Two parallel arrows pointing in opposite directions
        const offset = 4;
        const ux = -Math.sin(angle) * offset;
        const uy = Math.cos(angle) * offset;

        // Top forward arrow with upper barb
        ctx.beginPath();
        ctx.moveTo(start[0] + ux, start[1] + uy);
        ctx.lineTo(end[0] + ux, end[1] + uy);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(end[0] + ux, end[1] + uy);
        ctx.lineTo(end[0] + ux - headLen * Math.cos(angle - Math.PI / 6), end[1] + uy - headLen * Math.sin(angle - Math.PI / 6));
        ctx.stroke();

        // Bottom backward arrow with lower barb
        ctx.beginPath();
        ctx.moveTo(end[0] - ux, end[1] - uy);
        ctx.lineTo(start[0] - ux, start[1] - uy);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(start[0] - ux, start[1] - uy);
        ctx.lineTo(start[0] - ux + headLen * Math.cos(angle - Math.PI / 6), start[1] - uy + headLen * Math.sin(angle - Math.PI / 6));
        ctx.stroke();
        break;
      }
      case 'resonance': {
        // Double-headed arrow ↔
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(end[0], end[1]);
        ctx.stroke();

        // Arrowhead at end
        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(angle - Math.PI / 6), end[1] - headLen * Math.sin(angle - Math.PI / 6));
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(angle + Math.PI / 6), end[1] - headLen * Math.sin(angle + Math.PI / 6));
        ctx.stroke();

        // Arrowhead at start
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(start[0] + headLen * Math.cos(angle - Math.PI / 6), start[1] + headLen * Math.sin(angle - Math.PI / 6));
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(start[0] + headLen * Math.cos(angle + Math.PI / 6), start[1] + headLen * Math.sin(angle + Math.PI / 6));
        ctx.stroke();
        break;
      }
      case 'curved':
      case 'curved_half': {
        // Curved mechanism electron arrow (quadratic bezier)
        const midX = (start[0] + end[0]) / 2 - dy * 0.35;
        const midY = (start[1] + end[1]) / 2 + dx * 0.35;
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.quadraticCurveTo(midX, midY, end[0], end[1]);
        ctx.stroke();

        // Tangent angle at endpoint
        const endAngle = Math.atan2(end[1] - midY, end[0] - midX);
        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(endAngle - Math.PI / 6), end[1] - headLen * Math.sin(endAngle - Math.PI / 6));
        if (type === 'curved') {
          ctx.moveTo(end[0], end[1]);
          ctx.lineTo(end[0] - headLen * Math.cos(endAngle + Math.PI / 6), end[1] - headLen * Math.sin(endAngle + Math.PI / 6));
        }
        ctx.stroke();
        break;
      }
      case 'retrosynthetic': {
        // Open double-shaft arrow ⇨
        const w = 5;
        const nx = -Math.sin(angle) * w;
        const ny = Math.cos(angle) * w;
        ctx.beginPath();
        ctx.moveTo(start[0] + nx, start[1] + ny);
        ctx.lineTo(end[0] - headLen * Math.cos(angle) + nx, end[1] - headLen * Math.sin(angle) + ny);
        ctx.moveTo(start[0] - nx, start[1] - ny);
        ctx.lineTo(end[0] - headLen * Math.cos(angle) - nx, end[1] - headLen * Math.sin(angle) - ny);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * 1.3 * Math.cos(angle - Math.PI / 5), end[1] - headLen * 1.3 * Math.sin(angle - Math.PI / 5));
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * 1.3 * Math.cos(angle + Math.PI / 5), end[1] - headLen * 1.3 * Math.sin(angle + Math.PI / 5));
        ctx.stroke();
        break;
      }
      case 'dashed': {
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(end[0], end[1]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(angle - Math.PI / 6), end[1] - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(end[0] - headLen * Math.cos(angle + Math.PI / 6), end[1] - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'failed': {
        // Reaction arrow with an X
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(end[0], end[1]);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(angle - Math.PI / 6), end[1] - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(end[0] - headLen * Math.cos(angle + Math.PI / 6), end[1] - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();

        // X in middle of arrow
        const mx = (start[0] + end[0]) / 2;
        const my = (start[1] + end[1]) / 2;
        const cross = 7;
        ctx.strokeStyle = '#dc2626'; // Red cross
        ctx.beginPath();
        ctx.moveTo(mx - cross, my - cross);
        ctx.lineTo(mx + cross, my + cross);
        ctx.moveTo(mx - cross, my + cross);
        ctx.lineTo(mx + cross, my - cross);
        ctx.stroke();
        break;
      }
      default: {
        // Standard reaction arrow
        ctx.beginPath();
        ctx.moveTo(start[0], start[1]);
        ctx.lineTo(end[0], end[1]);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(end[0], end[1]);
        ctx.lineTo(end[0] - headLen * Math.cos(angle - Math.PI / 6), end[1] - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(end[0] - headLen * Math.cos(angle + Math.PI / 6), end[1] - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
        break;
      }
    }
    ctx.restore();
  };

  // Helper to draw Bracket on canvas
  const drawBracket = (
    ctx: CanvasRenderingContext2D,
    start: [number, number],
    end: [number, number],
    type: DrawingBracket['bracket_type'],
    subscript?: string,
    isGhost = false
  ) => {
    ctx.save();
    ctx.strokeStyle = isGhost ? 'rgba(2, 132, 199, 0.6)' : '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'square';

    const minX = Math.min(start[0], end[0]);
    const maxX = Math.max(start[0], end[0]);
    const minY = Math.min(start[1], end[1]);
    const maxY = Math.max(start[1], end[1]);
    const cap = 10;

    if (type === 'curve') {
      // Left parenthesis
      ctx.beginPath();
      ctx.arc(minX + 6, (minY + maxY) / 2, (maxY - minY) / 2, Math.PI * 0.65, Math.PI * 1.35);
      ctx.stroke();
      // Right parenthesis
      ctx.beginPath();
      ctx.arc(maxX - 6, (minY + maxY) / 2, (maxY - minY) / 2, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.stroke();
    } else {
      // Left bracket [
      ctx.beginPath();
      ctx.moveTo(minX + cap, minY);
      ctx.lineTo(minX, minY);
      ctx.lineTo(minX, maxY);
      ctx.lineTo(minX + cap, maxY);
      ctx.stroke();

      // Right bracket ]
      ctx.beginPath();
      ctx.moveTo(maxX - cap, minY);
      ctx.lineTo(maxX, minY);
      ctx.lineTo(maxX, maxY);
      ctx.lineTo(maxX - cap, maxY);
      ctx.stroke();

      if (type === 'polymer' || subscript) {
        ctx.font = 'italic bold 13px sans-serif';
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fillText(subscript || 'n', maxX + 3, maxY + 4);
      }
    }
    ctx.restore();
  };

  // Ghost ring outline preview when ring tool is active
  const drawGhostRing = (
    ctx: CanvasRenderingContext2D,
    pos: [number, number],
    tool: string
  ) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
    ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);

    let sides = 6;
    let radius = 42;
    if (tool === 'ring_cyclopropane') { sides = 3; radius = 28; }
    else if (tool === 'ring_cyclobutane') { sides = 4; radius = 32; }
    else if (tool === 'ring_cyclopentane' || tool === 'ring_cyclopentadiene') { sides = 5; radius = 38; }
    else if (tool === 'ring_cycloheptane') { sides = 7; radius = 45; }
    else if (tool === 'ring_cyclooctane') { sides = 8; radius = 48; }

    const angleStep = (2 * Math.PI) / sides;
    const startAngle = -Math.PI / 2;
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = startAngle + i * angleStep;
      const x = pos[0] + radius * Math.cos(angle);
      const y = pos[1] + radius * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (tool === 'ring_benzene') {
      // Inner circle for benzene
      ctx.beginPath();
      ctx.arc(pos[0], pos[1], radius * 0.55, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  };

  // Main canvas render loop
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
    const atomCount = mol.atoms.length;

    // Fast O(1) atom lookup table
    const atomMap = new Map<number, Atom>();
    for (const a of mol.atoms) {
      atomMap.set(a.id, a);
    }

    // 1. Render WGPU (crates/chem-render via gfx-rs/wgpu)
    const wgpuRenderer = wgpuRendererRef.current;
    if (wgpuRenderer && gpuCanvasRef.current) {
      const gpuCanvas = gpuCanvasRef.current;
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (gpuCanvas.width !== targetW || gpuCanvas.height !== targetH) {
        gpuCanvas.width = targetW;
        gpuCanvas.height = targetH;
        wgpuRenderer.resize(targetW, targetH);
      }

      const hoveredAtom = cursorPos ? findAtomNear(cursorPos[0], cursorPos[1]) : null;
      const hoveredBond = cursorPos ? findBondNear(cursorPos[0], cursorPos[1]) : null;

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
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#ffffff'; // White paper canvas
      ctx.fillRect(0, 0, width, height);

      const gridSize = 25 * zoom;
      const offsetX = pan[0] % gridSize;
      const offsetY = pan[1] % gridSize;

      ctx.fillStyle = '#cbd5e1'; // Light slate dots
      for (let x = offsetX; x < width; x += gridSize) {
        for (let y = offsetY; y < height; y += gridSize) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      ctx.restore();
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Apply pan & zoom for chemical layer
    ctx.translate(pan[0], pan[1]);
    ctx.scale(zoom, zoom);

    // Fast O(1) atom degree table (connected bond count)
    const atomDegreeMap = new Map<number, number>();
    for (const b of mol.bonds) {
      atomDegreeMap.set(b.source, (atomDegreeMap.get(b.source) || 0) + 1);
      atomDegreeMap.set(b.target, (atomDegreeMap.get(b.target) || 0) + 1);
    }

    // World Viewport Culling Bounds
    const viewMargin = 80 / zoom;
    const viewMinX = -pan[0] / zoom - viewMargin;
    const viewMaxX = (width - pan[0]) / zoom + viewMargin;
    const viewMinY = -pan[1] / zoom - viewMargin;
    const viewMaxY = (height - pan[1]) / zoom + viewMargin;

    // 2. Render Reaction Arrows
    if (mol.arrows) {
      for (const arrow of mol.arrows) {
        drawArrow(ctx, arrow.start_pos, arrow.end_pos, arrow.arrow_type);
      }
    }
    if (dragArrow) {
      drawArrow(ctx, dragArrow.start, dragArrow.current, dragArrow.type, true);
    }

    // 3. Render Brackets
    if (mol.brackets) {
      for (const brk of mol.brackets) {
        drawBracket(ctx, brk.start_pos, brk.end_pos, brk.bracket_type, brk.subscript);
      }
    }
    if (dragBracket) {
      drawBracket(ctx, dragBracket.start, dragBracket.current, dragBracket.type, undefined, true);
    }

    // 4. Render Bonds (fallback to 2D canvas if WGPU is inactive)
    if (!wgpuRenderer) {
      for (const bond of mol.bonds) {
      const a1 = atomMap.get(bond.source);
      const a2 = atomMap.get(bond.target);
      if (!a1 || !a2) continue;

      // Viewport culling: reject if both endpoints are outside the visible screen
      if (
        (a1.pos[0] < viewMinX && a2.pos[0] < viewMinX) ||
        (a1.pos[0] > viewMaxX && a2.pos[0] > viewMaxX) ||
        (a1.pos[1] < viewMinY && a2.pos[1] < viewMinY) ||
        (a1.pos[1] > viewMaxY && a2.pos[1] > viewMaxY)
      ) {
        continue;
      }

      const isSelected = targetDoc.selectedBondIds.has(bond.id);
      const isHovered = targetDoc.hoveredBondId === bond.id;

      const x1 = a1.pos[0], y1 = a1.pos[1];
      const x2 = a2.pos[0], y2 = a2.pos[1];
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.sqrt(dx * dx + dy * dy);
      if (len === 0) continue;

      const ux = dx / len;
      const uy = dy / len;
      const px = -uy;
      const py = ux;

      ctx.save();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = isSelected ? '#0284c7' : isHovered ? '#38bdf8' : '#0f172a';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.lineCap = 'round';

      const bondSpacing = 4.0;

      switch (bond.bond_type) {
        case 'Single': {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          break;
        }
        case 'Double': {
          ctx.beginPath();
          ctx.moveTo(x1 + px * (bondSpacing / 2), y1 + py * (bondSpacing / 2));
          ctx.lineTo(x2 + px * (bondSpacing / 2), y2 + py * (bondSpacing / 2));
          ctx.moveTo(x1 - px * (bondSpacing / 2), y1 - py * (bondSpacing / 2));
          ctx.lineTo(x2 - px * (bondSpacing / 2), y2 - py * (bondSpacing / 2));
          ctx.stroke();
          break;
        }
        case 'Triple': {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.moveTo(x1 + px * bondSpacing, y1 + py * bondSpacing);
          ctx.lineTo(x2 + px * bondSpacing, y2 + py * bondSpacing);
          ctx.moveTo(x1 - px * bondSpacing, y1 - py * bondSpacing);
          ctx.lineTo(x2 - px * bondSpacing, y2 - py * bondSpacing);
          ctx.stroke();
          break;
        }
        case 'Quadruple': {
          for (let k = -1.5; k <= 1.5; k += 1) {
            ctx.beginPath();
            ctx.moveTo(x1 + px * k * (bondSpacing * 0.8), y1 + py * k * (bondSpacing * 0.8));
            ctx.lineTo(x2 + px * k * (bondSpacing * 0.8), y2 + py * k * (bondSpacing * 0.8));
            ctx.stroke();
          }
          break;
        }
        case 'Wedge': {
          const baseW = 5.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2 + px * baseW, y2 + py * baseW);
          ctx.lineTo(x2 - px * baseW, y2 - py * baseW);
          ctx.closePath();
          ctx.fill();
          break;
        }
        case 'Hash': {
          const numSteps = 7;
          for (let i = 1; i <= numSteps; i++) {
            const t = i / numSteps;
            const cx = x1 + dx * t;
            const cy = y1 + dy * t;
            const curW = 4.8 * t;
            ctx.beginPath();
            ctx.moveTo(cx + px * curW, cy + py * curW);
            ctx.lineTo(cx - px * curW, cy - py * curW);
            ctx.stroke();
          }
          break;
        }
        case 'HashedLine': {
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case 'Bold': {
          ctx.save();
          ctx.lineWidth = 4.8;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case 'Wavy': {
          // Stereochemical unknown wavy bond
          const steps = 14;
          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const wave = Math.sin(t * Math.PI * 4) * 3.5;
            const wx = x1 + dx * t + px * wave;
            const wy = y1 + dy * t + py * wave;
            if (s === 0) ctx.moveTo(wx, wy);
            else ctx.lineTo(wx, wy);
          }
          ctx.stroke();
          break;
        }
        case 'Dative': {
          // Coordinate arrow bond
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          // Arrowhead at atom 2
          const hLen = 8;
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x2 - ux * hLen + px * 4, y2 - uy * hLen + py * 4);
          ctx.lineTo(x2 - ux * hLen - px * 4, y2 - uy * hLen - py * 4);
          ctx.closePath();
          ctx.fill();
          break;
        }
        case 'HollowWedge': {
          const baseW = 5.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2 + px * baseW, y2 + py * baseW);
          ctx.lineTo(x2 - px * baseW, y2 - py * baseW);
          ctx.closePath();
          ctx.stroke();
          break;
        }
        case 'Aromatic': {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(x1 + px * bondSpacing, y1 + py * bondSpacing);
          ctx.lineTo(x2 + px * bondSpacing, y2 + py * bondSpacing);
          ctx.stroke();
          ctx.restore();
          break;
        }
      }
      ctx.restore();
    }
  }

    // 5. Temporary bond line if dragging from an atom
    if (dragStartAtom !== null && dragCurrentPos !== null) {
      const a = mol.atoms.find(atom => atom.id === dragStartAtom);
      if (a) {
        ctx.save();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = '#38bdf8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(a.pos[0], a.pos[1]);
        ctx.lineTo(dragCurrentPos[0], dragCurrentPos[1]);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 6. Render Atoms (with Viewport Culling & O(1) degree map & LOD)
    const isUltraLarge = atomCount > 2000;
    const skipLabels = isUltraLarge && zoom < 0.4;

    for (const atom of mol.atoms) {
      // Viewport culling: skip atoms outside the visible screen
      if (atom.pos[0] < viewMinX || atom.pos[0] > viewMaxX || atom.pos[1] < viewMinY || atom.pos[1] > viewMaxY) {
        continue;
      }

      const isSelected = targetDoc.selectedAtomIds.has(atom.id);
      const isHovered = targetDoc.hoveredAtomId === atom.id;
      const connectedBonds = atomDegreeMap.get(atom.id) || 0;
      const isIsolated = connectedBonds === 0;
      const showLabel = (atom.element !== 'C' || atom.charge !== 0 || isIsolated) && !skipLabels;

      // Selection or Hover ring (fallback if not WGPU)
      if (!wgpuRenderer && (isSelected || isHovered)) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(atom.pos[0], atom.pos[1], 14, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(56, 189, 248, 0.25)' : 'rgba(103, 232, 249, 0.2)';
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#38bdf8' : '#67e8f9';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      if (showLabel) {
        // Cutout background behind text label
        ctx.save();
        ctx.beginPath();
        ctx.arc(atom.pos[0], atom.pos[1], 11, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; // White cutout mask so bonds stop neatly
        ctx.fill();

        // Draw Element Text with Font & Color Settings
        const fontFam = atom.fontFamily || store.currentFont.family || 'Arial';
        const fontSize = atom.fontSize || store.currentFont.size || 14;
        const fontBold = store.currentFont.bold ? 'bold ' : 'normal ';
        const fontItalic = store.currentFont.italic ? 'italic ' : 'normal ';
        ctx.font = `${fontItalic}${fontBold}${fontSize}px ${fontFam}, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = atom.color || ELEMENT_COLORS[atom.element] || getElementColor(atom.element) || store.currentColor || '#0f172a';
        
        let label = atom.element;
        if (atom.charge === 1) label += '+';
        else if (atom.charge === -1) label += '−';
        else if (atom.charge > 1) label += `+${atom.charge}`;
        else if (atom.charge < -1) label += `−${Math.abs(atom.charge)}`;

        ctx.fillText(label, atom.pos[0], atom.pos[1]);
        ctx.restore();
      } else {
        // Subtle carbon node vertex circle (fallback if not WGPU)
        if (!wgpuRenderer && (isSelected || isHovered)) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(atom.pos[0], atom.pos[1], 3, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 7. Ghost preview outline for active ring or atom tool
    if (cursorPos && dragStartAtom === null && !isPanning && !isMarquee) {
      if (store.activeTool.startsWith('ring_')) {
        drawGhostRing(ctx, cursorPos, store.activeTool);
      } else if (store.activeTool.startsWith('atom_')) {
        const raw = store.activeTool.replace('atom_', '');
        const elem = getElement(raw)?.symbol || raw.toUpperCase();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cursorPos[0], cursorPos[1], 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(2, 132, 199, 0.12)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.fill();
        ctx.stroke();
        ctx.font = 'bold 13px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#0284c7';
        ctx.fillText(elem, cursorPos[0], cursorPos[1]);
        ctx.restore();
      }
    }

    // 8. Marquee selection rectangle
    if (isMarquee && marqueeBox) {
      const rx = Math.min(marqueeBox.x1, marqueeBox.x2);
      const ry = Math.min(marqueeBox.y1, marqueeBox.y2);
      const rw = Math.abs(marqueeBox.x2 - marqueeBox.x1);
      const rh = Math.abs(marqueeBox.y2 - marqueeBox.y1);

      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 2]);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    ctx.restore();
  }, [pan, zoom, store, dragStartAtom, dragCurrentPos, cursorPos, isMarquee, marqueeBox, dragArrow, dragBracket]);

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

  // Handle Resize
  useEffect(() => {
    const handleResize = () => render();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [render]);

  // Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const targetDocId = docId || store.activeDocId;
    if (store.activeDocId !== targetDocId) {
      store.setActiveDocument(targetDocId);
    }

    if (contextMenu.visible) {
      setContextMenu({ visible: false, x: 0, y: 0 });
    }

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [wx, wy] = screenToWorld(sx, sy);

    // Pan with middle click or with spacebar / alt
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true);
      setPanStart([e.clientX - pan[0], e.clientY - pan[1]]);
      return;
    }

    // Right click
    if (e.button === 2) {
      const atom = findAtomNear(wx, wy);
      const bond = findBondNear(wx, wy);
      setContextMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        targetAtomId: atom?.id,
        targetBondId: bond?.id,
      });
      return;
    }

    if (e.button !== 0) return;

    // Check hit on atom or bond
    const hitAtom = findAtomNear(wx, wy);
    const hitBond = findBondNear(wx, wy);

    // Tool interactions
    if (store.activeTool === 'marquee' || store.activeTool === 'lasso') {
      if (hitAtom) {
        if (!store.selectedAtomIds.has(hitAtom.id)) {
          if (!e.shiftKey) store.clearSelection();
          store.setSelection([hitAtom.id], []);
        }
        setDraggingSelection(true);
        setSelectionDragStart([wx, wy]);
      } else {
        if (!e.shiftKey) store.clearSelection();
        setIsMarquee(true);
        setMarqueeBox({ x1: wx, y1: wy, x2: wx, y2: wy });
      }
      return;
    }

    if (store.activeTool === 'eraser') {
      if (hitAtom) {
        store.setSelection([hitAtom.id], []);
        store.deleteSelected();
      } else if (hitBond) {
        store.setSelection([], [hitBond.id]);
        store.deleteSelected();
      }
      render();
      return;
    }

    // Instantly stamp ring on click!
    if (store.activeTool.startsWith('ring_')) {
      let sides = 6;
      let aromatic = false;
      let radius = 42;
      const tool = store.activeTool;
      if (tool === 'ring_cyclopropane') { sides = 3; radius = 28; }
      else if (tool === 'ring_cyclobutane') { sides = 4; radius = 32; }
      else if (tool === 'ring_cyclopentane') { sides = 5; radius = 38; }
      else if (tool === 'ring_cyclohexane') { sides = 6; radius = 42; }
      else if (tool === 'ring_benzene') { sides = 6; aromatic = true; radius = 42; }
      else if (tool === 'ring_chair') { sides = 6; radius = 42; }
      else if (tool === 'ring_cycloheptane') { sides = 7; radius = 45; }
      else if (tool === 'ring_cyclooctane') { sides = 8; radius = 48; }
      else if (tool === 'ring_cyclopentadiene') { sides = 5; radius = 38; }

      store.addRing([Math.round(wx), Math.round(wy)], sides, aromatic, radius, tool);
      render();
      return;
    }

    // Arrow dragging
    if (store.activeTool.startsWith('arrow_')) {
      const arrowType = store.activeTool.replace('arrow_', '') as ReactionArrow['arrow_type'];
      setDragArrow({ start: [wx, wy], current: [wx, wy], type: arrowType });
      return;
    }

    // Bracket dragging
    if (store.activeTool.startsWith('bracket')) {
      const bType = store.activeTool === 'bracket_polymer' ? 'polymer' : store.activeTool === 'bracket_curve' ? 'curve' : 'square';
      setDragBracket({ start: [wx, wy], current: [wx, wy], type: bType });
      return;
    }

    // Charges and Symbols
    if (store.activeTool.startsWith('charge_') || store.activeTool === 'radical' || store.activeTool === 'lone_pair') {
      if (hitAtom) {
        const mol = store.getMolecule();
        const delta = store.activeTool === 'charge_plus' ? 1 : store.activeTool === 'charge_minus' ? -1 : 0;
        const updated = mol.atoms.map(a => (a.id === hitAtom.id ? { ...a, charge: a.charge + delta } : a));
        store.setMolecule({ ...mol, atoms: updated }, true);
        render();
      }
      return;
    }

    // Atom elements
    if (store.activeTool.startsWith('atom_')) {
      const raw = store.activeTool.replace('atom_', '');
      const elem = (getElement(raw)?.symbol || (raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase())) as ElementSymbol;
      if (hitAtom) {
        const mol = store.getMolecule();
        const updated = mol.atoms.map(a => (a.id === hitAtom.id ? { ...a, element: elem } : a));
        store.setMolecule({ ...mol, atoms: updated }, true);
      } else {
        store.addAtom(elem, [Math.round(wx), Math.round(wy)]);
      }
      render();
      return;
    }

    // Bonds
    if (store.activeTool.startsWith('bond_')) {
      const bKey = store.activeTool.replace('bond_', '');
      let bType: BondType = 'Single';
      if (bKey === 'double') bType = 'Double';
      else if (bKey === 'triple') bType = 'Triple';
      else if (bKey === 'quadruple') bType = 'Quadruple';
      else if (bKey === 'wedge') bType = 'Wedge';
      else if (bKey === 'hash') bType = 'Hash';
      else if (bKey === 'hashed_line') bType = 'HashedLine';
      else if (bKey === 'bold') bType = 'Bold';
      else if (bKey === 'wavy') bType = 'Wavy';
      else if (bKey === 'dative') bType = 'Dative';
      else if (bKey === 'hollow_wedge') bType = 'HollowWedge';

      if (hitAtom) {
        setDragStartAtom(hitAtom.id);
        setDragCurrentPos([wx, wy]);
      } else if (hitBond) {
        const mol = store.getMolecule();
        const updated = mol.bonds.map(b => (b.id === hitBond.id ? { ...b, bond_type: bType } : b));
        store.setMolecule({ ...mol, bonds: updated }, true);
        render();
      } else {
        const newAtomId = store.addAtom('C', [Math.round(wx), Math.round(wy)]);
        setDragStartAtom(newAtomId);
        setDragCurrentPos([wx, wy]);
        render();
      }
      return;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [wx, wy] = screenToWorld(sx, sy);

    setCursorPos([wx, wy]);

    if (isPanning) {
      setPan([e.clientX - panStart[0], e.clientY - panStart[1]]);
      store.setPanZoom([e.clientX - panStart[0], e.clientY - panStart[1]], zoom);
      render();
      return;
    }

    if (dragArrow) {
      setDragArrow(prev => (prev ? { ...prev, current: [wx, wy] } : null));
      render();
      return;
    }

    if (dragBracket) {
      setDragBracket(prev => (prev ? { ...prev, current: [wx, wy] } : null));
      render();
      return;
    }

    if (isMarquee && marqueeBox) {
      setMarqueeBox(prev => (prev ? { ...prev, x2: wx, y2: wy } : null));
      render();
      return;
    }

    if (draggingSelection) {
      const dx = wx - selectionDragStart[0];
      const dy = wy - selectionDragStart[1];
      if (dx !== 0 || dy !== 0) {
        const mol = store.getMolecule();
        const movedAtoms = mol.atoms.map(a => {
          if (store.selectedAtomIds.has(a.id)) {
            return { ...a, pos: [a.pos[0] + dx, a.pos[1] + dy] as [number, number] };
          }
          return a;
        });
        store.setMolecule({ ...mol, atoms: movedAtoms }, false);
        setSelectionDragStart([wx, wy]);
      }
      render();
      return;
    }

    if (dragStartAtom !== null) {
      setDragCurrentPos([wx, wy]);
      render();
      return;
    }

    // Hover detection
    const hitAtom = findAtomNear(wx, wy);
    const hitBond = findBondNear(wx, wy);
    store.setHovered(hitAtom?.id ?? null, hitBond?.id ?? null);
    render();
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isPanning) {
      setIsPanning(false);
      return;
    }

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [wx, wy] = screenToWorld(sx, sy);

    if (dragArrow) {
      const dx = wx - dragArrow.start[0];
      const dy = wy - dragArrow.start[1];
      if (Math.sqrt(dx * dx + dy * dy) > 10) {
        store.addArrow(dragArrow.start, [wx, wy], dragArrow.type);
      }
      setDragArrow(null);
      render();
      return;
    }

    if (dragBracket) {
      const dx = wx - dragBracket.start[0];
      const dy = wy - dragBracket.start[1];
      if (Math.sqrt(dx * dx + dy * dy) > 10) {
        store.addBracket(dragBracket.start, [wx, wy], dragBracket.type);
      }
      setDragBracket(null);
      render();
      return;
    }

    if (isMarquee && marqueeBox) {
      setIsMarquee(false);
      const minX = Math.min(marqueeBox.x1, marqueeBox.x2);
      const maxX = Math.max(marqueeBox.x1, marqueeBox.x2);
      const minY = Math.min(marqueeBox.y1, marqueeBox.y2);
      const maxY = Math.max(marqueeBox.y1, marqueeBox.y2);

      const mol = store.getMolecule();
      const selectedAtoms = mol.atoms
        .filter(a => a.pos[0] >= minX && a.pos[0] <= maxX && a.pos[1] >= minY && a.pos[1] <= maxY)
        .map(a => a.id);

      const selectedBonds = mol.bonds
        .filter(b => selectedAtoms.includes(b.source) && selectedAtoms.includes(b.target))
        .map(b => b.id);

      store.setSelection(selectedAtoms, selectedBonds);
      setMarqueeBox(null);
      render();
      return;
    }

    if (draggingSelection) {
      setDraggingSelection(false);
      store.setMolecule(store.getMolecule(), true);
      render();
      return;
    }

    if (dragStartAtom !== null) {
      const hitAtom = findAtomNear(wx, wy);
      const bKey = store.activeTool.startsWith('bond_') ? store.activeTool.replace('bond_', '') : 'single';
      let bType: BondType = 'Single';
      if (bKey === 'double') bType = 'Double';
      else if (bKey === 'triple') bType = 'Triple';
      else if (bKey === 'quadruple') bType = 'Quadruple';
      else if (bKey === 'wedge') bType = 'Wedge';
      else if (bKey === 'hash') bType = 'Hash';
      else if (bKey === 'hashed_line') bType = 'HashedLine';
      else if (bKey === 'bold') bType = 'Bold';
      else if (bKey === 'wavy') bType = 'Wavy';
      else if (bKey === 'dative') bType = 'Dative';
      else if (bKey === 'hollow_wedge') bType = 'HollowWedge';

      if (hitAtom && hitAtom.id !== dragStartAtom) {
        store.addBond(dragStartAtom, hitAtom.id, bType);
      } else if (!hitAtom) {
        const targetAtomId = store.addAtom('C', [Math.round(wx), Math.round(wy)]);
        store.addBond(dragStartAtom, targetAtomId, bType);
      }

      setDragStartAtom(null);
      setDragCurrentPos(null);
      render();
    }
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
    store.setPanZoom([newPanX, newPanY], newZoom);
  };

  // Keyboard shortcuts (Undo, Redo, Delete) - strictly scoped to active document tab
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const targetDocId = docId || store.activeDocId;
      if (store.activeDocId !== targetDocId) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          store.redo(targetDocId);
        } else {
          store.undo(targetDocId);
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        store.redo(targetDocId);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        store.deleteSelected(targetDocId);
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'a') {
        e.preventDefault();
        store.selectAll(targetDocId);
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        store.cleanUp(targetDocId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docId, store.activeDocId]);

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
        className="absolute inset-0 w-full h-full cursor-crosshair"
        style={{ zIndex: 1 }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setCursorPos(null);
          store.setHovered(null, null);
          render();
        }}
        onWheel={handleWheel}
        onContextMenu={e => e.preventDefault()}
      />

      {/* Context Menu */}
      {contextMenu.visible && (
        <div
          className="fixed z-50 bg-white border border-slate-200 rounded-md shadow-xl py-1 text-xs text-slate-700 min-w-[140px]"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          {contextMenu.targetAtomId && (
            <>
              <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px]">
                Atom #{contextMenu.targetAtomId}
              </div>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.atoms.map(a =>
                    a.id === contextMenu.targetAtomId ? { ...a, element: 'O' as ElementSymbol } : a
                  );
                  store.setMolecule({ ...mol, atoms: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                <span>Change to Oxygen (O)</span>
                <span className="text-red-500 font-bold">O</span>
              </button>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.atoms.map(a =>
                    a.id === contextMenu.targetAtomId ? { ...a, element: 'N' as ElementSymbol } : a
                  );
                  store.setMolecule({ ...mol, atoms: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                <span>Change to Nitrogen (N)</span>
                <span className="text-blue-500 font-bold">N</span>
              </button>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.atoms.map(a =>
                    a.id === contextMenu.targetAtomId ? { ...a, charge: a.charge + 1 } : a
                  );
                  store.setMolecule({ ...mol, atoms: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                <span>Add Positive Charge (+)</span>
                <span className="text-sky-600 font-bold">⊕</span>
              </button>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.atoms.map(a =>
                    a.id === contextMenu.targetAtomId ? { ...a, charge: a.charge - 1 } : a
                  );
                  store.setMolecule({ ...mol, atoms: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                <span>Add Negative Charge (−)</span>
                <span className="text-sky-600 font-bold">⊖</span>
              </button>
            </>
          )}

          {contextMenu.targetBondId && (
            <>
              <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px]">
                Bond #{contextMenu.targetBondId}
              </div>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.bonds.map(b =>
                    b.id === contextMenu.targetBondId ? { ...b, bond_type: 'Single' as BondType } : b
                  );
                  store.setMolecule({ ...mol, bonds: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                Single Bond (单键)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.bonds.map(b =>
                    b.id === contextMenu.targetBondId ? { ...b, bond_type: 'Double' as BondType } : b
                  );
                  store.setMolecule({ ...mol, bonds: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                Double Bond (双键)
              </button>
              <button
                className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
                onClick={() => {
                  const mol = store.getMolecule();
                  const updated = mol.bonds.map(b =>
                    b.id === contextMenu.targetBondId ? { ...b, bond_type: 'Wedge' as BondType } : b
                  );
                  store.setMolecule({ ...mol, bonds: updated }, true);
                  setContextMenu({ visible: false, x: 0, y: 0 });
                }}
              >
                Wedge Stereo (楔形键)
              </button>
            </>
          )}

          <div className="border-t border-slate-100 my-1" />
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 text-red-600"
            onClick={() => {
              if (contextMenu.targetAtomId) {
                store.setSelection([contextMenu.targetAtomId], []);
                store.deleteSelected();
              } else if (contextMenu.targetBondId) {
                store.setSelection([], [contextMenu.targetBondId]);
                store.deleteSelected();
              }
              setContextMenu({ visible: false, x: 0, y: 0 });
            }}
          >
            Delete (删除)
          </button>
        </div>
      )}

      {/* WGPU Graphics Engine Status Badge */}
      <div className="absolute bottom-2 right-2 flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/80 backdrop-blur text-[10px] text-white/90 rounded-full font-mono shadow pointer-events-none select-none z-10">
        <span className={`w-1.5 h-1.5 rounded-full ${isWebGpuActive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
        <span>{isWebGpuActive ? 'WGPU 24 (gfx-rs)' : '2D Fallback'}</span>
      </div>
    </div>
  );
};
