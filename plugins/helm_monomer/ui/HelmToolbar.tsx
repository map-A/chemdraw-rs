import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';

interface HelmMonomer {
  id: string;
  name: string;
  type: 'peptide' | 'nucleic' | 'chem';
  smiles: string;
  color: string;
}

const HELM_MONOMERS: HelmMonomer[] = [
  // Peptides
  { id: 'Ala', name: 'L-丙氨酸 (Alanine)', type: 'peptide', smiles: 'CC(C(=O)O)N', color: 'bg-emerald-50 text-emerald-800 border-emerald-300' },
  { id: 'Gly', name: '甘氨酸 (Glycine)', type: 'peptide', smiles: 'C(C(=O)O)N', color: 'bg-slate-50 text-slate-800 border-slate-300' },
  { id: 'Val', name: 'L-缬氨酸 (Valine)', type: 'peptide', smiles: 'CC(C)C(C(=O)O)N', color: 'bg-yellow-50 text-yellow-800 border-yellow-300' },
  { id: 'Leu', name: 'L-亮氨酸 (Leucine)', type: 'peptide', smiles: 'CC(C)CC(C(=O)O)N', color: 'bg-cyan-50 text-cyan-800 border-cyan-300' },
  { id: 'Phe', name: 'L-苯丙氨酸 (Phenylalanine)', type: 'peptide', smiles: 'C1=CC=C(C=C1)CC(C(=O)O)N', color: 'bg-blue-50 text-blue-800 border-blue-300' },
  { id: 'Pro', name: 'L-脯氨酸 (Proline)', type: 'peptide', smiles: 'C1CC(NC1)C(=O)O', color: 'bg-violet-50 text-violet-800 border-violet-300' },
  { id: 'Cys', name: 'L-半胱氨酸 (Cysteine)', type: 'peptide', smiles: 'C(C(C(=O)O)N)S', color: 'bg-amber-50 text-amber-800 border-amber-300' },
  // Nucleic Acids / Bases
  { id: 'A', name: '腺嘌呤 (Adenine)', type: 'nucleic', smiles: 'c1ncnc2[nH]cnc12', color: 'bg-red-50 text-red-800 border-red-300' },
  { id: 'C', name: '胞嘧啶 (Cytosine)', type: 'nucleic', smiles: 'Nc1ccnc(=O)[nH]1', color: 'bg-blue-50 text-blue-800 border-blue-300' },
  { id: 'G', name: '鸟嘌呤 (Guanine)', type: 'nucleic', smiles: 'Nc1nc2c([nH]1)nc(=O)[nH]c2=O', color: 'bg-purple-50 text-purple-800 border-purple-300' },
  { id: 'U', name: '尿嘧啶 (Uracil)', type: 'nucleic', smiles: 'O=c1cc[nH]c(=O)[nH]1', color: 'bg-teal-50 text-teal-800 border-teal-300' },
  { id: 'T', name: '胸腺嘧啶 (Thymine)', type: 'nucleic', smiles: 'Cc1c[nH]c(=O)nc1=O', color: 'bg-rose-50 text-rose-800 border-rose-300' },
  { id: 'Rib', name: 'D-核糖 (Ribose)', type: 'nucleic', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H]1O', color: 'bg-amber-50 text-amber-800 border-amber-300' },
  { id: 'Pi', name: '磷酸基团 (Phosphate)', type: 'nucleic', smiles: 'OP(=O)(O)O', color: 'bg-orange-50 text-orange-800 border-orange-300' },
  // Chemical Linkers
  { id: 'PEG4', name: 'PEG4 连接子', type: 'chem', smiles: 'OCCOCCOCCOCC', color: 'bg-indigo-50 text-indigo-800 border-indigo-300' },
  { id: 'Biotin', name: '生物素 (Biotin)', type: 'chem', smiles: 'C1CC2C(S1)NC(=O)N2CCCCC(=O)O', color: 'bg-stone-50 text-stone-800 border-stone-300' },
];

export const HelmToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [activeTab, setActiveTab] = useState<'all' | 'peptide' | 'nucleic' | 'chem'>('all');

  const filtered = HELM_MONOMERS.filter(m => activeTab === 'all' || m.type === activeTab);

  const handleSequenceBuilder = async () => {
    const input = window.prompt(
      'HELM 简易多聚体序列构建器:\n请输入单字母或三字母单体 (例如: A-G-C-U 或 Ala-Gly-Val):',
      'Ala-Gly-Val'
    );
    if (!input) return;

    const parts = input.split(/[-.]/).map(s => s.trim()).filter(Boolean);
    for (const p of parts) {
      const match = HELM_MONOMERS.find(m => m.id.toLowerCase() === p.toLowerCase() || m.name.toLowerCase().includes(p.toLowerCase()));
      if (match) {
        await stampSmiles(match.smiles, undefined, match.name);
      }
    }
  };

  return (
    <DockableToolbarFrame toolbarId="helm" title="HELM 单体 (HELM Monomers)" defaultWidth={210} minWidth={160}>
      <div className="flex flex-col gap-1.5 w-full min-w-[160px] select-none p-0.5 text-xs">
        {/* Category Filter */}
        <div className="flex gap-0.5 text-[10px] border-b border-slate-100 pb-1">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              activeTab === 'all' ? 'bg-sky-500 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setActiveTab('peptide')}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              activeTab === 'peptide' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            多肽
          </button>
          <button
            onClick={() => setActiveTab('nucleic')}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              activeTab === 'nucleic' ? 'bg-purple-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            核酸
          </button>
          <button
            onClick={() => setActiveTab('chem')}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              activeTab === 'chem' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            化学修饰
          </button>
        </div>

        {/* Monomer Tiles */}
        <div className="flex flex-wrap gap-1 max-h-[140px] overflow-y-auto p-0.5">
          {filtered.map(m => (
            <button
              key={m.id}
              onClick={() => stampSmiles(m.smiles, undefined, m.name)}
              className={`px-2 py-1 rounded border text-[11px] font-mono font-bold shadow-2xs transition-all hover:scale-105 active:scale-95 ${m.color}`}
              title={`${m.name}\nSMILES: ${m.smiles}`}
            >
              {m.id}
            </button>
          ))}
        </div>

        {/* HELM Sequence Builder Trigger */}
        <button
          onClick={handleSequenceBuilder}
          className="w-full py-1 text-[11px] font-medium bg-slate-50 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-300 border border-slate-200 rounded text-slate-600 transition-colors"
        >
          🧬 批量输入序列构建...
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
