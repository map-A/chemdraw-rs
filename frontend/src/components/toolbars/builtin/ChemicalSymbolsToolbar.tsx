import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool } from '../../../types/chem';

export const ChemicalSymbolsToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const symbols: { id: ChemTool; label: string; text: string }[] = [
    { id: 'charge_plus', label: '正电荷 (+)', text: '⊕' },
    { id: 'charge_minus', label: '负电荷 (-)', text: '⊖' },
    { id: 'radical', label: '自由基 (·)', text: '•' },
    { id: 'lone_pair', label: '孤对电子 (:)', text: '••' },
    { id: 'delta_plus', label: '部分正电荷 (δ+)', text: 'δ+' },
    { id: 'delta_minus', label: '部分负电荷 (δ-)', text: 'δ−' },
  ];

  return (
    <DockableToolbarFrame toolbarId="chemical_symbols" title="化学基元符号 (Symbols)">
      <div className="flex items-center gap-1">
        {symbols.map(s => (
          <button
            key={s.id}
            onClick={() => store.setActiveTool(s.id)}
            className={`w-7 h-7 rounded border font-mono font-bold text-xs flex items-center justify-center transition-all ${
              store.activeTool === s.id
                ? 'bg-sky-500 text-white border-sky-600'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
            title={s.label}
          >
            {s.text}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
