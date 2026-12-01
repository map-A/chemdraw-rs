import React, { useRef, useState } from 'react';
import {
  useToolboxStore,
  calculateToolboxDimensions,
  getAreaSnugDimensionsFromWidth,
  getAreaSnugDimensionsFromHeight,
  type DockPosition,
} from '../../store/toolboxStore';
import { toolbarDragManager, useToolbarDrag } from '../../store/toolbarDragStore';
import { useTranslation } from '../../i18n';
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
  totalTools?: number;
}

export const TOOLBAR_MIN_WIDTHS: Record<string, number> = {
  main: 36,
  quick: 36,
  general: 36,
  style: 36,
  colors: 36,
  arrows: 36,
  brackets: 36,
  chains: 36,
  chemical_symbols: 36,
  curves: 36,
  dotted_bonds: 36,
  drawing_elements: 36,
  fragments: 36,
  multiple_bonds: 36,
  pen_tools: 36,
  ring_fill: 36,
  query_tools: 36,
  structure: 36,
  text: 36,
  polymorph_monomers: 36,
  helm: 190,
  chromatography: 210,
  orbitals: 170,
  markush_query: 200,
  analysis_window: 240,
  properties_window: 230,
  info_window: 200,
  periodic_table_window: 230,
  character_map_window: 160,
  chem3d_window: 230,
  stoichiometry_window: 260,
  object: 200,
};

export const TOOLBAR_ITEM_COUNTS: Record<string, number> = {
  main: 36,
  quick: 16,
  general: 16,
  style: 12,
  colors: 18,
  text: 10,
  structure: 3,
  query_tools: 13,
  arrows: 6,
  brackets: 3,
  chains: 5,
  chemical_symbols: 6,
  curves: 4,
  dotted_bonds: 5,
  drawing_elements: 5,
  fragments: 8,
  multiple_bonds: 5,
  pen_tools: 2,
  ring_fill: 5,
  chromatography: 10,
  orbitals: 6,
  markush_query: 10,
  helm: 12,
  polymorph_monomers: 20,
};

/**
 * Free Floating CAD Toolbar Frame strictly aligned with ChemDraw-GPUI:
 * - Pure free-floating palette with zero canvas-edge dock shelf clutter
 * - 24px Grip Header with natural default arrow cursor
 * - Responsive 1D border resize handles matching Chem Tools:
 *   1. Right border (col-resize): horizontally resizes cols, height dynamically adapts to snugly fit all tools
 *   2. Bottom border (row-resize): vertically resizes rows, width dynamically adapts to snugly fit all tools
 *   3. ZERO diagonal corner handle (no meaningless nwse-resize drag)
 *   4. Zero tools hidden: strictly bounded by viewport so 100% of tools remain visible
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
  totalTools,
}) => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const dragSession = useToolbarDrag();
  const toolbar = toolbox.getToolbar(toolbarId);

  const [isResizing, setIsResizing] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  if (!toolbar?.visible) return null;

  const isCurrentDragging = dragSession?.toolbarId === toolbarId;
  const isCollapsed = Boolean(toolbar?.collapsed);
  const isMainChemToolbar = toolbarId === 'main';

  // Position coordinates: live during drag, or saved state when resting
  const posX = isCurrentDragging && dragSession ? dragSession.x : (toolbar?.pos?.x ?? 310);
  const posY = isCurrentDragging && dragSession ? dragSession.y : (toolbar?.pos?.y ?? 80);

  // Stacking z-index: top while dragging, otherwise ordered by floating stack
  const floatingList = toolbox.dockOrder['floating'] || [];
  const stackIndex = floatingList.indexOf(toolbarId);
  const zIndex = isCurrentDragging ? 100 : 40 + Math.max(0, stackIndex);

  const effectiveMinWidth = minWidth ?? TOOLBAR_MIN_WIDTHS[toolbarId] ?? 36;
  const effectiveMinHeight = minHeight ?? 32;

  const getToolCount = (elem: HTMLElement | null): number => {
    if (totalTools) return totalTools;
    if (isMainChemToolbar) return 36;
    if (elem) {
      const btns = elem.querySelectorAll('button:not([data-header-btn]), [data-tool-item]').length;
      if (btns > 0) return btns;
    }
    return TOOLBAR_ITEM_COUNTS[toolbarId] ?? 16;
  };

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

  // Horizontal or Vertical Border Resize Handler
  const handleResizeStart = (
    e: React.MouseEvent,
    direction: 'col' | 'row'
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
    const cursor = direction === 'col' ? 'col-resize' : 'row-resize';
    document.body.style.cursor = cursor;
    document.body.style.userSelect = 'none';

    let lastW = startW;
    let lastH = startH;
    const toolCount = getToolCount(frameElem);

    const handleMouseMove = (ev: MouseEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      const maxAvailW = Math.max(36, window.innerWidth - startRect.left - 12);
      const maxAvailH = Math.max(56, window.innerHeight - startRect.top - 12);

      // Continuous Area-based geometry reflow for ALL toolbars:
      // Area condition: cols * rows >= toolCount.
      // Horizontal drag: smoothly sets any column count C (1..toolCount) and dynamically
      // snugs height R = ceil(toolCount / C) (e.g. C=35 -> R=2, C=6 -> R=6).
      // Vertical drag: sets row count R (1..toolCount) and snugs width C = ceil(toolCount / R).
      // Strictly bounded by viewport so 100% of tools remain visible (0 tools hidden).
      let targetCols = 1;
      if (direction === 'col') {
        const targetW = startW + dx;
        const dim = getAreaSnugDimensionsFromWidth(targetW, maxAvailW, maxAvailH, toolCount);
        lastW = dim.width;
        lastH = dim.height;
        targetCols = dim.cols;
      } else {
        const targetH = startH + dy;
        const dim = getAreaSnugDimensionsFromHeight(targetH, maxAvailW, maxAvailH, toolCount);
        lastW = dim.width;
        lastH = dim.height;
        targetCols = dim.cols;
      }

      frameElem.style.width = `${lastW}px`;
      frameElem.style.height = `${lastH}px`;
      frameElem.style.setProperty('--toolbar-cols', String(targetCols));

      // Synchronously notify toolbox store so child toolbars update columns in real time as the mouse moves
      toolbox.setToolbarSize(toolbarId, {
        width: Math.round(lastW),
        height: Math.round(lastH),
      });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsResizing(false);

      toolbox.setToolbarSize(toolbarId, {
        width: Math.round(lastW),
        height: Math.round(lastH),
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleDoubleClickHeader = () => {
    const toolCount = getToolCount(frameRef.current);
    if (isMainChemToolbar) {
      const dim = calculateToolboxDimensions(2, 36);
      toolbox.setToolbarSize(toolbarId, { width: dim.width, height: dim.height });
    } else {
      const defaultCols = Math.min(toolCount, Math.max(1, Math.round(((defaultWidth || 180) - 4) / 32)));
      const dim = calculateToolboxDimensions(defaultCols, toolCount);
      toolbox.setToolbarSize(toolbarId, { width: dim.width, height: dim.height });
    }
  };

  const currentWidth = toolbar?.size?.width ?? (isMainChemToolbar ? 68 : defaultWidth);
  const currentHeight = toolbar?.size?.height ?? (isMainChemToolbar ? 600 : undefined);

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
            {t(`toolbar_title.${toolbarId}`, title)}
          </span>
        </div>

        <div
          onMouseDown={e => e.stopPropagation()}
          className="flex items-center gap-0.5 shrink-0"
        >
          {/* Fold / Collapse Button */}
          <button
            data-header-btn="true"
            onClick={() => toolbox.toggleCollapse(toolbarId)}
            className="p-0.5 hover:bg-slate-200/70 rounded text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            title={isCollapsed ? t('toolbar.expand', 'Expand Toolbar') : t('toolbar.collapse', 'Collapse Toolbar')}
          >
            {isCollapsed ? <ChevronDown className="w-3 h-3 text-sky-600" /> : <ChevronUp className="w-3 h-3" />}
          </button>

          {/* Close Button */}
          <button
            data-header-btn="true"
            onClick={() => toolbox.setToolbarVisible(toolbarId, false)}
            className="p-0.5 hover:bg-red-50 hover:text-red-600 rounded text-slate-400 transition-colors cursor-pointer"
            title={t('toolbar.close', 'Close Toolbar')}
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 2. Pure Tool Content Body (Compact padding: px(3.0), pt(2.0), pb(1.0)) */}
      {!isCollapsed && (
        <div
          className={`flex-1 overflow-hidden px-[3px] pt-[2px] pb-[1px] relative flex items-start content-start ${contentClassName}`}
        >
          {children}
        </div>
      )}

      {/* 3. Right Border (8px) - Horizontal Col Resize & Height Reflow */}
      {!isCollapsed && (
        <div
          onMouseDown={e => handleResizeStart(e, 'col')}
          className="absolute top-6 bottom-0 right-0 w-2 cursor-col-resize hover:bg-sky-400/20 active:bg-sky-400/40 transition-colors z-20"
          title={t('toolbar.resize_col_hint', 'Drag horizontally to adjust columns')}
        />
      )}

      {/* 4. Bottom Border (8px) - Vertical Row Resize & Width Reflow */}
      {!isCollapsed && (
        <div
          onMouseDown={e => handleResizeStart(e, 'row')}
          className="absolute left-0 right-0 bottom-0 h-2 cursor-row-resize hover:bg-sky-400/20 active:bg-sky-400/40 transition-colors z-20"
          title={t('toolbar.resize_row_hint', 'Drag vertically to adjust rows')}
        />
      )}
    </div>
  );
};
