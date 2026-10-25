import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';

interface LabItem {
  name: string;
  icon: string;
  smiles?: string;
}

export const AccessoriesToolbar: React.FC = () => {
  const store = useDocumentStore();

  const items: LabItem[] = [
    // Solvents & Reagents
    { name: '水 (Water, H₂O)', icon: '💧', smiles: 'O' },
    { name: '乙醇 (Ethanol, EtOH)', icon: '🍶', smiles: 'CCO' },
    { name: '二甲基亚砜 (DMSO)', icon: '🧪', smiles: 'CS(=O)C' },
    { name: '三氯甲烷 (Chloroform)', icon: '☠️', smiles: 'ClC(Cl)Cl' },
    { name: '甲醇 (Methanol, MeOH)', icon: '🔵', smiles: 'CO' },
    { name: '乙腈 (Acetonitrile, MeCN)', icon: '🟡', smiles: 'CC#N' },
    // Glassware & Equipment
    { name: '烧杯 (Beaker)', icon: '🥃' },
    { name: '圆底烧瓶 (Flask)', icon: '🏺' },
    { name: '冷凝管 (Condenser)', icon: '🌡️' },
    { name: '分液漏斗 (Funnel)', icon: '⏳' },
    { name: '搅拌磁子 (Stirrer)', icon: '🧲' },
    { name: '注射器 (Syringe)', icon: '💉' },
  ];

  const handleClick = async (it: LabItem) => {
    if (it.smiles) {
      await stampSmiles(it.smiles, undefined, it.name);
    } else {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已记录实验装置: [${it.name}]`, type: 'info' },
        })
      );
    }
  };

  return (
    <DockableToolbarFrame toolbarId="accessories" title="实验仪器与溶剂 (Accessories)" defaultWidth={180} minWidth={150}>
      <div className="flex flex-col gap-1.5 w-full min-w-[150px] select-none p-0.5">
        <div className="text-[10px] text-slate-400">
          点击溶剂快速置入化学结构，或插入仪器标注:
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {items.map((it, idx) => (
            <button
              key={idx}
              onClick={() => handleClick(it)}
              className={`w-8 h-8 rounded border flex items-center justify-center text-sm shadow-2xs hover:scale-105 active:scale-95 transition-transform ${
                it.smiles
                  ? 'bg-sky-50 border-sky-200 hover:bg-sky-100'
                  : 'bg-white border-slate-200 hover:bg-slate-100'
              }`}
              title={`${it.name}${it.smiles ? '\n[点击将该溶剂结构置入画布]' : ''}`}
            >
              {it.icon}
            </button>
          ))}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
