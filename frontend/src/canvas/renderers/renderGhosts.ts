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
  isInteracting: boolean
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
  }
}
