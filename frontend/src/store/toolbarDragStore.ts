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
  // Absolute position in window coordinate space
  x: number;
  y: number;
  // Retained for backward-compat interface stability, always null for pure free floating
  targetEdge: DockPosition | null;
  initialDock: DockPosition;
  snapGuide: null;
}

class ToolbarDragManager {
  public currentSession: DragSession | null = null;
  private listeners = new Set<() => void>();

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  public startDrag(
    toolbarId: string,
    title: string,
    width: number,
    height: number,
    mouseClientX: number,
    mouseClientY: number,
    currentBoxLeft: number,
    currentBoxTop: number,
    currentDock: DockPosition
  ) {
    const offsetX = Math.max(0, mouseClientX - currentBoxLeft);
    const offsetY = Math.max(0, mouseClientY - currentBoxTop);

    this.currentSession = {
      toolbarId,
      title,
      width,
      height,
      offsetX,
      offsetY,
      x: currentBoxLeft,
      y: currentBoxTop,
      targetEdge: null,
      initialDock: currentDock,
      snapGuide: null,
    };
    this.notify();

    const handleMouseMove = (e: MouseEvent) => {
      if (!this.currentSession) return;

      const curX = e.clientX - this.currentSession.offsetX;
      const curY = e.clientY - this.currentSession.offsetY;

      // Keep toolbar safely visible within viewport (top >= 36 to prevent hiding behind OS/TitleBar)
      const maxX = Math.max(10, window.innerWidth - this.currentSession.width - 10);
      const maxY = Math.max(38, window.innerHeight - this.currentSession.height - 10);
      const clampedX = Math.max(0, Math.min(maxX, curX));
      const clampedY = Math.max(38, Math.min(maxY, curY));

      this.currentSession = {
        ...this.currentSession,
        x: clampedX,
        y: clampedY,
        targetEdge: null,
        snapGuide: null,
      };
      this.notify();
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      if (this.currentSession) {
        const { toolbarId, x, y } = this.currentSession;
        // Free-floating placement with immediate state persistence and top-stack focus
        toolboxStore.setToolbarDock(toolbarId, 'floating');
        toolboxStore.setToolbarPos(toolbarId, { x: Math.round(x), y: Math.round(y) });
        toolboxStore.bringToFront(toolbarId);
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
