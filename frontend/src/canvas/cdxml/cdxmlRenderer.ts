/**
 * High-Fidelity CDXML Vector Renderer (aligned 1:1 with GPUI's compositor.rs & vector_paths.rs)
 */

import type { CdxmlDocument, CdxmlAtom, CdxmlBond, CdxmlTextSpan, GraphicKind, CdxmlBondType, BracketType } from './cdxmlTypes';
import type { Molecule } from '../../types/chem';

export interface RenderCdxmlOptions {
  doc: CdxmlDocument;
  moleculeOverride?: Molecule;
  selectedAtomIds?: Set<number>;
  selectedBondIds?: Set<number>;
  hoveredAtomId?: number | null;
  hoveredBondId?: number | null;
  showGrid?: boolean;
  zoom?: number;
}

/**
 * Calculates atom boundary radius or rect for bond clipping
 */
function getAtomClipRadius(atom: CdxmlAtom): number {
  if (atom.formattedSpans.length > 0 || (atom.customLabel && atom.customLabel.length > 0)) {
    return 10;
  }
  if (atom.element !== 'C' || atom.charge !== 0) {
    return 8;
  }
  return 0; // Pure skeletal carbon vertex
}

export function renderCdxmlDocumentToCanvas(
  ctx: CanvasRenderingContext2D,
  options: RenderCdxmlOptions
): void {
  const {
    doc,
    selectedAtomIds = new Set<number>(),
    selectedBondIds = new Set<number>(),
    hoveredAtomId = null,
    hoveredBondId = null,
    showGrid = false,
    zoom = 1.0,
  } = options;
  const { page, style, atoms, bonds, graphics, settings } = doc;

  // 1. Draw Paper Sheet with Shadow and Margins in World Coordinates
  const [minX, minY, maxX, maxY] = page.bounds;
  const pageW = Math.abs(maxX - minX) || 540;
  const pageH = Math.abs(maxY - minY) || 720;
  const currentZoom = zoom || 1.0;
  const shadowOffset = 4 / Math.max(0.2, currentZoom);

  // 1.1 Paper Shadow
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
  ctx.fillRect(minX + shadowOffset, minY + shadowOffset, pageW, pageH);

  // 1.2 Paper Body
  ctx.fillStyle = settings.bgcolor || '#ffffff';
  ctx.fillRect(minX, minY, pageW, pageH);

  // 1.3 Paper Border
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1 / Math.max(0.2, zoom);
  ctx.strokeRect(minX, minY, pageW, pageH);

  // 1.4 Print Margins Guide
  const [mTop, mLeft, mBottom, mRight] = page.printMargins;
  const innerX = minX + mLeft;
  const innerY = minY + mTop;
  const innerW = pageW - (mLeft + mRight);
  const innerH = pageH - (mTop + mBottom);

  if (innerW > 10 && innerH > 10) {
    ctx.save();
    ctx.strokeStyle = '#94a3b8';
    ctx.setLineDash([4 / zoom, 4 / zoom]);
    ctx.lineWidth = 0.75 / zoom;
    ctx.globalAlpha = 0.5;
    ctx.strokeRect(innerX, innerY, innerW, innerH);
    ctx.restore();
  }

  // 1.5 Subtle CAD Dot-Grid inside paper
  if (showGrid && zoom >= 0.5) {
    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    const gridStep = 20; // 20pt standard CAD dot spacing
    const dotRadius = Math.max(0.6, 0.8 / zoom);

    const startX = Math.ceil(minX / gridStep) * gridStep;
    const endX = Math.floor(maxX / gridStep) * gridStep;
    const startY = Math.ceil(minY / gridStep) * gridStep;
    const endY = Math.floor(maxY / gridStep) * gridStep;

    for (let gx = startX; gx <= endX; gx += gridStep) {
      for (let gy = startY; gy <= endY; gy += gridStep) {
        ctx.beginPath();
        ctx.arc(gx, gy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  ctx.restore();

  // Fast atom lookup map
  const docAtomMap = new Map<number, CdxmlAtom>();
  for (const a of atoms) {
    docAtomMap.set(a.id, a);
  }

  const atomMap = new Map<number, CdxmlAtom>();
  if (options.moleculeOverride) {
    for (const molAtom of options.moleculeOverride.atoms) {
      const existing = docAtomMap.get(molAtom.id);
      if (existing) {
        atomMap.set(molAtom.id, {
          ...existing,
          pos: [molAtom.pos[0], molAtom.pos[1]],
          charge: molAtom.charge,
          customLabel: molAtom.custom_label ?? existing.customLabel,
          color: molAtom.color ?? existing.color,
        });
      } else {
        atomMap.set(molAtom.id, {
          id: molAtom.id,
          element: molAtom.element,
          pos: [molAtom.pos[0], molAtom.pos[1]],
          charge: molAtom.charge,
          customLabel: molAtom.custom_label,
          formattedSpans: [],
          color: molAtom.color,
          labelRotationDeg: 0,
          visible: true,
          z: 1000,
        });
      }
    }
  } else {
    for (const a of atoms) {
      atomMap.set(a.id, { ...a });
    }
  }

  const effectiveAtoms = Array.from(atomMap.values());
  const effectiveBonds: CdxmlBond[] = options.moleculeOverride
    ? options.moleculeOverride.bonds.map((b) => {
        const existingBond = bonds.find((docB) => docB.id === b.id);
        const bType: CdxmlBondType = existingBond ? existingBond.bondType : (b.bond_type as CdxmlBondType) || 'Single';
        return {
          id: b.id,
          source: b.source,
          target: b.target,
          bondType: bType,
          order: existingBond?.order || (b.bond_type === 'Double' ? 2 : b.bond_type === 'Triple' ? 3 : 1),
          doublePosition: existingBond?.doublePosition,
          color: existingBond?.color || b.color,
          lineWidth: existingBond?.lineWidth,
          boldWidth: existingBond?.boldWidth,
          z: existingBond?.z || 500,
        };
      })
    : bonds;

  // 2. Render Graphic Entities (Lines, Curves, Brackets, Arrows, Rectangles, Circles)
  renderCdxmlGraphics(ctx, graphics, zoom);

  // 3. Render Chemical Bonds
  renderCdxmlBonds(ctx, effectiveBonds, atomMap, style, selectedBondIds, hoveredBondId);

  // 4. Render Atom Labels & Knockouts
  renderCdxmlAtoms(ctx, effectiveAtoms, atomMap, selectedAtomIds, hoveredAtomId, settings.bgcolor || '#ffffff');
}

/**
 * Render Vector Graphic Primitives
 */
function renderCdxmlGraphics(ctx: CanvasRenderingContext2D, graphics: GraphicKind[], zoom: number): void {
  for (const g of graphics) {
    ctx.save();
    switch (g.type) {
      case 'line': {
        ctx.strokeStyle = g.color || '#000000';
        ctx.lineWidth = Math.max(0.6, g.strokeWidth);
        if (g.dashed) ctx.setLineDash([4 / zoom, 3 / zoom]);
        ctx.beginPath();
        ctx.moveTo(g.start[0], g.start[1]);
        ctx.lineTo(g.end[0], g.end[1]);
        ctx.stroke();
        break;
      }
      case 'arrow': {
        renderArrowGraphic(ctx, g, zoom);
        break;
      }
      case 'bracket': {
        renderBracketGraphic(ctx, g, zoom);
        break;
      }
      case 'circle': {
        ctx.beginPath();
        ctx.arc(g.center[0], g.center[1], g.radius, 0, Math.PI * 2);
        if (g.filled && g.fillColor) {
          ctx.fillStyle = g.fillColor;
          ctx.fill();
        }
        ctx.strokeStyle = g.color || '#000000';
        ctx.lineWidth = Math.max(0.6, g.strokeWidth);
        ctx.stroke();
        break;
      }
      case 'rectangle': {
        const [rx1, ry1, rx2, ry2] = g.bounds;
        const rw = rx2 - rx1;
        const rh = ry2 - ry1;
        if (g.filled && g.fillColor) {
          ctx.fillStyle = g.fillColor;
          ctx.fillRect(rx1, ry1, rw, rh);
        }
        ctx.strokeStyle = g.color || '#000000';
        ctx.lineWidth = Math.max(0.6, g.strokeWidth);
        ctx.strokeRect(rx1, ry1, rw, rh);
        break;
      }
      case 'curve': {
        renderCurveGraphic(ctx, g);
        break;
      }
      case 'textBox': {
        renderTextBoxGraphic(ctx, g);
        break;
      }
    }
    ctx.restore();
  }
}

function renderCurveGraphic(
  ctx: CanvasRenderingContext2D,
  g: Extract<GraphicKind, { type: 'curve' }>
): void {
  const points = g.points;
  const n = points.length;
  if (n < 2) return;

  ctx.beginPath();
  if (n < 3) {
    ctx.moveTo(points[0][0], points[0][1]);
    ctx.lineTo(points[1][0], points[1][1]);
  } else {
    const k = Math.floor(n / 3);
    if (g.closed) {
      const pStart = points[1 % n];
      ctx.moveTo(pStart[0], pStart[1]);
      for (let s = 0; s < k; s++) {
        const c1 = points[(3 * s + 2) % n];
        const c2 = points[(3 * s + 3) % n];
        const e = points[(3 * s + 4) % n];
        ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]);
      }
      ctx.closePath();
    } else if (k >= 2) {
      ctx.moveTo(points[1][0], points[1][1]);
      for (let s = 0; s < k - 1; s++) {
        const c1 = points[3 * s + 2];
        const c2 = points[3 * s + 3];
        const e = points[3 * s + 4];
        ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e[0], e[1]);
      }
    } else {
      ctx.moveTo(points[0][0], points[0][1]);
      ctx.lineTo(points[n - 1][0], points[n - 1][1]);
    }
  }

  if (g.filled && g.fillColor) {
    ctx.fillStyle = g.fillColor;
    ctx.fill();
  }
  ctx.strokeStyle = g.color || '#000000';
  ctx.lineWidth = Math.max(0.6, g.strokeWidth);
  ctx.stroke();
}

function renderArrowGraphic(
  ctx: CanvasRenderingContext2D,
  g: Extract<GraphicKind, { type: 'arrow' }>,
  zoom: number
): void {
  const [x1, y1] = g.start;
  const [x2, y2] = g.end;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;

  const ux = dx / len;
  const uy = dy / len;
  const hSize = Math.min(len * 0.4, Math.max(6, g.headSize));
  const hWidth = g.headWidth ? g.headWidth : hSize * 0.45;

  ctx.strokeStyle = g.color || '#000000';
  ctx.fillStyle = g.color || '#000000';
  ctx.lineWidth = Math.max(0.6, g.strokeWidth);
  if (g.dashed) ctx.setLineDash([4 / zoom, 3 / zoom]);

  // Curved Arrow Check
  if (g.center && g.angularSize && Math.abs(g.angularSize) > 0.1) {
    const [cx, cy] = g.center;
    const r = Math.hypot(x1 - cx, y1 - cy);
    if (r > 1) {
      const thetaStart = Math.atan2(y1 - cy, x1 - cx);
      const thetaHead = Math.atan2(y2 - cy, x2 - cx);
      const anticlockwise = g.angularSize < 0;

      ctx.beginPath();
      ctx.arc(cx, cy, r, thetaStart, thetaHead, anticlockwise);
      ctx.stroke();

      const dir = anticlockwise ? -1 : 1;
      const headUx = -dir * Math.sin(thetaHead);
      const headUy = dir * Math.cos(thetaHead);
      const headNx = -headUy * hWidth;
      const headNy = headUx * hWidth;
      drawArrowHead(ctx, x2, y2, headUx, headUy, hSize, headNx, headNy);
      return;
    }
  }

  // Main Shaft
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Arrow Head
  ctx.setLineDash([]);
  const nx = -uy * hWidth;
  const ny = ux * hWidth;

  if (g.arrowType === 'Resonance') {
    // Double-headed arrow
    drawArrowHead(ctx, x2, y2, ux, uy, hSize, nx, ny);
    drawArrowHead(ctx, x1, y1, -ux, -uy, hSize, -nx, -ny);
  } else if (g.arrowType === 'Equilibrium') {
    // Two opposing half heads
    drawHalfArrowHead(ctx, x2, y2, ux, uy, hSize, nx, ny);
    drawHalfArrowHead(ctx, x1, y1, -ux, -uy, hSize, -nx, -ny);
  } else if (g.arrowType === 'Retrosynthetic') {
    // Thick open double arrow head
    ctx.beginPath();
    ctx.moveTo(x2 - ux * hSize + nx, y2 - uy * hSize + ny);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2 - ux * hSize - nx, y2 - uy * hSize - ny);
    ctx.lineWidth = Math.max(1.2, g.strokeWidth * 1.8);
    ctx.stroke();
  } else if (g.arrowType !== 'NoHead') {
    drawArrowHead(ctx, x2, y2, ux, uy, hSize, nx, ny);
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  ux: number,
  uy: number,
  hSize: number,
  nx: number,
  ny: number
): void {
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - ux * hSize + nx, tipY - uy * hSize + ny);
  ctx.lineTo(tipX - ux * (hSize * 0.75), tipY - uy * (hSize * 0.75));
  ctx.lineTo(tipX - ux * hSize - nx, tipY - uy * hSize - ny);
  ctx.closePath();
  ctx.fill();
}

function drawHalfArrowHead(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  ux: number,
  uy: number,
  hSize: number,
  nx: number,
  ny: number
): void {
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - ux * hSize + nx, tipY - uy * hSize + ny);
  ctx.lineTo(tipX - ux * (hSize * 0.75), tipY - uy * (hSize * 0.75));
  ctx.closePath();
  ctx.fill();
}

function drawBracketSpine(
  ctx: CanvasRenderingContext2D,
  p1: [number, number],
  p2: [number, number],
  bracketType: BracketType,
  lip: number
): void {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const len = Math.hypot(dx, dy);
  if (len < 1e-3) return;

  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  ctx.beginPath();
  switch (bracketType) {
    case 'Square': {
      ctx.moveTo(p1[0] + nx * lip, p1[1] + ny * lip);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p2[0] + nx * lip, p2[1] + ny * lip);
      break;
    }
    case 'Round': {
      const s1: [number, number] = [p1[0] + nx * lip, p1[1] + ny * lip];
      const s2: [number, number] = [p2[0] + nx * lip, p2[1] + ny * lip];
      const mx = (p1[0] + p2[0]) * 0.5;
      const my = (p1[1] + p2[1]) * 0.5;
      const ctrlOut = -lip * 0.35;
      const c1x = p1[0] + nx * ctrlOut + ux * (len * 0.25);
      const c1y = p1[1] + ny * ctrlOut + uy * (len * 0.25);
      const c2x = mx + nx * ctrlOut - ux * (len * 0.25);
      const c2y = my + ny * ctrlOut - uy * (len * 0.25);
      ctx.moveTo(s1[0], s1[1]);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, s2[0], s2[1]);
      break;
    }
    case 'Curly': {
      const mx = (p1[0] + p2[0]) * 0.5;
      const my = (p1[1] + p2[1]) * 0.5;
      const endIn = lip * 0.45;
      const cuspOut = -lip * 0.65;
      const start: [number, number] = [p1[0] + nx * endIn, p1[1] + ny * endIn];
      const end: [number, number] = [p2[0] + nx * endIn, p2[1] + ny * endIn];
      const cusp: [number, number] = [mx + nx * cuspOut, my + ny * cuspOut];
      const armLen = len * 0.25;
      ctx.moveTo(start[0], start[1]);
      ctx.bezierCurveTo(
        p1[0] + ux * armLen, p1[1] + uy * armLen,
        mx - ux * (len * 0.08), my - uy * (len * 0.08),
        cusp[0], cusp[1]
      );
      ctx.bezierCurveTo(
        mx + ux * (len * 0.08), my + uy * (len * 0.08),
        p2[0] - ux * armLen, p2[1] - uy * armLen,
        end[0], end[1]
      );
      break;
    }
  }
  ctx.stroke();
}

function renderBracketGraphic(
  ctx: CanvasRenderingContext2D,
  g: Extract<GraphicKind, { type: 'bracket' }>,
  _zoom: number
): void {
  const [bx1, by1, bx2, by2] = g.bounds;
  const lip = g.lipSize || 10;
  ctx.strokeStyle = g.color || '#000000';
  ctx.lineWidth = 1.0;

  if (g.singleSided) {
    drawBracketSpine(ctx, [bx1, by1], [bx2, by2], g.bracketType, lip);
  } else {
    // Two-sided enclosing bracket pair
    drawBracketSpine(ctx, [bx1, by1], [bx1, by2], g.bracketType, lip);
    drawBracketSpine(ctx, [bx2, by2], [bx2, by1], g.bracketType, lip);
  }

  // Charge label e.g. "2+"
  if (g.chargeLabel) {
    ctx.fillStyle = g.color || '#000000';
    ctx.font = '10px Arial, sans-serif';
    const rx = Math.max(bx1, bx2);
    const ry = Math.min(by1, by2);
    ctx.fillText(g.chargeLabel, rx + 2, ry + 8);
  }
}

function renderTextBoxGraphic(
  ctx: CanvasRenderingContext2D,
  g: Extract<GraphicKind, { type: 'textBox' }>
): void {
  let curX = g.pos[0];
  let curY = g.pos[1];

  for (const span of g.spans) {
    if (span.text === '\n') {
      curX = g.pos[0];
      curY += span.fontSize * 1.25;
      continue;
    }

    const fontStyle = span.isItalic ? 'italic ' : '';
    const fontWeight = span.isBold ? 'bold ' : '';
    const fontFam = span.fontFamily || 'Arial';
    const actualFontSize = (span.isSubscript || span.isSuperscript) ? span.fontSize * 0.75 : span.fontSize;

    ctx.font = `${fontStyle}${fontWeight}${actualFontSize}px ${fontFam}, sans-serif`;
    ctx.fillStyle = span.color || '#000000';

    let yOffset = 0;
    if (span.isSubscript) yOffset = span.fontSize * 0.25;
    else if (span.isSuperscript) yOffset = -span.fontSize * 0.35;

    ctx.fillText(span.text, curX, curY + yOffset);
    curX += ctx.measureText(span.text).width;
  }
}

/**
 * Render Chemical Bonds
 */
function renderCdxmlBonds(
  ctx: CanvasRenderingContext2D,
  bonds: CdxmlBond[],
  atomMap: Map<number, CdxmlAtom>,
  style: CdxmlDocument['style'],
  selectedBondIds: Set<number>,
  hoveredBondId: number | null
): void {
  for (const bond of bonds) {
    const a1 = atomMap.get(bond.source);
    const a2 = atomMap.get(bond.target);
    if (!a1 || !a2) continue;

    const r1 = getAtomClipRadius(a1);
    const r2 = getAtomClipRadius(a2);

    const x1 = a1.pos[0];
    const y1 = a1.pos[1];
    const x2 = a2.pos[0];
    const y2 = a2.pos[1];

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len <= 0.001) continue;

    const ux = dx / len;
    const uy = dy / len;

    // Clip endpoints by atom bounds
    const p1: [number, number] = [x1 + ux * r1, y1 + uy * r1];
    const p2: [number, number] = [x2 - ux * r2, y2 - uy * r2];

    const isSelected = selectedBondIds.has(bond.id);
    const isHovered = hoveredBondId === bond.id;

    ctx.save();

    // Selection Halo
    if (isSelected || isHovered) {
      ctx.strokeStyle = isSelected ? '#0284c7' : '#38bdf8';
      ctx.lineWidth = (bond.boldWidth || style.boldWidth) + 3;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
      ctx.globalAlpha = 1.0;
    }

    const bondColor = isSelected ? '#0284c7' : (bond.color || '#000000');
    ctx.strokeStyle = bondColor;
    ctx.fillStyle = bondColor;
    ctx.lineWidth = bond.lineWidth || style.bondStrokeWidth;
    ctx.lineCap = 'round';

    const nx = -uy;
    const ny = ux;
    const spacing = style.doubleBondSpacing || 2.6;
    const boldW = bond.boldWidth || style.boldWidth || 2.0;

    switch (bond.bondType) {
      case 'Single': {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        break;
      }
      case 'Double': {
        const dPos = bond.doublePosition || 'Center';
        if (dPos === 'Left') {
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.moveTo(p1[0] + nx * spacing, p1[1] + ny * spacing);
          ctx.lineTo(p2[0] + nx * spacing, p2[1] + ny * spacing);
          ctx.stroke();
        } else if (dPos === 'Right') {
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.moveTo(p1[0] - nx * spacing, p1[1] - ny * spacing);
          ctx.lineTo(p2[0] - nx * spacing, p2[1] - ny * spacing);
          ctx.stroke();
        } else {
          // Center
          const half = spacing * 0.5;
          ctx.beginPath();
          ctx.moveTo(p1[0] + nx * half, p1[1] + ny * half);
          ctx.lineTo(p2[0] + nx * half, p2[1] + ny * half);
          ctx.moveTo(p1[0] - nx * half, p1[1] - ny * half);
          ctx.lineTo(p2[0] - nx * half, p2[1] - ny * half);
          ctx.stroke();
        }
        break;
      }
      case 'Triple': {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.moveTo(p1[0] + nx * spacing, p1[1] + ny * spacing);
        ctx.lineTo(p2[0] + nx * spacing, p2[1] + ny * spacing);
        ctx.moveTo(p1[0] - nx * spacing, p1[1] - ny * spacing);
        ctx.lineTo(p2[0] - nx * spacing, p2[1] - ny * spacing);
        ctx.stroke();
        break;
      }
      case 'Wedge': {
        const halfBold = boldW * 0.5;
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0] + nx * halfBold, p2[1] + ny * halfBold);
        ctx.lineTo(p2[0] - nx * halfBold, p2[1] - ny * halfBold);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'HollowWedge': {
        const halfBold = boldW * 0.5;
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0] + nx * halfBold, p2[1] + ny * halfBold);
        ctx.lineTo(p2[0] - nx * halfBold, p2[1] - ny * halfBold);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      case 'Hash':
      case 'HashParallel': {
        // Rung ladder lines
        const bondSpan = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const rungs = Math.max(3, Math.floor(bondSpan / (style.hashSpacing || 2.5)));
        const halfBold = boldW * 0.5;
        ctx.beginPath();
        for (let i = 0; i <= rungs; i++) {
          const t = i / rungs;
          const rx = p1[0] + (p2[0] - p1[0]) * t;
          const ry = p1[1] + (p2[1] - p1[1]) * t;
          const curHalf = bond.bondType === 'Hash' ? halfBold * t : halfBold;
          ctx.moveTo(rx - nx * curHalf, ry - ny * curHalf);
          ctx.lineTo(rx + nx * curHalf, ry + ny * curHalf);
        }
        ctx.stroke();
        break;
      }
      case 'HashedLine': {
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        break;
      }
      case 'Bold': {
        ctx.lineWidth = boldW;
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        break;
      }
      case 'Aromatic': {
        const half = spacing * 0.5;
        ctx.beginPath();
        ctx.moveTo(p1[0] + nx * half, p1[1] + ny * half);
        ctx.lineTo(p2[0] + nx * half, p2[1] + ny * half);
        ctx.stroke();

        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p1[0] - nx * half, p1[1] - ny * half);
        ctx.lineTo(p2[0] - nx * half, p2[1] - ny * half);
        ctx.stroke();
        break;
      }
      case 'Dative': {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
        drawArrowHead(ctx, p2[0], p2[1], ux, uy, 6, nx * 3, ny * 3);
        break;
      }
      default: {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
      }
    }

    ctx.restore();
  }
}

/**
 * Render Atom Labels, Knockout Masks, and Highlights
 */
function renderCdxmlAtoms(
  ctx: CanvasRenderingContext2D,
  atoms: CdxmlAtom[],
  _atomMap: Map<number, CdxmlAtom>,
  selectedAtomIds: Set<number>,
  hoveredAtomId: number | null,
  paperBgColor: string
): void {
  for (const atom of atoms) {
    if (!atom.visible) continue;

    const [ax, ay] = atom.pos;
    const isSelected = selectedAtomIds.has(atom.id);
    const isHovered = hoveredAtomId === atom.id;

    // Atom Selection Highlight Ring
    if (isSelected || isHovered) {
      ctx.save();
      ctx.strokeStyle = isSelected ? '#0284c7' : '#38bdf8';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(ax, ay, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Atom Label (with spans or synthetic text)
    if (atom.formattedSpans.length > 0) {
      renderFormattedAtomSpans(ctx, atom, ax, ay, paperBgColor);
    } else if (atom.customLabel || atom.element !== 'C' || atom.charge !== 0) {
      const labelText = atom.customLabel || atom.element;
      ctx.save();
      ctx.font = 'bold 10px Arial, sans-serif';
      const tm = ctx.measureText(labelText);
      const tw = tm.width;
      const th = 10;

      // Knockout mask
      ctx.fillStyle = paperBgColor;
      ctx.fillRect(ax - tw / 2 - 2, ay - th / 2 - 1, tw + 4, th + 2);

      // Label text
      ctx.fillStyle = isSelected ? '#0284c7' : (atom.color || '#000000');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, ax, ay);

      // Charge badge
      if (atom.charge !== 0) {
        const sign = atom.charge > 0 ? (atom.charge === 1 ? '+' : `${atom.charge}+`) : (atom.charge === -1 ? '−' : `${Math.abs(atom.charge)}−`);
        ctx.font = 'bold 8px Arial, sans-serif';
        ctx.fillText(sign, ax + tw / 2 + 4, ay - 4);
      }
      ctx.restore();
    }
  }
}

function renderFormattedAtomSpans(
  ctx: CanvasRenderingContext2D,
  atom: CdxmlAtom,
  ax: number,
  ay: number,
  paperBgColor: string
): void {
  ctx.save();
  if (atom.labelRotationDeg) {
    ctx.translate(ax, ay);
    ctx.rotate((atom.labelRotationDeg * Math.PI) / 180);
    ctx.translate(-ax, -ay);
  }

  // Measure total label width
  let totalW = 0;
  for (const s of atom.formattedSpans) {
    const sz = (s.isSubscript || s.isSuperscript) ? s.fontSize * 0.75 : s.fontSize;
    ctx.font = `${s.isBold ? 'bold ' : ''}${sz}px ${s.fontFamily || 'Arial'}, sans-serif`;
    totalW += ctx.measureText(s.text).width;
  }

  // Knockout mask
  const align = atom.labelAlignment || 'center';
  const startX = align === 'left' ? ax : align === 'right' ? ax - totalW : ax - totalW * 0.5;
  const startY = atom.labelPos ? atom.labelPos[1] : ay;

  ctx.fillStyle = paperBgColor;
  ctx.fillRect(startX - 2, startY - 7, totalW + 4, 14);

  let curX = startX;
  for (const span of atom.formattedSpans) {
    const fontStyle = span.isItalic ? 'italic ' : '';
    const fontWeight = span.isBold ? 'bold ' : '';
    const fontFam = span.fontFamily || 'Arial';
    const actualFontSize = (span.isSubscript || span.isSuperscript) ? span.fontSize * 0.75 : span.fontSize;

    ctx.font = `${fontStyle}${fontWeight}${actualFontSize}px ${fontFam}, sans-serif`;
    ctx.fillStyle = span.color || atom.color || '#000000';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    let yOffset = 0;
    if (span.isSubscript) yOffset = span.fontSize * 0.25;
    else if (span.isSuperscript) yOffset = -span.fontSize * 0.35;

    ctx.fillText(span.text, curX, startY + yOffset);
    curX += ctx.measureText(span.text).width;
  }

  ctx.restore();
}
