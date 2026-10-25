import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';

interface OrbitalItem {
  id: string;
  name: string;
  symbol: string;
  smiles: string;
  desc: string;
}

const ORBITALS: OrbitalItem[] = [
  { id: 's', name: 's 球形轨道', symbol: '●', smiles: '[H]', desc: '球对称 s 电子轨道' },
  { id: 'p', name: 'p 哑铃形轨道', symbol: '◉', smiles: 'C', desc: '哑铃对称 p 轨道' },
  { id: 'sp3', name: 'sp³ 四面体杂化', symbol: '✦', smiles: 'CC', desc: '饱和四面体杂化 (乙烷母核)' },
  { id: 'sp2', name: 'sp² 平面杂化', symbol: '◈', smiles: 'C=C', desc: '平面三角形杂化 (乙烯母核)' },
  { id: 'sp', name: 'sp 线性杂化', symbol: '◇', smiles: 'C#C', desc: '线性杂化 (乙炔母核)' },
  { id: 'd', name: 'd 瓣形轨道', symbol: '⬡', smiles: '[Fe]', desc: '过渡金属 d 轨道中心' },
  { id: 'pi', name: 'π 大共轭轨道', symbol: '∏', smiles: 'c1ccccc1', desc: '芳香大 π 键环' },
];

export const OrbitalsToolbar: React.FC = () => {
  const store = useDocumentStore();

  const handleStamp = async (orb: OrbitalItem) => {
    await stampSmiles(orb.smiles, undefined, orb.name);
  };

  return (
    <DockableToolbarFrame toolbarId="orbitals" title="原子分子轨道 (Orbitals)" defaultWidth={190} minWidth={150}>
      <div className="flex flex-col gap-1.5 w-full min-w-[150px] select-none p-0.5">
        <div className="text-[10px] text-slate-400">
          点击置入对应杂化与轨道对称性特征结构:
        </div>
        <div className="flex flex-wrap gap-1">
          {ORBITALS.map(o => (
            <button
              key={o.id}
              onClick={() => handleStamp(o)}
              className="flex items-center gap-1.5 px-2 py-1 rounded bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 text-xs font-mono shadow-2xs text-slate-700 transition-all hover:scale-105 active:scale-95"
              title={`${o.name}\n${o.desc}\nSMILES: ${o.smiles}`}
            >
              <span className="text-sky-600 font-bold">{o.symbol}</span>
              <span className="text-[11px]">{o.id}</span>
            </button>
          ))}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
