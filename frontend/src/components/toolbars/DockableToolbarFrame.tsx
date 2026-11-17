import { useTranslation, t } from '../../i18n';
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import { toolbarDragManager, useToolbarDrag } from '../../store/toolbarDragStore';
import {
  GripVertical,
  Move,
  PanelTop,
  PanelBottom,
  PanelLeft,
  PanelRight,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';

export interface DragSnapInfo {
  edge: DockPosition | null;
  width: number;
  height: number;
  title: string;
  toolbarId: string;
}

export interface DockableToolbarFrameProps {
  toolbarId: string;
  title: string;
  children: React.ReactNode;
  onDragSnapChange?: any;
  className?: string;
  contentClassName?: string;
  defaultWidth?: number;
  minWidth?: number;
  minHeight?: number;
}

export const TOOLBAR_MIN_WIDTHS: Record<string, number> = {
  main: 36,
  quick: 36,
  general: 36,
  style: 36,
  helm: 190,
  biodraw: 180,
  biomacromolecules: 180,
  chromatography: 210,
  orbitals: 170,
  query_tools: 190,
  accessories: 180,
  templates_plugin: 220,
  markush_query: 220,
  analysis_window: 240,
  properties_window: 230,
  info_window: 200,
  periodic_table_window: 230,
  character_map_window: 160,
  chem3d_window: 230,
  stoichiometry_window: 260,
  text: 36,
  object: 210,
  colors: 200,
  curves: 200,
  arrows: 140,
  fragments: 160,
  polymorph_monomers: 160,
};

export const DockableToolbarFrame: React.FC<DockableToolbarFrameProps> = ({
  toolbarId,
  title,
  children,
  className = '',
  contentClassName = '',
  defaultWidth,
  minWidth,
  minHeight,
}) => {
  const toolbox = useToolboxStore();
  const dragSession = useToolbarDrag();
  const toolbar = toolbox.getToolbar(toolbarId);

  const [isDockMenuOpen, setIsDockMenuOpen] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const dockMenuRef = useRef<HTMLDivElement>(null);

  // Close dock menu on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dockMenuRef.current && !dockMenuRef.current.contains(e.target as Node)) {
        setIsDockMenuOpen(false);
      }
    };
    if (isDockMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isDockMenuOpen]);

  // Unified Drag Start for Moving / Snapping
  const handleDragStart = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const frameElem = frameRef.current;
    if (!frameElem) return;
    const frameRect = frameElem.getBoundingClientRect();

    toolbarDragManager.startDrag(
      toolbarId,
      title,
      frameRect.width,
      frameRect.height,
      e.clientX,
      e.clientY,
      frameRect.left,
      frameRect.top,
      toolbar?.dock ?? 'floating'
    );
  };

  const dock = toolbar?.dock ?? 'floating';
  const isFloating = dock === 'floating';
  const isDockHorizontal = dock === 'top' || dock === 'bottom';
  const isDockVertical = dock === 'left' || dock === 'right';

  // In docked mode without user-dragged override, allow width & height to snugly hug content
  const fallbackMinWidth = ['main', 'quick', 'general', 'style', 'text'].includes(toolbarId) ? 36 : 120;
  const effectiveMinWidth = isFloating
    ? (minWidth ?? fallbackMinWidth)
    : 36;

  const width = toolbar?.size?.width ?? (isFloating ? (defaultWidth ?? undefined) : undefined);
  const height = toolbar?.size?.height;

  // Resize handler for East, South, West, North, South-East, and South-West borders
  const handleResizeStart = (
    e: React.MouseEvent,
    direction: 'e' | 'w' | 's' | 'n' | 'se' | 'sw'
  ) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const frameElem = frameRef.current;
    if (!frameElem) return;
    const startRect = frameElem.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = startRect.width;
    const startH = startRect.height;

    // Helper to calculate natural snug content height needed by title bar + inner body
    const getSnugContentHeight = () => {
      const titleBar = frameElem.firstElementChild as HTMLElement | null;
      const bodyElem = frameElem.children[1] as HTMLElement | null;
      const titleH = titleBar?.offsetHeight ?? 28;
      const bodyH = bodyElem?.scrollHeight ?? bodyElem?.offsetHeight ?? 30;
      return Math.max(minHeight ?? 36, titleH + bodyH + 4);
    };

    setIsResizing(true);
    const cursor =
      direction === 'e' || direction === 'w'
        ? 'ew-resize'
        : direction === 's' || direction === 'n'
        ? 'ns-resize'
        : direction === 'sw'
        ? 'nesw-resize'
        : 'nwse-resize';
    document.body.style.cursor = cursor;
    document.body.style.userSelect = 'none';

    let lastW = startW;
    let lastH = startH;

    const handleMouseMove = (ev: MouseEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      if (direction === 'e' || direction === 'se') {
        lastW = Math.max(effectiveMinWidth, Math.min(window.innerWidth - startRect.left - 10, startW + dx));
        frameElem.style.width = `${lastW}px`;
        // When widening/narrowing, let height adapt naturally to column reflow
        if (direction === 'e') {
          frameElem.style.height = 'auto';
        }
      } else if (direction === 'w') {
        // Dragging left on a right-docked toolbar increases width
        lastW = Math.max(effectiveMinWidth, Math.min(startRect.right - 10, startW - dx));
        frameElem.style.width = `${lastW}px`;
        frameElem.style.height = 'auto';
      } else if (direction === 'sw') {
        lastW = Math.max(effectiveMinWidth, Math.min(startRect.right - 10, startW - dx));
        frameElem.style.width = `${lastW}px`;
      }

      if (direction === 's' || direction === 'se' || direction === 'sw') {
        // Height can shrink upwards smoothly down to snug content height (removes dead blank space)
        const curNaturalH = getSnugContentHeight();
        const clampedH = Math.max(curNaturalH, Math.min(window.innerHeight - startRect.top - 10, startH + dy));
        lastH = clampedH;
        frameElem.style.height = `${lastH}px`;
      } else if (direction === 'n') {
        const curNaturalH = getSnugContentHeight();
        const clampedH = Math.max(curNaturalH, Math.min(startRect.bottom - 10, startH - dy));
        lastH = clampedH;
        frameElem.style.height = `${lastH}px`;
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsResizing(false);

      if (direction === 'e' || direction === 'w') {
        // Column reflow: save width, and reset height so it wraps snugly with 0 bottom blank space
        toolbox.resetToolbarSize(toolbarId, 'height');
        toolbox.setToolbarSize(toolbarId, { width: Math.round(lastW) });
        if (frameElem) frameElem.style.height = 'auto';
      } else if (direction === 's' || direction === 'n') {
        const curNaturalH = getSnugContentHeight();
        // Snapped tightly to content? Leave height as 'auto' for perfect adaptive snug fit
        if (Math.abs(lastH - curNaturalH) <= 6 || lastH <= curNaturalH) {
          toolbox.resetToolbarSize(toolbarId, 'height');
          if (frameElem) frameElem.style.height = 'auto';
        } else {
          toolbox.setToolbarSize(toolbarId, { height: Math.round(lastH) });
        }
      } else if (direction === 'se' || direction === 'sw') {
        const curNaturalH = getSnugContentHeight();
        if (Math.abs(lastH - curNaturalH) <= 6 || lastH <= curNaturalH) {
          toolbox.resetToolbarSize(toolbarId, 'height');
          toolbox.setToolbarSize(toolbarId, { width: Math.round(lastW) });
          if (frameElem) frameElem.style.height = 'auto';
        } else {
          toolbox.setToolbarSize(toolbarId, { width: Math.round(lastW), height: Math.round(lastH) });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleResetWidth = () => {
    toolbox.resetToolbarSize(toolbarId, 'width');
    if (frameRef.current) {
      frameRef.current.style.width = `${effectiveMinWidth}px`;
    }
  };

  const handleResetHeight = () => {
    toolbox.resetToolbarSize(toolbarId, 'height');
    if (frameRef.current) {
      frameRef.current.style.height = 'auto';
    }
  };

  if (!toolbar?.visible) return null;

  const isCurrentDragging = dragSession?.toolbarId === toolbarId;
  const isCollapsed = Boolean(toolbar?.collapsed);

  // Dynamic floating z-index derived from order in floating stack
  const floatingStackIndex = isFloating
    ? (toolbox.dockOrder['floating']?.indexOf(toolbarId) ?? 0)
    : 0;
  const currentZIndex = isCurrentDragging ? 100 : 40 + Math.max(0, floatingStackIndex);

  // Live coordinates during drag, or saved coordinates when resting
  const posX = isCurrentDragging && dragSession ? dragSession.x : (toolbar?.pos?.x ?? 200);
  const posY = isCurrentDragging && dragSession ? dragSession.y : (toolbar?.pos?.y ?? 150);

  const frameContent = (
    <div
      ref={frameRef}
      data-toolbar-id={toolbarId}
      onMouseDown={() => {
        if (isFloating) {
          const list = toolbox.dockOrder["floating"] || [];
          const isAlreadyFront = list.length > 0 && list[list.length - 1] === toolbarId;
          if (!isAlreadyFront) {
            toolbox.bringToFront(toolbarId);
          }
        }
      }}
      style={{
        ...(isFloating || isCurrentDragging
          ? {
              left: `${posX}px`,
              top: `${posY}px`,
              position: 'absolute',
              zIndex: currentZIndex,
            }
          : {}),
        width: width ? `${width}px` : (isDockHorizontal ? 'auto' : (isDockVertical ? 'fit-content' : 'fit-content')),
        height: isCollapsed ? 'auto' : (height ? `${height}px` : 'auto'),
        minWidth: effectiveMinWidth ? `${effectiveMinWidth}px` : undefined,
        minHeight: isCollapsed ? undefined : (minHeight ? `${minHeight}px` : undefined),
      }}
      className={`shrink-0 rounded-lg border border-slate-200/90 bg-white shadow-2xs select-none transition-shadow relative flex flex-col ${
        isFloating || isCurrentDragging
          ? 'absolute shadow-xl border-slate-300/90 bg-white/95 backdrop-blur-md max-h-[92vh] max-w-[95vw] pointer-events-auto'
          : 'max-w-full'
      } ${
        isCurrentDragging
          ? 'ring-2 ring-sky-500 shadow-2xl opacity-95 scale-[1.01] pointer-events-none'
          : 'hover:shadow-sm'
      } ${isResizing ? 'ring-2 ring-sky-400/50' : ''} ${className}`}
    >
      {/* Unified Micro-Grip Header Strip */}
      <div
        onMouseDown={handleDragStart}
        onDoubleClick={() =>
          toolbox.setToolbarDock(toolbarId, dock === 'floating' ? 'top' : 'floating')
        }
        className="flex items-center justify-between bg-slate-50/95 border-b border-slate-100 px-1 py-0.5 text-slate-500 rounded-t-lg select-none min-h-[22px] shrink-0 cursor-grab active:cursor-grabbing hover:bg-slate-100/90 transition-colors"
      >
        {/* Micro-Grip Drag Handle */}
        <div className="flex items-center gap-0.5 flex-1 min-w-0 pr-0.5 pointer-events-none">
          <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0 hover:text-sky-600" />
          <span className="text-[10px] font-semibold text-slate-700 truncate tracking-tight">
            {title}
          </span>
        </div>

        {/* Dock Switcher, Collapse & Close Buttons */}
        <div
          onMouseDown={e => e.stopPropagation()}
          className="flex items-center gap-0.5 shrink-0 relative pointer-events-auto"
        >
          {/* Fold / Collapse Button */}
          <button
            onClick={() => toolbox.toggleCollapse(toolbarId)}
            className="p-0.5 hover:bg-slate-200/70 rounded text-slate-400 hover:text-slate-700 transition-colors"
              title={isCollapsed ? t('frame.expand', 'Expand Toolbar') : t('frame.collapse', 'Collapse Toolbar')}
          >
            {isCollapsed ? (
              <ChevronDown className="w-3 h-3 text-sky-600" />
            ) : (
              <ChevronUp className="w-3 h-3" />
            )}
          </button>

          <button
            onClick={() => setIsDockMenuOpen(prev => !prev)}
            className="p-0.5 hover:bg-slate-200/70 rounded text-slate-400 hover:text-slate-700 transition-colors"
              title={t('frame.dock_position', 'Dock Position')}
          >
            {dock === 'top' && <PanelTop className="w-3 h-3 text-sky-600" />}
            {dock === 'bottom' && <PanelBottom className="w-3 h-3 text-sky-600" />}
            {dock === 'left' && <PanelLeft className="w-3 h-3 text-sky-600" />}
            {dock === 'right' && <PanelRight className="w-3 h-3 text-sky-600" />}
            {dock === 'floating' && <Move className="w-3 h-3 text-slate-500" />}
          </button>

          <button
            onClick={() => toolbox.setToolbarVisible(toolbarId, false)}
            className="p-0.5 hover:bg-red-100 hover:text-red-600 rounded text-slate-400 transition-colors"
              title={t('frame.close_toolbar', 'Close Toolbar')}
          >
            <X className="w-3 h-3" />
          </button>

          {/* Dock Direction Picker Popup */}
          {isDockMenuOpen && (
            <div
              ref={dockMenuRef}
              className="absolute top-full right-0 mt-1 w-32 bg-white rounded-lg shadow-xl border border-slate-200 py-1 z-50 text-xs text-slate-700"
            >
              <button
                onClick={() => {
                  toolbox.setToolbarDock(toolbarId, 'top');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left ${
                  dock === 'top' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelTop className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('frame.dock_top', 'Dock Top')}</span>
              </button>
              <button
                onClick={() => {
                  toolbox.setToolbarDock(toolbarId, 'left');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left ${
                  dock === 'left' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('frame.dock_left', 'Dock Left')}</span>
              </button>
              <button
                onClick={() => {
                  toolbox.setToolbarDock(toolbarId, 'right');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left ${
                  dock === 'right' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelRight className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('frame.dock_right', 'Dock Right')}</span>
              </button>
              <button
                onClick={() => {
                  toolbox.setToolbarDock(toolbarId, 'bottom');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left ${
                  dock === 'bottom' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelBottom className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('frame.dock_bottom', 'Dock Bottom')}</span>
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                onClick={() => {
                  toolbox.setToolbarDock(toolbarId, 'floating');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left ${
                  dock === 'floating' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <Move className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('frame.dock_float', 'Float Window')}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tile Body */}
      {!isCollapsed && (
        <div className={`p-1 w-full overflow-y-auto max-h-[calc(92vh-32px)] ${contentClassName}`}>
          {children}
        </div>
      )}

      {/* Unified 2D Resize Handles for Both Floating & Embedded Toolbars */}
      {!isCollapsed && (
        <>
          {/* 1. Horizontal Width Handle (Left edge for right dock, Right edge for all others) */}
          {dock === 'right' ? (
            <div
              onMouseDown={e => handleResizeStart(e, 'w')}
              onDoubleClick={handleResetWidth}
              className="absolute top-0 -left-1 w-2.5 h-full cursor-ew-resize group z-20"
            title={t('frame.drag_width', 'Drag to adjust width (Double click to reset)')}
            >
              <div className="h-full w-1 mr-auto bg-transparent group-hover:bg-sky-400/60 group-active:bg-sky-500 rounded-l transition-colors" />
            </div>
          ) : (
            <div
              onMouseDown={e => handleResizeStart(e, 'e')}
              onDoubleClick={handleResetWidth}
              className="absolute top-0 -right-1 w-2.5 h-full cursor-ew-resize group z-20"
            title={t('frame.drag_width', 'Drag to adjust width (Double click to reset)')}
            >
              <div className="h-full w-1 ml-auto bg-transparent group-hover:bg-sky-400/60 group-active:bg-sky-500 rounded-r transition-colors" />
            </div>
          )}

          {/* 2. Vertical Height Handle (Top edge for bottom dock, Bottom edge for all others) */}
          {dock === 'bottom' ? (
            <div
              onMouseDown={e => handleResizeStart(e, 'n')}
              onDoubleClick={handleResetHeight}
              className="absolute -top-1 left-0 right-0 h-2.5 cursor-ns-resize group z-20"
            title={t('frame.drag_height', 'Drag to adjust height (Double click to reset)')}
            >
              <div className="w-full h-1 mb-auto bg-transparent group-hover:bg-sky-400/60 group-active:bg-sky-500 rounded-t transition-colors" />
            </div>
          ) : (
            <div
              onMouseDown={e => handleResizeStart(e, 's')}
              onDoubleClick={handleResetHeight}
              className="absolute -bottom-1 left-0 right-0 h-2.5 cursor-ns-resize group z-20"
            title={t('frame.drag_height', 'Drag to adjust height (Double click to reset)')}
            >
              <div className="w-full h-1 mt-auto bg-transparent group-hover:bg-sky-400/60 group-active:bg-sky-500 rounded-b transition-colors" />
            </div>
          )}

          {/* 3. 2D Corner Grip Handle (Bottom-left for right dock, Bottom-right for all others) */}
          {dock === 'right' ? (
            <div
              onMouseDown={e => handleResizeStart(e, 'sw')}
              onDoubleClick={() => {
                handleResetWidth();
                handleResetHeight();
              }}
              className="absolute -bottom-1 -left-1 w-4 h-4 cursor-nesw-resize flex items-end justify-start p-0.5 text-slate-300 hover:text-sky-600 active:text-sky-700 transition-colors z-30 select-none group"
            title="Drag to resize (Double click to reset)"
            >
              <svg className="w-2.5 h-2.5 drop-shadow-xs" viewBox="0 0 6 6" fill="currentColor">
                <circle cx="1" cy="5" r="0.75" />
                <circle cx="1" cy="2.5" r="0.75" />
                <circle cx="3.5" cy="5" r="0.75" />
              </svg>
            </div>
          ) : (
            <div
              onMouseDown={e => handleResizeStart(e, 'se')}
              onDoubleClick={() => {
                handleResetWidth();
                handleResetHeight();
              }}
              className="absolute -bottom-1 -right-1 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-0.5 text-slate-300 hover:text-sky-600 active:text-sky-700 transition-colors z-30 select-none group"
            title="Drag to resize (Double click to reset)"
            >
              <svg className="w-2.5 h-2.5 drop-shadow-xs" viewBox="0 0 6 6" fill="currentColor">
                <circle cx="5" cy="5" r="0.75" />
                <circle cx="5" cy="2.5" r="0.75" />
                <circle cx="2.5" cy="5" r="0.75" />
              </svg>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (isCurrentDragging) {
    const workbenchRoot =
      typeof document !== 'undefined' ? document.getElementById('workbench-root') : null;
    const portalled = workbenchRoot ? createPortal(frameContent, workbenchRoot) : frameContent;

    if (!isFloating) {
      return (
        <>
          <div
            style={{
              width: width ? `${width}px` : `${effectiveMinWidth}px`,
              height: height ? `${height}px` : '36px',
            }}
            className="shrink-0 rounded-lg border-2 border-dashed border-sky-400/80 bg-sky-100/50 transition-all"
          />
          {portalled}
        </>
      );
    }

    return portalled;
  }

  return frameContent;
};