import React from 'react';
import { useToolboxStore } from '../../store/toolboxStore';
import { useToolbarDrag } from '../../store/toolbarDragStore';
import { DockingHost } from './DockingHost';
import { ToolbarHost } from '../toolbars/ToolbarHost';
import { Move } from 'lucide-react';

export const WorkbenchHost: React.FC = () => {
  const toolbox = useToolboxStore();
  const dragSession = useToolbarDrag();

  const isDraggingTop = dragSession?.targetEdge === 'top';
  const isDraggingBottom = dragSession?.targetEdge === 'bottom';
  const isDraggingLeft = dragSession?.targetEdge === 'left';
  const isDraggingRight = dragSession?.targetEdge === 'right';

  const hasTopDock =
    Object.values(toolbox.toolbars).some(t => t.visible && t.dock === 'top') || isDraggingTop;
  const hasBottomDock =
    Object.values(toolbox.toolbars).some(t => t.visible && t.dock === 'bottom') || isDraggingBottom;
  const hasLeftDock =
    Object.values(toolbox.toolbars).some(t => t.visible && t.dock === 'left') || isDraggingLeft;
  const hasRightDock =
    Object.values(toolbox.toolbars).some(t => t.visible && t.dock === 'right') || isDraggingRight;

  return (
    <div
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-50 select-none"
    >
      {/* 1. Top Dock Zone: Windows 8 Compact Tile Shelf Flow */}
      {hasTopDock && (
        <div
          id="dock-shelf-top"
          className={`shrink-0 bg-slate-100/90 border-b border-slate-200/90 z-20 flex flex-row flex-wrap items-center gap-1.5 p-1.5 shadow-2xs max-h-48 overflow-y-auto transition-colors ${
            isDraggingTop ? 'bg-sky-50/60 ring-2 ring-inset ring-sky-300' : ''
          }`}
        >
          <ToolbarHost dock="top" />

          {/* WYSIWYG Ghost Tile Slot */}
          {isDraggingTop && dragSession && (
            <div
              style={{
                width: `${Math.max(dragSession.width, 110)}px`,
                height: `${Math.min(Math.max(dragSession.height, 36), 64)}px`,
              }}
              className="shrink-0 rounded-lg border-2 border-dashed border-sky-500 bg-sky-100/70 shadow-xs flex items-center justify-center px-2 py-1 gap-1 text-sky-700 text-xs font-semibold animate-pulse"
            >
              <Move className="w-3.5 h-3.5 text-sky-600 animate-spin" />
              <span className="truncate">{dragSession.title}</span>
              <span className="text-[10px] text-sky-600 bg-white/80 px-1 py-0.5 rounded border border-sky-300 font-normal">
                停靠此处
              </span>
            </div>
          )}
        </div>
      )}

      {/* 2. Middle Row: Left Tile Shelf + Central DockingHost + Right Tile Shelf */}
      <div className="flex-1 flex w-full h-full overflow-hidden relative">
        {/* Left Dock Zone: Windows 8 Vertical Compact Tile Column Flow */}
        {hasLeftDock && (
          <div
            id="dock-shelf-left"
            className={`shrink-0 bg-slate-100/90 border-r border-slate-200/90 z-20 flex flex-col flex-wrap items-start content-start gap-1.5 p-1.5 shadow-2xs max-w-sm overflow-y-auto transition-colors ${
              isDraggingLeft ? 'bg-sky-50/60 ring-2 ring-inset ring-sky-300' : ''
            }`}
          >
            <ToolbarHost dock="left" />

            {/* WYSIWYG Ghost Tile Slot */}
            {isDraggingLeft && dragSession && (
              <div
                style={{
                  width: `${Math.min(Math.max(dragSession.width, 78), 120)}px`,
                  height: `${Math.min(Math.max(dragSession.height, 60), 200)}px`,
                }}
                className="shrink-0 rounded-lg border-2 border-dashed border-sky-500 bg-sky-100/70 shadow-xs flex flex-col items-center justify-center p-1.5 gap-1 text-sky-700 text-xs font-semibold animate-pulse text-center"
              >
                <Move className="w-3.5 h-3.5 text-sky-600 animate-spin" />
                <span className="truncate max-w-[80px] text-[11px]">{dragSession.title}</span>
                <span className="text-[9px] text-sky-600 bg-white/80 px-1 py-0.5 rounded border border-sky-300 font-normal">
                  停靠此处
                </span>
              </div>
            )}
          </div>
        )}

        {/* Central Editor & Dockview */}
        <div className="flex-1 w-full h-full overflow-hidden relative bg-slate-50">
          <DockingHost />
        </div>

        {/* Right Dock Zone: Windows 8 Vertical Compact Tile Column Flow */}
        {hasRightDock && (
          <div
            id="dock-shelf-right"
            className={`shrink-0 bg-slate-100/90 border-l border-slate-200/90 z-20 flex flex-col flex-wrap items-start content-start gap-1.5 p-1.5 shadow-2xs max-w-sm overflow-y-auto transition-colors ${
              isDraggingRight ? 'bg-sky-50/60 ring-2 ring-inset ring-sky-300' : ''
            }`}
          >
            <ToolbarHost dock="right" />

            {/* WYSIWYG Ghost Tile Slot */}
            {isDraggingRight && dragSession && (
              <div
                style={{
                  width: `${Math.min(Math.max(dragSession.width, 78), 120)}px`,
                  height: `${Math.min(Math.max(dragSession.height, 60), 200)}px`,
                }}
                className="shrink-0 rounded-lg border-2 border-dashed border-sky-500 bg-sky-100/70 shadow-xs flex flex-col items-center justify-center p-1.5 gap-1 text-sky-700 text-xs font-semibold animate-pulse text-center"
              >
                <Move className="w-3.5 h-3.5 text-sky-600 animate-spin" />
                <span className="truncate max-w-[80px] text-[11px]">{dragSession.title}</span>
                <span className="text-[9px] text-sky-600 bg-white/80 px-1 py-0.5 rounded border border-sky-300 font-normal">
                  停靠此处
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Bottom Dock Zone: Windows 8 Compact Tile Shelf Flow */}
      {hasBottomDock && (
        <div
          id="dock-shelf-bottom"
          className={`shrink-0 bg-slate-100/90 border-t border-slate-200/90 z-20 flex flex-row flex-wrap items-center gap-1.5 p-1.5 shadow-2xs max-h-48 overflow-y-auto transition-colors ${
            isDraggingBottom ? 'bg-sky-50/60 ring-2 ring-inset ring-sky-300' : ''
          }`}
        >
          <ToolbarHost dock="bottom" />

          {/* WYSIWYG Ghost Tile Slot */}
          {isDraggingBottom && dragSession && (
            <div
              style={{
                width: `${Math.max(dragSession.width, 110)}px`,
                height: `${Math.min(Math.max(dragSession.height, 36), 64)}px`,
              }}
              className="shrink-0 rounded-lg border-2 border-dashed border-sky-500 bg-sky-100/70 shadow-xs flex items-center justify-center px-2 py-1 gap-1 text-sky-700 text-xs font-semibold animate-pulse"
            >
              <Move className="w-3.5 h-3.5 text-sky-600 animate-spin" />
              <span className="truncate">{dragSession.title}</span>
              <span className="text-[10px] text-sky-600 bg-white/80 px-1 py-0.5 rounded border border-sky-300 font-normal">
                停靠此处
              </span>
            </div>
          )}
        </div>
      )}

      {/* 4. Floating Overlay Layer (for all floating toolbars and floating dialogs) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        <div className="pointer-events-auto">
          <ToolbarHost dock="floating" />
        </div>
      </div>

      {/* 5. Live Cursor-Following Tile Drag Preview */}
      {dragSession && (
        <div
          style={{
            transform: `translate3d(${dragSession.x}px, ${dragSession.y}px, 0)`,
            width: `${dragSession.width}px`,
          }}
          className="pointer-events-none absolute top-0 left-0 z-50 rounded-lg border-2 border-sky-500 bg-white/95 shadow-2xl backdrop-blur-md p-1 select-none transition-shadow"
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-sky-50/90 px-2 py-1 rounded border border-sky-200">
            <Move className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span className="truncate">{dragSession.title}</span>
            {dragSession.targetEdge ? (
              <span className="ml-auto text-[10px] text-sky-700 bg-sky-200/80 px-1.5 py-0.5 rounded font-mono uppercase font-bold shrink-0">
                {dragSession.targetEdge === 'top' && '顶部停靠'}
                {dragSession.targetEdge === 'bottom' && '底部停靠'}
                {dragSession.targetEdge === 'left' && '左侧停靠'}
                {dragSession.targetEdge === 'right' && '右侧停靠'}
              </span>
            ) : (
              <span className="ml-auto text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono shrink-0">
                自由浮动
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
