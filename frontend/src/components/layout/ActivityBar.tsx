import React, { useState, useRef, useEffect } from 'react';
import {
  Files,
  Search,
  SlidersHorizontal,
  AlertCircle,
  Settings,
  Check,
  RotateCcw,
  EyeOff,
  PanelLeft,
  PanelRight,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useMoleculeStore } from '../../store/moleculeStore';
import {
  useToolboxStore,
  type ActivityTab,
  type ActivityBarTabsVisibility,
} from '../../store/toolboxStore';

interface ActivityBarProps {
  layoutMode?: 'vertical' | 'horizontal';
}

export const ActivityBar: React.FC<ActivityBarProps> = ({ layoutMode }) => {
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);

  const isHorizontal =
    layoutMode === 'horizontal' ||
    toolbox.activityBarPosition === 'top' ||
    toolbox.activityBarPosition === 'bottom';

  // Close context menu on outside click or escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContextMenu(null);
    };

    if (contextMenu) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [contextMenu]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const menuWidth = 220;
    const menuHeight = 420;
    const x = Math.min(e.clientX, window.innerWidth - menuWidth - 10);
    const y = Math.min(e.clientY, window.innerHeight - menuHeight - 10);

    setContextMenu({ x, y });
  };

  const handleTabClick = (tab: ActivityTab) => {
    if (toolbox.activeActivityTab === tab && toolbox.sidebarVisible) {
      if (!isHorizontal) {
        // Vertical activity bar collapses the sidebar box
        toolbox.toggleSidebar();
      }
    } else {
      // Switch box tab and ensure sidebar box is visible
      toolbox.setActiveActivityTab(tab);
    }
  };

  const handleTabDoubleClick = (_tab: ActivityTab) => {
    // Double click toggles sidebar box
    toolbox.toggleSidebar();
  };

  const isLeft = toolbox.activityBarPosition === 'left';
  const isRight = toolbox.activityBarPosition === 'right';
  const isTop = toolbox.activityBarPosition === 'top';
  const isBottom = toolbox.activityBarPosition === 'bottom';

  const isCompact = toolbox.activityBarCompact;

  // Active indicator position
  const renderIndicator = (isActive: boolean) => {
    if (!isActive || !toolbox.sidebarVisible) return null;
    if (isHorizontal) {
      return (
        <span
          className={`absolute left-2 right-2 ${
            isBottom ? 'top-0' : 'bottom-0'
          } h-0.5 bg-sky-600 rounded-full`}
        />
      );
    }
    if (isRight) {
      return <span className="absolute right-0 top-1.5 bottom-1.5 w-0.5 bg-sky-600 rounded-l" />;
    }
    return <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-sky-600 rounded-r" />;
  };

  const tabsConfig = [
    {
      id: 'explorer' as ActivityTab,
      key: 'explorer' as keyof ActivityBarTabsVisibility,
      title: '资源管理器 (Explorer, ⌘B)',
      icon: Files,
    },
    {
      id: 'search' as ActivityTab,
      key: 'search' as keyof ActivityBarTabsVisibility,
      title: '全局搜索 (Search)',
      icon: Search,
    },
    {
      id: 'inspector' as ActivityTab,
      key: 'inspector' as keyof ActivityBarTabsVisibility,
      title: '属性检查器 (Properties)',
      icon: SlidersHorizontal,
    },
    {
      id: 'problems' as ActivityTab,
      key: 'problems' as keyof ActivityBarTabsVisibility,
      title: '问题诊断 (Problems)',
      icon: AlertCircle,
    },
  ];

  // Sizing
  const barClass = isHorizontal
    ? `w-full h-9 bg-slate-100 ${
        isBottom ? 'border-t' : 'border-b'
      } border-slate-200 px-2 flex flex-row items-center justify-between`
    : `bg-slate-100 ${isCompact ? 'w-10' : 'w-12'} h-full ${
        isRight ? 'border-l' : 'border-r'
      } border-slate-200 py-2 flex flex-col items-center justify-between`;

  const btnClass = isHorizontal
    ? 'relative w-8 h-7 rounded-md flex items-center justify-center transition-all'
    : `relative ${
        isCompact ? 'w-8 h-8' : 'w-10 h-10'
      } rounded-lg flex items-center justify-center transition-all`;

  const iconClass = isHorizontal || isCompact ? 'w-4 h-4' : 'w-5 h-5';

  return (
    <nav
      aria-label="活动栏"
      onContextMenu={handleContextMenu}
      className={`${barClass} select-none z-20 shrink-0 relative`}
    >
      {/* Primary navigation icons (文档 / 搜索 / 属性 / 问题) */}
      <div
        className={`flex ${
          isHorizontal ? 'flex-row gap-1' : 'flex-col gap-1.5'
        } items-center`}
      >
        {tabsConfig.map((tab) => {
          if (!toolbox.activityBarTabs[tab.key]) return null;
          const isActive = toolbox.activeActivityTab === tab.id && toolbox.sidebarVisible;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`${btnClass} ${
                isActive
                  ? 'text-sky-600 bg-white shadow-2xs font-semibold'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
              title={tab.title}
              onClick={() => handleTabClick(tab.id)}
              onDoubleClick={() => handleTabDoubleClick(tab.id)}
            >
              {renderIndicator(isActive)}
              <Icon className={iconClass} />
            </button>
          );
        })}
      </div>

      {/* Settings & Preferences Entry */}
      <div
        className={`flex ${
          isHorizontal
            ? 'flex-row items-center'
            : 'flex-col items-center pt-2 border-t border-slate-200/50 w-full'
        }`}
      >
        <button
          className={`${btnClass} text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors`}
          title="首选项设置 (Preferences, ⌘,)"
          onClick={() => store.setSettingsOpen(true)}
        >
          <Settings className={iconClass} />
        </button>
      </div>

      {/* Right-click Context Menu */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          className="fixed z-50 bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 w-56 text-xs text-slate-700 font-normal animate-in fade-in zoom-in-95 duration-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            活动栏视图
          </div>

          {/* Section 1: Views toggles with checkmarks */}
          <button
            onClick={() => toolbox.toggleActivityBarTab('explorer')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Files className="w-3.5 h-3.5 text-slate-500" />
              文档 (Explorer)
            </span>
            {toolbox.activityBarTabs.explorer && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => toolbox.toggleActivityBarTab('search')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              搜索 (Search)
            </span>
            {toolbox.activityBarTabs.search && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => toolbox.toggleActivityBarTab('inspector')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              属性检查器 (Inspector)
            </span>
            {toolbox.activityBarTabs.inspector && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => toolbox.toggleActivityBarTab('problems')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
              问题诊断 (Problems)
            </span>
            {toolbox.activityBarTabs.problems && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <div className="my-1.5 border-t border-slate-100" />

          {/* Section 2: ActivityBar Position (左、上、下、右) */}
          <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            活动栏停靠位置 (左、上、下、右)
          </div>

          <button
            onClick={() => {
              toolbox.setActivityBarPosition('left');
              setContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
              靠左侧 (Left)
            </span>
            {isLeft && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => {
              toolbox.setActivityBarPosition('top');
              setContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
              靠顶部 (Top)
            </span>
            {isTop && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => {
              toolbox.setActivityBarPosition('bottom');
              setContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
              靠底部 (Bottom)
            </span>
            {isBottom && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => {
              toolbox.setActivityBarPosition('right');
              setContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <PanelRight className="w-3.5 h-3.5 text-slate-500" />
              靠右侧 (Right)
            </span>
            {isRight && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <div className="my-1.5 border-t border-slate-100" />

          {/* Section 3: Compact toggle */}
          <button
            onClick={() => {
              toolbox.toggleActivityBarCompact();
              setContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>紧凑模式 (Compact Mode)</span>
            {toolbox.activityBarCompact && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <div className="my-1.5 border-t border-slate-100" />

          {/* Section 4: Actions */}
          <button
            onClick={() => {
              toolbox.setActivityBarVisible(false);
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <EyeOff className="w-3.5 h-3.5 text-slate-400" />
            隐藏活动栏 (Hide Activity Bar)
          </button>

          <button
            onClick={() => {
              toolbox.resetActivityBar();
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            重置活动栏 (Reset Activity Bar)
          </button>
        </div>
      )}
    </nav>
  );
};
