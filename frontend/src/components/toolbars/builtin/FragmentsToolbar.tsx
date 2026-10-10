import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const FragmentsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const fragments = [
    { id: 'phenyl', label: '苯基 (Ph)' },
    { id: 'tertbutyl', label: '叔丁基 (t-Bu)' },
    { id: 'isopropyl', label: '异丙基 (i-Pr)' },
    { id: 'acetyl', label: '乙酰基 (Ac)' },
    { id: 'nitro', label: '硝基 (NO₂)' },
    { id: 'hydroxyl', label: '羟基 (OH)' },
    { id: 'carboxyl', label: '羧基 (COOH)' },
    { id: 'amino', label: '氨基 (NH₂)' },
  ];

  return (
    <DockableToolbarFrame toolbarId="fragments" title="常用化学基团 (Fragments)" defaultWidth={190} minWidth={150}>
      <div className="flex flex-wrap items-center gap-1 w-full min-w-[150px]">
        {fragments.map(f => (
          <button
            key={f.id}
            onClick={() => store.stampGroup(f.id)}
            className="px-1.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-xs font-mono font-medium shadow-2xs hover:scale-105 active:scale-95 transition-all text-slate-700"
            title={`盖章基团: ${f.label}`}
          >
            {f.label.split(' ')[1] || f.label}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
