import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';
import type { ChemTool, ElementSymbol } from '@/types/chem';

const DIRECT_TOOLS: Partial<Record<string, ChemTool>> = {
  H: 'atom_h',
  C: 'atom_c',
  N: 'atom_n',
  O: 'atom_o',
  F: 'atom_f',
  P: 'atom_p',
  S: 'atom_s',
  Cl: 'atom_cl',
  Br: 'atom_br',
  I: 'atom_i',
};

const ELEMENTS: { symbol: ElementSymbol; name: string; category: string }[] = [
  { symbol: 'H', name: '氢 Hydrogen', category: 'nonmetal' },
  { symbol: 'He', name: '氦 Helium', category: 'noble' },
  { symbol: 'Li', name: '锂 Lithium', category: 'alkali' },
  { symbol: 'Be', name: '铍 Beryllium', category: 'alkaline' },
  { symbol: 'B', name: '硼 Boron', category: 'metalloid' },
  { symbol: 'C', name: '碳 Carbon', category: 'nonmetal' },
  { symbol: 'N', name: '氮 Nitrogen', category: 'nonmetal' },
  { symbol: 'O', name: '氧 Oxygen', category: 'nonmetal' },
  { symbol: 'F', name: '氟 Fluorine', category: 'halogen' },
  { symbol: 'Ne', name: '氖 Neon', category: 'noble' },
  { symbol: 'Na', name: '钠 Sodium', category: 'alkali' },
  { symbol: 'Mg', name: '镁 Magnesium', category: 'alkaline' },
  { symbol: 'Al', name: '铝 Aluminum', category: 'metal' },
  { symbol: 'Si', name: '硅 Silicon', category: 'metalloid' },
  { symbol: 'P', name: '磷 Phosphorus', category: 'nonmetal' },
  { symbol: 'S', name: '硫 Sulfur', category: 'nonmetal' },
  { symbol: 'Cl', name: '氯 Chlorine', category: 'halogen' },
  { symbol: 'Ar', name: '氩 Argon', category: 'noble' },
  { symbol: 'K', name: '钾 Potassium', category: 'alkali' },
  { symbol: 'Ca', name: '钙 Calcium', category: 'alkaline' },
  { symbol: 'Fe', name: '铁 Iron', category: 'transition' },
  { symbol: 'Cu', name: '铜 Copper', category: 'transition' },
  { symbol: 'Zn', name: '锌 Zinc', category: 'transition' },
  { symbol: 'Br', name: '溴 Bromine', category: 'halogen' },
  { symbol: 'I', name: '碘 Iodine', category: 'halogen' },
  { symbol: 'Pt', name: '铂 Platinum', category: 'transition' },
  { symbol: 'Au', name: '金 Gold', category: 'transition' },
  { symbol: 'Ag', name: '银 Silver', category: 'transition' },
];

const CATEGORY_STYLES: Record<string, string> = {
  nonmetal: 'bg-yellow-50 text-yellow-900 border-yellow-200 hover:bg-yellow-100',
  halogen: 'bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100',
  noble: 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100',
  alkali: 'bg-red-50 text-red-900 border-red-200 hover:bg-red-100',
  alkaline: 'bg-orange-50 text-orange-900 border-orange-200 hover:bg-orange-100',
  transition: 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100',
  metalloid: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100',
  metal: 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100',
};

export const PeriodicTableWindow: React.FC = () => {
  const store = useDocumentStore();
  const [activeEl, setActiveEl] = useState<string | null>(null);

  const handleClick = async (symbol: string, name: string) => {
    setActiveEl(symbol);
    const tool = DIRECT_TOOLS[symbol];
    if (tool) {
      store.setActiveTool(tool);
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已激活 [${symbol}] 原子笔刷工具`, type: 'info' },
        })
      );
    } else {
      // Stamp single atom
      await stampSmiles(`[${symbol}]`, undefined, name);
    }
  };

  return (
    <DockableToolbarFrame toolbarId="periodic_table_window" title="元素周期表 (Periodic Table)" defaultWidth={240} minWidth={180}>
      <div className="flex flex-col gap-1.5 w-full min-w-[180px] select-none p-0.5">
        <div className="text-[10px] text-slate-400">
          点击常用元素激活画笔，其他金属元素直接置入画布
        </div>
        <div className="flex flex-wrap gap-1">
          {ELEMENTS.map(e => {
            const style = CATEGORY_STYLES[e.category] || 'bg-slate-50 text-slate-700 border-slate-200';
            const isTool = !!DIRECT_TOOLS[e.symbol];
            const isCurrent = activeEl === e.symbol;

            return (
              <button
                key={e.symbol}
                onClick={() => handleClick(e.symbol, e.name)}
                className={`w-7 h-7 rounded border font-mono text-[11px] font-bold shadow-2xs flex flex-col items-center justify-center transition-all hover:scale-105 active:scale-95 ${
                  isCurrent ? 'ring-2 ring-sky-500 ' : ''
                }${style}`}
                title={`${e.name}\n${isTool ? '模式: 画布放置工具' : '模式: 结构直接置入'}`}
              >
                <span>{e.symbol}</span>
              </button>
            );
          })}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
