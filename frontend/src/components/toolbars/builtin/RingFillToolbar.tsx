import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const RingFillToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const fills = [
    { name: 'Light Cyan', hex: '#cffafe' },
    { name: 'Light Green', hex: '#dcfce7' },
    { name: 'Light Amber', hex: '#fef3c7' },
    { name: 'Light Rose', hex: '#ffe4e6' },
    { name: 'Light Indigo', hex: '#e0e7ff' },
  ];

  return (
    <DockableToolbarFrame toolbarId="ring_fill" title="环填充颜色 (Ring Fills)">
      <div className="flex items-center gap-1">
        {fills.map(f => (
          <button
            key={f.name}
            className="w-6 h-6 rounded-full border border-slate-300 shadow-2xs hover:scale-110 active:scale-95 transition-transform"
            style={{ backgroundColor: f.hex }}
            onClick={() => store.setCurrentColor(f.hex)}
            title={`环填充色: ${f.name}`}
          />
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
