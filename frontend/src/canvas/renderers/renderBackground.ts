/**
 * Renders 2D fallback canvas background (white sheet with dot grid)
 * when WebGPU background shader is inactive.
 */
export function renderBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  pan: [number, number],
  zoom: number,
  showGrid: boolean,
  dpr: number
): void {
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#ffffff'; // White paper canvas
  ctx.fillRect(0, 0, width, height);

  if (showGrid) {
    const gridSize = 25 * zoom;
    const offsetX = pan[0] % gridSize;
    const offsetY = pan[1] % gridSize;

    ctx.fillStyle = '#cbd5e1'; // Light slate dots
    for (let x = offsetX; x < width; x += gridSize) {
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
    }
  }
  ctx.restore();
}
