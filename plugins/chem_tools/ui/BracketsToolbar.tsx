import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import type { ChemTool } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { useTranslation } from '@/i18n';

export const BracketsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('brackets');
  const brackets: { id: ChemTool; label: string }[] = [
    { id: 'bracket_polymer', label: t('plugin.brackets.polymer', 'Polymer Bracket [ ]n') },
    { id: 'bracket_square', label: t('plugin.brackets.square', 'Square Bracket [ ]') },
    { id: 'bracket_curve', label: t('plugin.brackets.parenthesis', 'Parentheses ( )') },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 100;
  const currentCols = Math.max(1, Math.min(brackets.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="brackets"
      title={t('toolbar_title.brackets', 'Brackets')}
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
        {brackets.map(b => {
          const isActive = store.activeTool === b.id;
          return (
            <button
              key={b.id}
              onClick={() => store.setActiveTool(b.id)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={b.label}
            >
              <ChemIcon name={b.id} size={16} />
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
