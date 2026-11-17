import { featureRegistry } from '../../plugin/featureRegistry';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useToolboxStore } from '../../store/toolboxStore';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { SearchPanel } from '../panels/SearchPanel';
import { ActivityBar } from './ActivityBar';
import { pluginRegistry } from '../../plugin/pluginRegistry';
import { ErrorBoundary } from '../common/ErrorBoundary';

/**
 * SideBarBox
 * 
 * Strictly aligned with ChemDraw-GPUI Slot 2B:
 * - Independent rounded card (rounded-lg border border-slate-200/90 shadow-xs bg-white) with p-1.5 outer margin
 * - Clear 5px vertical sash splitter cleanly separating from central editor workspace
 */
export const SideBarBox: React.FC = () => {
  const toolbox = useToolboxStore();
  const [isResizing, setIsResizing] = useState(false);
  const [, setFeatureVersion] = useState(0);

  // Re-render when dynamically loaded feature panels are registered or updated
  useEffect(() => {
    return featureRegistry.subscribe(() => {
      setFeatureVersion(v => v + 1);
    });
  }, []);

  // Auto fallback to explorer if currently active plugin tab is uninstalled
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      const tab = toolbox.activeActivityTab;
      if (tab !== 'explorer' && tab !== 'search') {
        if (!pluginRegistry.isSidebarTabInstalled(tab)) {
          toolbox.setActiveActivityTab('explorer');
        }
      }
    });
  }, [toolbox]);

  const isLeft = toolbox.activityBarPosition !== 'right';
  const asideRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = toolbox.sidebarWidth;
    let currentWidth = startWidth;
    let rafId: number | null = null;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const rawWidth = isLeft ? startWidth + deltaX : startWidth - deltaX;
      currentWidth = Math.max(180, Math.min(rawWidth, 600));

      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (asideRef.current) {
          asideRef.current.style.width = `${currentWidth}px`;
        }
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      toolbox.setSidebarWidth(currentWidth);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [isLeft, toolbox]);

  if (!toolbox.sidebarVisible) {
    return null;
  }

  return (
    <div className={`h-full flex ${isLeft ? 'flex-row' : 'flex-row-reverse'} shrink-0 select-none z-10`}>
      {/* 1. Sidebar Card Container with p-1.5 outer margin (matching GPUI Slot 2B) */}
      <div
        ref={asideRef}
        style={{ width: `${toolbox.sidebarWidth}px` }}
        className="h-full p-1.5 overflow-hidden flex flex-col"
      >
        <aside
          aria-label="Primary SideBar"
          className="size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col"
        >
          {/* Horizontal Activity Bar when docked at Top */}
          {toolbox.activityBarVisible && toolbox.activityBarPosition === 'top' && (
            <ActivityBar layoutMode="horizontal" />
          )}

          {/* Main Box Viewlet Content */}
          <div className="flex-1 overflow-auto relative bg-white">
            {toolbox.activeActivityTab === 'explorer' && <ExplorerPanel />}
            {toolbox.activeActivityTab === 'search' && <SearchPanel />}
            {(() => {
              const tab = toolbox.activeActivityTab;
              if (tab !== 'explorer' && tab !== 'search') {
                const FeatPanel = featureRegistry.getPanel(tab);
                if (FeatPanel) {
                  return (
                    <ErrorBoundary
                      fallbackTitle={`Plugin panel [${tab}] runtime error`}
                      onReset={() => toolbox.setActiveActivityTab('explorer')}
                    >
                      <FeatPanel />
                    </ErrorBoundary>
                  );
                }
              }
              return null;
            })()}
          </div>

          {/* Horizontal Activity Bar when docked at Bottom */}
          {toolbox.activityBarVisible && toolbox.activityBarPosition === 'bottom' && (
            <ActivityBar layoutMode="horizontal" />
          )}
        </aside>
      </div>

      {/* 2. Vertical Splitter Sash (5px) cleanly separating Left Sidebar from Central Workspace */}
      <div
        onMouseDown={handleMouseDown}
        onDoubleClick={() => toolbox.setSidebarWidth(250)}
        className={`w-1.5 h-full cursor-col-resize transition-colors flex items-center justify-center ${
          isResizing ? 'bg-sky-500 ring-2 ring-sky-300' : 'bg-transparent hover:bg-sky-400/80'
        }`}
        title="拖动调整侧边栏宽度 (双击重置)"
      >
        <div className="h-8 w-0.5 bg-slate-300 rounded-full" />
      </div>
    </div>
  );
};
