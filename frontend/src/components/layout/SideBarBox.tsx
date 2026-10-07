import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  X,
  MoreHorizontal,
  Files,
  Search,
  SlidersHorizontal,
  AlertCircle,
  Check,
  RotateCcw,
} from 'lucide-react';
import { useToolboxStore, type ActivityTab } from '../../store/toolboxStore';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { SearchPanel } from '../panels/SearchPanel';
import { InspectorPanel } from '../panels/InspectorPanel';
import { ProblemsPanel } from '../panels/ProblemsPanel';
import { ActivityBar } from './ActivityBar';

export const SideBarBox: React.FC = () => {
  const toolbox = useToolboxStore();
  const [isResizing, setIsResizing] = useState(false);
  const [headerMenu, setHeaderMenu] = useState<{ x: number; y: number } | null>(null);
  const headerMenuRef = useRef<HTMLDivElement>(null);

  const isLeft = toolbox.activityBarPosition !== 'right';

  // Handle Drag Resizing
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = toolbox.sidebarWidth;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const newWidth = isLeft ? startWidth + deltaX : startWidth - deltaX;
      toolbox.setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [isLeft, toolbox]);

  // Double click splitter to reset width
  const handleDoubleClickSplitter = () => {
    toolbox.setSidebarWidth(250);
  };

  // Close header menu on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerMenuRef.current && !headerMenuRef.current.contains(e.target as Node)) {
        setHeaderMenu(null);
      }
    };
    if (headerMenu) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [headerMenu]);

  if (!toolbox.sidebarVisible) {
    return null;
  }

  const titles: Record<ActivityTab, { label: string; icon: React.FC<{ className?: string }> }> = {
    explorer: { label: '资源管理器', icon: Files },
    search: { label: '全局搜索', icon: Search },
    inspector: { label: '属性检查器', icon: SlidersHorizontal },
    problems: { label: '问题诊断', icon: AlertCircle },
  };

  const currentTab = titles[toolbox.activeActivityTab] || titles.explorer;
  const TabIcon = currentTab.icon;

  return (
    <aside
      aria-label="主侧边栏"
      style={{ width: `${toolbox.sidebarWidth}px` }}
      className={`h-full flex flex-col bg-slate-50 ${
        isLeft ? 'border-r' : 'border-l'
      } border-slate-200 select-none shrink-0 relative transition-[width] duration-75`}
    >
      {/* 0. Horizontal Activity Bar when docked at Top */}
      {toolbox.activityBarVisible && toolbox.activityBarPosition === 'top' && (
        <ActivityBar layoutMode="horizontal" />
      )}

      {/* 1. Header Bar: Current Box Title + Controls */}
      <div className="h-9 px-3 flex items-center justify-between border-b border-slate-200/90 bg-slate-100/90 text-slate-700 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <TabIcon className="w-3.5 h-3.5 text-sky-600 shrink-0" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800 truncate">
            {currentTab.label}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Box Actions / More Options */}
          <button
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setHeaderMenu({ x: rect.right - 180, y: rect.bottom + 4 });
            }}
            className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
            title="更多视图选项"
          >
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Close Sidebar (⌘B) */}
          <button
            onClick={() => toolbox.setSidebarVisible(false)}
            className="p-1 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-800 transition-colors"
            title="隐藏主侧边栏 (⌘B)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Main Box Viewlet Content */}
      <div className="flex-1 overflow-hidden relative bg-white">
        {toolbox.activeActivityTab === 'explorer' && <ExplorerPanel />}
        {toolbox.activeActivityTab === 'search' && <SearchPanel />}
        {toolbox.activeActivityTab === 'inspector' && <InspectorPanel />}
        {toolbox.activeActivityTab === 'problems' && <ProblemsPanel />}
      </div>

      {/* 3. Horizontal Activity Bar when docked at Bottom */}
      {toolbox.activityBarVisible && toolbox.activityBarPosition === 'bottom' && (
        <ActivityBar layoutMode="horizontal" />
      )}

      {/* 3. Drag Resize Handle (Left or Right Edge) */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClickSplitter}
        className={`absolute top-0 bottom-0 ${
          isLeft ? '-right-1' : '-left-1'
        } w-2 cursor-col-resize z-30 group flex items-center justify-center`}
        title="拖动调整侧边栏宽度 (双击重置)"
      >
        <div
          className={`w-0.5 h-full group-hover:bg-sky-500 transition-colors ${
            isResizing ? 'bg-sky-500' : 'bg-transparent'
          }`}
        />
      </div>

      {/* Header Context Menu */}
      {headerMenu && (
        <div
          ref={headerMenuRef}
          style={{ top: `${headerMenu.y}px`, left: `${headerMenu.x}px` }}
          className="fixed z-50 bg-white border border-slate-200 rounded-lg shadow-xl py-1 w-48 text-xs text-slate-700 animate-in fade-in zoom-in-95 duration-100"
        >
          <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            切换主侧边栏 Box 视图
          </div>
          {(['explorer', 'search', 'inspector', 'problems'] as ActivityTab[]).map((tab) => {
            const isCurrent = toolbox.activeActivityTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  toolbox.setActiveActivityTab(tab);
                  setHeaderMenu(null);
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span>{titles[tab].label}</span>
                {isCurrent && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
              </button>
            );
          })}
          <div className="my-1 border-t border-slate-100" />
          <button
            onClick={() => {
              toolbox.setSidebarVisible(false);
              setHeaderMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <X className="w-3.5 h-3.5 text-slate-400" />
            隐藏主侧边栏 (⌘B)
          </button>
          <button
            onClick={() => {
              handleDoubleClickSplitter();
              setHeaderMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            重置侧边栏宽度 (250px)
          </button>
        </div>
      )}
    </aside>
  );
};
