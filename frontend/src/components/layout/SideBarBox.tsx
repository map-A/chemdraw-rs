import { featureRegistry } from '../../plugin/featureRegistry';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useToolboxStore } from '../../store/toolboxStore';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { SearchPanel } from '../panels/SearchPanel';
import { ActivityBar } from './ActivityBar';
import { pluginRegistry } from '../../plugin/pluginRegistry';
import { ErrorBoundary } from '../common/ErrorBoundary';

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

  // Handle Drag Resizing with direct DOM styling during drag for 60fps smoothness
  const asideRef = useRef<HTMLElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    const startX = e.clientX;
    const startWidth = toolbox.sidebarWidth;
    let currentWidth = startWidth;
    let rafId: number | null = null;

    // Prevent text selection and add col-resize cursor globally while dragging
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

  // Double click splitter to reset width
  const handleDoubleClickSplitter = () => {
    toolbox.setSidebarWidth(250);
  };

  if (!toolbox.sidebarVisible) {
    return null;
  }

  return (
    <aside
      ref={asideRef}
      aria-label="Primary SideBar"
      style={{ width: `${toolbox.sidebarWidth}px` }}
      className={`h-full flex flex-col bg-slate-50 ${
        isLeft ? 'border-r' : 'border-l'
      } border-slate-200 select-none shrink-0 relative ${
        isResizing ? '' : 'transition-[width] duration-75'
      }`}
    >
      {/* 0. Horizontal Activity Bar when docked at Top */}
      {toolbox.activityBarVisible && toolbox.activityBarPosition === 'top' && (
        <ActivityBar layoutMode="horizontal" />
      )}

      {/* Main Box Viewlet Content */}
      <div className="flex-1 overflow-hidden relative bg-white">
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
        title="Drag to adjust width (Double click to reset)"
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
