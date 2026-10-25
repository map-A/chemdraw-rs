import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';

export const CharacterMapWindow: React.FC = () => {
  const chars = [
    'α', 'β', 'γ', 'δ', 'ε', 'θ', 'λ', 'μ',
    'π', 'σ', 'ω', 'Δ', 'Ω', '±', '°C', 'Å',
    '→', '⇄', '↔', '⇌'
  ];

  return (
    <DockableToolbarFrame toolbarId="character_map_window" title="特殊字符映射 (Character Map)" defaultWidth={160} minWidth={120}>
      <div className="flex flex-wrap gap-1 w-full min-w-[120px] p-1">
        {chars.map((ch, idx) => (
          <button
            key={idx}
            onClick={() => {
              navigator.clipboard.writeText(ch);
              const evt = new CustomEvent('chemdraw-notification', {
                detail: { message: `已复制字符 [${ch}] 到剪贴板`, type: 'info' },
              });
              window.dispatchEvent(evt);
            }}
            className="w-6 h-6 rounded bg-white hover:bg-slate-100 border border-slate-200 font-serif text-xs font-semibold shadow-2xs transition-colors"
            title={`点击复制: ${ch}`}
          >
            {ch}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
