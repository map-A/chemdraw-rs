import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const InfoWindow: React.FC = () => {
  const store = useMoleculeStore();
  const doc = store.activeDoc;
  const selAtoms = doc?.selectedAtomIds.size ?? 0;
  const selBonds = doc?.selectedBondIds.size ?? 0;

  return (
    <DockableToolbarFrame toolbarId="info_window" title="几何尺寸信息 (Info)">
      <div className="flex flex-col gap-1 w-44 p-1 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-500">缩放 (Zoom):</span>
          <span className="font-mono font-medium">{Math.round(store.zoom * 100)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">选区原子数:</span>
          <span className="font-mono">{selAtoms}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">选区化学键数:</span>
          <span className="font-mono">{selBonds}</span>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
