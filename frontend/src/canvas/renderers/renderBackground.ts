import type { PageSetupConfig } from '@/types/chem';

/**
 * Renders 2D fallback canvas background (paper canvas with dot grid & optional page setup boundaries)
 */
export function renderBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  pan: [number, number],
  zoom: number,
  showGrid: boolean,
  dpr: number,
  bgColor: string = '#ffffff',
  pageSetup?: PageSetupConfig
): void {
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  if (showGrid) {
    const gridSize = 25 * zoom;
    const offsetX = pan[0] % gridSize;
    const offsetY = pan[1] % gridSize;

    ctx.fillStyle = bgColor === '#ffffff' ? '#cbd5e1' : '#475569';
    for (let x = offsetX; x < width; x += gridSize) {
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
      }
    }
  }

  // Draw Page Boundary (if enabled in Page Setup)
  if (pageSetup && pageSetup.show_page_boundary) {
    let pageWidthPt = 595.28; // A4 portrait default
    let pageHeightPt = 841.89;

    if (pageSetup.paper_size === 'Letter') {
      pageWidthPt = 612.0;
      pageHeightPt = 792.0;
    } else if (pageSetup.paper_size === 'A3') {
      pageWidthPt = 841.89;
      pageHeightPt = 1190.55;
    } else if (pageSetup.paper_size === 'B5') {
      pageWidthPt = 515.9;
      pageHeightPt = 728.5;
    }

    if (pageSetup.orientation === 'Landscape') {
      const tmp = pageWidthPt;
      pageWidthPt = pageHeightPt;
      pageHeightPt = tmp;
    }

    const scale = (pageSetup.scale_percent || 100.0) / 100.0;
    const pw = pageWidthPt * scale * zoom;
    const ph = pageHeightPt * scale * zoom;

    // Center page around (400, 300) in world coordinates
    const pageX = pan[0] + (400 - (pageWidthPt * scale) / 2) * zoom;
    const pageY = pan[1] + (300 - (pageHeightPt * scale) / 2) * zoom;

    ctx.save();
    ctx.strokeStyle = '#38bdf8'; // Sky blue page boundary line
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(pageX, pageY, pw, ph);

    // Margins boundary
    const mmToPt = 72.0 / 25.4;
    const ml = (pageSetup.margins.left_mm || 20) * mmToPt * scale * zoom;
    const mr = (pageSetup.margins.right_mm || 20) * mmToPt * scale * zoom;
    const mt = (pageSetup.margins.top_mm || 20) * mmToPt * scale * zoom;
    const mb = (pageSetup.margins.bottom_mm || 20) * mmToPt * scale * zoom;

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([3, 3]);
    ctx.strokeRect(pageX + ml, pageY + mt, Math.max(0, pw - ml - mr), Math.max(0, ph - mt - mb));

    // Page label tag
    ctx.fillStyle = '#0284c7';
    ctx.font = '10px monospace';
    ctx.setLineDash([]);
    ctx.fillText(
      `${pageSetup.paper_size} (${pageSetup.orientation}) - 100%`,
      pageX + 8,
      pageY - 6
    );
    ctx.restore();
  }

  ctx.restore();
}
