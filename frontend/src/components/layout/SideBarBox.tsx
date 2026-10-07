import React, { useState, useCallback, useEffect } from 'react';
import { useToolboxStore } from '../../store/toolboxStore';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { SearchPanel } from '../panels/SearchPanel';
import { RetrosynthesisPanel } from '../panels/plugins/RetrosynthesisPanel';
import { ElnPanel } from '../panels/plugins/ElnPanel';
import { LibraryPanel } from '../panels/plugins/LibraryPanel';
import { ActivityBar } from './ActivityBar';
import { pluginRegistry } from '../../plugin/pluginRegistry';

export const SideBarBox: React.FC = () => {
  const toolbox = useToolboxStore();
  const [isResizing, setIsResizing] = useState(false);

  // Auto fallback to explorer if currently active plugin tab is uninstalled
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      const tab = toolbox.activeActivityTab;
      if (
        (tab === 'retrosynthesis' && !pluginRegistry.isPluginInstalled('chemdraw.plugin.retrosynthesis')) ||
        (tab === 'eln' && !pluginRegistry.isPluginInstalled('chemdraw.plugin.eln')) ||
        (tab === 'library' && !pluginRegistry.isPluginInstalled('chemdraw.plugin.chem_library'))
      ) {
        toolbox.setActiveActivityTab('explorer');
      }
    });
  }, [toolbox]);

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

  if (!toolbox.sidebarVisible) {
    return null;
  }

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

      {/* Main Box Viewlet Content */}
      <div className="flex-1 overflow-hidden relative bg-white">
        {toolbox.activeActivityTab === 'explorer' && <ExplorerPanel />}
        {toolbox.activeActivityTab === 'search' && <SearchPanel />}
        {toolbox.activeActivityTab === 'retrosynthesis' && pluginRegistry.isPluginInstalled('chemdraw.plugin.retrosynthesis') && <RetrosynthesisPanel />}
        {toolbox.activeActivityTab === 'eln' && pluginRegistry.isPluginInstalled('chemdraw.plugin.eln') && <ElnPanel />}
        {toolbox.activeActivityTab === 'library' && pluginRegistry.isPluginInstalled('chemdraw.plugin.chem_library') && <LibraryPanel />}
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
    </aside>
  );
};
