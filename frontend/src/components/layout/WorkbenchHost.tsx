import React from 'react';
import { useTranslation } from '../../i18n';
import { useToolboxStore } from '../../store/toolboxStore';
import { useToolbarDrag } from '../../store/toolbarDragStore';
import { DockingHost } from './DockingHost';
import { ToolbarHost } from '../toolbars/ToolbarHost';
import { Move } from 'lucide-react';

export const WorkbenchHost: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const dragSession = useToolbarDrag();

  const isDraggingTop = dragSession?.targetEdge === 'top';
  const isDraggingBottom = dragSession?.targetEdge === 'bottom';
  const isDraggingLeft = dragSession?.targetEdge === 'left';
  const isDraggingRight = dragSession?.targetEdge === 'right';

  const hasTopDock = Object.values(toolbox.toolbars).some(t => t.visible && t.dock === "top");
  const hasBottomDock = Object.values(toolbox.toolbars).some(t => t.visible && t.dock === "bottom");
  const hasLeftDock = Object.values(toolbox.toolbars).some(t => t.visible && t.dock === "left");
  const hasRightDock = Object.values(toolbox.toolbars).some(t => t.visible && t.dock === "right");

  return (
    <div
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-50 select-none"
    >
      {/* 1. Top Dock Zone: Windows 8 Compact Tile Shelf Flow */}
      {hasTopDock && (
        <div
          id="dock-shelf-top"
          className={`shrink-0 bg-slate-100/90 border-b border-slate-200/90 z-20 flex flex-row flex-wrap items-start gap-1.5 p-1.5 shadow-2xs max-h-56 overflow-y-auto transition-colors ${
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
                {t('workbench.dock_here', 'Dock Here')}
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
                  {t('workbench.dock_here', 'Dock Here')}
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
                  {t('workbench.dock_here', 'Dock Here')}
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
          className={`shrink-0 bg-slate-100/90 border-t border-slate-200/90 z-20 flex flex-row flex-wrap items-end gap-1.5 p-1.5 shadow-2xs max-h-56 overflow-y-auto transition-colors ${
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
                {t('workbench.dock_here', 'Dock Here')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* 4. Floating Overlay Layer (for all floating toolbars and floating dialogs) */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <ToolbarHost dock="floating" />
      </div>


      {/* 5. WYSIWYG Magnetic Snap & Stacking Guide Line */}
      {dragSession && dragSession.snapGuide && (
        <div
          className="pointer-events-none absolute z-50 transition-all duration-75"
          style={{
            left: `${Math.min(dragSession.snapGuide.x1, dragSession.snapGuide.x2)}px`,
            top: `${Math.min(dragSession.snapGuide.y1, dragSession.snapGuide.y2)}px`,
            width: `${Math.max(2, Math.abs(dragSession.snapGuide.x2 - dragSession.snapGuide.x1))}px`,
            height: `${Math.max(2, Math.abs(dragSession.snapGuide.y2 - dragSession.snapGuide.y1))}px`,
          }}
        >
          <div className="w-full h-full bg-sky-500 shadow-[0_0_10px_rgba(56,189,248,0.9)] animate-pulse rounded-full" />
          {dragSession.snapGuide.label && (
            <div
              className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-sky-600/95 text-white text-[10px] font-semibold rounded-md shadow-md whitespace-nowrap pointer-events-none backdrop-blur-xs flex items-center gap-1 border border-sky-400"
            >
              <span>⚡</span>
              <span>{dragSession.snapGuide.label}</span>
            </div>
          )}
        </div>
      )}

      {/* 6. Edge Snap Zone Highlight Preview */}
      {dragSession && dragSession.targetEdge && (
        <div
          className={`pointer-events-none absolute z-40 rounded-xl border-2 border-dashed border-sky-500 bg-sky-500/20 backdrop-blur-xs flex items-center justify-center font-bold text-sm text-sky-800 animate-pulse shadow-lg transition-all ${
            dragSession.targetEdge === 'top'
              ? 'top-2 left-4 right-4 h-12'
              : dragSession.targetEdge === 'bottom'
              ? 'bottom-2 left-4 right-4 h-12'
              : dragSession.targetEdge === 'left'
              ? 'left-2 top-4 bottom-4 w-20'
              : 'right-2 top-4 bottom-4 w-20'
          }`}
        >
          {dragSession.targetEdge === 'top' && t('workbench.snap_top', '⚡ Snap to Top')}
          {dragSession.targetEdge === 'bottom' && t('workbench.snap_bottom', '⚡ Snap to Bottom')}
          {dragSession.targetEdge === 'left' && (
            <span className="[writing-mode:vertical-lr] tracking-widest">{t('workbench.snap_left', '⚡ Snap to Left')}</span>
          )}
          {dragSession.targetEdge === 'right' && (
            <span className="[writing-mode:vertical-lr] tracking-widest">{t('workbench.snap_right', '⚡ Snap to Right')}</span>
          )}
        </div>
      )}
    </div>
  );
};
