import { t } from '../../i18n';
import { getElement } from '@/constants';
import type { Molecule } from '../../types/chem';
import { primitiveRegistry } from '../tools/primitiveRegistry';

export function drawGhostRing(
  ctx: CanvasRenderingContext2D,
  pos: [number, number],
  tool: string,
  rotationAngle = 0,
  scale = 1.0
): void {
  ctx.save();
  ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
  ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 3]);

  if (tool === 'ring_chair' || tool === 'ring_chair2') {
    const isChair2 = tool === 'ring_chair2';
    const bondLen = 42 * Math.max(0.05, scale);
    const sign = isChair2 ? -1 : 1;
    const dx1 = bondLen * 0.615 * sign;
    const dy1 = bondLen * 0.405;
    const dx2 = bondLen * 1.033 * sign;
    const dy2 = bondLen * 0.516;
    const dx3 = bondLen * 0.084 * sign;
    const dy3 = bondLen * 0.237;

    const cos = Math.cos(rotationAngle);
    const sin = Math.sin(rotationAngle);
    const rotatePt = (p: [number, number]): [number, number] => {
      const rx = p[0] * cos - p[1] * sin;
      const ry = p[0] * sin + p[1] * cos;
      return [pos[0] + rx, pos[1] + ry];
    };

    const pts: [number, number][] = [
      rotatePt([-dx1, -dy1]),
      rotatePt([-dx2, dy2]),
      rotatePt([-dx3, dy3]),
      rotatePt([dx1, dy1]),
      rotatePt([dx2, -dy2]),
      rotatePt([dx3, -dy3]),
    ];

    ctx.beginPath();
    pts.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  let sides = 6;
  let radius = 42;
  // ChemDraw canonical ring orientations:
  // - 6-ring (Benzene & Cyclohexane): vertical left/right edges, apices at North & South (-PI/2)
  let baseAngle = -Math.PI / 2;

  if (tool === 'ring_cyclopropane') {
    sides = 3;
    radius = 28;
    baseAngle = 0; // Apex East (0 rad), left edge vertical
  } else if (tool === 'ring_cyclobutane') {
    sides = 4;
    radius = 32;
    baseAngle = (-3 * Math.PI) / 4; // Flat horizontal & vertical edges
  } else if (tool === 'ring_cyclopentane') {
    sides = 5;
    radius = 38;
    baseAngle = 0; // Apex East (0 rad), left edge vertical
  } else if (tool === 'ring_cyclopentadiene') {
    sides = 5;
    radius = 38;
    baseAngle = -Math.PI / 2; // Apex North (-PI/2), bottom edge horizontal
  } else if (tool === 'ring_cyclohexane' || tool === 'ring_benzene') {
    sides = 6;
    radius = 42;
    baseAngle = -Math.PI / 2; // Apices North & South, vertical side edges
  } else if (tool === 'ring_cycloheptane') {
    sides = 7;
    radius = 45;
    baseAngle = -Math.PI / 2; // Apex North (-PI/2), bottom horizontal
  } else if (tool === 'ring_cyclooctane') {
    sides = 8;
    radius = 48;
    baseAngle = Math.PI / 8; // Top/bottom horizontal, left/right vertical
  }

  const effRadius = radius * Math.max(0.05, scale);
  const angleStep = (2 * Math.PI) / sides;
  const startAngle = baseAngle + rotationAngle;
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = startAngle + i * angleStep;
    const x = pos[0] + effRadius * Math.cos(angle);
    const y = pos[1] + effRadius * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (tool === 'ring_benzene') {
    ctx.beginPath();
    ctx.arc(pos[0], pos[1], effRadius * 0.55, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Draw rotation & scale indicator line
  if (rotationAngle !== 0 || scale !== 1.0) {
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.85)';
    ctx.setLineDash([]);
    ctx.lineWidth = 1.5;
    ctx.moveTo(pos[0], pos[1]);
    ctx.lineTo(
      pos[0] + (effRadius + 14) * Math.cos(-Math.PI / 2 + rotationAngle),
      pos[1] + (effRadius + 14) * Math.sin(-Math.PI / 2 + rotationAngle)
    );
    ctx.stroke();
  }

  ctx.restore();
}

export interface GhostTemplate {
  molecule: Molecule;
  name: string;
  category?: string;
}

export function renderGhosts(
  ctx: CanvasRenderingContext2D,
  cursorPos: [number, number] | null,
  activeTool: string,
  isInteracting: boolean,
  activeTemplate?: GhostTemplate | null,
  rotationAngle = 0,
  scale = 1.0
): void {
  if (!cursorPos || isInteracting) return;

  if (primitiveRegistry.has(activeTool)) {
    const prim = primitiveRegistry.get(activeTool);
    if (prim?.renderGhost) {
      prim.renderGhost(ctx, cursorPos, rotationAngle, scale);
    } else if (activeTool.startsWith('ring_')) {
      drawGhostRing(ctx, cursorPos, activeTool, rotationAngle, scale);
    }
  } else if (activeTool.startsWith('ring_')) {
    drawGhostRing(ctx, cursorPos, activeTool, rotationAngle, scale);
  } else if (activeTool.startsWith('atom_')) {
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
  } else if (activeTool === 'template' && activeTemplate?.molecule) {
    const mol = activeTemplate.molecule;
    const [cx, cy] = cursorPos;
    const effScale = Math.max(0.05, scale);
    ctx.save();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.65)';
    ctx.fillStyle = 'rgba(2, 132, 199, 0.12)';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([3, 2]);

    const cos = Math.cos(rotationAngle);
    const sin = Math.sin(rotationAngle);
    const transformPt = (p: [number, number]): [number, number] => {
      const sx = p[0] * effScale;
      const sy = p[1] * effScale;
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
          ctx.stroke(p);
          ctx.restore();
          hasDrawn = true;
        }
      }
    }

    // Ghost atoms & bonds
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
            ctx.fillStyle = '#0284c7';
            ctx.fillText(a.element, p[0], p[1]);
          } else {
            ctx.beginPath();
            ctx.arc(p[0], p[1], 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
          hasDrawn = true;
        }
      }
    }

    if (!hasDrawn) {
      ctx.strokeRect(cx - 20, cy - 20, 40, 40);
    }

    // Target crosshair
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();

    // Badge label
    const shortLabel = activeTemplate.name ? activeTemplate.name.split(' (')[0] : t('canvas.entity', 'Entity');
    ctx.font = 'bold 10px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0284c7';
    ctx.fillText(`+ ${t('canvas.click_to_place', 'Click to place')}: ${shortLabel}`, cx, cy + 34);

    ctx.restore();
  }
}
