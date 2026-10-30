import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { executeWasmAction } from '@/plugin/wasmDispatcher';
import { structureAnalysisStore } from '@plugins/structure_analysis/ui';
import { Sparkles, Search, RefreshCw } from 'lucide-react';

export const StructureToolbar: React.FC = () => {
  return (
    <DockableToolbarFrame toolbarId="structure" title="化学结构整理 (Structure)">
      <div className="flex items-center gap-1">
        <button
          onClick={() => executeWasmAction('struct.cleanup')}
          className="flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded text-xs font-medium shadow-2xs transition-colors"
          title="2D 结构力导向美化 (Clean Up 2D, ⌘K)"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Clean 2D</span>
        </button>

        <button
          onClick={() => structureAnalysisStore.refreshAnalysis()}
          className="flex items-center gap-1 px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-300 rounded text-xs font-medium shadow-2xs transition-colors"
          title="化学价态与结构检查 (Check Valence)"
        >
          <Search className="w-3.5 h-3.5 text-sky-600" />
          <span>Check</span>
        </button>

        <button
          onClick={() => structureAnalysisStore.refreshAnalysis()}
          className="p-1 hover:bg-slate-100 rounded text-slate-500 border border-slate-200"
          title="重新计算属性与分析"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
