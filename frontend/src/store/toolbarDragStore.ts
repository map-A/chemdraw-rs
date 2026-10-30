import { t } from '../i18n';
import { useState, useEffect } from 'react';
import type { DockPosition } from './toolboxStore';
import { toolboxStore } from './toolboxStore';

export interface SnapGuide {
  type: 'stack-v' | 'stack-h' | 'align-x' | 'align-y';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  // If previewing a dock insertion slot, provide the exact target rectangle
  previewSlot?: { x: number; y: number; width: number; height: number };
}

export interface DragSession {
  toolbarId: string;
  title: string;
  width: number;
  height: number;
  // Mouse offset within the toolbar header/box when mousedown occurred
  offsetX: number;
  offsetY: number;
  // Absolute position in workbench-root coordinate space
  x: number;
  y: number;
  // Current docking target edge ('top' | 'bottom' | 'left' | 'right' | null for floating)
  targetEdge: DockPosition | null;
  initialDock: DockPosition;
  snapGuide: SnapGuide | null;
}

interface ShelfSlotResult {
  insertIndex: number;
  relativeToId?: { before?: string; after?: string };
  previewSlot: { x: number; y: number; width: number; height: number };
}

/**
 * Calculates exact insertion index and WYSIWYG preview slot rectangle
 * for flex-wrap / grid dock shelves (both horizontal top/bottom and vertical left/right).
 */
function calculateShelfInsertion(
  shelfElem: HTMLElement,
  rootElem: HTMLElement,
  otherItems: HTMLElement[],
  edge: DockPosition,
  clientX: number,
  clientY: number,
  dragWidth: number,
  dragHeight: number
): ShelfSlotResult {
  const sRect = shelfElem.getBoundingClientRect();
  const rRect = rootElem.getBoundingClientRect();

  const isVertical = edge === 'left' || edge === 'right';
  const defaultSlotW = isVertical
    ? Math.min(dragWidth, Math.max(36, sRect.width - 12))
    : Math.max(dragWidth, 110);
  const defaultSlotH = isVertical
    ? Math.min(dragHeight, 240)
    : Math.min(Math.max(dragHeight, 36), 64);

  if (otherItems.length === 0) {
    return {
      insertIndex: 0,
      previewSlot: {
        x: sRect.left - rRect.left + 6,
        y: sRect.top - rRect.top + 6,
        width: defaultSlotW,
        height: defaultSlotH,
      },
    };
  }

  // 1. Gather bounding boxes with original DOM order
  const itemBoxes = otherItems.map((el, originalIndex) => {
    const r = el.getBoundingClientRect();
    const w = r.width;
    const h = r.height;
    return {
      index: originalIndex,
      left: r.left,
      right: r.right,
      top: r.top,
      bottom: r.bottom,
      width: w,
      height: h,
      centerX: r.left + w / 2,
      centerY: r.top + h / 2,
    };
  });

  // 2. Group into visual rows based on vertical overlap
  const sorted = [...itemBoxes].sort((a, b) => {
    if (Math.abs(a.top - b.top) > 12) return a.top - b.top;
    return a.left - b.left;
  });

  const rows: (typeof itemBoxes)[] = [];
  for (const box of sorted) {
    let placed = false;
    for (const row of rows) {
      const rowTop = Math.min(...row.map(b => b.top));
      const rowBottom = Math.max(...row.map(b => b.bottom));
      if (Math.max(box.top, rowTop) < Math.min(box.bottom, rowBottom)) {
        row.push(box);
        placed = true;
        break;
      }
    }
    if (!placed) {
      rows.push([box]);
    }
  }

  // Sort each row left-to-right
  rows.forEach(r => r.sort((a, b) => a.left - b.left));

  const rowBounds = rows.map(r => ({
    top: Math.min(...r.map(b => b.top)),
    bottom: Math.max(...r.map(b => b.bottom)),
    items: r,
  }));

  let insertIndex = otherItems.length;

  // Case A: Cursor is strictly above all rows
  if (clientY < rowBounds[0].top) {
    for (const item of rowBounds[0].items) {
      if (clientX <= item.centerX) {
        insertIndex = item.index;
        break;
      }
    }
    if (insertIndex > rowBounds[0].items[rowBounds[0].items.length - 1].index) {
      insertIndex = rowBounds[0].items[0].index;
    }
  }
  // Case B: Cursor is strictly below all rows
  else if (clientY > rowBounds[rowBounds.length - 1].bottom) {
    insertIndex = otherItems.length;
  }
  // Case C: Cursor falls within or between rows
  else {
    let targetRow = rowBounds[0];
    let minRowDist = Infinity;
    for (const rb of rowBounds) {
      if (clientY >= rb.top && clientY <= rb.bottom) {
        targetRow = rb;
        break;
      }
      const dist = Math.min(Math.abs(clientY - rb.top), Math.abs(clientY - rb.bottom));
      if (dist < minRowDist) {
        minRowDist = dist;
        targetRow = rb;
      }
    }

    let foundInRow = false;
    for (const item of targetRow.items) {
      if (clientX < item.centerX) {
        insertIndex = item.index;
        foundInRow = true;
        break;
      }
    }

    if (!foundInRow) {
      // Placed after the last item of this target row
      insertIndex = targetRow.items[targetRow.items.length - 1].index + 1;
    }
  }

  // Clamp insertIndex to valid range [0, otherItems.length]
  insertIndex = Math.max(0, Math.min(insertIndex, otherItems.length));

  // Compute exact preview slot coordinates
  let slotX = sRect.left - rRect.left + 6;
  let slotY = sRect.top - rRect.top + 6;

  if (insertIndex < otherItems.length) {
    // Inserting before otherItems[insertIndex]: take its slot
    const targetBox = itemBoxes[insertIndex];
    slotX = targetBox.left - rRect.left;
    slotY = targetBox.top - rRect.top;
  } else {
    // Inserting at the very end of all items
    const lastBox = itemBoxes[itemBoxes.length - 1];
    const canFitRight = lastBox.right + 6 + defaultSlotW <= sRect.right - 6;
    if (canFitRight) {
      slotX = lastBox.right - rRect.left + 6;
      slotY = lastBox.top - rRect.top;
    } else {
      // Wraps to next row below
      slotX = sRect.left - rRect.left + 6;
      const maxBottom = Math.max(...itemBoxes.map(b => b.bottom));
      slotY = maxBottom - rRect.top + 6;
    }
  }

  let relativeToId: { before?: string; after?: string } | undefined = undefined;
  if (insertIndex < otherItems.length) {
    const beforeId = otherItems[insertIndex].getAttribute('data-toolbar-id');
    if (beforeId) relativeToId = { before: beforeId };
  } else if (otherItems.length > 0) {
    const afterId = otherItems[otherItems.length - 1].getAttribute('data-toolbar-id');
    if (afterId) relativeToId = { after: afterId };
  }

  return {
    insertIndex,
    relativeToId,
    previewSlot: {
      x: slotX,
      y: slotY,
      width: defaultSlotW,
      height: defaultSlotH,
    },
  };
}

class ToolbarDragManager {
  private listeners = new Set<() => void>();
  public currentSession: DragSession | null = null;

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  public startDrag(
    toolbarId: string,
    title: string,
    width: number,
    height: number,
    clientX: number,
    clientY: number,
    initialBoxLeft: number,
    initialBoxTop: number,
    initialDock: DockPosition = 'floating'
  ) {
    const rootElem = document.getElementById('workbench-root');
    const rootRect = rootElem
      ? rootElem.getBoundingClientRect()
      : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

    const offsetX = clientX - initialBoxLeft;
    const offsetY = clientY - initialBoxTop;
    const startX = initialBoxLeft - rootRect.left;
    const startY = initialBoxTop - rootRect.top;

    this.currentSession = {
      toolbarId,
      title,
      width,
      height,
      offsetX,
      offsetY,
      x: startX,
      y: startY,
      targetEdge: null,
      initialDock,
      snapGuide: null,
    };
    this.notify();

    const handleMouseMove = (e: MouseEvent) => {
      if (!this.currentSession) return;
      const rElem = document.getElementById('workbench-root');
      const rRect = rElem
        ? rElem.getBoundingClientRect()
        : {
            left: 0,
            top: 0,
            right: window.innerWidth,
            bottom: window.innerHeight,
            width: window.innerWidth,
            height: window.innerHeight,
          };

      // Accurate coordinate relative to workbench-root
      const curX = e.clientX - rRect.left - this.currentSession.offsetX;
      const curY = e.clientY - rRect.top - this.currentSession.offsetY;

      // Mouse position relative to workbench-root
      const mouseRelX = e.clientX - rRect.left;
      const mouseRelY = e.clientY - rRect.top;

      let edge: DockPosition | null = null;
      // Viewport-relative dynamic edge snap threshold (3.5% of workbench width, clamped between 28px and 64px)
      // Completely resolution-independent across laptops, 2K/4K high-DPI monitors
      const EDGE_SNAP = Math.max(28, Math.min(Math.round(rRect.width * 0.035), 64));

      const distTop = mouseRelY;
      const distBottom = rRect.height - mouseRelY;
      const distLeft = mouseRelX;
      const distRight = rRect.width - mouseRelX;

      // Snapping is only active if mouse is at the very edges of the workbench window
      if (distTop >= 0 && distTop < EDGE_SNAP && mouseRelX >= 0 && mouseRelX <= rRect.width) {
        edge = 'top';
      } else if (distBottom >= 0 && distBottom < EDGE_SNAP && mouseRelX >= 0 && mouseRelX <= rRect.width) {
        edge = 'bottom';
      } else if (distLeft >= 0 && distLeft < EDGE_SNAP && mouseRelY >= 0 && mouseRelY <= rRect.height) {
        edge = 'left';
      } else if (distRight >= 0 && distRight < EDGE_SNAP && mouseRelY >= 0 && mouseRelY <= rRect.height) {
        edge = 'right';
      } else {
        // If mouse is explicitly hovering over an existing dock shelf area
        const topShelf = document.getElementById('dock-shelf-top');
        const bottomShelf = document.getElementById('dock-shelf-bottom');
        const leftShelf = document.getElementById('dock-shelf-left');
        const rightShelf = document.getElementById('dock-shelf-right');

        const isHovering = (elem: HTMLElement | null) => {
          if (!elem) return false;
          const rect = elem.getBoundingClientRect();
          return (
            e.clientX >= rect.left + 4 &&
            e.clientX <= rect.right - 4 &&
            e.clientY >= rect.top + 4 &&
            e.clientY <= rect.bottom - 4
          );
        };

        if (isHovering(topShelf)) {
          edge = 'top';
        } else if (isHovering(bottomShelf)) {
          edge = 'bottom';
        } else if (isHovering(leftShelf)) {
          edge = 'left';
        } else if (isHovering(rightShelf)) {
          edge = 'right';
        } else {
          edge = null;
        }
      }

      let finalMoveX = curX;
      let finalMoveY = curY;
      let guide: SnapGuide | null = null;

      // When dragging over a shelf, calculate exact preview position based on insertion index
      if (edge) {
        const shelfElem = document.getElementById(`dock-shelf-${edge}`);
        const rElem = document.getElementById('workbench-root');
        if (rElem) {
          if (shelfElem) {
            const items = Array.from(shelfElem.querySelectorAll('[data-toolbar-id]')) as HTMLElement[];
            const otherItems = items.filter(el => el.getAttribute('data-toolbar-id') !== toolbarId);
            
            const result = calculateShelfInsertion(
              shelfElem,
              rElem,
              otherItems,
              edge,
              e.clientX,
              e.clientY,
              width,
              height
            );

            guide = {
              type: edge === 'left' || edge === 'right' ? 'stack-v' : 'stack-h',
              x1: result.previewSlot.x,
              y1: result.previewSlot.y,
              x2: result.previewSlot.x + result.previewSlot.width,
              y2: result.previewSlot.y + result.previewSlot.height,
              label: t('workbench.dock_here', 'Dock Here'),
              previewSlot: result.previewSlot,
            };
          } else {
            // Shelf is currently empty (not yet mounted) - show initial docking slot at edge
            const rRect = rElem.getBoundingClientRect();
            const isVert = edge === 'left' || edge === 'right';
            const slotW = isVert ? Math.min(width, 84) : Math.max(width, 110);
            const slotH = isVert ? Math.min(height, 240) : Math.min(Math.max(height, 36), 64);
            const slotX = edge === 'right' ? rRect.width - slotW - 6 : 6;
            const slotY = edge === 'bottom' ? rRect.height - slotH - 6 : 6;

            guide = {
              type: isVert ? 'stack-v' : 'stack-h',
              x1: slotX,
              y1: slotY,
              x2: slotX + slotW,
              y2: slotY + slotH,
              label: t('workbench.dock_here', 'Dock Here'),
              previewSlot: { x: slotX, y: slotY, width: slotW, height: slotH },
            };
          }
        }
      }

      // If not snapping to a dock edge shelf, check magnetic stacking with other floating toolbars
      if (!edge) {
        const otherFloating = Object.values(toolboxStore.toolbars).filter(
          tb => tb.visible && tb.dock === 'floating' && tb.id !== toolbarId
        );

        const STACK_THRESHOLD = 16; // magnetic snap pull distance
        const GAP = 2; // subtle separation gap for clean stacked look

        let minStackDist = STACK_THRESHOLD + 1;

        for (const other of otherFloating) {
          const otherElem = document.querySelector(`[data-toolbar-id="${other.id}"]`) as HTMLElement;
          if (!otherElem) continue;

          const oRect = otherElem.getBoundingClientRect();
          const ox = oRect.left - rRect.left;
          const oy = oRect.top - rRect.top;
          const ow = oRect.width;
          const oh = oRect.height;

          const w = this.currentSession.width;
          const h = this.currentSession.height;

          // 1. Stack Below: top of dragged toolbar snaps to bottom of other
          const distBelow = Math.abs(curY - (oy + oh + GAP));
          const horizOverlap = curX + w > ox - 12 && curX < ox + ow + 12;
          if (distBelow <= STACK_THRESHOLD && horizOverlap && distBelow < minStackDist) {
            minStackDist = distBelow;
            finalMoveY = oy + oh + GAP;
            if (Math.abs(curX - ox) <= STACK_THRESHOLD) {
              finalMoveX = ox;
            } else if (Math.abs(curX + w - (ox + ow)) <= STACK_THRESHOLD) {
              finalMoveX = ox + ow - w;
            }
            guide = {
              type: 'stack-v',
              x1: Math.min(ox, finalMoveX),
              y1: oy + oh + GAP / 2,
              x2: Math.max(ox + ow, finalMoveX + w),
              y2: oy + oh + GAP / 2,
              label: t('snap.stack_below', 'Stack Below: {title}', { title: other.title }),
            };
          }

          // 2. Stack Above: bottom of dragged toolbar snaps to top of other
          const distAbove = Math.abs(curY + h + GAP - oy);
          if (distAbove <= STACK_THRESHOLD && horizOverlap && distAbove < minStackDist) {
            minStackDist = distAbove;
            finalMoveY = oy - h - GAP;
            if (Math.abs(curX - ox) <= STACK_THRESHOLD) {
              finalMoveX = ox;
            } else if (Math.abs(curX + w - (ox + ow)) <= STACK_THRESHOLD) {
              finalMoveX = ox + ow - w;
            }
            guide = {
              type: 'stack-v',
              x1: Math.min(ox, finalMoveX),
              y1: oy - GAP / 2,
              x2: Math.max(ox + ow, finalMoveX + w),
              y2: oy - GAP / 2,
              label: t('snap.stack_above', 'Stack Above: {title}', { title: other.title }),
            };
          }

          // 3. Stack to Right: left of dragged toolbar snaps to right of other
          const distRight = Math.abs(curX - (ox + ow + GAP));
          const vertOverlap = curY + h > oy - 12 && curY < oy + oh + 12;
          if (distRight <= STACK_THRESHOLD && vertOverlap && distRight < minStackDist) {
            minStackDist = distRight;
            finalMoveX = ox + ow + GAP;
            if (Math.abs(curY - oy) <= STACK_THRESHOLD) {
              finalMoveY = oy;
            }
            guide = {
              type: 'stack-h',
              x1: ox + ow + GAP / 2,
              y1: Math.min(oy, finalMoveY),
              x2: ox + ow + GAP / 2,
              y2: Math.max(oy + oh, finalMoveY + h),
              label: t('snap.align_right', 'Align Right: {title}', { title: other.title }),
            };
          }

          // 4. Stack to Left: right of dragged toolbar snaps to left of other
          const distLeft = Math.abs(curX + w + GAP - ox);
          if (distLeft <= STACK_THRESHOLD && vertOverlap && distLeft < minStackDist) {
            minStackDist = distLeft;
            finalMoveX = ox - w - GAP;
            if (Math.abs(curY - oy) <= STACK_THRESHOLD) {
              finalMoveY = oy;
            }
            guide = {
              type: 'stack-h',
              x1: ox - GAP / 2,
              y1: Math.min(oy, finalMoveY),
              x2: ox - GAP / 2,
              y2: Math.max(oy + oh, finalMoveY + h),
              label: t('snap.align_left', 'Align Left: {title}', { title: other.title }),
            };
          }

          // 5. Edge Alignment (if not adjacent stacking)
          if (!guide) {
            if (Math.abs(curX - ox) <= 8) {
              finalMoveX = ox;
              guide = {
                type: 'align-x',
                x1: ox,
                y1: Math.min(oy, curY),
                x2: ox,
                y2: Math.max(oy + oh, curY + h),
                label: t('snap.align_left_edge', 'Align Left Edge: {title}', { title: other.title }),
              };
            }
            if (Math.abs(curY - oy) <= 8) {
              finalMoveY = oy;
              guide = {
                type: 'align-y',
                x1: Math.min(ox, curX),
                y1: oy,
                x2: Math.max(ox + ow, curX + w),
                y2: oy,
                label: t('snap.align_top_edge', 'Align Top Edge: {title}', { title: other.title }),
              };
            }
          }
        }
      }

      this.currentSession = {
        ...this.currentSession,
        x: finalMoveX,
        y: finalMoveY,
        targetEdge: edge,
        snapGuide: guide,
      };
      this.notify();
    };

    const handleMouseUp = (e: MouseEvent) => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      if (this.currentSession) {
        const { toolbarId, targetEdge, width, height, x, y } = this.currentSession;
        const rElem = document.getElementById('workbench-root');
        const rWidth = rElem ? rElem.offsetWidth : window.innerWidth;
        const rHeight = rElem ? rElem.offsetHeight : window.innerHeight;

        if (targetEdge) {
          // Calculate insertion index relative to existing items in target shelf using unified 2D algorithm
          let targetIndex: number | undefined = undefined;
          let relativeToId: { before?: string; after?: string } | undefined = undefined;
          const shelfElem = document.getElementById(`dock-shelf-${targetEdge}`);
          if (shelfElem && rElem) {
            const items = Array.from(shelfElem.querySelectorAll('[data-toolbar-id]')) as HTMLElement[];
            const otherItems = items.filter(el => el.getAttribute('data-toolbar-id') !== toolbarId);
            const result = calculateShelfInsertion(
              shelfElem,
              rElem,
              otherItems,
              targetEdge,
              e.clientX,
              e.clientY,
              width,
              height
            );
            targetIndex = result.insertIndex;
            relativeToId = result.relativeToId;
          }
          toolboxStore.setToolbarDock(toolbarId, targetEdge, targetIndex, relativeToId);
        } else {
          // Exact WYSIWYG placement: precisely the snapped/placed x and y the user saw on screen!
          const clampedX = Math.max(10, Math.min(x, rWidth - width - 10));
          const clampedY = Math.max(10, Math.min(y, rHeight - height - 10));
          toolboxStore.setToolbarDock(toolbarId, 'floating');
          toolboxStore.setToolbarPos(toolbarId, { x: Math.round(clampedX), y: Math.round(clampedY) });
          // Ensure it is on top of the floating stack
          toolboxStore.bringToFront(toolbarId);
        }
      }

      this.currentSession = null;
      this.notify();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }
}

export const toolbarDragManager = new ToolbarDragManager();

export function useToolbarDrag() {
  const [session, setSession] = useState<DragSession | null>(toolbarDragManager.currentSession);

  useEffect(() => {
    return toolbarDragManager.subscribe(() => {
      setSession(toolbarDragManager.currentSession);
    });
  }, []);

  return session;
}
