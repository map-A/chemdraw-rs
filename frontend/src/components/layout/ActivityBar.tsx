import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Files,
  Search,
  Terminal,
  AlertCircle,
  FileText,
  SlidersHorizontal,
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
import { useTranslation } from '../../i18n';
import {
  useToolboxStore,
  type ActivityTab,
  type ActivityBarTabsVisibility,
} from '../../store/toolboxStore';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { pluginRegistry } from '../../plugin/pluginRegistry';

const PLUGIN_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Files,
  Search,
  Terminal,
  AlertCircle,
  FileText,
  SlidersHorizontal,
  GitFork,
  BookMarked,
  Layers,
  Settings,
  Puzzle,
  Bot,
};

function resolvePluginIcon(iconName?: string): React.ComponentType<{ className?: string }> {
  if (iconName && PLUGIN_ICON_MAP[iconName]) {
    return PLUGIN_ICON_MAP[iconName];
  }
  return Puzzle;
}

interface ActivityBarProps {
  layoutMode?: 'vertical' | 'horizontal';
}

export const ActivityBar: React.FC<ActivityBarProps> = ({ layoutMode }) => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const layout = useWorkbenchLayout();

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

  const primaryViewIds = layout.slotViews.primary_sidebar || [];

  const handleTabClick = (tab: ActivityTab) => {
    if (layout.activeTabs.primary_sidebar === tab && layout.primarySidebarVisible) {
      if (!isHorizontal) {
        workbenchLayoutStore.togglePrimarySidebar();
      }
    } else {
      workbenchLayoutStore.setActiveTab('primary_sidebar', tab);
    }
  };

  const handleTabDoubleClick = (_tab: ActivityTab) => {
    workbenchLayoutStore.togglePrimarySidebar();
  };

  const isLeft = toolbox.activityBarPosition === 'left';
  const isRight = toolbox.activityBarPosition === 'right';
  const isTop = toolbox.activityBarPosition === 'top';
  const isBottom = toolbox.activityBarPosition === 'bottom';

  const isCompact = toolbox.activityBarCompact;

  // Active indicator position
  const renderIndicator = (isActive: boolean) => {
    if (!isActive || !layout.primarySidebarVisible) return null;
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

  interface TabItem {
    id: ActivityTab;
    key: keyof ActivityBarTabsVisibility;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    pluginId?: string;
  }

  const tabsConfig: TabItem[] = [
    {
      id: 'explorer' as ActivityTab,
      key: 'explorer' as keyof ActivityBarTabsVisibility,
      title: t('activity.explorer', 'Explorer (⌘B)'),
      icon: Files,
    },
    {
      id: 'search' as ActivityTab,
      key: 'search' as keyof ActivityBarTabsVisibility,
      title: t('activity.search', 'Search'),
      icon: Search,
    },
    {
      id: 'terminal' as ActivityTab,
      key: 'terminal' as keyof ActivityBarTabsVisibility,
      title: t('panel.terminal', 'Terminal'),
      icon: Terminal,
    },
    {
      id: 'problems' as ActivityTab,
      key: 'problems' as keyof ActivityBarTabsVisibility,
      title: t('panel.problems', 'Problems'),
      icon: AlertCircle,
    },
    {
      id: 'output' as ActivityTab,
      key: 'output' as keyof ActivityBarTabsVisibility,
      title: t('panel.output', 'Output'),
      icon: FileText,
    },
    {
      id: 'inspector' as ActivityTab,
      key: 'inspector' as keyof ActivityBarTabsVisibility,
      title: t('sidebar.properties_inspector', 'Inspector'),
      icon: SlidersHorizontal,
    },
  ];

  // Dynamically resolve any installed external/standalone plugins configured for sidebar
  const dynamicTabs = useMemo(() => {
    return pluginRegistry.getInstalledPlugins()
      .filter(p => (p.slot === 'sidebar' || p.slotConfig?.slot === 'sidebar') && p.slotConfig?.id)
      .filter(p => !tabsConfig.some(tc => tc.id === p.slotConfig?.id || (tc.pluginId && tc.pluginId === p.id)))
      .map(p => {
        const cfg = p.slotConfig!;
        return {
          id: cfg.id as ActivityTab,
          key: cfg.id as keyof ActivityBarTabsVisibility,
          title: t(`plugin_meta.${p.id}.tab`, cfg.title || p.name),
          icon: resolvePluginIcon(cfg.icon),
          pluginId: p.id,
        };
      });
  }, [pluginVersion, t]);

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
      id="activity-bar"
      aria-label="Activity Bar"
      onContextMenu={handleContextMenu}
      className={`${barClass} select-none z-20 shrink-0 relative`}
    >
      {/* Primary navigation icons (文档 / 搜索 / 终端 / 逆合成 / ELN / 分子库) - 支持拖拽调整位置 */}
      <div
        className={`flex ${
          isHorizontal ? 'flex-row gap-1' : 'flex-col gap-1.5'
        } items-center`}
      >
        {[...allTabs]
          .filter((tab) => primaryViewIds.includes(tab.id))
          .filter((tab) => !tab.pluginId || pluginRegistry.isPluginInstalled(tab.pluginId))
          .sort((a, b) => {
            const orderA = toolbox.activityBarTabOrder.indexOf(a.id);
            const orderB = toolbox.activityBarTabOrder.indexOf(b.id);
            return (orderA === -1 ? 99 : orderA) - (orderB === -1 ? 99 : orderB);
          })
          .map((tab) => {
            if (toolbox.activityBarTabs[tab.key] === false) return null;
            const isActive = layout.activeTabs.primary_sidebar === tab.id && layout.primarySidebarVisible;
            const isDragging = draggedTab === tab.id;
            const isDragOver = dragOverTab === tab.id;
            const Icon = tab.icon;

            return (
              <div
                key={tab.id}
                draggable
                style={{ WebkitUserDrag: 'element' } as React.CSSProperties}
                onDragStart={(e) => {
                  workbenchLayoutStore.cancelViewDrag();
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
                  onMouseDown={(e) => {
                    if (e.button === 0) {
                      workbenchLayoutStore.startViewDrag(tab.id, 'primary_sidebar', e.clientX, e.clientY);
                    }
                  }}
                  className={`${btnClass} cursor-grab active:cursor-grabbing transition-transform ${
                    isDragOver ? 'ring-2 ring-sky-500 ring-offset-1 bg-sky-50 text-sky-700' : ''
                  } ${
                    isActive
                      ? 'text-sky-600 bg-white shadow-2xs font-semibold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                  title={`${tab.title} (${t('activity.drag_dock_hint', 'Drag to dock into bottom panel or secondary sidebar')})`}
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
            title={t('settings.title', 'Preferences (⌘,)')}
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
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">{t('activity.views', 'Activity Bar Views')}</div>
          </div>

          {/* Section 1: Views toggles with checkmarks */}
          <button
            onClick={() => toolbox.toggleActivityBarTab('explorer')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Files className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('activity.explorer', 'Explorer')}</span>
            </span>
            {toolbox.activityBarTabs.explorer && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          <button
            onClick={() => toolbox.toggleActivityBarTab('search')}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('activity.search', 'Search')}</span>
            </span>
            {toolbox.activityBarTabs.search && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>

          {/* Dynamically list all installed sidebar plugin tabs */}
          {dynamicTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => toolbox.toggleActivityBarTab(tab.id)}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <tab.icon className="w-3.5 h-3.5 text-slate-500" />
                {tab.title}
              </span>
              {toolbox.activityBarTabs[tab.id] !== false && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
            </button>
          ))}

          <button
            onClick={() => {
              setContextMenu(null);
              window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-sky-50 text-sky-700 text-left font-medium mt-0.5 border-t border-slate-100/70"
          >
            <Puzzle className="w-3.5 h-3.5 text-sky-600" />
                <span>{t('activity.get_plugins', 'Get SideBar Plugins...')}</span>
          </button>

          <div className="my-1.5 border-t border-slate-100" />

          {/* Section 2: ActivityBar Position (左、上、下、右) */}
          <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">{t('activity.position', 'Position')}</div>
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
              {t('titlebar.dock_left', 'Dock Left')}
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
              {t('titlebar.dock_top', 'Dock Top')}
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
              {t('titlebar.dock_bottom', 'Dock Bottom')}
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
              {t('titlebar.dock_right', 'Dock Right')}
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
                <span>{t('activity.compact_mode', 'Compact Mode')}</span>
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
              {t('activity.hide', 'Hide Activity Bar')}
          </button>

          <button
            onClick={() => {
              const order: ActivityTab[] = ['explorer', 'search'];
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
              {t('activity.reset_order', 'Reset Tab Order')}
          </button>

          <button
            onClick={() => {
              toolbox.resetActivityBar();
              setContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              {t('activity.reset_all', 'Reset All Settings')}
          </button>
        </div>
      )}
    </nav>
  );
};