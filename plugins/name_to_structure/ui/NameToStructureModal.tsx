import React, { useState, useEffect } from 'react';
import { stampSmiles } from '@/plugin/pluginSdk';

const POPULAR_CHEMICAL_NAMES: Record<string, { smiles: string; formula: string; mw: number; label: string }> = {
  aspirin: { smiles: 'CC(=O)Oc1ccccc1C(=O)O', formula: 'C9H8O4', mw: 180.16, label: '阿司匹林 (Aspirin)' },
  caffeine: { smiles: 'CN1C=NC2=C1C(=O)N(C(=O)N2C)C', formula: 'C8H10N4O2', mw: 194.19, label: '咖啡因 (Caffeine)' },
  paracetamol: { smiles: 'CC(=O)Nc1ccc(O)cc1', formula: 'C8H9NO2', mw: 151.16, label: '对乙酰氨基酚 (Paracetamol)' },
  ibuprofen: { smiles: 'CC(C)Cc1ccc(C(C)C(=O)O)cc1', formula: 'C13H18O2', mw: 206.28, label: '布洛芬 (Ibuprofen)' },
  benzene: { smiles: 'c1ccccc1', formula: 'C6H6', mw: 78.11, label: '苯 (Benzene)' },
  toluene: { smiles: 'Cc1ccccc1', formula: 'C7H8', mw: 92.14, label: '甲苯 (Toluene)' },
  pyridine: { smiles: 'c1ccncc1', formula: 'C5H5N', mw: 79.10, label: '吡啶 (Pyridine)' },
  aniline: { smiles: 'Nc1ccccc1', formula: 'C6H7N', mw: 93.13, label: '苯胺 (Aniline)' },
  phenol: { smiles: 'Oc1ccccc1', formula: 'C6H6O', mw: 94.11, label: '苯酚 (Phenol)' },
  naphthalene: { smiles: 'c1ccc2ccccc2c1', formula: 'C10H8', mw: 128.17, label: '萘 (Naphthalene)' },
  ethanol: { smiles: 'CCO', formula: 'C2H6O', mw: 46.07, label: '乙醇 (Ethanol)' },
  acetone: { smiles: 'CC(=O)C', formula: 'C3H6O', mw: 58.08, label: '丙酮 (Acetone)' },
  thf: { smiles: 'C1CCOC1', formula: 'C4H8O', mw: 72.11, label: '四氢呋喃 (THF)' },
  dmso: { smiles: 'CS(=O)C', formula: 'C2H6OS', mw: 78.13, label: '二甲基亚砜 (DMSO)' },
  dmf: { smiles: 'CN(C)C=O', formula: 'C3H7NO', mw: 73.09, label: 'N,N-二甲基甲酰胺 (DMF)' },
  vanillin: { smiles: 'O=Cc1cc(OC)c(O)cc1', formula: 'C8H8O3', mw: 152.15, label: '香兰素 (Vanillin)' },
  'benzoic acid': { smiles: 'c1ccccc1C(=O)O', formula: 'C7H6O2', mw: 122.12, label: '苯甲酸 (Benzoic Acid)' },
  'acetic acid': { smiles: 'CC(=O)O', formula: 'C2H4O2', mw: 60.05, label: '乙酸 (Acetic Acid)' },
  'citric acid': { smiles: 'OC(=O)CC(O)(CC(=O)O)C(=O)O', formula: 'C6H8O7', mw: 192.12, label: '柠檬酸 (Citric Acid)' },
};

export const NameToStructureModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [matched, setMatched] = useState<{ smiles: string; formula?: string; mw?: number; label?: string } | null>(null);

  useEffect(() => {
    const handleOpen = () => {
      setInputText('');
      setMatched(null);
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-name-to-structure', handleOpen);
    return () => window.removeEventListener('chemdraw-open-name-to-structure', handleOpen);
  }, []);

  useEffect(() => {
    const q = inputText.trim().toLowerCase();
    if (!q) {
      setMatched(null);
      return;
    }

    if (POPULAR_CHEMICAL_NAMES[q]) {
      setMatched(POPULAR_CHEMICAL_NAMES[q]);
    } else if (q.includes('c') || q.includes('n') || q.includes('o') || q.includes('=')) {
      // Treat as direct SMILES
      setMatched({
        smiles: inputText.trim(),
        label: 'SMILES 结构式',
      });
    } else {
      setMatched(null);
    }
  }, [inputText]);

  if (!isOpen) return null;

  const handleInsert = async () => {
    const smiles = matched?.smiles || inputText.trim();
    if (!smiles) return;

    await stampSmiles(smiles, [320, 260], inputText.trim());
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[460px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">Convert Name to Structure</span>
            <span className="text-[11px] font-mono text-slate-400">⇧⌘N</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1.5">
              输入化合物名称 (IUPAC / 英文品名) 或 SMILES:
            </label>
            <input
              type="text"
              autoFocus
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleInsert();
              }}
              placeholder="例如: aspirin, caffeine, ibuprofen, benzene 或 CCO"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            />
          </div>

          {/* Quick Presets */}
          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 font-medium">快速预设词条:</span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {['aspirin', 'caffeine', 'paracetamol', 'ibuprofen', 'benzene', 'pyridine', 'vanillin'].map((name) => (
                <button
                  key={name}
                  onClick={() => setInputText(name)}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 border border-slate-200 rounded text-[11px] text-slate-600 transition-colors"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Box */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>解析状态 (Parsed Chemistry):</span>
              {matched ? (
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  ✓ 已就绪
                </span>
              ) : (
                <span className="text-slate-400">等待输入...</span>
              )}
            </div>
            {matched ? (
              <div className="space-y-1 pt-1">
                <div className="text-xs font-semibold text-slate-700">{matched.label}</div>
                <div className="text-[11px] font-mono text-slate-600 break-all bg-white p-1.5 rounded border border-slate-200">
                  {matched.smiles}
                </div>
                {matched.formula && (
                  <div className="flex gap-4 text-[11px] text-slate-500 pt-0.5">
                    <span>化学式: <strong className="text-slate-700">{matched.formula}</strong></span>
                    <span>分子量: <strong className="text-slate-700">{matched.mw} g/mol</strong></span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-[11px] text-slate-400 italic py-1">
                支持通用化学药典品名、常用试剂名及标准 SMILES 规范文本。
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            取消 (Cancel)
          </button>
          <button
            onClick={handleInsert}
            disabled={!inputText.trim()}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded font-medium shadow-sm transition-colors"
          >
            插入画稿 (Insert to Canvas)
          </button>
        </div>
      </div>
    </div>
  );
};
