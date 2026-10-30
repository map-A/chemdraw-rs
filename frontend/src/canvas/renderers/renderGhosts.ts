import { t } from '../../i18n';
import { getElement } from '@/constants';

export function drawGhostRing(
  ctx: CanvasRenderingContext2D,
  pos: [number, number],
  tool: string
): void {
  ctx.save();
  ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
  ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 3]);

  let sides = 6;
  let radius = 42;
  if (tool === 'ring_cyclopropane') {
    sides = 3;
    radius = 28;
  } else if (tool === 'ring_cyclobutane') {
    sides = 4;
    radius = 32;
  } else if (tool === 'ring_cyclopentane' || tool === 'ring_cyclopentadiene') {
    sides = 5;
    radius = 38;
  } else if (tool === 'ring_cycloheptane') {
    sides = 7;
    radius = 45;
  } else if (tool === 'ring_cyclooctane') {
    sides = 8;
    radius = 48;
  }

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
    ctx.beginPath();
    ctx.arc(pos[0], pos[1], radius * 0.55, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function renderGhosts(
  ctx: CanvasRenderingContext2D,
  cursorPos: [number, number] | null,
  activeTool: string,
  isInteracting: boolean,
  activeTemplate?: { molecule: any; name: string; category?: string } | null
): void {
  if (!cursorPos || isInteracting) return;

  if (activeTool.startsWith('ring_')) {
    drawGhostRing(ctx, cursorPos, activeTool);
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
    ctx.save();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.65)';
    ctx.fillStyle = 'rgba(2, 132, 199, 0.12)';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([3, 2]);

    let hasDrawn = false;
    // Ghost shapes
    if (mol.shapes && mol.shapes.length > 0) {
      for (const shape of mol.shapes) {
        if (shape.svg_path) {
          ctx.save();
          const minX = Math.min(shape.start_pos[0], shape.end_pos[0]) + cx;
          const minY = Math.min(shape.start_pos[1], shape.end_pos[1]) + cy;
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
        atomMap.set(a.id, [a.pos[0] + cx, a.pos[1] + cy]);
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
