import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Files,
  Search,
  GitFork,
  BookMarked,
  Layers,
  Settings,
  Check,
  RotateCcw,
  EyeOff,
  PanelLeft,
  PanelRight,
  ArrowUp,
  ArrowDown,
  Puzzle,
  Bot,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import {
  useToolboxStore,
  type ActivityTab,
  type ActivityBarTabsVisibility,
} from '../../store/toolboxStore';
import { pluginRegistry } from '../../plugin/pluginRegistry';

const PLUGIN_ICON_MAP: Record<string, React.ComponentType<any>> = {
  Files,
  Search,
  GitFork,
  BookMarked,
  Layers,
  Settings,
  Puzzle,
  Bot,
};

function resolvePluginIcon(iconName?: string): React.ComponentType<any> {
  if (iconName && PLUGIN_ICON_MAP[iconName]) {
    return PLUGIN_ICON_MAP[iconName];
  }
  return Puzzle;
}

interface ActivityBarProps {
  layoutMode?: 'vertical' | 'horizontal';
}

export const ActivityBar: React.FC<ActivityBarProps> = ({ layoutMode }) => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const [pluginVersion, setPluginVersion] = useState(0);
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      setPluginVersion((v) => v + 1);
    });
  }, []);

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);
  const [draggedTab, setDraggedTab] = useState<ActivityTab | null>(null);
  const [dragOverTab, setDragOverTab] = useState<ActivityTab | null>(null);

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

    const menuWidth = 240;
    const menuHeight = 460;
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
      id: 'retrosynthesis' as ActivityTab,
      key: 'retrosynthesis' as keyof ActivityBarTabsVisibility,
      title: '逆合成路线树 (Retrosynthesis)',
      icon: GitFork,
      pluginId: 'chemdraw.plugin.retrosynthesis',
    },
    {
      id: 'eln' as ActivityTab,
      key: 'eln' as keyof ActivityBarTabsVisibility,
      title: 'ELN 实验记录本 (Lab Notebook)',
      icon: BookMarked,
      pluginId: 'chemdraw.plugin.eln',
    },
    {
      id: 'library' as ActivityTab,
      key: 'library' as keyof ActivityBarTabsVisibility,
      title: '分子库筛选抽屉 (Screening Drawer)',
      icon: Layers,
      pluginId: 'chemdraw.plugin.chem_library',
    },

  ];

  // Dynamically resolve any installed external/standalone plugins configured for sidebar
  const dynamicTabs = useMemo(() => {
    return pluginRegistry.getInstalledPlugins()
      .filter(p => (p.slot === 'sidebar' || p.slotConfig?.slot === 'sidebar') && p.slotConfig?.id)
      .filter(p => !tabsConfig.some(tc => tc.id === p.slotConfig?.id || tc.pluginId === p.id))
      .map(p => {
        const cfg = p.slotConfig!;
        return {
          id: cfg.id as ActivityTab,
          key: cfg.id as keyof ActivityBarTabsVisibility,
          title: cfg.title || p.name,
          icon: resolvePluginIcon(cfg.icon),
          pluginId: p.id,
        };
      });
  }, [pluginVersion]);

  const allTabs = useMemo(() => [...tabsConfig, ...dynamicTabs], [tabsConfig, dynamicTabs]);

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
      {/* Primary navigation icons (文档 / 搜索 / 逆合成 / ELN / 分子库) - 支持拖拽调整位置 */}
      <div
        className={`flex ${
          isHorizontal ? 'flex-row gap-1' : 'flex-col gap-1.5'
        } items-center`}
      >
        {[...allTabs]
          .filter((tab) => !tab.pluginId || pluginRegistry.isPluginInstalled(tab.pluginId))
          .sort((a, b) => {
            const orderA = toolbox.activityBarTabOrder.indexOf(a.id);
            const orderB = toolbox.activityBarTabOrder.indexOf(b.id);
            return (orderA === -1 ? 99 : orderA) - (orderB === -1 ? 99 : orderB);
          })
          .map((tab) => {
            if (!toolbox.activityBarTabs[tab.key]) return null;
            const isActive = toolbox.activeActivityTab === tab.id && toolbox.sidebarVisible;
            const isDragging = draggedTab === tab.id;
            const isDragOver = dragOverTab === tab.id;
            const Icon = tab.icon;

            return (
              <div
                key={tab.id}
                draggable
                style={{ WebkitUserDrag: 'element' } as React.CSSProperties}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', tab.id);
                  e.dataTransfer.effectAllowed = 'move';
                  setDraggedTab(tab.id);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  if (draggedTab && draggedTab !== tab.id && dragOverTab !== tab.id) {
                    setDragOverTab(tab.id);
                  }
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    if (dragOverTab === tab.id) setDragOverTab(null);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const sourceId = (e.dataTransfer.getData('text/plain') || draggedTab) as ActivityTab;
                  if (sourceId && sourceId !== tab.id) {
                    toolbox.moveActivityBarTab(sourceId, tab.id);
                  }
                  setDraggedTab(null);
                  setDragOverTab(null);
                }}
                onDragEnd={() => {
                  setDraggedTab(null);
                  setDragOverTab(null);
                }}
                className={`relative group ${isDragging ? 'opacity-30' : ''}`}
              >
                {/* Visual drop indicator line */}
                {isDragOver && (
                  <div
                    className={`absolute ${
                      isHorizontal ? '-left-1 top-1 bottom-1 w-1' : '-top-1 left-1 right-1 h-1'
                    } bg-sky-500 rounded-full z-30 shadow-xs pointer-events-none`}
                  />
                )}
                <button
                  type="button"
                  className={`${btnClass} cursor-grab active:cursor-grabbing transition-transform ${
                    isDragOver ? 'ring-2 ring-sky-500 ring-offset-1 bg-sky-50 text-sky-700' : ''
                  } ${
                    isActive
                      ? 'text-sky-600 bg-white shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                  title={`${tab.title} (按住可拖拽调整位置)`}
                  onClick={() => handleTabClick(tab.id)}
                  onDoubleClick={() => handleTabDoubleClick(tab.id)}
                >
                  {renderIndicator(isActive)}
                  <Icon className={iconClass} />
                </button>
              </div>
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
          type="button"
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
          className="fixed z-50 bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 w-60 text-xs text-slate-700 font-normal animate-in fade-in zoom-in-95 duration-100"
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

          {pluginRegistry.isPluginInstalled('chemdraw.plugin.retrosynthesis') && (
            <button
              onClick={() => toolbox.toggleActivityBarTab('retrosynthesis')}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <GitFork className="w-3.5 h-3.5 text-slate-500" />
                逆合成路线树 (Retrosynthesis)
              </span>
              {toolbox.activityBarTabs.retrosynthesis && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
            </button>
          )}

          {pluginRegistry.isPluginInstalled('chemdraw.plugin.eln') && (
            <button
              onClick={() => toolbox.toggleActivityBarTab('eln')}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <BookMarked className="w-3.5 h-3.5 text-slate-500" />
                ELN 实验记录本 (Notebook)
              </span>
              {toolbox.activityBarTabs.eln && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
            </button>
          )}

          {pluginRegistry.isPluginInstalled('chemdraw.plugin.chem_library') && (
            <button
              onClick={() => toolbox.toggleActivityBarTab('library')}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-slate-500" />
                分子库筛选抽屉 (Library)
              </span>
              {toolbox.activityBarTabs.library && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
            </button>
          )}

          <button
            onClick={() => {
              setContextMenu(null);
              window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-sky-50 text-sky-700 text-left font-medium mt-0.5 border-t border-slate-100/70"
          >
            <Puzzle className="w-3.5 h-3.5 text-sky-600" />
            <span>获取侧边栏插件 (插件中心)...</span>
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
              const order: ActivityTab[] = ['explorer', 'search'];
              if (pluginRegistry.isPluginInstalled('chemdraw.plugin.retrosynthesis')) order.push('retrosynthesis');
              if (pluginRegistry.isPluginInstalled('chemdraw.plugin.eln')) order.push('eln');
              if (pluginRegistry.isPluginInstalled('chemdraw.plugin.chem_library')) order.push('library');
              for (const p of pluginRegistry.getInstalledPlugins()) {
                if ((p.slot === 'sidebar' || p.slotConfig?.slot === 'sidebar') && p.slotConfig?.id) {
                  if (!order.includes(p.slotConfig.id as ActivityTab)) order.push(p.slotConfig.id as ActivityTab);
                }
              }
              toolbox.setActivityBarTabOrder(order);
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            重置图标排序 (Reset Tab Order)
          </button>

          <button
            onClick={() => {
              toolbox.resetActivityBar();
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            重置活动栏全部设置 (Reset All)
          </button>
        </div>
      )}
    </nav>
  );
};
