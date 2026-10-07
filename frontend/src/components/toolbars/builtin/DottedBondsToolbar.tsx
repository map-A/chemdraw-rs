import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool } from '../../../types/chem';
import { ChemIcon } from '../../ui/ChemIcon';

export const DottedBondsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const dottedBonds: { id: ChemTool; label: string }[] = [
    { id: 'bond_hash', label: '虚楔形背向键 (Hashed Down)' },
    { id: 'bond_hashed_line', label: '虚线共价键 (Hashed Line)' },
    { id: 'bond_dative', label: '配位配体键 (Dative)' },
  ];

  return (
    <DockableToolbarFrame toolbarId="dotted_bonds" title="虚线与配位键 (Dotted Bonds)">
      <div className="flex items-center gap-1">
        {dottedBonds.map(b => (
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
