/**
 * Generic 2D CAD Graph Primitive Renderers.
 * Completely decoupled from domain logic: accepts abstract Nodes and Edges.
 * Future domains (BioDraw monomers, reactions, polymers, nanoparticles) directly utilize these.
 */

export interface Generic2DNode {
  id: number;
  pos: [number, number];
  radius: number;
  label?: string;
  subLabel?: string;
  color?: string;
  textColor?: string;
  font?: string;
  cutoutBg?: boolean;
  isSelected?: boolean;
  isHovered?: boolean;
}

export type GenericEdgeLineStyle =
  | 'solid'
  | 'double'
  | 'triple'
  | 'quadruple'
  | 'wedge'
  | 'hash'
  | 'hashed_line'
  | 'bold'
  | 'wavy'
  | 'dative'
  | 'hollow_wedge'
  | 'aromatic';

export interface Generic2DEdge {
  id: number;
  p1: [number, number];
  p2: [number, number];
  style: GenericEdgeLineStyle;
  width?: number;
  doubleSpacing?: number;
  color?: string;
  doublePosition?: string; // 'Left' | 'Right' | 'Center'
  isSelected?: boolean;
  isHovered?: boolean;
}

/**
 * Renders generic stroked 2D edges on CanvasRenderingContext2D.
 */
export function renderGenericEdges(
  ctx: CanvasRenderingContext2D,
  edges: Generic2DEdge[],
  viewBounds: { minX: number; maxX: number; minY: number; maxY: number }
): void {
  const { minX, maxX, minY, maxY } = viewBounds;

  for (const edge of edges) {
    const [x1, y1] = edge.p1;
    const [x2, y2] = edge.p2;

    // Viewport culling
    if (
      (x1 < minX && x2 < minX) ||
      (x1 > maxX && x2 > maxX) ||
      (y1 < minY && y2 < minY) ||
      (y1 > maxY && y2 > maxY)
    ) {
      continue;
    }

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) continue;

    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;

    ctx.save();
    // ACS 1996 standard: Line Width = 0.6 pt (~1.75 - 1.8 px)
    ctx.lineWidth = edge.width || 1.8;
    ctx.strokeStyle = edge.isSelected ? '#0284c7' : edge.isHovered ? '#38bdf8' : (edge.color || '#0f172a');
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineCap = 'round';

    // ACS 1996 standard: Bond Spacing = 18% of bond length (for 42px bond length -> ~7.56px, min 5.5px)
    const spacing = edge.doubleSpacing || Math.max(5.5, len * 0.18);

    switch (edge.style) {
      case 'solid': {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        break;
      }
      case 'double': {
        const dpos = edge.doublePosition;
        if (dpos === 'Right') {
          // Main bond on original line (x1, y1) -> (x2, y2)
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          // Offset inward line with 8% trimming on both ends (ACS ChemDraw style)
          const trim = 0.09;
          const sx = x1 - px * spacing + dx * trim;
          const sy = y1 - py * spacing + dy * trim;
          const ex = x2 - px * spacing - dx * trim;
          const ey = y2 - py * spacing - dy * trim;
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        } else if (dpos === 'Left') {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          const trim = 0.09;
          const sx = x1 + px * spacing + dx * trim;
          const sy = y1 + py * spacing + dy * trim;
          const ex = x2 + px * spacing - dx * trim;
          const ey = y2 + py * spacing - dy * trim;
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
        } else {
          // Centered double bond
          ctx.beginPath();
          ctx.moveTo(x1 + px * (spacing / 2), y1 + py * (spacing / 2));
          ctx.lineTo(x2 + px * (spacing / 2), y2 + py * (spacing / 2));
          ctx.moveTo(x1 - px * (spacing / 2), y1 - py * (spacing / 2));
          ctx.lineTo(x2 - px * (spacing / 2), y2 - py * (spacing / 2));
          ctx.stroke();
        }
        break;
      }
      case 'triple': {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.moveTo(x1 + px * spacing, y1 + py * spacing);
        ctx.lineTo(x2 + px * spacing, y2 + py * spacing);
        ctx.moveTo(x1 - px * spacing, y1 - py * spacing);
        ctx.lineTo(x2 - px * spacing, y2 - py * spacing);
        ctx.stroke();
        break;
      }
      case 'quadruple': {
        for (let k = -1.5; k <= 1.5; k += 1) {
          ctx.beginPath();
          ctx.moveTo(x1 + px * k * (spacing * 0.8), y1 + py * k * (spacing * 0.8));
          ctx.lineTo(x2 + px * k * (spacing * 0.8), y2 + py * k * (spacing * 0.8));
          ctx.stroke();
        }
        break;
      }
      case 'wedge': {
        const baseW = 5.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2 + px * baseW, y2 + py * baseW);
        ctx.lineTo(x2 - px * baseW, y2 - py * baseW);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'hash': {
        const numSteps = 7;
        for (let i = 1; i <= numSteps; i++) {
          const t = i / numSteps;
          const cx = x1 + dx * t;
          const cy = y1 + dy * t;
          const curW = 4.8 * t;
          ctx.beginPath();
          ctx.moveTo(cx + px * curW, cy + py * curW);
          ctx.lineTo(cx - px * curW, cy - py * curW);
          ctx.stroke();
        }
        break;
      }
      case 'hashed_line': {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        break;
      }
      case 'bold': {
        ctx.save();
        ctx.lineWidth = (edge.width || 2.4) * 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        break;
      }
      case 'wavy': {
        const steps = 14;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const wave = Math.sin(t * Math.PI * 4) * 3.5;
          const wx = x1 + dx * t + px * wave;
          const wy = y1 + dy * t + py * wave;
          if (s === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
        break;
      }
      case 'dative': {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        const hLen = 8;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - ux * hLen + px * 4, y2 - uy * hLen + py * 4);
        ctx.lineTo(x2 - ux * hLen - px * 4, y2 - uy * hLen - py * 4);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'hollow_wedge': {
        const baseW = 5.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2 + px * baseW, y2 + py * baseW);
        ctx.lineTo(x2 - px * baseW, y2 - py * baseW);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      case 'aromatic': {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(x1 + px * spacing, y1 + py * spacing);
        ctx.lineTo(x2 + px * spacing, y2 + py * spacing);
        ctx.stroke();
        ctx.restore();
        break;
      }
    }
    ctx.restore();
  }
}

/**
 * Renders generic 2D nodes (billboard circle discs and labels) on CanvasRenderingContext2D.
 */
export function renderGenericNodes(
  ctx: CanvasRenderingContext2D,
  nodes: Generic2DNode[],
  viewBounds: { minX: number; maxX: number; minY: number; maxY: number },
  isWgpuActive: boolean
): void {
  const { minX, maxX, minY, maxY } = viewBounds;

  for (const node of nodes) {
    const [x, y] = node.pos;
    if (x < minX || x > maxX || y < minY || y > maxY) {
      continue;
    }

    // Selection or Hover ring (when not drawn by WGPU shader)
    if (!isWgpuActive && (node.isSelected || node.isHovered)) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, Math.max(14, node.radius + 4), 0, Math.PI * 2);
      ctx.fillStyle = node.isSelected ? 'rgba(56, 189, 248, 0.25)' : 'rgba(103, 232, 249, 0.2)';
      ctx.fill();
      ctx.strokeStyle = node.isSelected ? '#38bdf8' : '#67e8f9';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    if (node.label) {
      const fullText = node.subLabel ? `${node.label}${node.subLabel}` : node.label;
      ctx.save();
      ctx.font = node.font || 'bold 14px Arial, -apple-system, sans-serif';

      if (node.cutoutBg !== false) {
        ctx.beginPath();
        if (fullText.length > 2) {
          const metrics = ctx.measureText(fullText);
          const rw = Math.max(22, metrics.width + 6);
          const rh = 18;
          ctx.roundRect(x - rw / 2, y - rh / 2, rw, rh, 3);
        } else {
          ctx.arc(x, y, 11, 0, Math.PI * 2);
        }
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = node.textColor || node.color || '#0f172a';
      ctx.fillText(fullText, x, y);
      ctx.restore();
    } else {
      // Disc vertex
      if (!isWgpuActive && node.radius > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color || '#38bdf8';
        ctx.fill();
        ctx.restore();
      }
    }
  }
}
