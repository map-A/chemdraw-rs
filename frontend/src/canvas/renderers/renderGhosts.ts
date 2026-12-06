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
const DEFAULT_PREVIEW_BOND_LENGTH = 30.0;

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

export function drawGhostStructurePreview(
  ctx: CanvasRenderingContext2D,
  preview: StructurePreviewDto,
  rotationAngle = 0,
  scale = 1.0,
  cursorPos?: [number, number]
): void {
  if (!preview.points || preview.points.length === 0) return;

  const lineW = Math.max(0.8, preview.line_width || 1.0);
  const offset = Math.max(2.2, preview.bond_spacing || 3.2);
  const baseBondLen = preview.bond_length || DEFAULT_PREVIEW_BOND_LENGTH;

  // Draw snap anchor highlight for Bond fusion or Atom spiro/sprout attachment
  if (preview.is_fused && preview.anchor_bond_ends) {
    const [b1, b2] = preview.anchor_bond_ends;
    ctx.save();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = Math.max(5.5, lineW * 5);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b1[0], b1[1]);
    ctx.lineTo(b2[0], b2[1]);
    ctx.stroke();
    ctx.restore();
  } else if (preview.anchor_pos && preview.target_id != null) {
    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.fillStyle = 'rgba(2, 132, 199, 0.16)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(preview.anchor_pos[0], preview.anchor_pos[1], Math.max(5.5, baseBondLen * 0.2), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  const isBlankPreview = !preview.is_fused && !preview.is_spiro && preview.target_id == null;
  if (isBlankPreview && cursorPos) {
    ctx.translate(cursorPos[0], cursorPos[1]);
    if (rotationAngle !== 0) ctx.rotate(rotationAngle);
    if (scale !== 1.0) ctx.scale(scale, scale);
  }

  ctx.strokeStyle = 'rgba(2, 132, 199, 0.82)';
  ctx.lineWidth = lineW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([]);

  for (const [u, v, btype, dpos] of preview.bonds) {
    const p1 = preview.points[u];
    const p2 = preview.points[v];
    if (!p1 || !p2) continue;

    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy) || 1.0;
    const nx = -dy / len;
    const ny = dx / len;

    if (btype === 'Double' || btype === 'Aromatic') {
      const inset = btype === 'Double' && dpos ? Math.min(len * 0.12, offset * 0.9) : 0;
      const ux = dx / len;
      const uy = dy / len;
      if (dpos === 'Right') {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p1[0] + ux * inset - nx * offset, p1[1] + uy * inset - ny * offset);
        ctx.lineTo(p2[0] - ux * inset - nx * offset, p2[1] - uy * inset - ny * offset);
        ctx.stroke();
      } else if (dpos === 'Left') {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p1[0] + ux * inset + nx * offset, p1[1] + uy * inset + ny * offset);
        ctx.lineTo(p2[0] - ux * inset + nx * offset, p2[1] - uy * inset + ny * offset);
        ctx.stroke();
      } else {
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
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
    }
  }

  ctx.restore();

  if (isBlankPreview && cursorPos && (rotationAngle !== 0 || scale !== 1.0)) {
    const r = baseBondLen * scale;
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.45)';
    ctx.lineWidth = 1.0;
    ctx.setLineDash([3, 3]);
    ctx.moveTo(cursorPos[0], cursorPos[1]);
    ctx.lineTo(cursorPos[0], cursorPos[1] - (r + 10));
    ctx.stroke();
    ctx.restore();
  }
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
    if (structurePreview && !activeTemplate.isFigure) {
      drawGhostStructurePreview(ctx, structurePreview, rotationAngle, scale, cursorPos);
      return;
    }

    const [cx, cy] = cursorPos;
    const effScale = Math.max(0.05, scale);
    const svgGhost = getOrLoadSvgGhost(activeTemplate);

    if (svgGhost && svgGhost.loaded) {
      const drawW = svgGhost.vbWidth * effScale;
      const drawH = svgGhost.vbHeight * effScale;
      ctx.save();
      ctx.globalAlpha = 0.74;
      ctx.translate(cx, cy);
      if (rotationAngle !== 0) ctx.rotate(rotationAngle);
      ctx.drawImage(svgGhost.img, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(cx - 20 * effScale, cy - 20 * effScale, 40 * effScale, 40 * effScale);
    ctx.restore();
  }
}
