import type { DrawingBracket } from '../../types/chem';

export function drawBracket(
  ctx: CanvasRenderingContext2D,
  start: [number, number],
  end: [number, number],
  type: DrawingBracket['bracket_type'],
  subscript?: string,
  usage?: string,
  isGhost = false
): void {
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

    if (usage && usage !== 'Unspecified') {
      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillText(usage, maxX + 3, minY + 11);
    }
    if (type === 'polymer' || subscript) {
      ctx.font = 'italic bold 13px sans-serif';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillText(subscript || 'n', maxX + 3, maxY + 4);
    }
  }
  ctx.restore();
}

export function renderBrackets(
  ctx: CanvasRenderingContext2D,
  brackets?: DrawingBracket[],
  dragBracket?: { start: [number, number]; current: [number, number]; type: DrawingBracket['bracket_type'] } | null
): void {
  if (brackets) {
    for (const brk of brackets) {
      drawBracket(ctx, brk.start_pos, brk.end_pos, brk.bracket_type, brk.subscript, brk.usage);
    }
  }
  if (dragBracket) {
    drawBracket(ctx, dragBracket.start, dragBracket.current, dragBracket.type, undefined, undefined, true);
  }
}
