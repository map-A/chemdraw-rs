import type { Atom } from '../../types/chem';

export function renderTemporaryBond(
  ctx: CanvasRenderingContext2D,
  dragStartAtom: number | null,
  dragCurrentPos: [number, number] | null,
  atomMap: Map<number, Atom>
): void {
  if (dragStartAtom !== null && dragCurrentPos !== null) {
    const a = atomMap.get(dragStartAtom);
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
}

export function renderMarqueeBox(
  ctx: CanvasRenderingContext2D,
  marqueeBox: { x1: number; y1: number; x2: number; y2: number } | null
): void {
  if (!marqueeBox) return;
  const rx = Math.min(marqueeBox.x1, marqueeBox.x2);
  const ry = Math.min(marqueeBox.y1, marqueeBox.y2);
  const rw = Math.abs(marqueeBox.x2 - marqueeBox.x1);
  const rh = Math.abs(marqueeBox.y2 - marqueeBox.y1);

  ctx.save();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 2]);
  ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
  ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeRect(rx, ry, rw, rh);
  ctx.restore();
}

export function renderLassoPath(
  ctx: CanvasRenderingContext2D,
  points: [number, number][] | null
): void {
  if (!points || points.length < 2) return;

  ctx.save();
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 2]);
  ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function renderCrosshair(
  ctx: CanvasRenderingContext2D,
  cursorPos: [number, number] | null,
  viewBounds: { minX: number; maxX: number; minY: number; maxY: number },
  zoom: number
): void {
  if (!cursorPos || !Number.isFinite(zoom) || zoom <= 0.01) return;
  const safeZoom = Math.max(0.05, zoom);
  ctx.save();
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.4)';
  ctx.lineWidth = 1 / safeZoom;
  ctx.setLineDash([4 / safeZoom, 4 / safeZoom]);
  ctx.beginPath();
  ctx.moveTo(viewBounds.minX, cursorPos[1]);
  ctx.lineTo(viewBounds.maxX, cursorPos[1]);
  ctx.moveTo(cursorPos[0], viewBounds.minY);
  ctx.lineTo(cursorPos[0], viewBounds.maxY);
  ctx.stroke();
  ctx.restore();
}

export function renderCadRuler(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  pan: [number, number],
  zoom: number,
  cursorPos: [number, number] | null
): void {
  const rulerSize = 20;
  if (
    !Number.isFinite(zoom) ||
    zoom <= 0.01 ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= rulerSize ||
    height <= rulerSize
  ) {
    return;
  }
  ctx.save();

  // Top ruler bar
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(rulerSize, 0, width - rulerSize, rulerSize);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(rulerSize, rulerSize);
  ctx.lineTo(width, rulerSize);
  ctx.stroke();

  // Left ruler bar
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, rulerSize, rulerSize, height - rulerSize);
  ctx.beginPath();
  ctx.moveTo(rulerSize, rulerSize);
  ctx.lineTo(rulerSize, height);
  ctx.stroke();

  // Top-left corner box
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, rulerSize, rulerSize);

  ctx.fillStyle = '#64748b';
  ctx.font = '9px monospace';
  ctx.textBaseline = 'middle';

  const idealWorldStep = 100;
  const startWorldX = Math.floor((-pan[0] / zoom) / idealWorldStep) * idealWorldStep;
  const endWorldX = Math.ceil(((width - pan[0]) / zoom) / idealWorldStep) * idealWorldStep;

  for (let wx = startWorldX; wx <= endWorldX; wx += idealWorldStep) {
    const sx = wx * zoom + pan[0];
    if (sx >= rulerSize && sx <= width) {
      ctx.beginPath();
      ctx.moveTo(sx, rulerSize - 8);
      ctx.lineTo(sx, rulerSize);
      ctx.stroke();
      ctx.fillText(`${Math.round(wx)}`, sx + 2, rulerSize / 2);
    }
  }

  const startWorldY = Math.floor((-pan[1] / zoom) / idealWorldStep) * idealWorldStep;
  const endWorldY = Math.ceil(((height - pan[1]) / zoom) / idealWorldStep) * idealWorldStep;

  for (let wy = startWorldY; wy <= endWorldY; wy += idealWorldStep) {
    const sy = wy * zoom + pan[1];
    if (sy >= rulerSize && sy <= height) {
      ctx.beginPath();
      ctx.moveTo(rulerSize - 8, sy);
      ctx.lineTo(rulerSize, sy);
      ctx.stroke();
      ctx.save();
      ctx.translate(rulerSize / 2, sy + 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(`${Math.round(wy)}`, 0, 0);
      ctx.restore();
    }
  }

  // Cursor position indicators on rulers
  if (cursorPos) {
    const screenCurX = cursorPos[0] * zoom + pan[0];
    const screenCurY = cursorPos[1] * zoom + pan[1];
    ctx.fillStyle = '#0284c7';
    if (screenCurX >= rulerSize && screenCurX <= width) {
      ctx.beginPath();
      ctx.moveTo(screenCurX - 3, 0);
      ctx.lineTo(screenCurX + 3, 0);
      ctx.lineTo(screenCurX, 6);
      ctx.closePath();
      ctx.fill();
    }
    if (screenCurY >= rulerSize && screenCurY <= height) {
      ctx.beginPath();
      ctx.moveTo(0, screenCurY - 3);
      ctx.lineTo(0, screenCurY + 3);
      ctx.lineTo(6, screenCurY);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}
