import React, { useState, useRef, useEffect } from 'react';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import { toolbarDragManager, useToolbarDrag } from '../../store/toolbarDragStore';
import {
  GripVertical,
  Move,
  PanelTop,
  PanelBottom,
  PanelLeft,
  PanelRight,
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
}

export const DockableToolbarFrame: React.FC<DockableToolbarFrameProps> = ({
  toolbarId,
  title,
  children,
  className = '',
  contentClassName = '',
}) => {
  const toolbox = useToolboxStore();
  const dragSession = useToolbarDrag();
  const toolbar = toolbox.getToolbar(toolbarId);

  const [isDockMenuOpen, setIsDockMenuOpen] = useState(false);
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

  const isCurrentDragging = dragSession?.toolbarId === toolbarId;

  // Unified Drag Start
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
      frameRect.top
    );
  };

  if (!toolbar?.visible) return null;

  const dock = toolbar.dock;
  const isFloating = dock === 'floating';

  return (
    <div
      ref={frameRef}
      data-toolbar-id={toolbarId}
      style={
        isFloating
          ? {
              left: `${toolbar.pos.x}px`,
              top: `${toolbar.pos.y}px`,
            }
          : undefined
      }
      className={`shrink-0 rounded-lg border border-slate-200/90 bg-white shadow-2xs select-none transition-shadow ${
        isFloating
          ? 'absolute z-40 shadow-xl border-slate-300/90 bg-white/95 backdrop-blur-md max-h-[85vh] overflow-y-auto'
          : 'h-auto w-auto max-w-full'
      } ${
        isCurrentDragging
          ? 'opacity-35 ring-2 ring-sky-400 ring-dashed pointer-events-none'
          : 'hover:shadow-sm'
      } ${className}`}
    >
      {/* Unified Micro-Grip Header Strip */}
      <div
        className="flex items-center justify-between bg-slate-50/95 border-b border-slate-100 px-1.5 py-0.5 text-slate-500 rounded-t-lg select-none"
        ref={dockMenuRef}
      >
        {/* Micro-Grip Drag Handle */}
        <div
          onMouseDown={handleDragStart}
          onDoubleClick={() =>
            toolbox.setToolbarDock(toolbarId, dock === 'floating' ? 'top' : 'floating')
          }
          className="flex items-center gap-1 cursor-grab active:cursor-grabbing flex-1 truncate pr-1 hover:text-slate-800 transition-colors"
          title={`拖拽移动: ${title} (周围边缘磁贴吸附 / 自由浮动，双击切换)`}
        >
          <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0 hover:text-sky-600" />
          <span className="text-[11px] font-semibold text-slate-700 truncate tracking-tight">
            {title}
          </span>
        </div>

        {/* Dock Switcher & Close Buttons */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            onClick={() => setIsDockMenuOpen(prev => !prev)}
            className="p-0.5 hover:bg-slate-200/70 rounded text-slate-400 hover:text-slate-700 transition-colors"
            title="选择磁贴停靠边缘 (Dock Position)"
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
            title="关闭工具栏 (可通过 视图 菜单重新打开)"
          >
            <X className="w-3 h-3" />
          </button>

          {/* Dock Direction Picker Popup */}
          {isDockMenuOpen && (
            <div className="absolute top-full right-0 mt-1 w-32 bg-white rounded-lg shadow-xl border border-slate-200 py-1 z-50 text-xs text-slate-700">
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
                顶部磁贴停靠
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
                左侧磁贴停靠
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
                右侧磁贴停靠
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
                底部磁贴停靠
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
                自由浮动
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tile Body: Compact Windows 8 Tile Flow */}
      <div className={`p-1 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};
