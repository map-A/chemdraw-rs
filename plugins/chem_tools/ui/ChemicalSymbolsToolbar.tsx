import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import type { ChemTool } from '@/types/chem';
import { useTranslation } from '@/i18n';

export const ChemicalSymbolsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('chemical_symbols');
  const symbols: { id: ChemTool; label: string; text: string }[] = [
    { id: 'charge_plus', label: t('plugin.symbols.plus', 'Plus Charge (+)'), text: '⊕' },
    { id: 'charge_minus', label: t('plugin.symbols.minus', 'Minus Charge (-)'), text: '⊖' },
    { id: 'radical', label: t('plugin.symbols.radical', 'Radical (·)'), text: '•' },
    { id: 'lone_pair', label: t('plugin.symbols.lone_pair', 'Lone Pair (:)'), text: '••' },
    { id: 'delta_plus', label: t('plugin.symbols.delta_plus', 'Partial Positive (δ+)'), text: 'δ+' },
    { id: 'delta_minus', label: t('plugin.symbols.delta_minus', 'Partial Negative (δ-)'), text: 'δ−' },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 100;
  const currentCols = Math.max(1, Math.min(symbols.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="chemical_symbols"
      title={t('toolbar_title.chemical_symbols', 'Chemical Symbols')}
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
        {symbols.map(s => {
          const isActive = store.activeTool === s.id;
          return (
            <button
              key={s.id}
              onClick={() => store.setActiveTool(s.id)}
              className={`w-7 h-7 rounded-md border font-mono font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={s.label}
            >
              {s.text}
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
