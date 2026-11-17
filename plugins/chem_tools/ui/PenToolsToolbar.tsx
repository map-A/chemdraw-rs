import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { PenTool, MousePointer } from 'lucide-react';

export const PenToolsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('pen_tools');

  const tools = [
    { tool: 'bond_single', title: '贝塞尔曲线钢笔 (Bezier Pen)', icon: <PenTool className="w-3.5 h-3.5" /> },
    { tool: 'lasso', title: '锚点编辑与选择 (Anchor Select)', icon: <MousePointer className="w-3.5 h-3.5" /> },
  ] as const;

  const curWidth = toolbarConfig?.size?.width ?? 68;
  const currentCols = Math.max(1, Math.min(tools.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="pen_tools"
      title="贝塞尔钢笔 (Pen Tools)"
      defaultWidth={68}
      minWidth={36}
      contentClassName="p-0 overflow-hidden"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${currentCols}, 28px)`,
          gap: '4px',
          padding: '3px',
        }}
        className="w-full h-full select-none items-start content-start overflow-hidden"
      >
        {tools.map(t => {
          const isActive = store.activeTool === t.tool;
          return (
            <button
              key={t.title}
              onClick={() => store.setActiveTool(t.tool)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={t.title}
            >
              {t.icon}
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
