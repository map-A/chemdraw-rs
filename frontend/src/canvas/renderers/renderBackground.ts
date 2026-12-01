import { getPageGeometryPt, type PageSetupConfig } from '@/types/chem';

/**
 * Compute relative luminance of a CSS hex color to choose an appropriate pasteboard contrast.
 */
function isDarkHexColor(hex: string): boolean {
  const clean = hex.trim().replace(/^#/, '');
  let r = 255;
  let g = 255;
  let b = 255;
  if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  } else if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  }
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.42;
}

/**
 * Renders 2D Paper-on-Pasteboard canvas background:
 * - Neutral desk/pasteboard outside the document sheet (adapts to Dark Mode stationery)
 * - Crisp bounded paper sheet aligned to ChemDraw's <page BoundingBox> + PrintMargins
 * - Dot grid clipped inside the paper sheet
 * - Optional printable margin guides, multi-page dashed dividers, and trim marks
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

  const paperBg = bgColor || '#ffffff';
  const darkPaper = isDarkHexColor(paperBg);

  // 1. Fill outer pasteboard desk surface
  const pasteboardBg = darkPaper ? '#0f172a' : '#e5e7eb';
  ctx.fillStyle = pasteboardBg;
  ctx.fillRect(0, 0, width, height);

  // 2. Resolve authoritative paper & printable content geometry in world pt
  const geom = getPageGeometryPt(pageSetup);
  const [sMinX, sMinY, sMaxX, sMaxY] = geom.sheetRect;
  const [cMinX, cMinY, cMaxX, cMaxY] = geom.contentRect;

  const sheetX = pan[0] + sMinX * zoom;
  const sheetY = pan[1] + sMinY * zoom;
  const sheetW = (sMaxX - sMinX) * zoom;
  const sheetH = (sMaxY - sMinY) * zoom;

  const contentX = pan[0] + cMinX * zoom;
  const contentY = pan[1] + cMinY * zoom;
  const contentW = (cMaxX - cMinX) * zoom;
  const contentH = (cMaxY - cMinY) * zoom;

  // 3. Draw paper sheet with drop shadow and crisp border
  ctx.save();
  ctx.shadowColor = darkPaper ? 'rgba(0, 0, 0, 0.5)' : 'rgba(15, 23, 42, 0.16)';
  ctx.shadowBlur = Math.max(8, Math.min(20, 14 * zoom));
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = Math.max(2, Math.min(6, 3 * zoom));
  ctx.fillStyle = paperBg;
  ctx.fillRect(sheetX, sheetY, sheetW, sheetH);
  ctx.restore();

  // Crisp paper outer edge
  ctx.strokeStyle = darkPaper ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.strokeRect(sheetX + 0.5, sheetY + 0.5, Math.max(0, sheetW - 1), Math.max(0, sheetH - 1));

  // 4. Dot grid clipped strictly inside the paper sheet
  if (showGrid) {
    const gridSize = 25 * zoom;
    if (gridSize >= 6) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(sheetX, sheetY, sheetW, sheetH);
      ctx.clip();

      const visLeft = Math.max(0, sheetX);
      const visTop = Math.max(0, sheetY);
      const visRight = Math.min(width, sheetX + sheetW);
      const visBottom = Math.min(height, sheetY + sheetH);

      const startX = visLeft + (((pan[0] - visLeft) % gridSize) + gridSize) % gridSize;
      const startY = visTop + (((pan[1] - visTop) % gridSize) + gridSize) % gridSize;

      ctx.fillStyle = darkPaper ? 'rgba(255, 255, 255, 0.22)' : '#cbd5e1';
      for (let x = startX; x <= visRight; x += gridSize) {
        for (let y = startY; y <= visBottom; y += gridSize) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      ctx.restore();
    }
  }

  // 5. Printable margin guide, multi-page dividers, and optional trim marks
  const showGuides = pageSetup ? pageSetup.show_page_boundary !== false : true;
  if (showGuides) {
    ctx.save();

    // Inner printable margin boundary (dashed) when margins are non-zero
    const hasMargins =
      geom.marginsPt[0] > 0.5 ||
      geom.marginsPt[1] > 0.5 ||
      geom.marginsPt[2] > 0.5 ||
      geom.marginsPt[3] > 0.5;
    if (hasMargins) {
      ctx.strokeStyle = darkPaper ? 'rgba(148, 163, 184, 0.28)' : 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(contentX, contentY, contentW, contentH);
    }

    // Multi-page dashed page-break lines (WidthPages × HeightPages)
    const cols = geom.cols;
    const rows = geom.rows;
    if (cols > 1 || rows > 1) {
      ctx.strokeStyle = darkPaper ? 'rgba(148, 163, 184, 0.48)' : 'rgba(100, 116, 139, 0.55)';
      ctx.lineWidth = 1.0;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      const tileW = contentW / cols;
      const tileH = contentH / rows;
      for (let c = 1; c < cols; c++) {
        const vx = contentX + c * tileW;
        ctx.moveTo(vx, sheetY);
        ctx.lineTo(vx, sheetY + sheetH);
      }
      for (let r = 1; r < rows; r++) {
        const hy = contentY + r * tileH;
        ctx.moveTo(sheetX, hy);
        ctx.lineTo(sheetX + sheetW, hy);
      }
      ctx.stroke();
    }

    // Corner print trim marks (when enabled by document/stationery)
    if (geom.printTrimMarks && hasMargins) {
      const markLen = Math.min(12, Math.max(4, 8 * zoom));
      const markGap = Math.max(2, 3 * zoom);
      ctx.strokeStyle = darkPaper ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([]);
      ctx.beginPath();
      // Top-left
      ctx.moveTo(contentX - markGap - markLen, contentY);
      ctx.lineTo(contentX - markGap, contentY);
      ctx.moveTo(contentX, contentY - markGap - markLen);
      ctx.lineTo(contentX, contentY - markGap);
      // Top-right
      ctx.moveTo(contentX + contentW + markGap, contentY);
      ctx.lineTo(contentX + contentW + markGap + markLen, contentY);
      ctx.moveTo(contentX + contentW, contentY - markGap - markLen);
      ctx.lineTo(contentX + contentW, contentY - markGap);
      // Bottom-left
      ctx.moveTo(contentX - markGap - markLen, contentY + contentH);
      ctx.lineTo(contentX - markGap, contentY + contentH);
      ctx.moveTo(contentX, contentY + contentH + markGap);
      ctx.lineTo(contentX, contentY + contentH + markGap + markLen);
      // Bottom-right
      ctx.moveTo(contentX + contentW + markGap, contentY + contentH);
      ctx.lineTo(contentX + contentW + markGap + markLen, contentY + contentH);
      ctx.moveTo(contentX + contentW, contentY + contentH + markGap);
      ctx.lineTo(contentX + contentW, contentY + contentH + markGap + markLen);
      ctx.stroke();
    }

    ctx.restore();
  }

  ctx.restore();
}
