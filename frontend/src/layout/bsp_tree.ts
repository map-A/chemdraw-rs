/**
 * ChemDraw-RS BSP Tree Layout Algorithm
 * Aligned with GPUI layout engine (chem-bridge/chemdraw-gpui/src/layout).
 */

import type { Rect, LayoutNode, LayoutNodeLeaf, LayoutNodeBranch, SplitDirection, PaneId } from './types';

export interface ComputedPaneLayout {
  id: PaneId;
  viewId: string;
  bounds: Rect;
}

export function computeLayout(node: LayoutNode, bounds: Rect): ComputedPaneLayout[] {
  if (node.type === 'leaf') {
    return [{ id: node.id, viewId: node.viewId, bounds }];
  }

  const { direction, ratio, children } = node;
  const clampedRatio = Math.max(0.05, Math.min(0.95, ratio));

  if (direction === 'horizontal') {
    const leftWidth = Math.round(bounds.width * clampedRatio);
    const rightWidth = bounds.width - leftWidth;

    const leftBounds: Rect = {
      x: bounds.x,
      y: bounds.y,
      width: leftWidth,
      height: bounds.height,
    };

    const rightBounds: Rect = {
      x: bounds.x + leftWidth,
      y: bounds.y,
      width: rightWidth,
      height: bounds.height,
    };

    return [
      ...computeLayout(children[0], leftBounds),
      ...computeLayout(children[1], rightBounds),
    ];
  } else {
    const topHeight = Math.round(bounds.height * clampedRatio);
    const bottomHeight = bounds.height - topHeight;

    const topBounds: Rect = {
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: topHeight,
    };

    const bottomBounds: Rect = {
      x: bounds.x,
      y: bounds.y + topHeight,
      width: bounds.width,
      height: bottomHeight,
    };

    return [
      ...computeLayout(children[0], topBounds),
      ...computeLayout(children[1], bottomBounds),
    ];
  }
}

export function splitNode(
  root: LayoutNode,
  targetId: PaneId,
  newLeaf: LayoutNodeLeaf,
  direction: SplitDirection,
  insertAfter = true
): LayoutNode {
  if (root.type === 'leaf') {
    if (root.id === targetId) {
      const branch: LayoutNodeBranch = {
        type: 'branch',
        direction,
        ratio: 0.5,
        children: insertAfter ? [root, newLeaf] : [newLeaf, root],
      };
      return branch;
    }
    return root;
  }

  return {
    ...root,
    children: [
      splitNode(root.children[0], targetId, newLeaf, direction, insertAfter),
      splitNode(root.children[1], targetId, newLeaf, direction, insertAfter),
    ],
  };
}

export function removeNode(root: LayoutNode, targetId: PaneId): LayoutNode | null {
  if (root.type === 'leaf') {
    return root.id === targetId ? null : root;
  }

  const left = removeNode(root.children[0], targetId);
  const right = removeNode(root.children[1], targetId);

  if (!left && !right) return null;
  if (!left) return right;
  if (!right) return left;

  return {
    ...root,
    children: [left, right],
  };
}

export function findLeaf(root: LayoutNode, id: PaneId): LayoutNodeLeaf | null {
  if (root.type === 'leaf') {
    return root.id === id ? root : null;
  }
  return findLeaf(root.children[0], id) ?? findLeaf(root.children[1], id);
}
