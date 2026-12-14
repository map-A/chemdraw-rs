import type {
  PathSegmentDto,
  PositionedTextDto,
  RenderSceneDto,
  SceneColorDto,
  SceneEntityKind,
  SceneFillDto,
  SceneHitBoxDto,
  SceneNodeDto,
  SceneSpanDto,
  SceneStrokeDto,
} from '../../api/modules/documentSession';
import type { Atom, Bond, Molecule } from '../../types/chem';

interface CompiledPathNode {
  kind: 'path';
  entityKind?: SceneEntityKind | null;
  entityId?: number | null;
  path: Path2D;
  bounds: [number, number, number, number] | null;
  clipPath: Path2D | null;
  clipEvenOdd: boolean;
  fill: SceneFillDto | null;
  stroke: SceneStrokeDto | null;
  strokeCss: string | null;
  solidFillCss: string | null;
}

interface CompiledImageNode {
  kind: 'image';
  entityKind?: SceneEntityKind | null;
  entityId?: number | null;
  bounds: [number, number, number, number];
  canvas: HTMLCanvasElement | null;
}

interface CompiledTextNode {
  kind: 'text';
  entityKind?: SceneEntityKind | null;
  entityId?: number | null;
  text: PositionedTextDto;
}

type CompiledNode = CompiledPathNode | CompiledImageNode | CompiledTextNode;

interface CompiledScene {
  nodes: CompiledNode[];
  hitBoxByKey: Map<string, [number, number, number, number]>;
}

const compiledSceneCache = new WeakMap<RenderSceneDto, CompiledScene>();

function colorToCss(c: SceneColorDto): string {
  const r = Math.round(Math.min(1, Math.max(0, c.rgb[0])) * 255);
  const g = Math.round(Math.min(1, Math.max(0, c.rgb[1])) * 255);
  const b = Math.round(Math.min(1, Math.max(0, c.rgb[2])) * 255);
  const a = Math.min(255, Math.max(0, c.alpha)) / 255;
  return a >= 0.999 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

function rgbFloatToCss(rgb: [number, number, number]): string {
  const r = Math.round(Math.min(1, Math.max(0, rgb[0])) * 255);
  const g = Math.round(Math.min(1, Math.max(0, rgb[1])) * 255);
  const b = Math.round(Math.min(1, Math.max(0, rgb[2])) * 255);
  return `rgb(${r},${g},${b})`;
}

function buildPath2DWithBounds(
  segments: PathSegmentDto[],
  pad: number = 0
): { path: Path2D; bounds: [number, number, number, number] | null } {
  const p = new Path2D();
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const includePt = (x: number, y: number) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };

  for (const seg of segments) {
    if (seg === 'Close') {
      p.closePath();
    } else if ('MoveTo' in seg) {
      p.moveTo(seg.MoveTo[0], seg.MoveTo[1]);
      includePt(seg.MoveTo[0], seg.MoveTo[1]);
    } else if ('LineTo' in seg) {
      p.lineTo(seg.LineTo[0], seg.LineTo[1]);
      includePt(seg.LineTo[0], seg.LineTo[1]);
    } else if ('CubicTo' in seg) {
      const [c1, c2, end] = seg.CubicTo;
      p.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], end[0], end[1]);
      includePt(c1[0], c1[1]);
      includePt(c2[0], c2[1]);
      includePt(end[0], end[1]);
    }
  }

  const bounds: [number, number, number, number] | null =
    minX <= maxX && minY <= maxY ? [minX - pad, minY - pad, maxX + pad, maxY + pad] : null;
  return { path: p, bounds };
}

function boundsIntersectView(
  bounds: [number, number, number, number] | null | undefined,
  viewBounds: { minX: number; maxX: number; minY: number; maxY: number } | null | undefined
): boolean {
  if (!bounds || !viewBounds) return true;
  return (
    bounds[2] >= viewBounds.minX &&
    bounds[0] <= viewBounds.maxX &&
    bounds[3] >= viewBounds.minY &&
    bounds[1] <= viewBounds.maxY
  );
}

function decodeRgbaCanvas(width: number, height: number, rgba: number[]): HTMLCanvasElement | null {
  if (typeof document === 'undefined' || width <= 0 || height <= 0 || rgba.length < width * height * 4) {
    return null;
  }
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const c2d = off.getContext('2d');
  if (!c2d) return null;
  const imgData = new ImageData(new Uint8ClampedArray(rgba), width, height);
  c2d.putImageData(imgData, 0, 0);
  return off;
}

function compileSceneNode(node: SceneNodeDto): CompiledNode {
  if ('Path' in node.kind) {
    const pk = node.kind.Path;
    const strokePad = pk.stroke ? Math.max(2, pk.stroke.width * 0.75) : 1;
    const { path, bounds } = buildPath2DWithBounds(pk.segments, strokePad);
    return {
      kind: 'path',
      entityKind: node.entity_kind,
      entityId: node.entity_id,
      path,
      bounds,
      clipPath: pk.clip ? buildPath2DWithBounds(pk.clip.segments).path : null,
      clipEvenOdd: pk.clip?.even_odd ?? false,
      fill: pk.fill,
      stroke: pk.stroke,
      strokeCss: pk.stroke ? colorToCss(pk.stroke.color) : null,
      solidFillCss: pk.fill && 'Solid' in pk.fill ? colorToCss(pk.fill.Solid) : null,
    };
  }
  if ('Image' in node.kind) {
    const ik = node.kind.Image;
    return {
      kind: 'image',
      entityKind: node.entity_kind,
      entityId: node.entity_id,
      bounds: ik.bounds,
      canvas: decodeRgbaCanvas(ik.width, ik.height, ik.rgba),
    };
  }
  return {
    kind: 'text',
    entityKind: node.entity_kind,
    entityId: node.entity_id,
    text: node.kind.Text,
  };
}

export function getCompiledScene(scene: RenderSceneDto): CompiledScene {
  const existing = compiledSceneCache.get(scene);
  if (existing) return existing;

  const nodes = scene.nodes.map(compileSceneNode);
  const hitBoxByKey = new Map<string, [number, number, number, number]>();
  for (const hb of scene.hit_boxes || []) {
    if (Array.isArray(hb.bounds) && hb.bounds.length >= 4) {
      hitBoxByKey.set(`${hb.kind}:${hb.id}`, hb.bounds);
    }
  }
  const compiled: CompiledScene = { nodes, hitBoxByKey };
  compiledSceneCache.set(scene, compiled);
  return compiled;
}

export interface LiveSceneTransform {
  mode: 'translate' | 'scale' | 'rotate';
  dx: number;
  dy: number;
  pivot: [number, number];
  scale: number;
  angleRad: number;
  selectedAtomIds: Set<number>;
  selectedBondIds: Set<number>;
  selectedGraphicIds: Set<number>;
  selectedTextIds: Set<number>;
  mol: Molecule;
  strokeWidth: number;
}

export function applyPointTransform(pt: [number, number], xf: LiveSceneTransform): [number, number] {
  if (xf.mode === 'translate') {
    return [pt[0] + xf.dx, pt[1] + xf.dy];
  }
  if (xf.mode === 'scale') {
    const [px, py] = xf.pivot;
    return [px + (pt[0] - px) * xf.scale, py + (pt[1] - py) * xf.scale];
  }
  const [px, py] = xf.pivot;
  const c = Math.cos(xf.angleRad);
  const s = Math.sin(xf.angleRad);
  const rx = pt[0] - px;
  const ry = pt[1] - py;
  return [px + rx * c - ry * s, py + rx * s + ry * c];
}

function applyCanvasTransform(ctx: CanvasRenderingContext2D, xf: LiveSceneTransform): void {
  if (xf.mode === 'translate') {
    ctx.translate(xf.dx, xf.dy);
  } else if (xf.mode === 'scale') {
    ctx.translate(xf.pivot[0], xf.pivot[1]);
    ctx.scale(xf.scale, xf.scale);
    ctx.translate(-xf.pivot[0], -xf.pivot[1]);
  } else {
    ctx.translate(xf.pivot[0], xf.pivot[1]);
    ctx.rotate(xf.angleRad);
    ctx.translate(-xf.pivot[0], -xf.pivot[1]);
  }
}

function spanMetrics(span: SceneSpanDto): { fontStr: string; effSize: number; yShift: number } {
  const baseSize = span.font_size;
  const effSize = span.is_subscript || span.is_superscript ? baseSize * 0.75 : baseSize;
  const yShift = span.is_subscript
    ? baseSize * 0.212
    : span.is_superscript
    ? -baseSize * 0.358
    : 0;
  const stylePrefix = `${span.is_italic ? 'italic ' : ''}${span.is_bold ? 'bold ' : ''}`;
  const fam = span.font_family.includes(' ') ? `"${span.font_family}"` : span.font_family;
  return {
    fontStr: `${stylePrefix}${effSize.toFixed(2)}px ${fam}, Arial, sans-serif`,
    effSize,
    yShift,
  };
}

function drawPositionedText(ctx: CanvasRenderingContext2D, tb: PositionedTextDto): void {
  const [px, py] = tb.anchor;
  ctx.save();
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  if (Math.abs(tb.rotation_deg) > 0.05) {
    ctx.translate(px, py);
    ctx.rotate((tb.rotation_deg * Math.PI) / 180);
    ctx.translate(-px, -py);
  }

  const targetBoxW =
    tb.align === 'Justify' && tb.bbox && tb.bbox.length >= 4
      ? Math.max(0, tb.bbox[2] - tb.bbox[0])
      : 0;

  let dy = 0;
  for (let i = 0; i < tb.lines.length; i++) {
    const line = tb.lines[i];
    if (i > 0) {
      dy += line.max_font_size * tb.line_height_ratio;
    }

    let totalW = 0;
    let spaceCount = 0;
    const measured: Array<{ span: SceneSpanDto; fontStr: string; effSize: number; yShift: number; width: number }> = [];
    for (const sp of line.spans) {
      const m = spanMetrics(sp);
      ctx.font = m.fontStr;
      const w = ctx.measureText(sp.text).width;
      totalW += w;
      if (tb.align === 'Justify') {
        for (let k = 0; k < sp.text.length; k++) {
          if (sp.text[k] === ' ') spaceCount++;
        }
      }
      measured.push({ span: sp, ...m, width: w });
    }

    const extraPerSpace =
      tb.align === 'Justify' &&
      i + 1 < tb.lines.length &&
      spaceCount > 0 &&
      targetBoxW > totalW + 0.5
        ? (targetBoxW - totalW) / spaceCount
        : 0;

    let currX =
      tb.align === 'Center'
        ? px - totalW * 0.5
        : tb.align === 'Right'
        ? px - totalW
        : px;
    const baseY = py + dy;

    for (const item of measured) {
      ctx.font = item.fontStr;
      ctx.fillStyle = rgbFloatToCss(item.span.color);
      if (extraPerSpace > 0 && item.span.text.includes(' ')) {
        const parts = item.span.text.split(' ');
        const spaceAdvance = ctx.measureText(' ').width + extraPerSpace;
        const spanStartX = currX;
        for (let p = 0; p < parts.length; p++) {
          const word = parts[p];
          if (word.length > 0) {
            ctx.fillText(word, currX, baseY + item.yShift);
            currX += ctx.measureText(word).width;
          }
          if (p + 1 < parts.length) {
            ctx.fillText(' ', currX, baseY + item.yShift);
            currX += spaceAdvance;
          }
        }
        const drawnW = currX - spanStartX;
        if (item.span.is_underline && drawnW > 0.5 && item.span.text.trim().length > 0) {
          const uy = baseY + item.yShift + 0.14 * item.effSize;
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = Math.max(0.6, 0.07 * item.effSize);
          ctx.beginPath();
          ctx.moveTo(spanStartX, uy);
          ctx.lineTo(spanStartX + drawnW, uy);
          ctx.stroke();
        }
      } else {
        ctx.fillText(item.span.text, currX, baseY + item.yShift);
        if (item.span.is_underline && item.width > 0.5 && item.span.text.trim().length > 0) {
          const uy = baseY + item.yShift + 0.14 * item.effSize;
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = Math.max(0.6, 0.07 * item.effSize);
          ctx.beginPath();
          ctx.moveTo(currX, uy);
          ctx.lineTo(currX + item.width, uy);
          ctx.stroke();
        }
        currX += item.width;
      }
    }
  }

  ctx.restore();
}

function drawCompiledNode(ctx: CanvasRenderingContext2D, node: CompiledNode): void {
  if (node.kind === 'path') {
    const hasClip = node.clipPath !== null;
    if (hasClip) {
      ctx.save();
      ctx.clip(node.clipPath!, node.clipEvenOdd ? 'evenodd' : 'nonzero');
    }

    if (node.fill) {
      if (node.solidFillCss) {
        ctx.fillStyle = node.solidFillCss;
      } else if ('Radial' in node.fill) {
        const rg = node.fill.Radial;
        const grad = ctx.createRadialGradient(
          rg.center[0],
          rg.center[1],
          0,
          rg.center[0],
          rg.center[1],
          Math.max(0.5, rg.radius)
        );
        grad.addColorStop(0, colorToCss(rg.inner));
        grad.addColorStop(1, colorToCss(rg.outer));
        ctx.fillStyle = grad;
      } else if ('Linear' in node.fill) {
        const lg = node.fill.Linear;
        const grad = ctx.createLinearGradient(lg.start[0], lg.start[1], lg.end[0], lg.end[1]);
        grad.addColorStop(0, colorToCss(lg.start_color));
        grad.addColorStop(1, colorToCss(lg.end_color));
        ctx.fillStyle = grad;
      }
      ctx.fill(node.path);
    }

    if (node.stroke && node.strokeCss) {
      ctx.strokeStyle = node.strokeCss;
      ctx.lineWidth = node.stroke.width;
      ctx.lineCap = node.stroke.round_cap ? 'round' : 'butt';
      ctx.lineJoin = node.stroke.round_cap ? 'round' : 'miter';
      if (node.stroke.dash) {
        ctx.setLineDash(node.stroke.dash);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke(node.path);
      if (node.stroke.dash) {
        ctx.setLineDash([]);
      }
    }

    if (hasClip) {
      ctx.restore();
    }
  } else if (node.kind === 'image') {
    if (node.canvas && Array.isArray(node.bounds) && node.bounds.length >= 4) {
      const [x0, y0, x1, y1] = node.bounds;
      ctx.drawImage(node.canvas, x0, y0, x1 - x0, y1 - y0);
    }
  } else {
    drawPositionedText(ctx, node.text);
  }
}

export function renderVectorScene(
  ctx: CanvasRenderingContext2D,
  scene: RenderSceneDto,
  liveTransform?: LiveSceneTransform | null,
  viewBounds?: { minX: number; maxX: number; minY: number; maxY: number } | null
): void {
  const compiled = getCompiledScene(scene);

  if (!liveTransform) {
    for (const node of compiled.nodes) {
      if (node.kind !== 'text' && !boundsIntersectView(node.bounds, viewBounds)) {
        continue;
      }
      drawCompiledNode(ctx, node);
    }
    return;
  }

  // Classify bond IDs into rigid-moving (both atoms selected) vs rubber-band stretching (1 atom selected)
  const rigidMovingBonds = new Set<number>();
  const stretchingBonds: Bond[] = [];
  for (const b of liveTransform.mol.bonds) {
    const srcSel = liveTransform.selectedAtomIds.has(b.source);
    const tgtSel = liveTransform.selectedAtomIds.has(b.target);
    if (srcSel && tgtSel) {
      rigidMovingBonds.add(b.id);
    } else if (srcSel !== tgtSel) {
      stretchingBonds.push(b);
    }
  }
  const stretchingBondIds = new Set(stretchingBonds.map(b => b.id));

  // Pass 1: Draw stationary unselected nodes in original Z-order
  const movingNodes: CompiledNode[] = [];
  for (const node of compiled.nodes) {
    const ek = node.entityKind;
    const eid = node.entityId;
    if (eid != null && ek) {
      if (ek === 'Bond' && stretchingBondIds.has(eid)) {
        continue; // Replaced by live rubber-band bond below
      }
      const isMoving =
        (ek === 'Atom' && liveTransform.selectedAtomIds.has(eid)) ||
        (ek === 'Bond' && (rigidMovingBonds.has(eid) || liveTransform.selectedBondIds.has(eid))) ||
        (ek === 'Graphic' && liveTransform.selectedGraphicIds.has(eid)) ||
        (ek === 'TextBox' && (liveTransform.selectedTextIds.has(eid) || liveTransform.selectedGraphicIds.has(eid)));
      if (isMoving) {
        movingNodes.push(node);
        continue;
      }
    }
    if (node.kind !== 'text' && !boundsIntersectView(node.bounds, viewBounds)) {
      continue;
    }
    drawCompiledNode(ctx, node);
  }

  // Pass 2: Draw rubber-band boundary bonds connecting stationary atoms to moving atoms
  if (stretchingBonds.length > 0) {
    const atomById = new Map<number, Atom>();
    for (const a of liveTransform.mol.atoms) {
      atomById.set(a.id, a);
    }
    ctx.save();
    ctx.strokeStyle = rgbFloatToCss(scene.default_color);
    ctx.lineWidth = Math.max(0.6, liveTransform.strokeWidth);
    ctx.lineCap = 'round';
    for (const b of stretchingBonds) {
      const a1 = atomById.get(b.source);
      const a2 = atomById.get(b.target);
      if (!a1 || !a2) continue;
      const p1 = liveTransform.selectedAtomIds.has(a1.id) ? applyPointTransform(a1.pos, liveTransform) : a1.pos;
      const p2 = liveTransform.selectedAtomIds.has(a2.id) ? applyPointTransform(a2.pos, liveTransform) : a2.pos;
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Pass 3: Draw moving selected nodes with hardware-accelerated affine transform
  if (movingNodes.length > 0) {
    ctx.save();
    applyCanvasTransform(ctx, liveTransform);
    for (const node of movingNodes) {
      drawCompiledNode(ctx, node);
    }
    ctx.restore();
  }
}

export interface LocalHitResult {
  atomId: number | null;
  bondId: number | null;
  arrowId: number | null;
  bracketId: number | null;
  shapeId: number | null;
  textId: number | null;
}

function distToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(px - x1, py - y1);
  const t = Math.min(1, Math.max(0, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function hitTestSceneLocal(
  mol: Molecule,
  scene: RenderSceneDto | undefined,
  wx: number,
  wy: number,
  zoom: number
): LocalHitResult {
  const atomTol = 9.0 / Math.max(0.35, zoom);
  const bondTol = 6.5 / Math.max(0.35, zoom);
  const graphicTol = 6.0 / Math.max(0.35, zoom);

  let bestAtomId: number | null = null;
  let bestAtomDist = atomTol;
  const atomMap = new Map<number, Atom>();

  for (const a of mol.atoms) {
    atomMap.set(a.id, a);
    if (a.visible === false) continue;
    const d = Math.hypot(wx - a.pos[0], wy - a.pos[1]);
    if (d <= bestAtomDist) {
      bestAtomDist = d;
      bestAtomId = a.id;
    }
  }
  if (bestAtomId !== null) {
    return { atomId: bestAtomId, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: null };
  }

  // Also check atom label hit boxes (e.g. wide "COOH" or "NH2" labels)
  if (scene?.hit_boxes) {
    for (const hb of scene.hit_boxes) {
      if (hb.kind === 'Atom' && Array.isArray(hb.bounds) && hb.bounds.length >= 4) {
        const [x0, y0, x1, y1] = hb.bounds;
        if (wx >= x0 - 2 && wx <= x1 + 2 && wy >= y0 - 2 && wy <= y1 + 2) {
          return { atomId: hb.id, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: null };
        }
      }
    }
  }

  let bestBondId: number | null = null;
  let bestBondDist = bondTol;
  for (const b of mol.bonds) {
    const a1 = atomMap.get(b.source);
    const a2 = atomMap.get(b.target);
    if (!a1 || !a2) continue;
    const d = distToSegment(wx, wy, a1.pos[0], a1.pos[1], a2.pos[0], a2.pos[1]);
    if (d <= bestBondDist) {
      bestBondDist = d;
      bestBondId = b.id;
    }
  }
  if (bestBondId !== null) {
    return { atomId: null, bondId: bestBondId, arrowId: null, bracketId: null, shapeId: null, textId: null };
  }

  // Text boxes (standalone captions)
  if (scene?.hit_boxes) {
    for (let i = scene.hit_boxes.length - 1; i >= 0; i--) {
      const hb = scene.hit_boxes[i];
      if (hb.kind === 'TextBox' && Array.isArray(hb.bounds) && hb.bounds.length >= 4) {
        const [x0, y0, x1, y1] = hb.bounds;
        if (wx >= x0 - 3 && wx <= x1 + 3 && wy >= y0 - 3 && wy <= y1 + 3) {
          return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: hb.id };
        }
      }
    }
  }
  for (const tx of mol.texts || []) {
    const rawBox =
      Array.isArray(tx.boundingBox) && tx.boundingBox.length >= 4
        ? tx.boundingBox
        : ([tx.pos[0], tx.pos[1] - 12, tx.pos[0] + 40, tx.pos[1] + 4] as [number, number, number, number]);
    const [x0, y0, x1, y1] = rawBox;
    if (wx >= Math.min(x0, x1) - 3 && wx <= Math.max(x0, x1) + 3 && wy >= Math.min(y0, y1) - 3 && wy <= Math.max(y0, y1) + 3) {
      return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: tx.id };
    }
  }

  // Arrows
  for (const ar of mol.arrows || []) {
    const d = distToSegment(wx, wy, ar.start_pos[0], ar.start_pos[1], ar.end_pos[0], ar.end_pos[1]);
    if (d <= graphicTol + 2) {
      return { atomId: null, bondId: null, arrowId: ar.id, bracketId: null, shapeId: null, textId: null };
    }
  }

  // Brackets
  for (const br of mol.brackets || []) {
    const minX = Math.min(br.start_pos[0], br.end_pos[0]);
    const maxX = Math.max(br.start_pos[0], br.end_pos[0]);
    const minY = Math.min(br.start_pos[1], br.end_pos[1]);
    const maxY = Math.max(br.start_pos[1], br.end_pos[1]);
    const nearLeft = Math.abs(wx - minX) <= graphicTol && wy >= minY - 4 && wy <= maxY + 4;
    const nearRight = Math.abs(wx - maxX) <= graphicTol && wy >= minY - 4 && wy <= maxY + 4;
    const insideSmall = maxX - minX < 24 && wx >= minX - 4 && wx <= maxX + 4 && wy >= minY - 4 && wy <= maxY + 4;
    if (nearLeft || nearRight || insideSmall) {
      return { atomId: null, bondId: null, arrowId: null, bracketId: br.id, shapeId: null, textId: null };
    }
  }

  // Rich graphics / BioShapes / Curves / Rectangles / Ovals (topmost Z last in hit_boxes)
  const arrowIdSet = new Set((mol.arrows || []).map(a => a.id));
  const bracketIdSet = new Set((mol.brackets || []).map(b => b.id));
  const textIdSet = new Set((mol.texts || []).map(t => t.id));

  if (scene?.hit_boxes) {
    for (let i = scene.hit_boxes.length - 1; i >= 0; i--) {
      const hb: SceneHitBoxDto = scene.hit_boxes[i];
      if (hb.kind !== 'Graphic' || !Array.isArray(hb.bounds) || hb.bounds.length < 4) continue;
      const [bx0, by0, bx1, by1] = hb.bounds;
      const x0 = Math.min(bx0, bx1);
      const x1 = Math.max(bx0, bx1);
      const y0 = Math.min(by0, by1);
      const y1 = Math.max(by0, by1);
      if (wx >= x0 - graphicTol && wx <= x1 + graphicTol && wy >= y0 - graphicTol && wy <= y1 + graphicTol) {
        if (arrowIdSet.has(hb.id)) {
          return { atomId: null, bondId: null, arrowId: hb.id, bracketId: null, shapeId: null, textId: null };
        }
        if (bracketIdSet.has(hb.id)) {
          return { atomId: null, bondId: null, arrowId: null, bracketId: hb.id, shapeId: null, textId: null };
        }
        if (textIdSet.has(hb.id)) {
          return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: hb.id };
        }
        return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: hb.id, textId: null };
      }
    }
  }

  for (let i = (mol.shapes || []).length - 1; i >= 0; i--) {
    const sh = mol.shapes![i];
    const minX = Math.min(sh.start_pos[0], sh.end_pos[0]);
    const maxX = Math.max(sh.start_pos[0], sh.end_pos[0]);
    const minY = Math.min(sh.start_pos[1], sh.end_pos[1]);
    const maxY = Math.max(sh.start_pos[1], sh.end_pos[1]);
    if (wx >= minX - graphicTol && wx <= maxX + graphicTol && wy >= minY - graphicTol && wy <= maxY + graphicTol) {
      return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: sh.id, textId: null };
    }
  }

  return { atomId: null, bondId: null, arrowId: null, bracketId: null, shapeId: null, textId: null };
}
