import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const HighlightColorToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const colors = [
    { name: 'Yellow', hex: '#fef08a' },
    { name: 'Red', hex: '#fecaca' },
    { name: 'Green', hex: '#bbf7d0' },
    { name: 'Blue', hex: '#bfdbfe' },
    { name: 'Purple', hex: '#e9d5ff' },
    { name: 'Orange', hex: '#fed7aa' },
    { name: 'Clear', hex: 'transparent' },
  ];

  return (
    <DockableToolbarFrame toolbarId="highlight_color" title="高亮着色 (Highlight)">
      <div className="flex items-center gap-1">
        {colors.map(c => (
          <button
            key={c.name}
            className={`w-6 h-6 rounded-md border transition-transform hover:scale-110 active:scale-95 shadow-2xs ${
              c.hex === 'transparent' ? 'border-dashed border-slate-400 bg-white text-[9px] text-slate-500 flex items-center justify-center font-bold' : 'border-slate-300'
            }`}
            style={c.hex !== 'transparent' ? { backgroundColor: c.hex } : {}}
            onClick={() => {
              if (c.hex !== 'transparent') store.setCurrentColor(c.hex);
            }}
            title={`高亮色: ${c.name}`}
          >
            {c.hex === 'transparent' && '×'}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
