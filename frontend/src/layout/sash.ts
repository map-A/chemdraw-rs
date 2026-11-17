/**
 * ChemDraw-RS Sash (Splitter Handle) Geometry & Drag Math
 * Aligned with GPUI layout engine (chem-bridge/chemdraw-gpui/src/layout).
 */

import type { Rect, SplitDirection } from './types';

export interface SashDragEvent {
  direction: SplitDirection;
  startPos: number;
  currentPos: number;
  containerSize: number;
  minRatio?: number;
  maxRatio?: number;
}

export function computeSashRatio(event: SashDragEvent): number {
  const { currentPos, containerSize, minRatio = 0.1, maxRatio = 0.9 } = event;
  if (containerSize <= 0) return 0.5;

  const rawRatio = currentPos / containerSize;
  return Math.max(minRatio, Math.min(maxRatio, rawRatio));
}

export function computeSashBounds(bounds: Rect, direction: SplitDirection, ratio: number, sashThickness = 4): Rect {
  if (direction === 'horizontal') {
    const sashX = bounds.x + Math.round(bounds.width * ratio) - Math.round(sashThickness / 2);
    return {
      x: sashX,
      y: bounds.y,
      width: sashThickness,
      height: bounds.height,
    };
  } else {
    const sashY = bounds.y + Math.round(bounds.height * ratio) - Math.round(sashThickness / 2);
    return {
      x: bounds.x,
      y: sashY,
      width: bounds.width,
      height: sashThickness,
    };
  }
}
