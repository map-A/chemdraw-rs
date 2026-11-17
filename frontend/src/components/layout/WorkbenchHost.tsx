import React, { useState, useRef, useEffect } from 'react';
import { useToolboxStore } from '../../store/toolboxStore';
import { DockingHost } from './DockingHost';
import { TerminalPanel } from '../panels/TerminalPanel';
import { ExplorerPanel } from '../panels/ExplorerPanel';
import { Terminal as TerminalIcon, X, AlertCircle, FileText, FolderTree } from 'lucide-react';
import { useTranslation } from '../../i18n';

/**
 * WorkbenchHost
 * 
 * Central Work Area strictly aligned with ChemDraw-GPUI Slot 2C:
 * - Upper Section: Central Editor Area (Unified Editor Card matching GPUI)
 * - Lower Section: Bottom Panel Drawer (holding Terminal, Explorer, Output, Problems with smooth resize Sash)
 * - Strictly bounded within the middle column: DOES NOT overlap or occupy the right sidebar!
 */
export const WorkbenchHost: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const [activeTab, setActiveTab] = useState<'terminal' | 'explorer' | 'problems' | 'output'>('terminal');
  const [isSashDragging, setIsSashDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFocus = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail === 'explorer_bottom') {
        setActiveTab('explorer');
        toolbox.setBottomPanelVisible(true);
      } else if (custom.detail === 'terminal' || custom.detail === 'panel') {
        setActiveTab('terminal');
        toolbox.setBottomPanelVisible(true);
      }
    };
    window.addEventListener('chemdraw-focus-panel', handleFocus);
    return () => window.removeEventListener('chemdraw-focus-panel', handleFocus);
  }, [toolbox]);

  const handleSashMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const startY = e.clientY;
    const startHeight = toolbox.bottomPanelHeight;
    setIsSashDragging(true);
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (ev: MouseEvent) => {
      const deltaY = startY - ev.clientY; // dragging upwards increases height
      const newHeight = Math.max(100, Math.min(window.innerHeight - 200, startHeight + deltaY));
      toolbox.setBottomPanelHeight(newHeight);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsSashDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      ref={containerRef}
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-100/70 p-1.5 gap-1.5 select-none min-w-0"
    >
      {/* 1. Core Central Section: Unified Editor Card matching GPUI Slot 2C */}
      <div className="flex-1 size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden relative min-h-0">
        <DockingHost />
      </div>

      {/* 2. Lower Terminal / Bottom Panel Drawer with Draggable Sash strictly matching GPUI render_bottom_panel */}
      {toolbox.bottomPanelVisible && (
        <div className="flex flex-col w-full shrink-0">
          {/* Horizontal Splitter Sash (5px) matching GPUI */}
          <div
            onMouseDown={handleSashMouseDown}
            className={`h-1.5 w-full cursor-row-resize rounded-full transition-colors flex items-center justify-center my-0.5 ${
              isSashDragging ? 'bg-sky-500 ring-2 ring-sky-300' : 'bg-slate-200 hover:bg-sky-400/80'
            }`}
            title="拖动调整下方面板高度"
          >
            <div className="w-8 h-0.5 bg-slate-400 rounded-full" />
          </div>

          {/* Drawer Card (GPUI Card style: rounded_lg border shadow_sm bg_white) */}
          <div
            style={{ height: `${toolbox.bottomPanelHeight}px` }}
            className="w-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden flex flex-col min-h-0"
          >
            {/* Drawer Micro-Header (28px) with Tabs & Controls */}
            <div className="h-7 px-2 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs select-none shrink-0">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveTab('terminal')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                    activeTab === 'terminal'
                      ? 'bg-white text-sky-700 shadow-2xs border border-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <TerminalIcon className="w-3.5 h-3.5 text-sky-600" />
                  <span>{t('panel.terminal', 'Terminal')}</span>
                </button>

                <button
                  onClick={() => setActiveTab('explorer')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                    activeTab === 'explorer'
                      ? 'bg-white text-sky-700 shadow-2xs border border-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <FolderTree className="w-3.5 h-3.5 text-sky-600" />
                  <span>{t('panel.explorer', 'Explorer')}</span>
                </button>

                <button
                  onClick={() => setActiveTab('problems')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                    activeTab === 'problems'
                      ? 'bg-white text-sky-700 shadow-2xs border border-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t('panel.problems', 'Problems')}</span>
                </button>

                <button
                  onClick={() => setActiveTab('output')}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                    activeTab === 'output'
                      ? 'bg-white text-sky-700 shadow-2xs border border-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('panel.output', 'Output')}</span>
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => toolbox.setBottomPanelVisible(false)}
                  className="p-1 hover:bg-slate-200/80 rounded text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  title="关闭下方面板 (⌘J)"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 w-full h-full overflow-hidden bg-white">
              {activeTab === 'terminal' && (
                <div className="w-full h-full bg-slate-900 text-slate-100 overflow-hidden">
                  <TerminalPanel />
                </div>
              )}
              {activeTab === 'explorer' && (
                <div className="w-full h-full bg-white overflow-auto p-2">
                  <ExplorerPanel />
                </div>
              )}
              {activeTab === 'problems' && (
                <div className="w-full h-full bg-slate-900 text-slate-100 overflow-hidden">
                  <TerminalPanel />
                </div>
              )}
              {activeTab === 'output' && (
                <div className="w-full h-full bg-slate-900 text-slate-100 overflow-hidden">
                  <TerminalPanel />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
