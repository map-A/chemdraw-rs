import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { stampSmiles } from '@/plugin/pluginSdk';
import { useDocumentStore } from '@/store';
import { docStampHelmSequence } from '@/api/modules/domainCalculations';
import { notificationService } from '@/services/notificationService';
import {
  COMPREHENSIVE_HELM_MONOMERS,
  getHelmMonomerDisplayName,
  type HelmMonomerItem,
} from './monomerLibrary';
import { Search, Dna, X, ArrowLeftRight, Link2, Trash2, Sparkles } from 'lucide-react';
import { cleanUpBiopolymer } from '@/plugin/structureActions';
import { useTranslation } from '@/i18n';

type MonomerCategoryTab = 'all' | 'peptide' | 'd_polymorph' | 'unnatural' | 'nucleic' | 'chem';

export const HelmToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [activeCategory, setActiveCategory] = useState<MonomerCategoryTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [chiralityMode, setChiralityMode] = useState<'L' | 'D'>('L');
  const [chainDraftMode, setChainDraftMode] = useState(false);
  const [draftTokens, setDraftTokens] = useState<string[]>([]);

  const filteredMonomers = COMPREHENSIVE_HELM_MONOMERS.filter((m) => {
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

  const handleClickMonomer = async (m: HelmMonomerItem) => {
    const useDForm = chiralityMode === 'D' && Boolean(m.dSmiles) && m.category !== 'd_polymorph';
    const resolvedSmiles = useDForm && m.dSmiles ? m.dSmiles : m.smiles;
    const tokenCode = useDForm ? `D-${m.id}` : m.id;
    const baseName = getHelmMonomerDisplayName(m);
    const resolvedLabel = useDForm ? `D-${baseName.replace(/^L-/i, '')}` : baseName;

    if (chainDraftMode) {
      setDraftTokens((prev) => [...prev, tokenCode]);
      return;
    }

    await stampSmiles(resolvedSmiles, undefined, resolvedLabel);
  };

  const handleStampChain = async () => {
    if (draftTokens.length === 0) return;
    const seq = draftTokens.join('-');
    const doc = store.ensureDoc();
    try {
      const hasNucleicOnly = draftTokens.every((tk) => ['A', 'C', 'G', 'U', 'T'].includes(tk));
      const seqType = hasNucleicOnly
        ? draftTokens.includes('U')
          ? 'rna'
          : 'dna'
        : 'peptide';
      const res = await docStampHelmSequence(doc.id, seq, seqType);
      if (res) {
        await store.syncBackendState(doc.id, res.document_state);
        notificationService.success(
          t('plugin.helm.chain_stamped_toast', 'Built and stamped sequence: {seq}', { seq })
        );
        setDraftTokens([]);
      }
    } catch {
      window.dispatchEvent(
        new CustomEvent('chemdraw-open-helm-sequence-builder', {
          detail: { prefillText: seq, suggestedType: 'peptide' },
        })
      );
    }
  };

  const handleOpenBuilder = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-open-helm-sequence-builder', {
        detail:
          draftTokens.length > 0
            ? { prefillText: draftTokens.join('-'), suggestedType: 'peptide' }
            : undefined,
      })
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="helm"
      title={t('toolbar_title.helm', 'HELM Monomers')}
      defaultWidth={268}
      minWidth={190}
    >
      <div className="flex flex-col gap-1.5 w-full select-none p-1 text-xs">
        {/* L/D Chirality Switch & Chain Draft Toggle */}
        <div className="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200/80 rounded-md px-1.5 py-1">
          <div className="flex items-center gap-1">
            <ArrowLeftRight className="w-3 h-3 text-slate-400" />
            <button
              type="button"
              onClick={() => setChiralityMode((prev) => (prev === 'L' ? 'D' : 'L'))}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                chiralityMode === 'D'
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'bg-emerald-600 text-white shadow-2xs'
              }`}
              title={t(
                'plugin.helm.chirality_toggle_tip',
                'Switch amino acid stamp chirality between L-enantiomer and D-polymorph'
              )}
            >
              {chiralityMode === 'L'
                ? t('plugin.helm.l_mode', 'L-Stereo')
                : t('plugin.helm.d_mode', 'D-Stereo')}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setChainDraftMode((v) => !v)}
            className={`px-1.5 py-0.5 rounded border text-[10px] font-medium flex items-center gap-1 transition-colors cursor-pointer ${
              chainDraftMode
                ? 'bg-teal-50 text-teal-800 border-teal-300 font-semibold'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
            title={t(
              'plugin.helm.chain_mode_tip',
              'Toggle between single-monomer stamp and multi-residue chain assembly'
            )}
          >
            <Link2 className="w-3 h-3" />
            <span>
              {chainDraftMode
                ? t('plugin.helm.mode_chain', 'Chain Mode')
                : t('plugin.helm.mode_single', 'Single Stamp')}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1 text-[10px] border-b border-slate-100 pb-1.5">
          {(
            [
              { id: 'all', label: t('plugin.helm.cat_all', 'All'), activeCls: 'bg-slate-800 text-white' },
              { id: 'peptide', label: t('plugin.helm.cat_peptide', 'L-Peptides'), activeCls: 'bg-emerald-600 text-white' },
              { id: 'd_polymorph', label: t('plugin.polymorph.tab_polymorph', 'D-Polymorph'), activeCls: 'bg-purple-600 text-white' },
              { id: 'unnatural', label: t('plugin.helm.cat_unnatural', 'Unnatural'), activeCls: 'bg-orange-600 text-white' },
              { id: 'nucleic', label: t('plugin.helm.cat_nucleic', 'Nucleic'), activeCls: 'bg-sky-600 text-white' },
              { id: 'chem', label: t('plugin.helm.cat_linkers', 'Linkers'), activeCls: 'bg-indigo-600 text-white' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? `${tab.activeCls} font-semibold shadow-2xs`
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t(
              'plugin.helm.search_placeholder',
              'Search monomer symbol or name (e.g. Ala, D-Phe, PEG)...'
            )}
            className="w-full pl-6 pr-6 py-1 bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded text-[10.5px] text-slate-700 outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Chain Draft Strip */}
        {chainDraftMode && (
          <div className="p-1.5 rounded-md bg-teal-50/70 border border-teal-200 flex flex-col gap-1">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-mono font-semibold text-teal-900 truncate">
                {draftTokens.length > 0
                  ? draftTokens.join('-')
                  : t('plugin.helm.chain_empty_hint', 'Click monomers below to append...')}
              </span>
              {draftTokens.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDraftTokens([])}
                  className="text-slate-400 hover:text-rose-600 p-0.5 shrink-0"
                  title={t('common.clear', 'Clear')}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
            {draftTokens.length > 0 && (
              <button
                type="button"
                onClick={() => void handleStampChain()}
                className="w-full py-1 rounded bg-teal-600 hover:bg-teal-700 text-white font-semibold text-[10.5px] transition-colors cursor-pointer"
              >
                {t('plugin.helm.stamp_chain_btn', 'Polymerize & Insert ({count})', {
                  count: draftTokens.length,
                })}
              </button>
            )}
          </div>
        )}

        {/* Monomer Chips Grid */}
        <div className="flex flex-wrap gap-1 max-h-44 overflow-y-auto p-0.5">
          {filteredMonomers.map((m) => {
            const displayName = getHelmMonomerDisplayName(m);
            const showDCode = chiralityMode === 'D' && Boolean(m.dSmiles) && m.category !== 'd_polymorph';
            const chipCode = showDCode ? `d-${m.id}` : m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => void handleClickMonomer(m)}
                className={`px-2 py-1 rounded border text-[11px] font-mono font-bold shadow-2xs transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                  showDCode
                    ? 'border-purple-400 text-purple-900 bg-purple-100/80'
                    : m.color
                }`}
                title={`${displayName}\n${t('plugin.helm.tooltip_polymer', 'Polymer')}: ${m.polymerType}\nSMILES: ${showDCode && m.dSmiles ? m.dSmiles : m.smiles}`}
              >
                {chipCode}
              </button>
            );
          })}

          {filteredMonomers.length === 0 && (
            <div className="text-[11px] text-slate-400 text-center w-full py-4">
              {t('plugin.helm.empty_search', 'No matching monomers found')}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1 mt-0.5">
          <button
            type="button"
            onClick={handleOpenBuilder}
            className="py-1.5 px-1.5 text-[10.5px] font-semibold bg-gradient-to-r from-teal-50 to-sky-50 hover:from-teal-100 hover:to-sky-100 text-teal-800 border border-teal-200/90 rounded-md transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer truncate"
          >
            <Dna className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span className="truncate">{t('plugin.helm.open_builder_short', 'Sequence Builder')}</span>
          </button>
          <button
            type="button"
            onClick={() => void cleanUpBiopolymer()}
            className="py-1.5 px-1.5 text-[10.5px] font-semibold bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer truncate"
            title={t('plugin.helm.clean_biopolymer_tip', 'Clean up biopolymer chain 2D conformation via RDKit')}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{t('plugin.helm.clean_biopolymer_btn', 'Clean Chain')}</span>
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
