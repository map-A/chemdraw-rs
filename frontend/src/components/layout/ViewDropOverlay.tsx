import React from 'react';
import { useWorkbenchLayout, type DropZone } from '../../store/workbenchLayoutStore';
import { getViewMeta } from '../../store/workbenchViews';
import {
  ArrowDownToLine,
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUpToLine,
  Layers,
} from 'lucide-react';

export const ViewDropOverlay: React.FC = () => {
  const { activeViewDrag } = useWorkbenchLayout();

  if (!activeViewDrag) return null;

  const meta = getViewMeta(activeViewDrag.viewId);
  const Icon = meta.icon;
  const target = activeViewDrag.target;

  const getZoneLabel = (zone: DropZone, slot?: string) => {
    if (slot === 'primary_sidebar' && zone === 'center') {
      return { label: '并入侧边栏 (Add to SideBar)', Icon: Layers };
    }
    switch (zone) {
      case 'center':
        return { label: '放入标签组 (Add Tab)', Icon: Layers };
      case 'left':
        return { label: '向左分屏 (Split Left)', Icon: ArrowLeftToLine };
      case 'right':
        return { label: '向右分屏 (Split Right)', Icon: ArrowRightToLine };
      case 'top':
        return { label: '向上分屏 (Split Top)', Icon: ArrowUpToLine };
      case 'bottom':
        return { label: '向下分屏 (Split Bottom)', Icon: ArrowDownToLine };
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
      {/* 1. Highlighted 5-Way Drop Target Bounding Box */}
      {target && target.rect.width > 0 && target.rect.height > 0 && (() => {
        const { label, Icon: ZoneIcon } = getZoneLabel(target.zone, target.slot);
        return (
          <div
            style={{
              left: `${target.rect.x}px`,
              top: `${target.rect.y}px`,
              width: `${target.rect.width}px`,
              height: `${target.rect.height}px`,
            }}
            className="fixed z-40 p-1 pointer-events-none transition-all duration-75 animate-in fade-in"
          >
            <div className="size-full rounded-lg border-2 border-dashed border-sky-500 bg-sky-500/20 backdrop-blur-xs flex flex-col items-center justify-center gap-2 shadow-lg ring-2 ring-sky-300/50">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-600/95 text-white font-medium text-xs shadow-md">
                <ZoneIcon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </div>
            </div>
          </div>
        );
      })()}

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
          {target ? '松开以落位' : '拖至目标区域'}
        </span>
      </div>
    </div>
  );
};
