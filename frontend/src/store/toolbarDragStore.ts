import { useState, useEffect } from 'react';
import type { DockPosition } from './toolboxStore';
import { toolboxStore } from './toolboxStore';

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
    initialBoxTop: number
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

      const curX = e.clientX - rRect.left - this.currentSession.offsetX;
      const curY = e.clientY - rRect.top - this.currentSession.offsetY;

      // Snapping edge detection relative to workbench-root
      const mouseRelX = e.clientX - rRect.left;
      const mouseRelY = e.clientY - rRect.top;

      let edge: DockPosition | null = null;
      const SNAP_THRESHOLD_HORIZ = 70;
      const SNAP_THRESHOLD_VERT = 80;

      const distTop = mouseRelY;
      const distBottom = rRect.height - mouseRelY;
      const distLeft = mouseRelX;
      const distRight = rRect.width - mouseRelX;

      // Check if mouse is hovering over existing shelf areas
      const topShelf = document.getElementById('dock-shelf-top');
      const bottomShelf = document.getElementById('dock-shelf-bottom');
      const leftShelf = document.getElementById('dock-shelf-left');
      const rightShelf = document.getElementById('dock-shelf-right');

      const isInside = (elem: HTMLElement | null) => {
        if (!elem) return false;
        const rect = elem.getBoundingClientRect();
        return (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        );
      };

      if (
        isInside(topShelf) ||
        (distTop >= 0 && distTop < SNAP_THRESHOLD_HORIZ && mouseRelX >= 0 && mouseRelX <= rRect.width)
      ) {
        edge = 'top';
      } else if (
        isInside(bottomShelf) ||
        (distBottom >= 0 && distBottom < SNAP_THRESHOLD_HORIZ && mouseRelX >= 0 && mouseRelX <= rRect.width)
      ) {
        edge = 'bottom';
      } else if (
        isInside(leftShelf) ||
        (distLeft >= 0 && distLeft < SNAP_THRESHOLD_VERT && mouseRelY >= 0 && mouseRelY <= rRect.height)
      ) {
        edge = 'left';
      } else if (
        isInside(rightShelf) ||
        (distRight >= 0 && distRight < SNAP_THRESHOLD_VERT && mouseRelY >= 0 && mouseRelY <= rRect.height)
      ) {
        edge = 'right';
      } else {
        edge = null;
      }

      this.currentSession = {
        ...this.currentSession,
        x: curX,
        y: curY,
        targetEdge: edge,
      };
      this.notify();
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      if (this.currentSession) {
        const { toolbarId, targetEdge, x, y, width, height } = this.currentSession;
        const rElem = document.getElementById('workbench-root');
        const rWidth = rElem ? rElem.offsetWidth : window.innerWidth;
        const rHeight = rElem ? rElem.offsetHeight : window.innerHeight;

        if (targetEdge) {
          toolboxStore.setToolbarDock(toolbarId, targetEdge);
        } else {
          const clampedX = Math.max(10, Math.min(x, rWidth - Math.min(width, 160) - 10));
          const clampedY = Math.max(10, Math.min(y, rHeight - Math.min(height, 80) - 10));
          toolboxStore.setToolbarDock(toolbarId, 'floating');
          toolboxStore.setToolbarPos(toolbarId, { x: clampedX, y: clampedY });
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
