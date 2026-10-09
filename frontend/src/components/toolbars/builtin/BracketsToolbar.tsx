import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool } from '../../../types/chem';
import { ChemIcon } from '../../ui/ChemIcon';

export const BracketsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const brackets: { id: ChemTool; label: string }[] = [
    { id: 'bracket_polymer', label: '聚合物括号 [ ]n' },
    { id: 'bracket_square', label: '方括号 [ ]' },
    { id: 'bracket_curve', label: '圆括号 ( )' },
  ];

  return (
    <DockableToolbarFrame toolbarId="brackets" title="聚合物与括号 (Brackets)">
      <div className="flex items-center gap-1">
        {brackets.map(b => (
          <button
            key={b.id}
            onClick={() => store.setActiveTool(b.id)}
            className={`w-7 h-7 rounded border flex items-center justify-center transition-all ${
              store.activeTool === b.id
                ? 'bg-sky-500 text-white border-sky-600'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
            title={b.label}
          >
            <ChemIcon name={b.id} size={15} />
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
