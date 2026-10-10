import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool } from '../../../types/chem';
import { ChemIcon } from '../../ui/ChemIcon';

export const ArrowsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const arrows: { id: ChemTool; label: string }[] = [
    { id: 'arrow_reaction', label: '正向反应箭头 (→)' },
    { id: 'arrow_equilibrium', label: '平衡双向箭头 (⇄)' },
    { id: 'arrow_resonance', label: '共振箭头 (↔)' },
    { id: 'arrow_retrosynthetic', label: '逆合成箭头 (⇨)' },
    { id: 'arrow_curved', label: '电子转移弯箭头 (↷)' },
    { id: 'arrow_curved_half', label: '单电子自由基箭头 (⤻)' },
  ];

  return (
    <DockableToolbarFrame toolbarId="arrows" title="反应箭头 (Arrows)" defaultWidth={140} minWidth={120}>
      <div className="flex flex-wrap items-center gap-1 w-full min-w-[120px]">
        {arrows.map(a => (
          <button
            key={a.id}
            onClick={() => store.setActiveTool(a.id)}
            className={`w-7 h-7 rounded border flex items-center justify-center transition-all ${
              store.activeTool === a.id
                ? 'bg-sky-500 text-white border-sky-600'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
            title={a.label}
          >
            <ChemIcon name={a.id} size={15} />
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
