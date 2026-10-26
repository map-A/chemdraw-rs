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
    } else if (pageSetup.paper_size === 'Legal') {
      pageWidthPt = 612.0;
      pageHeightPt = 1008.0;
    }

    if (pageSetup.orientation === 'Landscape') {
      const tmp = pageWidthPt;
      pageWidthPt = pageHeightPt;
      pageHeightPt = tmp;
    }

    const scale = (pageSetup.scale_percent || 100.0) / 100.0;
    const pw = pageWidthPt * scale * zoom;
    const ph = pageHeightPt * scale * zoom;

    const cols = Math.max(1, pageSetup.tiles_across || 1);
    const rows = Math.max(1, pageSetup.tiles_down || 1);

    const startX = pan[0] + (400 - (pageWidthPt * scale * cols) / 2) * zoom;
    const startY = pan[1] + (300 - (pageHeightPt * scale * rows) / 2) * zoom;

    const mmToPt = 72.0 / 25.4;
    const ml = (pageSetup.margins?.left_mm ?? 20) * mmToPt * scale * zoom;
    const mr = (pageSetup.margins?.right_mm ?? 20) * mmToPt * scale * zoom;
    const mt = (pageSetup.margins?.top_mm ?? 20) * mmToPt * scale * zoom;
    const mb = (pageSetup.margins?.bottom_mm ?? 20) * mmToPt * scale * zoom;

    ctx.save();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pageX = startX + c * pw;
        const pageY = startY + r * ph;
        const pageNum = r * cols + c + 1;
        const totalPages = rows * cols;

        // Paper shadow effect
        ctx.fillStyle = 'rgba(15, 23, 42, 0.04)';
        ctx.fillRect(pageX + 2, pageY + 2, pw, ph);

        // Page boundary (outer paper edge)
        ctx.strokeStyle = '#38bdf8'; // Sky blue border
        ctx.lineWidth = 1.2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(pageX, pageY, pw, ph);

        // Printable margin boundary (inner dashed area)
        ctx.strokeStyle = '#94a3b8'; // Slate dashed margin
        ctx.lineWidth = 0.8;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(pageX + ml, pageY + mt, Math.max(0, pw - ml - mr), Math.max(0, ph - mt - mb));

        // Corner crop marks (裁切十字线)
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.0;
        ctx.setLineDash([]);
        const cropLen = 8 * zoom;
        // Top-left
        ctx.beginPath();
        ctx.moveTo(pageX - cropLen, pageY); ctx.lineTo(pageX, pageY);
        ctx.moveTo(pageX, pageY - cropLen); ctx.lineTo(pageX, pageY);
        // Top-right
        ctx.moveTo(pageX + pw, pageY); ctx.lineTo(pageX + pw + cropLen, pageY);
        ctx.moveTo(pageX + pw, pageY - cropLen); ctx.lineTo(pageX + pw, pageY);
        // Bottom-left
        ctx.moveTo(pageX - cropLen, pageY + ph); ctx.lineTo(pageX, pageY + ph);
        ctx.moveTo(pageX, pageY + ph); ctx.lineTo(pageX, pageY + ph + cropLen);
        // Bottom-right
        ctx.moveTo(pageX + pw, pageY + ph); ctx.lineTo(pageX + pw + cropLen, pageY + ph);
        ctx.moveTo(pageX + pw, pageY + ph); ctx.lineTo(pageX + pw, pageY + ph + cropLen);
        ctx.stroke();

        // Page label badge
        ctx.fillStyle = '#0284c7';
        ctx.font = '10px monospace';
        const labelText = totalPages > 1
          ? `Page ${pageNum} of ${totalPages} - ${pageSetup.paper_size} (${pageSetup.orientation})`
          : `${pageSetup.paper_size} (${pageSetup.orientation}) - ${pageSetup.scale_percent}%`;
        ctx.fillText(labelText, pageX + ml + 4, pageY + mt - 4);
      }
    }

    ctx.restore();
  }

  ctx.restore();
}
