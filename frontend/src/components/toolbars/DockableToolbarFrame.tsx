import React, { useRef, useState } from 'react';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import { toolbarDragManager, useToolbarDrag } from '../../store/toolbarDragStore';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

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
  onDragSnapChange?: (edge: DockPosition | null) => void;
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

/**
 * Free Floating CAD Toolbar Frame strictly aligned with ChemDraw-GPUI:
 * - Pure free-floating palette with zero canvas-edge dock shelf clutter
 * - 24px Grip Header with natural default arrow cursor
 * - 2D border resize handles: right border (col-resize), bottom border (row-resize), corner (nwse-resize)
 * - Compact margins (px(3.0), pt(2.0), pb(1.0)) for flat, seamless tool tiling
 */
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

  const [isResizing, setIsResizing] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  if (!toolbar?.visible) return null;

  const isCurrentDragging = dragSession?.toolbarId === toolbarId;
  const isCollapsed = Boolean(toolbar?.collapsed);

  // Position coordinates: live during drag, or saved state when resting
  const posX = isCurrentDragging && dragSession ? dragSession.x : (toolbar?.pos?.x ?? 310);
  const posY = isCurrentDragging && dragSession ? dragSession.y : (toolbar?.pos?.y ?? 80);

  // Stacking z-index: top while dragging, otherwise ordered by floating stack
  const floatingList = toolbox.dockOrder['floating'] || [];
  const stackIndex = floatingList.indexOf(toolbarId);
  const zIndex = isCurrentDragging ? 100 : 40 + Math.max(0, stackIndex);

  const effectiveMinWidth = minWidth ?? TOOLBAR_MIN_WIDTHS[toolbarId] ?? 36;
  const effectiveMinHeight = minHeight ?? 32;

  // Header Drag Start
  const handleDragStart = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const frameElem = frameRef.current;
    if (!frameElem) return;
    const rect = frameElem.getBoundingClientRect();

    toolbarDragManager.startDrag(
      toolbarId,
      title,
      rect.width,
      rect.height,
      e.clientX,
      e.clientY,
      rect.left,
      rect.top,
      'floating'
    );
  };

  // 2D Border Resize Handler (matching GPUI Horizontal, Vertical, Both modes)
  const handleResizeStart = (
    e: React.MouseEvent,
    mode: 'col' | 'row' | 'both'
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

    setIsResizing(true);
    const cursor =
      mode === 'col' ? 'col-resize' : mode === 'row' ? 'row-resize' : 'nwse-resize';
    document.body.style.cursor = cursor;
    document.body.style.userSelect = 'none';

    let lastW = startW;
    let lastH = startH;

    const handleMouseMove = (ev: MouseEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      if (mode === 'col' || mode === 'both') {
        lastW = Math.max(effectiveMinWidth, Math.min(window.innerWidth - startRect.left - 10, startW + dx));
        frameElem.style.width = `${lastW}px`;
      }
      if (mode === 'row' || mode === 'both') {
        lastH = Math.max(effectiveMinHeight, Math.min(window.innerHeight - startRect.top - 10, startH + dy));
        frameElem.style.height = `${lastH}px`;
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsResizing(false);

      if (mode === 'col') {
        toolbox.setToolbarSize(toolbarId, { width: Math.round(lastW) });
      } else if (mode === 'row') {
        toolbox.setToolbarSize(toolbarId, { height: Math.round(lastH) });
      } else {
        toolbox.setToolbarSize(toolbarId, { width: Math.round(lastW), height: Math.round(lastH) });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleDoubleClickHeader = () => {
    // Reset to default dimensions
    if (defaultWidth) {
      toolbox.setToolbarSize(toolbarId, { width: defaultWidth });
    } else {
      toolbox.resetToolbarSize(toolbarId, 'width');
    }
    toolbox.resetToolbarSize(toolbarId, 'height');
  };

  const currentWidth = toolbar?.size?.width ?? defaultWidth;
  const currentHeight = toolbar?.size?.height;

  return (
    <div
      ref={frameRef}
      data-toolbar-id={toolbarId}
      onMouseDown={() => toolbox.bringToFront(toolbarId)}
      style={{
        left: `${posX}px`,
        top: `${posY}px`,
        position: 'absolute',
        zIndex,
        width: currentWidth ? `${currentWidth}px` : 'fit-content',
        height: isCollapsed ? 'auto' : currentHeight ? `${currentHeight}px` : 'auto',
        minWidth: `${effectiveMinWidth}px`,
        minHeight: isCollapsed ? undefined : `${effectiveMinHeight}px`,
      }}
      className={`rounded-lg border border-slate-200/90 bg-white/95 backdrop-blur-md shadow-md overflow-hidden select-none transition-shadow pointer-events-auto flex flex-col ${
        isCurrentDragging
          ? 'ring-2 ring-sky-400 shadow-xl opacity-95 pointer-events-none'
          : 'hover:shadow-lg'
      } ${isResizing ? 'ring-2 ring-sky-300' : ''} ${className}`}
    >
      {/* 1. Grip Header (24px) - Clean title, natural arrow cursor */}
      <div
        onMouseDown={handleDragStart}
        onDoubleClick={handleDoubleClickHeader}
        className="h-6 px-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-slate-700 select-none shrink-0 cursor-default hover:bg-slate-100/80 transition-colors"
      >
        <div className="flex items-center gap-1 min-w-0 pr-1">
          <span className="text-[11px] font-semibold text-slate-700 truncate tracking-tight">
            {title}
          </span>
        </div>

        <div
          onMouseDown={e => e.stopPropagation()}
          className="flex items-center gap-0.5 shrink-0"
        >
          {/* Fold / Collapse Button */}
          <button
            onClick={() => toolbox.toggleCollapse(toolbarId)}
            className="p-0.5 hover:bg-slate-200/70 rounded text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            title={isCollapsed ? '展开工具栏' : '折叠工具栏'}
          >
            {isCollapsed ? <ChevronDown className="w-3 h-3 text-sky-600" /> : <ChevronUp className="w-3 h-3" />}
          </button>

          {/* Close Button */}
          <button
            onClick={() => toolbox.setToolbarVisible(toolbarId, false)}
            className="p-0.5 hover:bg-red-50 hover:text-red-600 rounded text-slate-400 transition-colors cursor-pointer"
            title="关闭工具栏"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 2. Pure Tool Content Body (Compact padding: px(3.0), pt(2.0), pb(1.0)) */}
      {!isCollapsed && (
        <div
          className={`flex-1 overflow-auto px-[3px] pt-[2px] pb-[1px] relative ${contentClassName}`}
        >
          {children}
        </div>
      )}

      {/* 3. Right Border (8px) - Col Resize */}
      {!isCollapsed && (
        <div
          onMouseDown={e => handleResizeStart(e, 'col')}
          className="absolute top-6 bottom-2 right-0 w-2 cursor-col-resize hover:bg-sky-400/20 active:bg-sky-400/40 transition-colors z-20"
          title="水平拖动调整列数与宽度"
        />
      )}

      {/* 4. Bottom Border (8px) - Row Resize */}
      {!isCollapsed && (
        <div
          onMouseDown={e => handleResizeStart(e, 'row')}
          className="absolute left-0 right-2 bottom-0 h-2 cursor-row-resize hover:bg-sky-400/20 active:bg-sky-400/40 transition-colors z-20"
          title="垂直拖动调整高度"
        />
      )}

      {/* 5. Bottom-Right Corner (14x14px) - Bidirectional Resize with ◢ icon */}
      {!isCollapsed && (
        <div
          onMouseDown={e => handleResizeStart(e, 'both')}
          className="absolute right-0 bottom-0 w-3.5 h-3.5 cursor-nwse-resize flex items-end justify-end p-0.5 text-[8px] text-slate-400/70 hover:text-sky-600 hover:bg-sky-400/20 active:bg-sky-400/40 transition-colors z-30"
          title="双向拖动自由平铺"
        >
          ◢
        </div>
      )}
    </div>
  );
};
