import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';

export const HighlightColorToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const colors = [
    { id: 'yellow', name: t('plugin.highlight.yellow', 'Yellow'), hex: '#fef08a' },
    { id: 'red', name: t('plugin.highlight.red', 'Red'), hex: '#fecaca' },
    { id: 'green', name: t('plugin.highlight.green', 'Green'), hex: '#bbf7d0' },
    { id: 'blue', name: t('plugin.highlight.blue', 'Blue'), hex: '#bfdbfe' },
    { id: 'purple', name: t('plugin.highlight.purple', 'Purple'), hex: '#e9d5ff' },
    { id: 'orange', name: t('plugin.highlight.orange', 'Orange'), hex: '#fed7aa' },
    { id: 'clear', name: t('plugin.highlight.clear', 'Clear'), hex: 'transparent' },
  ];

  return (
    <DockableToolbarFrame
      toolbarId="highlight_color"
      title={t('toolbar_title.highlight_color', 'Highlight')}
    >
      <div className="flex items-center gap-1">
        {colors.map(c => (
          <button
            key={c.id}
            className={`w-6 h-6 rounded-md border transition-transform hover:scale-110 active:scale-95 shadow-2xs ${
              c.hex === 'transparent'
                ? 'border-dashed border-slate-400 bg-white text-[9px] text-slate-500 flex items-center justify-center font-bold'
                : 'border-slate-300'
            }`}
            style={c.hex !== 'transparent' ? { backgroundColor: c.hex } : {}}
            onClick={() => {
              if (c.hex === 'transparent') {
                store.applyFillColor('none');
              } else {
                store.setCurrentColor(c.hex);
              }
            }}
            title={t('plugin.highlight.color_tip', 'Highlight color: {name}', { name: c.name })}
          >
            {c.hex === 'transparent' && '×'}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
