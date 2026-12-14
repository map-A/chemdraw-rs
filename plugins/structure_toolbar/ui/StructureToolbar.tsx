import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useToolboxStore } from '@/store/toolboxStore';
import { documentStore } from '@/store/documentStore';
import { checkValenceAndStructure } from '@/plugin/structureActions';
import { structureAnalysisStore } from '@plugins/structure_analysis/ui';
import { Sparkles, Search, RefreshCw } from 'lucide-react';
import { useTranslation } from '@/i18n';

export const StructureToolbar: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('structure');

  const tools = [
    {
      id: 'clean',
      title: t('plugin.structure_tb.cleanup', 'Clean Up 2D Structure (⌘K)'),
      onClick: () => void documentStore.cleanUpStructure(),
      icon: <Sparkles className="w-3.5 h-3.5 text-amber-600" />,
    },
    {
      id: 'check',
      title: t('plugin.structure_tb.check_valence', 'Check Valence & Structure'),
      onClick: () => {
        structureAnalysisStore.refreshAnalysis();
        void checkValenceAndStructure();
      },
      icon: <Search className="w-3.5 h-3.5 text-sky-600" />,
    },
    {
      id: 'refresh',
      title: t('plugin.structure_tb.refresh', 'Refresh Properties & Analysis'),
      onClick: () => structureAnalysisStore.refreshAnalysis(),
      icon: <RefreshCw className="w-3.5 h-3.5 text-slate-600" />,
    },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 100;
  const currentCols = Math.max(1, Math.min(tools.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="structure"
      title={t('toolbar_title.structure', 'Structure')}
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
        {tools.map(item => (
          <button
            key={item.id}
            onClick={item.onClick}
            className="w-7 h-7 rounded-md border border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80 flex items-center justify-center transition-all cursor-pointer"
            title={item.title}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
