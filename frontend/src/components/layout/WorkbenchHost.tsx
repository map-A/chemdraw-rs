import React from 'react';
import { DockingHost } from './DockingHost';

/**
 * WorkbenchHost
 * 
 * Central Work Area strictly aligned with ChemDraw-GPUI Slot 2C:
 * - Unified rounded card with subtle border and shadow (rounded-lg border border-slate-200/90 shadow-xs)
 * - Padded outer margin container (p-1.5 gap-1.5)
 * - Pure free-floating palette overlay (zero canvas-edge dock shelf clutter)
 */
export const WorkbenchHost: React.FC = () => {
  return (
    <div
      id="workbench-root"
      className="flex-1 flex flex-col w-full h-full overflow-hidden relative bg-slate-100/70 p-1.5 gap-1.5 select-none"
    >
      {/* Central Editor Area (Unified Editor Card matching GPUI) */}
      <div className="flex-1 size-full rounded-lg border border-slate-200/90 shadow-xs bg-white overflow-hidden relative">
        <DockingHost />
      </div>
    </div>
  );
};
