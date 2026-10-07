import React, { useState } from 'react';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import { DockingHost } from './DockingHost';
import { QuickToolbar } from './QuickToolbar';
import { ChemToolsBox } from './ChemToolsBox';

export const WorkbenchHost: React.FC = () => {
  const toolbox = useToolboxStore();
  const [hoverSnapEdge, setHoverSnapEdge] = useState<DockPosition | null>(null);

  const isQuickTop = toolbox.quickToolbarVisible && toolbox.quickToolbarDock === 'top';
  const isQuickBottom = toolbox.quickToolbarVisible && toolbox.quickToolbarDock === 'bottom';
  const isQuickLeft = toolbox.quickToolbarVisible && toolbox.quickToolbarDock === 'left';
  const isQuickRight = toolbox.quickToolbarVisible && toolbox.quickToolbarDock === 'right';
  const isQuickFloating = toolbox.quickToolbarVisible && toolbox.quickToolbarDock === 'floating';

  const isChemTop = toolbox.chemToolsVisible && toolbox.chemToolsDock === 'top';
  const isChemBottom = toolbox.chemToolsVisible && toolbox.chemToolsDock === 'bottom';
  const isChemLeft = toolbox.chemToolsVisible && toolbox.chemToolsDock === 'left';
  const isChemRight = toolbox.chemToolsVisible && toolbox.chemToolsDock === 'right';
  const isChemFloating = toolbox.chemToolsVisible && toolbox.chemToolsDock === 'floating';

  const hasTopDock = isQuickTop || isChemTop;
  const hasBottomDock = isQuickBottom || isChemBottom;
  const hasLeftDock = isQuickLeft || isChemLeft;
  const hasRightDock = isQuickRight || isChemRight;

  return (
    <div
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-50 select-none"
    >
      {/* 1. Top Dock Zone: When docked here, canvas & middle area automatically yield space */}
      {hasTopDock && (
        <div className="shrink-0 bg-white border-b border-slate-200/90 z-20 flex flex-col shadow-2xs">
          {isQuickTop && <QuickToolbar onDragSnapChange={setHoverSnapEdge} />}
          {isChemTop && <ChemToolsBox onDragSnapChange={setHoverSnapEdge} />}
        </div>
      )}

      {/* 2. Middle Row: Left Dock Zone + Central DockingHost + Right Dock Zone */}
      <div className="flex-1 flex w-full h-full overflow-hidden relative">
        {/* Left Dock Zone: When docked here, canvas yields space */}
        {hasLeftDock && (
          <div className="shrink-0 bg-white border-r border-slate-200/90 z-20 flex flex-row shadow-2xs">
            {isChemLeft && <ChemToolsBox onDragSnapChange={setHoverSnapEdge} />}
            {isQuickLeft && <QuickToolbar onDragSnapChange={setHoverSnapEdge} />}
          </div>
        )}

        {/* Central Editor & Dockview: Yields space to all 4 edges cleanly */}
        <div className="flex-1 w-full h-full overflow-hidden relative bg-slate-50">
          <DockingHost />
        </div>

        {/* Right Dock Zone: When docked here, canvas yields space */}
        {hasRightDock && (
          <div className="shrink-0 bg-white border-l border-slate-200/90 z-20 flex flex-row shadow-2xs">
            {isQuickRight && <QuickToolbar onDragSnapChange={setHoverSnapEdge} />}
            {isChemRight && <ChemToolsBox onDragSnapChange={setHoverSnapEdge} />}
          </div>
        )}
      </div>

      {/* 3. Bottom Dock Zone: When docked here, canvas yields space */}
      {hasBottomDock && (
        <div className="shrink-0 bg-white border-t border-slate-200/90 z-20 flex flex-col shadow-2xs">
          {isQuickBottom && <QuickToolbar onDragSnapChange={setHoverSnapEdge} />}
          {isChemBottom && <ChemToolsBox onDragSnapChange={setHoverSnapEdge} />}
        </div>
      )}

      {/* 4. Floating Overlay Layer (for floating toolboxes & drag snap previews) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {/* Floating QuickToolbar */}
        {isQuickFloating && (
          <div className="pointer-events-auto">
            <QuickToolbar onDragSnapChange={setHoverSnapEdge} />
          </div>
        )}

        {/* Floating ChemToolsBox */}
        {isChemFloating && (
          <div className="pointer-events-auto">
            <ChemToolsBox onDragSnapChange={setHoverSnapEdge} />
          </div>
        )}

        {/* Drag Ghost Snap Zone Preview */}
        {hoverSnapEdge && (
          <div
            className={`pointer-events-none absolute z-50 rounded-xl border-2 border-dashed border-sky-500 bg-sky-500/15 backdrop-blur-2xs flex items-center justify-center font-semibold text-xs text-sky-700 animate-pulse transition-all ${
              hoverSnapEdge === 'top'
                ? 'top-2 left-6 right-6 h-11'
                : hoverSnapEdge === 'bottom'
                ? 'bottom-2 left-6 right-6 h-11'
                : hoverSnapEdge === 'left'
                ? 'left-2 top-6 bottom-6 w-16'
                : 'right-2 top-6 bottom-6 w-16'
            }`}
          >
            {hoverSnapEdge === 'top' && '⚡ 吸附至顶部 (Snap to Top)'}
            {hoverSnapEdge === 'bottom' && '⚡ 吸附到底部 (Snap to Bottom)'}
            {hoverSnapEdge === 'left' && (
              <span className="[writing-mode:vertical-lr] tracking-widest">吸附至左侧 (Snap to Left)</span>
            )}
            {hoverSnapEdge === 'right' && (
              <span className="[writing-mode:vertical-lr] tracking-widest">吸附至右侧 (Snap to Right)</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
