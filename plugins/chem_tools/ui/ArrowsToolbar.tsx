import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import type { ChemTool } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { useTranslation } from '@/i18n';

export const ArrowsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('arrows');
  const arrows: { id: ChemTool; label: string }[] = [
    { id: 'arrow_reaction', label: t('plugin.arrows.reaction', 'Reaction Arrow (→)') },
    { id: 'arrow_equilibrium', label: t('plugin.arrows.equilibrium', 'Equilibrium Arrow (⇄)') },
    { id: 'arrow_resonance', label: t('plugin.arrows.resonance', 'Resonance Arrow (↔)') },
    { id: 'arrow_retrosynthetic', label: t('plugin.arrows.retrosynthetic', 'Retrosynthetic Arrow (⇨)') },
    { id: 'arrow_curved', label: t('plugin.arrows.curved', 'Curved Electron-Transfer Arrow (↷)') },
    { id: 'arrow_curved_half', label: t('plugin.arrows.curved_half', 'Single-Electron Radical Arrow (⤻)') },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 68;
  const currentCols = Math.max(1, Math.min(arrows.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="arrows"
      title={t('toolbar_title.arrows', 'Arrows')}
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
        {arrows.map(a => {
          const isActive = store.activeTool === a.id;
          return (
            <button
              key={a.id}
              onClick={() => store.setActiveTool(a.id)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={a.label}
            >
              <ChemIcon name={a.id} size={16} />
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
