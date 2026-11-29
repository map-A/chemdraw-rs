import { getElement } from '@/constants';
import type { Molecule } from '../../types/chem';
import type { StructurePreviewDto } from '../../api/modules/documentSession';
import { primitiveRegistry } from '../tools/primitiveRegistry';

export interface GhostTemplate {
  id?: string;
  molecule: Molecule;
  name: string;
  category?: string;
  cdxml?: string;
  previewSvg?: string;
  isFigure?: boolean;
}

interface CachedSvgGhost {
  img: HTMLImageElement;
  vbWidth: number;
  vbHeight: number;
  loaded: boolean;
}

const svgGhostCache = new Map<string, CachedSvgGhost>();

function parseSvgViewBoxSize(svg: string): [number, number] {
  const vbMatch = svg.match(/viewBox="([^"]+)"/);
  if (vbMatch) {
    const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return [parts[2], parts[3]];
    }
  }
  const wMatch = svg.match(/\bwidth="([0-9.]+)"/);
  const hMatch = svg.match(/\bheight="([0-9.]+)"/);
  const w = wMatch ? parseFloat(wMatch[1]) : 80;
  const h = hMatch ? parseFloat(hMatch[1]) : 80;
  return [w || 80, h || 80];
}

function computeTemplateChemNormScale(mol: Molecule, isFigure?: boolean): number {
  if (isFigure || !mol.bonds || mol.bonds.length === 0) return 1.0;
  const posMap = new Map<number, [number, number]>();
  for (const a of mol.atoms || []) {
    posMap.set(a.id, a.pos);
  }
  const lengths: number[] = [];
  for (const b of mol.bonds) {
    if (b.bond_type === 'Dative' || b.bond_type === 'Dotted') continue;
    const p1 = posMap.get(b.source);
    const p2 = posMap.get(b.target);
    if (p1 && p2) {
      const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (d > 1.0) lengths.push(d);
    }
  }
  if (lengths.length === 0) return 1.0;
  lengths.sort((a, b) => a - b);
  const med = lengths[Math.floor(lengths.length / 2)];
  return med > 1.0 ? CANONICAL_BOND_LENGTH / med : 1.0;
}

function getOrLoadSvgGhost(tmpl: GhostTemplate): CachedSvgGhost | null {
  const svg = tmpl.previewSvg;
  if (!svg || typeof Image === 'undefined') return null;
  const key = `${tmpl.id || tmpl.name}::${svg.length}`;
  const cached = svgGhostCache.get(key);
  if (cached) return cached;

  const [vbWidth, vbHeight] = parseSvgViewBoxSize(svg);
  const img = new Image();
  const entry: CachedSvgGhost = {
    img,
    vbWidth,
    vbHeight,
    loaded: false,
  };
  svgGhostCache.set(key, entry);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  img.onload = () => {
    entry.loaded = true;
    URL.revokeObjectURL(url);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('chemdraw-canvas-refresh'));
    }
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
  };
  img.src = url;
  return entry;
}

interface CanonicalPrimitive {
  points: [number, number][];
  bonds: [number, number, string, string | null][];
}

const CANONICAL_BOND_LENGTH = 42.0;

function getCanonicalPrimitive(tool: string): CanonicalPrimitive | null {
  const bondLength = CANONICAL_BOND_LENGTH;
  const key = tool.toLowerCase().replace('ring_', '').replace('chain_', '');

  if (
    key === 'chair' ||
    key === 'chair1' ||
    key === 'chair_cyclohexane1' ||
    key === 'chair2' ||
    key === 'chair_cyclohexane2'
  ) {
    const isChair2 = key.includes('2');
    const sign = isChair2 ? -1.0 : 1.0;
    const dx1 = bondLength * 0.615 * sign;
    const dy1 = bondLength * 0.405;
    const dx2 = bondLength * 1.033 * sign;
    const dy2 = bondLength * 0.516;
    const dx3 = bondLength * 0.084 * sign;
    const dy3 = bondLength * 0.237;

    return {
      points: [
        [-dx1, -dy1],
        [-dx2, dy2],
        [-dx3, dy3],
        [dx1, dy1],
        [dx2, -dy2],
        [dx3, -dy3],
      ],
      bonds: [
        [0, 1, 'Single', null],
        [1, 2, 'Single', null],
        [2, 3, 'Single', null],
        [3, 4, 'Single', null],
        [4, 5, 'Single', null],
        [5, 0, 'Single', null],
      ],
    };
  }

  // Canonical rings
  let sides = 0;
  let baseAngle = -Math.PI / 2;
  let isBenzene = false;
  let isCyclopentadiene = false;

  if (key === 'cyclopropane') {
    sides = 3;
    baseAngle = 0.0;
  } else if (key === 'cyclobutane') {
    sides = 4;
    baseAngle = (-3.0 * Math.PI) / 4.0;
  } else if (key === 'cyclopentane') {
    sides = 5;
    baseAngle = 0.0;
  } else if (key === 'cyclohexane') {
    sides = 6;
    baseAngle = -Math.PI / 2.0;
  } else if (key === 'benzene') {
    sides = 6;
    baseAngle = -Math.PI / 2.0;
    isBenzene = true;
  } else if (key === 'cyclopentadiene') {
    sides = 5;
    baseAngle = -Math.PI / 2.0;
    isCyclopentadiene = true;
  } else if (key === 'cycloheptane') {
    sides = 7;
    baseAngle = -Math.PI / 2.0;
  } else if (key === 'cyclooctane') {
    sides = 8;
    baseAngle = Math.PI / 8.0;
  }

  if (sides > 0) {
    const radius = bondLength / (2.0 * Math.sin(Math.PI / sides));
    const angleStep = (2.0 * Math.PI) / sides;
    const points: [number, number][] = [];
    for (let i = 0; i < sides; i++) {
      const theta = baseAngle + i * angleStep;
      points.push([radius * Math.cos(theta), radius * Math.sin(theta)]);
    }

    const bonds: [number, number, string, string | null][] = [];
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      let btype = 'Single';
      let dpos: string | null = null;
      if (isBenzene && i % 2 === 0) {
        btype = 'Double';
        const pI = points[i];
        const pNext = points[next];
        const dx = pNext[0] - pI[0];
        const dy = pNext[1] - pI[1];
        const midX = (pI[0] + pNext[0]) * 0.5;
        const midY = (pI[1] + pNext[1]) * 0.5;
        const dotRight = dy * -midX + -dx * -midY;
        dpos = dotRight > 0 ? 'Right' : 'Left';
      } else if (isCyclopentadiene && (i === 1 || i === 3)) {
        btype = 'Double';
        const pI = points[i];
        const pNext = points[next];
        const dx = pNext[0] - pI[0];
        const dy = pNext[1] - pI[1];
        const midX = (pI[0] + pNext[0]) * 0.5;
        const midY = (pI[1] + pNext[1]) * 0.5;
        const dotRight = dy * -midX + -dx * -midY;
        dpos = dotRight > 0 ? 'Right' : 'Left';
      }
      bonds.push([i, next, btype, dpos]);
    }
    return { points, bonds };
  }

  // Canonical chains
  if (key === 'acyclic' || key === 'snaking') {
    const count = 6;
    const dx = bondLength * Math.cos(Math.PI / 6.0);
    const dy = bondLength * Math.sin(Math.PI / 6.0);
    const points: [number, number][] = [];
    const bonds: [number, number, string, string | null][] = [];
    let curX = 0;
    let curY = 0;
    for (let i = 0; i < count; i++) {
      points.push([curX, curY]);
      if (i + 1 < count) {
        bonds.push([i, i + 1, 'Single', null]);
        curX += dx;
        curY += i % 2 === 0 ? dy : -dy;
      }
    }
    return { points, bonds };
  }

  return null;
}

export function drawGhostStructurePreview(
  ctx: CanvasRenderingContext2D,
  preview: StructurePreviewDto,
  rotationAngle = 0,
  scale = 1.0,
  cursorPos?: [number, number]
): void {
  ctx.save();
  // Render exact final shape matching placed molecule: solid crisp stroke, no dashed polygon, no blue fill
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([]);

  // Draw bonds in authentic ChemDraw style
  for (const [u, v, btype, dpos] of preview.bonds) {
    const p1 = preview.points[u];
    const p2 = preview.points[v];
    if (!p1 || !p2) continue;

    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy) || 1.0;
    const nx = -dy / len;
    const ny = dx / len;
    const offset = 3.6;

    if (btype === 'Double' || btype === 'Aromatic') {
      if (dpos === 'Right') {
        // Main line on axis
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        // Inner line offset
        ctx.beginPath();
        ctx.moveTo(p1[0] - nx * offset, p1[1] - ny * offset);
        ctx.lineTo(p2[0] - nx * offset, p2[1] - ny * offset);
        ctx.stroke();
      } else if (dpos === 'Left') {
        // Main line on axis
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        // Inner line offset
        ctx.beginPath();
        ctx.moveTo(p1[0] + nx * offset, p1[1] + ny * offset);
        ctx.lineTo(p2[0] + nx * offset, p2[1] + ny * offset);
        ctx.stroke();
      } else {
        // Symmetric centered double bond
        const half = offset * 0.5;
        ctx.beginPath();
        ctx.moveTo(p1[0] + nx * half, p1[1] + ny * half);
        ctx.lineTo(p2[0] + nx * half, p2[1] + ny * half);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p1[0] - nx * half, p1[1] - ny * half);
        ctx.lineTo(p2[0] - nx * half, p2[1] - ny * half);
        ctx.stroke();
      }
    } else if (btype === 'Triple') {
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p1[0] + nx * offset, p1[1] + ny * offset);
      ctx.lineTo(p2[0] + nx * offset, p2[1] + ny * offset);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p1[0] - nx * offset, p1[1] - ny * offset);
      ctx.lineTo(p2[0] - nx * offset, p2[1] - ny * offset);
      ctx.stroke();
    } else {
      // Single bond
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
    }
  }

  // Draw subtle rotation & scale indicator line if transformed during dragging
  if (cursorPos && (rotationAngle !== 0 || scale !== 1.0)) {
    const r = CANONICAL_BOND_LENGTH * scale;
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
    ctx.lineWidth = 1.0;
    ctx.setLineDash([3, 3]);
    ctx.moveTo(cursorPos[0], cursorPos[1]);
    ctx.lineTo(
      cursorPos[0] + (r + 14) * Math.cos(-Math.PI / 2 + rotationAngle),
      cursorPos[1] + (r + 14) * Math.sin(-Math.PI / 2 + rotationAngle)
    );
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

export function drawCanonicalStructureGhost(
  ctx: CanvasRenderingContext2D,
  pos: [number, number],
  tool: string,
  rotationAngle = 0,
  scale = 1.0
): void {
  const prim = getCanonicalPrimitive(tool);
  if (!prim) return;

  const cos = Math.cos(rotationAngle);
  const sin = Math.sin(rotationAngle);
  const effScale = Math.max(0.05, scale);

  // Anchor at atom 0 instead of center
  const attachIdx = 0;
  const anchor = prim.points[attachIdx] || [0, 0];

  const points: [number, number][] = prim.points.map(([px, py]) => {
    const dx = (px - anchor[0]) * effScale;
    const dy = (py - anchor[1]) * effScale;
    const rx = dx * cos - dy * sin;
    const ry = dx * sin + dy * cos;
    return [pos[0] + rx, pos[1] + ry];
  });

  const preview: StructurePreviewDto = {
    points,
    bonds: prim.bonds,
    is_fused: false,
    is_spiro: false,
    target_id: null,
  };

  drawGhostStructurePreview(ctx, preview, rotationAngle, scale, pos);
}

export function drawGhostRing(
  ctx: CanvasRenderingContext2D,
  pos: [number, number],
  tool: string,
  rotationAngle = 0,
  scale = 1.0
): void {
  drawCanonicalStructureGhost(ctx, pos, tool, rotationAngle, scale);
}

export function renderGhosts(
  ctx: CanvasRenderingContext2D,
  cursorPos: [number, number] | null,
  activeTool: string,
  isInteracting: boolean,
  activeTemplate?: GhostTemplate | null,
  rotationAngle = 0,
  scale = 1.0,
  structurePreview?: StructurePreviewDto | null
): void {
  if (!cursorPos || isInteracting) return;

  if (activeTool.startsWith('ring_') || activeTool.startsWith('chain_')) {
    if (structurePreview) {
      drawGhostStructurePreview(ctx, structurePreview, rotationAngle, scale, cursorPos);
    } else {
      drawCanonicalStructureGhost(ctx, cursorPos, activeTool, rotationAngle, scale);
    }
    return;
  }

  if (primitiveRegistry.has(activeTool)) {
    const prim = primitiveRegistry.get(activeTool);
    if (prim?.renderGhost) {
      prim.renderGhost(ctx, cursorPos, rotationAngle, scale);
      return;
    }
  }

  if (activeTool.startsWith('atom_')) {
    const raw = activeTool.replace('atom_', '');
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
  } else if (activeTool === 'text') {
    ctx.save();
    ctx.font = 'bold 15px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0284c7';
    ctx.fillText('T', cursorPos[0], cursorPos[1]);
    ctx.restore();
  } else if (activeTool === 'delta_plus' || activeTool === 'delta_minus') {
    ctx.save();
    ctx.font = 'bold 13px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0284c7';
    ctx.fillText(activeTool === 'delta_plus' ? 'δ+' : 'δ−', cursorPos[0], cursorPos[1]);
    ctx.restore();
  } else if (activeTool === 'template' && activeTemplate) {
    // When hovering an existing atom or bond with a pure chemical template, render blue spiro/fusion snap preview!
    if (structurePreview && !activeTemplate.isFigure) {
      drawGhostStructurePreview(ctx, structurePreview, rotationAngle, scale, cursorPos);
      return;
    }

    const [cx, cy] = cursorPos;
    const effScale = Math.max(0.05, scale);
    const normScale = computeTemplateChemNormScale(activeTemplate.molecule, activeTemplate.isFigure);
    const svgGhost = getOrLoadSvgGhost(activeTemplate);

    if (svgGhost && svgGhost.loaded) {
      const drawW = svgGhost.vbWidth * normScale * effScale;
      const drawH = svgGhost.vbHeight * normScale * effScale;
      ctx.save();
      ctx.globalAlpha = 0.74;
      ctx.translate(cx, cy);
      if (rotationAngle !== 0) ctx.rotate(rotationAngle);
      ctx.drawImage(svgGhost.img, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      ctx.restore();
      return;
    }

    const mol = activeTemplate.molecule;
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);

    const totalScale = effScale * normScale;
    const cos = Math.cos(rotationAngle);
    const sin = Math.sin(rotationAngle);
    const transformPt = (p: [number, number]): [number, number] => {
      const sx = p[0] * totalScale;
      const sy = p[1] * totalScale;
      if (rotationAngle === 0) return [sx + cx, sy + cy];
      const rx = sx * cos - sy * sin;
      const ry = sx * sin + sy * cos;
      return [rx + cx, ry + cy];
    };

    let hasDrawn = false;
    // Ghost shapes
    if (mol.shapes && mol.shapes.length > 0) {
      for (const shape of mol.shapes) {
        if (shape.svg_path) {
          ctx.save();
          ctx.translate(cx, cy);
          if (rotationAngle !== 0) ctx.rotate(rotationAngle);
          ctx.scale(effScale, effScale);
          const minX = Math.min(shape.start_pos[0], shape.end_pos[0]);
          const minY = Math.min(shape.start_pos[1], shape.end_pos[1]);
          ctx.translate(minX, minY);
          const p = new Path2D(shape.svg_path);
          if (shape.fill_color && shape.fill_color !== 'none') {
            ctx.fillStyle = shape.fill_color;
            ctx.fill(p);
          }
          if (shape.stroke_color && shape.stroke_color !== 'none') {
            ctx.strokeStyle = shape.stroke_color;
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke(p);
          } else if (!shape.fill_color || shape.fill_color === 'none') {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = shape.line_width || 1.0;
            ctx.stroke(p);
          }
          ctx.restore();
          hasDrawn = true;
        }
      }
    }

    // Ghost atoms & bonds in authentic final shape
    if (mol.atoms && mol.atoms.length > 0) {
      const atomMap = new Map<number, [number, number]>();
      for (const a of mol.atoms) {
        atomMap.set(a.id, transformPt(a.pos));
      }
      for (const b of mol.bonds || []) {
        const p1 = atomMap.get(b.source);
        const p2 = atomMap.get(b.target);
        if (p1 && p2) {
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.stroke();
          hasDrawn = true;
        }
      }
      for (const a of mol.atoms) {
        const p = atomMap.get(a.id);
        if (p) {
          if (a.element !== 'C') {
            ctx.font = 'bold 11px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#0f172a';
            ctx.fillText(a.element, p[0], p[1]);
          }
          hasDrawn = true;
        }
      }
    }

    if (!hasDrawn) {
      ctx.strokeRect(cx - 20, cy - 20, 40, 40);
    }

    ctx.restore();
  }
}
