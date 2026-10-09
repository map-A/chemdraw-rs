import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const Chem3DHotLinkWindow: React.FC = () => {
  const store = useMoleculeStore();
  const doc = store.activeDoc;
  const atomCount = doc?.molecule.atoms.length ?? 0;

  return (
    <DockableToolbarFrame toolbarId="chem3d_window" title="Chem3D 实时联动 (HotLink)">
      <div className="flex flex-col items-center justify-center w-52 h-36 bg-slate-900 rounded-lg text-white p-2 text-center relative overflow-hidden">
        <div className="text-2xl mb-1 animate-spin" style={{ animationDuration: '8s' }}>
          🌐
        </div>
        <div className="text-xs font-semibold text-sky-400">实时 3D 分子球棍模型</div>
        <div className="text-[10px] text-slate-400 mt-1">当前同步原子数: {atomCount}</div>
        <button
          onClick={() => store.setActiveTool('rotate_3d')}
          className="mt-2 px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-[11px] font-medium shadow-xs transition-colors"
        >
          全屏 3D 联动视角
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
