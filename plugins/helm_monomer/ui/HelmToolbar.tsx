import React, { useState, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { stampSmiles } from '@/plugin/pluginSdk';
import {
  COMPREHENSIVE_HELM_MONOMERS,
  getHelmMonomerDisplayName,
  type HelmMonomerItem,
} from './monomerLibrary';
import { HelmSequenceModal } from './HelmSequenceModal';
import { Search, Dna, X } from 'lucide-react';
import { useTranslation } from '@/i18n';

export const HelmToolbar: React.FC = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<'all' | 'peptide' | 'nucleic' | 'chem' | 'unnatural'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  useEffect(() => {
    const handleOpenModal = () => setIsBuilderOpen(true);
    window.addEventListener('open_helm_sequence_builder', handleOpenModal);
    return () => window.removeEventListener('open_helm_sequence_builder', handleOpenModal);
  }, []);

  const filteredMonomers = COMPREHENSIVE_HELM_MONOMERS.filter(m => {
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase().trim();
    const localizedName = getHelmMonomerDisplayName(m).toLowerCase();
    return (
      m.id.toLowerCase().includes(q) ||
      m.name.toLowerCase().includes(q) ||
      localizedName.includes(q) ||
      (m.naturalAnalog && m.naturalAnalog.toLowerCase().includes(q))
    );
  });

  const handleStampMonomer = async (m: HelmMonomerItem) => {
    await stampSmiles(m.smiles, undefined, getHelmMonomerDisplayName(m));
  };

  return (
    <>
      <DockableToolbarFrame
        toolbarId="helm"
        title={t('toolbar_title.helm', 'HELM Monomers')}
        defaultWidth={240}
        minWidth={180}
      >
        <div className="flex flex-col gap-1.5 w-full min-w-[180px] select-none p-1 text-xs">
          <div className="flex gap-1 text-[10px] border-b border-slate-100 pb-1.5 overflow-x-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-1.5 py-0.5 rounded transition-all shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-slate-800 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin.helm.cat_all', 'All')} ({COMPREHENSIVE_HELM_MONOMERS.length})
            </button>
            <button
              onClick={() => setActiveCategory('peptide')}
              className={`px-1.5 py-0.5 rounded transition-all shrink-0 ${
                activeCategory === 'peptide'
                  ? 'bg-emerald-600 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin.helm.cat_peptide', 'Peptides')} (20)
            </button>
            <button
              onClick={() => setActiveCategory('nucleic')}
              className={`px-1.5 py-0.5 rounded transition-all shrink-0 ${
                activeCategory === 'nucleic'
                  ? 'bg-purple-600 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin.helm.cat_nucleic', 'Nucleic')}
            </button>
            <button
              onClick={() => setActiveCategory('unnatural')}
              className={`px-1.5 py-0.5 rounded transition-all shrink-0 ${
                activeCategory === 'unnatural'
                  ? 'bg-orange-600 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin.helm.cat_unnatural', 'Unnatural')}
            </button>
            <button
              onClick={() => setActiveCategory('chem')}
              className={`px-1.5 py-0.5 rounded transition-all shrink-0 ${
                activeCategory === 'chem'
                  ? 'bg-indigo-600 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin.helm.cat_linkers', 'Linkers')}
            </button>
          </div>

          <div className="relative">
            <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('plugin.helm.search_placeholder', 'Search monomer symbol or name (e.g. Ala, Arg, PEG)...')}
              className="w-full pl-6 pr-6 py-1 bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded text-[10.5px] text-slate-700 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1 max-h-[170px] overflow-y-auto p-0.5">
            {filteredMonomers.map((m) => {
              const displayName = getHelmMonomerDisplayName(m);
              return (
                <button
                  key={m.id}
                  onClick={() => handleStampMonomer(m)}
                  className={`px-2 py-1 rounded border text-[11px] font-mono font-bold shadow-2xs transition-all hover:scale-105 active:scale-95 ${m.color}`}
                  title={`${displayName}\n${t('plugin.helm.tooltip_polymer', 'Polymer')}: ${m.polymerType}\nSMILES: ${m.smiles}`}
                >
                  {m.id}
                </button>
              );
            })}

            {filteredMonomers.length === 0 && (
              <div className="text-[11px] text-slate-400 text-center w-full py-4">
                {t('plugin.helm.empty_search', 'No matching monomers found')}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsBuilderOpen(true)}
            className="w-full py-1.5 text-[11px] font-semibold bg-gradient-to-r from-teal-50 to-sky-50 hover:from-teal-100 hover:to-sky-100 text-teal-800 border border-teal-200/90 rounded-md transition-all flex items-center justify-center gap-1.5 shadow-2xs mt-0.5"
          >
            <Dna className="w-3.5 h-3.5 text-teal-600" />
            <span>{t('plugin.helm.open_builder', 'Open HELM Sequence & Biopolymer Builder...')}</span>
          </button>
        </div>
      </DockableToolbarFrame>

      <HelmSequenceModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
      />
    </>
  );
};
