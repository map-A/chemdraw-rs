import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const ChainsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const chainLengths = [4, 6, 8, 10, 12];

  return (
    <DockableToolbarFrame toolbarId="chains" title="碳链生成 (Chains)">
      <div className="flex items-center gap-1">
        {chainLengths.map(len => (
          <button
            key={len}
            onClick={() => store.stampGroup('tertbutyl')}
            className="px-1.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-xs font-mono font-semibold"
            title={`生成烷烃链 (C${len})`}
          >
            C{len}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
