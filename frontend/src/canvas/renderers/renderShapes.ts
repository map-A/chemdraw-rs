import type { DrawingShape, TextAnnotation } from '../../types/chem';

export function drawShape(
  ctx: CanvasRenderingContext2D,
  shape: DrawingShape,
  isSelected = false
): void {
  ctx.save();
  ctx.strokeStyle = shape.stroke_color || '#0f172a';
  ctx.lineWidth = shape.line_width || 1.5;
  if (shape.line_style === 'dashed') {
    ctx.setLineDash([6, 4]);
  } else if (shape.line_style === 'dotted') {
    ctx.setLineDash([2, 2]);
  } else {
    ctx.setLineDash([]);
  }
  if (shape.fill_color) {
    ctx.fillStyle = shape.fill_color;
  }

  const [x1, y1] = shape.start_pos;
  const [x2, y2] = shape.end_pos;
  const minX = Math.min(x1, x2);
  const minY = Math.min(y1, y2);
  const w = Math.abs(x2 - x1);
  const h = Math.abs(y2 - y1);

  ctx.beginPath();
  switch (shape.shape_type) {
    case 'rectangle': {
      if (shape.fill_color) ctx.fillRect(minX, minY, w, h);
      ctx.strokeRect(minX, minY, w, h);
      break;
    }
    case 'oval': {
      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;
      const rx = Math.max(1, w / 2);
      const ry = Math.max(1, h / 2);
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      if (shape.fill_color) ctx.fill();
      ctx.stroke();
      break;
    }
    case 'line': {
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      break;
    }
    case 'path': {
      if (shape.svg_path) {
        ctx.save();
        ctx.translate(minX, minY);
        const p = new Path2D(shape.svg_path);
        if (shape.fill_color && shape.fill_color !== 'none') {
          ctx.fillStyle = shape.fill_color;
          ctx.fill(p);
        }
        if (shape.stroke_color && shape.stroke_color !== 'none') {
          ctx.strokeStyle = shape.stroke_color;
          ctx.lineWidth = shape.line_width || 1.0;
          ctx.stroke(p);
        }
        ctx.restore();
      }
      break;
    }
    default: {
      if (shape.fill_color) ctx.fillRect(minX, minY, w, h);
      ctx.strokeRect(minX, minY, w, h);
      break;
    }
  }

  if (isSelected) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 2]);
    ctx.strokeRect(minX - 3, minY - 3, w + 6, h + 6);
  }
  ctx.restore();
}

export function drawTextAnnotation(
  ctx: CanvasRenderingContext2D,
  txt: TextAnnotation,
  isSelected = false
): void {
  ctx.save();
  const fontBold = txt.bold ? 'bold ' : '';
  const fontItalic = txt.italic ? 'italic ' : '';
  const fontSize = txt.fontSize || 14;
  const fontFam = txt.fontFamily || 'Arial';
  ctx.font = `${fontItalic}${fontBold}${fontSize}px ${fontFam}, -apple-system, sans-serif`;
  ctx.fillStyle = txt.color || '#0f172a';
  ctx.textAlign = (txt.alignment as CanvasTextAlign) || 'left';
  ctx.textBaseline = 'top';

  const lines = txt.text.split('\n');
  let maxWidth = 0;
  const lineHeight = fontSize * 1.3;
  lines.forEach((line, i) => {
    const metrics = ctx.measureText(line);
    if (metrics.width > maxWidth) maxWidth = metrics.width;
    ctx.fillText(line, txt.pos[0], txt.pos[1] + i * lineHeight);
  });

  if (isSelected) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 2]);
    const totalH = lines.length * lineHeight;
    const offsetX = txt.alignment === 'center' ? -maxWidth / 2 : txt.alignment === 'right' ? -maxWidth : 0;
    ctx.strokeRect(txt.pos[0] + offsetX - 3, txt.pos[1] - 3, maxWidth + 6, totalH + 6);
  }
  ctx.restore();
}

export function renderShapesAndTexts(
  ctx: CanvasRenderingContext2D,
  shapes?: DrawingShape[],
  selectedShapeIds?: Set<number>,
  texts?: TextAnnotation[],
  selectedTextIds?: Set<number>
): void {
  if (shapes) {
    for (const shape of shapes) {
      const isSelected = selectedShapeIds ? selectedShapeIds.has(shape.id) : false;
      drawShape(ctx, shape, isSelected);
    }
  }
  if (texts) {
    for (const txt of texts) {
      const isSelected = selectedTextIds ? selectedTextIds.has(txt.id) : false;
      drawTextAnnotation(ctx, txt, isSelected);
    }
  }
}
