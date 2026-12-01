import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { useTranslation } from '@/i18n';

export const RingFillToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('ring_fill');
  const fills = [
    { id: 'cyan', name: t('plugin.ring_fill.cyan', 'Light Cyan'), hex: '#cffafe' },
    { id: 'green', name: t('plugin.ring_fill.green', 'Light Green'), hex: '#dcfce7' },
    { id: 'amber', name: t('plugin.ring_fill.amber', 'Light Amber'), hex: '#fef3c7' },
    { id: 'rose', name: t('plugin.ring_fill.rose', 'Light Rose'), hex: '#ffe4e6' },
    { id: 'indigo', name: t('plugin.ring_fill.indigo', 'Light Indigo'), hex: '#e0e7ff' },
  ];

  const curWidth = toolbarConfig?.size?.width ?? 164;
  const currentCols = Math.max(1, Math.min(fills.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="ring_fill"
      title={t('toolbar_title.ring_fill', 'Ring Fills')}
      defaultWidth={164}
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
        {fills.map(f => {
          const isSelected = store.currentColor === f.hex;
          return (
            <button
              key={f.id}
              className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-slate-200 border-slate-400/80 shadow-xs'
                  : 'border-transparent hover:bg-slate-100'
              }`}
              onClick={() => store.setCurrentColor(f.hex)}
              title={t('plugin.ring_fill.color_tip', 'Ring fill color: {name}', { name: f.name })}
            >
              <span
                className="w-4 h-4 rounded-full border border-slate-300 shadow-2xs"
                style={{ backgroundColor: f.hex }}
              />
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
