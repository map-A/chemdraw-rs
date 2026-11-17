/**
 * ChemDraw-RS Docking Drag & Drop Calculations
 * Aligned with GPUI layout engine (chem-bridge/chemdraw-gpui/src/layout/drag_drop.rs).
 */

import type { Rect, DockPosition } from './types';

export function calculateDropPosition(targetBounds: Rect, pointerX: number, pointerY: number): DockPosition {
  const relX = (pointerX - targetBounds.x) / targetBounds.width;
  const relY = (pointerY - targetBounds.y) / targetBounds.height;

  // Center 50% zone
  if (relX >= 0.25 && relX <= 0.75 && relY >= 0.25 && relY <= 0.75) {
    return 'center';
  }

  // Edges: calculate distance to each border
  const distLeft = relX;
  const distRight = 1 - relX;
  const distTop = relY;
  const distBottom = 1 - relY;

  const minDist = Math.min(distLeft, distRight, distTop, distBottom);

  if (minDist === distLeft) return 'left';
  if (minDist === distRight) return 'right';
  if (minDist === distTop) return 'top';
  return 'bottom';
}

export function computeDropIndicatorBounds(targetBounds: Rect, position: DockPosition): Rect {
  switch (position) {
    case 'left':
      return {
        x: targetBounds.x,
        y: targetBounds.y,
        width: Math.round(targetBounds.width * 0.5),
        height: targetBounds.height,
      };
    case 'right': {
      const halfWidth = Math.round(targetBounds.width * 0.5);
      return {
        x: targetBounds.x + halfWidth,
        y: targetBounds.y,
        width: halfWidth,
        height: targetBounds.height,
      };
    }
    case 'top':
      return {
        x: targetBounds.x,
        y: targetBounds.y,
        width: targetBounds.width,
        height: Math.round(targetBounds.height * 0.5),
      };
    case 'bottom': {
      const halfHeight = Math.round(targetBounds.height * 0.5);
      return {
        x: targetBounds.x,
        y: targetBounds.y + halfHeight,
        width: targetBounds.width,
        height: halfHeight,
      };
    }
    case 'center':
    default:
      return { ...targetBounds };
  }
}
