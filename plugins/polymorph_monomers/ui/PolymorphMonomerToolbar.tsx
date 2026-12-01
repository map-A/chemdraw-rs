import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { stampSmiles } from '@/plugin/pluginSdk';
import { useToolboxStore } from '@/store/toolboxStore';
import { Search } from 'lucide-react';
import { useTranslation } from '@/i18n';

export interface MonomerItem {
  id: string;
  name: string;
  code: string;
  type: 'natural' | 'polymorph' | 'unnatural';
  color: string;
  smiles?: string;
}

export const DEFAULT_MONOMERS: MonomerItem[] = [
  // 20 Natural Amino Acids
  { id: 'Ala', name: 'L-Alanine', code: 'Ala', type: 'natural', color: 'bg-emerald-50 text-emerald-800 border-emerald-300', smiles: 'CC(C(=O)O)N' },
  { id: 'Cys', name: 'L-Cysteine', code: 'Cys', type: 'natural', color: 'bg-amber-50 text-amber-800 border-amber-300', smiles: 'C(C(C(=O)O)N)S' },
  { id: 'Asp', name: 'L-Aspartate', code: 'Asp', type: 'natural', color: 'bg-red-50 text-red-800 border-red-300', smiles: 'C(C(C(=O)O)N)C(=O)O' },
  { id: 'Glu', name: 'L-Glutamate', code: 'Glu', type: 'natural', color: 'bg-rose-50 text-rose-800 border-rose-300', smiles: 'C(CC(=O)O)C(C(=O)O)N' },
  { id: 'Phe', name: 'L-Phenylalanine', code: 'Phe', type: 'natural', color: 'bg-blue-50 text-blue-800 border-blue-300', smiles: 'C1=CC=C(C=C1)CC(C(=O)O)N' },
  { id: 'Gly', name: 'Glycine', code: 'Gly', type: 'natural', color: 'bg-slate-50 text-slate-800 border-slate-300', smiles: 'C(C(=O)O)N' },
  { id: 'His', name: 'L-Histidine', code: 'His', type: 'natural', color: 'bg-purple-50 text-purple-800 border-purple-300', smiles: 'C1=C(NC=N1)CC(C(=O)O)N' },
  { id: 'Ile', name: 'L-Isoleucine', code: 'Ile', type: 'natural', color: 'bg-teal-50 text-teal-800 border-teal-300', smiles: 'CCC(C)C(C(=O)O)N' },
  { id: 'Lys', name: 'L-Lysine', code: 'Lys', type: 'natural', color: 'bg-sky-50 text-sky-800 border-sky-300', smiles: 'C(CCN)CC(C(=O)O)N' },
  { id: 'Leu', name: 'L-Leucine', code: 'Leu', type: 'natural', color: 'bg-cyan-50 text-cyan-800 border-cyan-300', smiles: 'CC(C)CC(C(=O)O)N' },
  { id: 'Met', name: 'L-Methionine', code: 'Met', type: 'natural', color: 'bg-orange-50 text-orange-800 border-orange-300', smiles: 'CSCCC(C(=O)O)N' },
  { id: 'Asn', name: 'L-Asparagine', code: 'Asn', type: 'natural', color: 'bg-pink-50 text-pink-800 border-pink-300', smiles: 'C(C(C(=O)O)N)C(=O)N' },
  { id: 'Pro', name: 'L-Proline', code: 'Pro', type: 'natural', color: 'bg-violet-50 text-violet-800 border-violet-300', smiles: 'C1CC(NC1)C(=O)O' },
  { id: 'Gln', name: 'L-Glutamine', code: 'Gln', type: 'natural', color: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-300', smiles: 'C(CC(=O)N)C(C(=O)O)N' },
  { id: 'Arg', name: 'L-Arginine', code: 'Arg', type: 'natural', color: 'bg-indigo-50 text-indigo-800 border-indigo-300', smiles: 'C(CC(C(=O)O)N)CN=C(N)N' },
  { id: 'Ser', name: 'L-Serine', code: 'Ser', type: 'natural', color: 'bg-lime-50 text-lime-800 border-lime-300', smiles: 'C(C(C(=O)O)N)O' },
  { id: 'Thr', name: 'L-Threonine', code: 'Thr', type: 'natural', color: 'bg-emerald-50 text-emerald-800 border-emerald-300', smiles: 'CC(C(C(=O)O)N)O' },
  { id: 'Val', name: 'L-Valine', code: 'Val', type: 'natural', color: 'bg-yellow-50 text-yellow-800 border-yellow-300', smiles: 'CC(C)C(C(=O)O)N' },
  { id: 'Trp', name: 'L-Tryptophan', code: 'Trp', type: 'natural', color: 'bg-stone-50 text-stone-800 border-stone-300', smiles: 'C1=CC=C2C(=C1)C(=CN2)CC(C(=O)O)N' },
  { id: 'Tyr', name: 'L-Tyrosine', code: 'Tyr', type: 'natural', color: 'bg-amber-50 text-amber-800 border-amber-300', smiles: 'C1=CC(=CC=C1CC(C(=O)O)N)O' },

  // D-Polymorph Enantiomers
  { id: 'D-Ala', name: 'D-Alanine', code: 'd-Ala', type: 'polymorph', color: 'bg-purple-100 text-purple-900 border-purple-400 font-bold', smiles: 'C[C@@H](C(=O)O)N' },
  { id: 'D-Phe', name: 'D-Phenylalanine', code: 'd-Phe', type: 'polymorph', color: 'bg-purple-100 text-purple-900 border-purple-400 font-bold', smiles: 'C1=CC=C(C=C1)C[C@@H](C(=O)O)N' },
  { id: 'D-Ser', name: 'D-Serine', code: 'd-Ser', type: 'polymorph', color: 'bg-purple-100 text-purple-900 border-purple-400 font-bold', smiles: 'C([C@@H](C(=O)O)N)O' },
  { id: 'D-Leu', name: 'D-Leucine', code: 'd-Leu', type: 'polymorph', color: 'bg-purple-100 text-purple-900 border-purple-400 font-bold', smiles: 'CC(C)C[C@@H](C(=O)O)N' },

  // Unnatural / Synthetic Monomers
  { id: 'Aib', name: '2-Aminoisobutyric Acid (Aib)', code: 'Aib', type: 'unnatural', color: 'bg-indigo-100 text-indigo-900 border-indigo-400 font-bold', smiles: 'CC(C)(C(=O)O)N' },
  { id: 'Nle', name: 'Norleucine', code: 'Nle', type: 'unnatural', color: 'bg-sky-100 text-sky-900 border-sky-400 font-bold', smiles: 'CCCCC(C(=O)O)N' },
  { id: 'b-Ala', name: 'Beta-Alanine', code: 'β-Ala', type: 'unnatural', color: 'bg-teal-100 text-teal-900 border-teal-400 font-bold', smiles: 'NCCC(=O)O' },
  { id: 'GABA', name: 'gamma-Aminobutyric Acid (GABA)', code: 'GABA', type: 'unnatural', color: 'bg-rose-100 text-rose-900 border-rose-400 font-bold', smiles: 'NCCCC(=O)O' },
  { id: 'Orn', name: 'L-Ornithine', code: 'Orn', type: 'unnatural', color: 'bg-amber-100 text-amber-900 border-amber-400 font-bold', smiles: 'C(CCN)C(C(=O)O)N' },
];

export interface PolymorphMonomerToolbarProps {
  customMonomers?: MonomerItem[];
}

export const PolymorphMonomerToolbar: React.FC<PolymorphMonomerToolbarProps> = ({
  customMonomers,
}) => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();

  const dock = toolbox.getToolbar('polymorph_monomers')?.dock || 'floating';
  const isVertical = dock === 'left' || dock === 'right';

  const [activeTab, setActiveTab] = useState<'all' | 'natural' | 'polymorph' | 'unnatural'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const monomers = customMonomers || DEFAULT_MONOMERS;

  const getMonomerLabel = (m: MonomerItem) => t(`monomer.${m.id}`, m.name);

  const filteredMonomers = monomers.filter(m => {
    const matchesTab = activeTab === 'all' || m.type === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      m.name.toLowerCase().includes(q) ||
      getMonomerLabel(m).toLowerCase().includes(q) ||
      m.code.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const handleStampMonomer = async (m: MonomerItem) => {
    const label = getMonomerLabel(m);
    if (!m.smiles) {
      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: {
          message: t('plugin.polymorph.no_smiles', 'Monomer {name} has no SMILES data', { name: label }),
          type: 'warning',
        },
      }));
      return;
    }
    await stampSmiles(m.smiles, undefined, label);
  };

  return (
    <DockableToolbarFrame
      toolbarId="polymorph_monomers"
      title={t('toolbar_title.polymorph_monomers', 'Polymorph Monomers')}
      defaultWidth={160}
      minWidth={36}
    >
      <div className="flex flex-col gap-1.5 w-full select-none">
        <div className="flex items-center gap-1 bg-slate-50 border border-slate-200/80 rounded-md p-0.5">
          <Search className="w-3 h-3 text-slate-400 shrink-0 ml-1" />
          <input
            type="text"
            placeholder={t('plugin.polymorph.search_placeholder', 'Search monomers...')}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-[11px] text-slate-700 focus:outline-none placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-[10px] text-slate-400 hover:text-slate-600 px-1"
            >
              ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-0.5 border-b border-slate-100 pb-1 text-[10px] font-medium text-slate-500 overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-1.5 py-0.5 rounded transition-colors shrink-0 ${
              activeTab === 'all' ? 'bg-sky-500 text-white font-semibold' : 'hover:bg-slate-100'
            }`}
          >
            {t('plugin.polymorph.tab_all', 'All')} ({monomers.length})
          </button>
          <button
            onClick={() => setActiveTab('natural')}
            className={`px-1.5 py-0.5 rounded transition-colors shrink-0 ${
              activeTab === 'natural' ? 'bg-sky-500 text-white font-semibold' : 'hover:bg-slate-100'
            }`}
          >
            {t('plugin.polymorph.tab_natural', 'L-Natural')}
          </button>
          <button
            onClick={() => setActiveTab('polymorph')}
            className={`px-1.5 py-0.5 rounded transition-colors shrink-0 ${
              activeTab === 'polymorph' ? 'bg-purple-600 text-white font-semibold' : 'hover:bg-slate-100'
            }`}
          >
            {t('plugin.polymorph.tab_polymorph', 'D-Polymorph')}
          </button>
          <button
            onClick={() => setActiveTab('unnatural')}
            className={`px-1.5 py-0.5 rounded transition-colors shrink-0 ${
              activeTab === 'unnatural' ? 'bg-indigo-600 text-white font-semibold' : 'hover:bg-slate-100'
            }`}
          >
            {t('plugin.polymorph.tab_unnatural', 'Unnatural')}
          </button>
        </div>

        <div
          className={`grid gap-1 overflow-y-auto max-h-[160px] p-0.5 ${
            isVertical ? 'grid-cols-2' : 'grid-cols-4 sm:grid-cols-5'
          }`}
        >
          {filteredMonomers.map(m => {
            const label = getMonomerLabel(m);
            const typeLabel =
              m.type === 'natural'
                ? t('plugin.polymorph.type_natural', 'Natural')
                : m.type === 'polymorph'
                ? t('plugin.polymorph.type_polymorph', 'D-Polymorph')
                : t('plugin.polymorph.type_unnatural', 'Unnatural');
            return (
              <button
                key={m.id}
                onClick={() => handleStampMonomer(m)}
                title={`${label}\n${t('plugin.polymorph.tooltip_type', 'Type')}: ${typeLabel}\nSMILES: ${m.smiles || 'N/A'}`}
                className={`flex flex-col items-center justify-center p-1 rounded-md border text-center transition-all hover:scale-105 active:scale-95 shadow-2xs ${m.color}`}
              >
                <span className="font-mono font-bold text-xs leading-none">{m.code}</span>
                <span className="text-[9px] truncate max-w-[50px] opacity-75 mt-0.5">
                  {m.id}
                </span>
              </button>
            );
          })}
          {filteredMonomers.length === 0 && (
            <div className="col-span-full py-4 text-center text-xs text-slate-400">
              {t('plugin.polymorph.empty_search', 'No matching monomers found')}
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
