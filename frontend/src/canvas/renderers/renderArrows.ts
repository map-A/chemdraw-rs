import type { ReactionArrow } from '../../types/chem';

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  start: [number, number],
  end: [number, number],
  type: ReactionArrow['arrow_type'],
  isGhost = false
): void {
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
}

export function renderArrows(
  ctx: CanvasRenderingContext2D,
  arrows?: ReactionArrow[],
  dragArrow?: { start: [number, number]; current: [number, number]; type: ReactionArrow['arrow_type'] } | null
): void {
  if (arrows) {
    for (const arrow of arrows) {
      drawArrow(ctx, arrow.start_pos, arrow.end_pos, arrow.arrow_type);
    }
  }
  if (dragArrow) {
    drawArrow(ctx, dragArrow.start, dragArrow.current, dragArrow.type, true);
  }
}
