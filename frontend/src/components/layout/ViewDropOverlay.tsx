import React from 'react';
import { useWorkbenchLayout, type DockSlot } from '../../store/workbenchLayoutStore';
import { getViewMeta } from '../../store/workbenchViews';
import { ArrowDownToLine, ArrowLeftToLine, ArrowRightToLine } from 'lucide-react';

export const ViewDropOverlay: React.FC = () => {
  const { activeViewDrag } = useWorkbenchLayout();

  if (!activeViewDrag) return null;

  const meta = getViewMeta(activeViewDrag.viewId);
  const Icon = meta.icon;

  const renderSlotDropZone = (slot: DockSlot) => {
    const isTarget = activeViewDrag.targetSlot === slot;
    if (!isTarget) return null;

    let styleObj: React.CSSProperties = {};
    let label = '';
    let SlotIcon = ArrowLeftToLine;

    const primaryEl = document.getElementById('layout-slot-primary');
    const bottomEl = document.getElementById('layout-slot-bottom');
    const secondaryEl = document.getElementById('layout-slot-secondary');
    const workbenchEl = document.getElementById('workbench-root');

    if (slot === 'primary_sidebar') {
      SlotIcon = ArrowLeftToLine;
      label = '停靠至左侧边栏 (Primary SideBar)';
      if (primaryEl) {
        const r = primaryEl.getBoundingClientRect();
        styleObj = { left: r.left, top: r.top, width: r.width, height: r.height };
      } else {
        styleObj = { left: 48, top: 40, width: 260, bottom: 24 };
      }
    } else if (slot === 'bottom_panel') {
      SlotIcon = ArrowDownToLine;
      label = '停靠至下方面板 (Bottom Panel)';
      if (bottomEl) {
        const r = bottomEl.getBoundingClientRect();
        styleObj = { left: r.left, top: r.top, width: r.width, height: r.height };
      } else if (workbenchEl) {
        const r = workbenchEl.getBoundingClientRect();
        styleObj = { left: r.left, top: r.bottom - 220, width: r.width, height: 220 };
      }
    } else if (slot === 'secondary_sidebar') {
      SlotIcon = ArrowRightToLine;
      label = '停靠至右侧边栏 (Secondary SideBar)';
      if (secondaryEl) {
        const r = secondaryEl.getBoundingClientRect();
        styleObj = { left: r.left, top: r.top, width: r.width, height: r.height };
      } else {
        styleObj = { right: 0, top: 40, width: 280, bottom: 24 };
      }
    }

    return (
      <div
        style={styleObj}
        className="fixed z-40 p-1 pointer-events-none transition-all duration-150 animate-in fade-in"
      >
        <div className="size-full rounded-lg border-2 border-dashed border-sky-500 bg-sky-500/15 backdrop-blur-xs flex flex-col items-center justify-center gap-2 shadow-lg ring-2 ring-sky-300/40">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-600 text-white font-medium text-xs shadow-md">
            <SlotIcon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
      {/* 1. Highlighted Drop Zone Box */}
      {activeViewDrag.targetSlot && renderSlotDropZone(activeViewDrag.targetSlot)}

      {/* 2. Dragging Ghost Follower */}
      <div
        style={{
          left: `${activeViewDrag.currentMousePos.x + 14}px`,
          top: `${activeViewDrag.currentMousePos.y + 14}px`,
        }}
        className="fixed z-50 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/95 text-white shadow-xl border border-sky-400 text-xs font-medium backdrop-blur-sm pointer-events-none"
      >
        <Icon className="w-4 h-4 text-sky-400 shrink-0" />
        <span>移动视图:</span>
        <span className="font-semibold text-sky-200">{meta.title}</span>
        <span className="text-[10px] text-slate-400 ml-1">
          {activeViewDrag.targetSlot ? '松开停靠' : '拖至目标区域'}
        </span>
      </div>
    </div>
  );
};
