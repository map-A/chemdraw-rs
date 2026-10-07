import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool } from '../../../types/chem';
import { ChemIcon } from '../../ui/ChemIcon';

export const MultipleBondsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const multiBonds: { id: ChemTool; label: string }[] = [
    { id: 'bond_single', label: '实线单键 (Single)' },
    { id: 'bond_double', label: '双键 (Double)' },
    { id: 'bond_triple', label: '三键 (Triple)' },
    { id: 'bond_quadruple', label: '四键 (Quadruple)' },
    { id: 'bond_bold', label: '加粗键 (Bold)' },
  ];

  return (
    <DockableToolbarFrame toolbarId="multiple_bonds" title="多重重键 (Multiple Bonds)">
      <div className="flex items-center gap-1">
        {multiBonds.map(b => (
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
