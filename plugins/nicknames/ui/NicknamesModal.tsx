import React, { useState, useEffect } from 'react';

interface NicknameItem {
  id: string;
  name: string;
  formula: string;
  smiles: string;
  category: string;
}

const DEFAULT_NICKNAMES: NicknameItem[] = [
  { id: '1', name: 'Ph', formula: 'C6H5', smiles: 'c1ccccc1*', category: '芳基 (Aryl)' },
  { id: '2', name: 'Ac', formula: 'C2H3O', smiles: 'CC(=O)*', category: '酰基 (Acyl)' },
  { id: '3', name: 'Bn', formula: 'C7H7', smiles: 'c1ccccc1C*', category: '苄基 (Benzyl)' },
  { id: '4', name: 'Ts', formula: 'C7H7O2S', smiles: 'Cc1ccc(cc1)S(=O)(=O)*', category: '磺酰基 (Sulfonyl)' },
  { id: '5', name: 'Boc', formula: 'C5H9O2', smiles: 'CC(C)(C)OC(=O)*', category: '保护基 (Protecting)' },
  { id: '6', name: 'Fmoc', formula: 'C15H11O2', smiles: 'C1c2ccccc2c3ccccc13COC(=O)*', category: '保护基 (Protecting)' },
  { id: '7', name: 'TBDMS', formula: 'C6H15Si', smiles: 'CC(C)(C)[Si](C)(C)*', category: '硅基 (Silyl)' },
  { id: '8', name: 'Et', formula: 'C2H5', smiles: 'CC*', category: '烷基 (Alkyl)' },
  { id: '9', name: 'iPr', formula: 'C3H7', smiles: 'CC(C)*', category: '烷基 (Alkyl)' },
  { id: '10', name: 'tBu', formula: 'C4H9', smiles: 'CC(C)(C)*', category: '烷基 (Alkyl)' },
];

export const NicknamesModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [nicknames, setNicknames] = useState<NicknameItem[]>(DEFAULT_NICKNAMES);
  const [newName, setNewName] = useState('');
  const [newSmiles, setNewSmiles] = useState('');
  const [newFormula, setNewFormula] = useState('');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-nicknames-editor', handleOpen);
    return () => window.removeEventListener('chemdraw-open-nicknames-editor', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleAdd = () => {
    if (!newName.trim() || !newSmiles.trim()) return;
    setNicknames([
      ...nicknames,
      {
        id: String(Date.now()),
        name: newName.trim(),
        formula: newFormula.trim() || '自定义',
        smiles: newSmiles.trim(),
        category: '自定义 (Custom)',
      },
    ]);
    setNewName('');
    setNewSmiles('');
    setNewFormula('');
  };

  const handleDelete = (id: string) => {
    setNicknames(nicknames.filter((n) => n.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[540px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-base font-semibold text-slate-800">Nicknames & Abbreviations (基团缩写词典)</span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="text-[11px] text-slate-500">
            自定义分子片段与保护基英文简写。在画卷中键入缩写即可通过 Expand Label 自动展开为图元。
          </div>

          <div className="border border-slate-200 rounded-lg max-h-[220px] overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 sticky top-0 border-b border-slate-200 font-medium">
                <tr>
                  <th className="py-2 px-3">缩写 (Nickname)</th>
                  <th className="py-2 px-3">化学式</th>
                  <th className="py-2 px-3">SMILES 拓扑</th>
                  <th className="py-2 px-2 text-center">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {nicknames.map((n) => (
                  <tr key={n.id} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-mono font-semibold text-sky-700">{n.name}</td>
                    <td className="py-2 px-3 text-slate-600 font-mono text-[11px]">{n.formula}</td>
                    <td className="py-2 px-3 text-slate-500 font-mono text-[11px] truncate max-w-[150px]">
                      {n.smiles}
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        onClick={() => handleDelete(n.id)}
                        className="text-red-500 hover:text-red-700 text-[11px] p-1"
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add New Nickname */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
            <div className="font-semibold text-slate-700 text-xs">定义新基团缩写:</div>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="缩写 (如 PMB)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
              <input
                type="text"
                placeholder="分子式 (如 C8H9O)"
                value={newFormula}
                onChange={(e) => setNewFormula(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
              <input
                type="text"
                placeholder="SMILES (*代表连接点)"
                value={newSmiles}
                onChange={(e) => setNewSmiles(e.target.value)}
                className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
              />
            </div>
            <button
              onClick={handleAdd}
              disabled={!newName.trim() || !newSmiles.trim()}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 disabled:bg-slate-300 text-white rounded font-medium text-xs transition-colors"
            >
              + 添加至本地缩写库
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
          >
            完成 (Done)
          </button>
        </div>
      </div>
    </div>
  );
};
