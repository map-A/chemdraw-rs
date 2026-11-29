import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useToolboxStore } from '@/store/toolboxStore';
import { executeWasmAction } from '@/plugin/wasmDispatcher';
import { structureAnalysisStore } from '@plugins/structure_analysis/ui';
import { Sparkles, Search, RefreshCw } from 'lucide-react';

export const StructureToolbar: React.FC = () => {
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('structure');

  const tools = [
    {
      id: 'clean',
      title: '2D 结构力导向美化 (Clean Up 2D, ⌘K)',
      onClick: () => executeWasmAction('struct.cleanup'),
      icon: <Sparkles className="w-3.5 h-3.5 text-amber-600" />,
    },
    {
      id: 'check',
      title: '化学价态与结构检查 (Check Valence)',
      onClick: () => structureAnalysisStore.refreshAnalysis(),
      icon: <Search className="w-3.5 h-3.5 text-sky-600" />,
    },
    {
      id: 'refresh',
      title: '重新计算属性与分析 (Refresh)',
      onClick: () => structureAnalysisStore.refreshAnalysis(),
      icon: <RefreshCw className="w-3.5 h-3.5 text-slate-600" />,
    },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 100;
  const currentCols = Math.max(1, Math.min(tools.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="structure"
      title="结构整理 (Structure)"
      defaultWidth={100}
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
        {tools.map(t => (
          <button
            key={t.id}
            onClick={t.onClick}
            className="w-7 h-7 rounded-md border border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80 flex items-center justify-center transition-all cursor-pointer"
            title={t.title}
          >
            {t.icon}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
