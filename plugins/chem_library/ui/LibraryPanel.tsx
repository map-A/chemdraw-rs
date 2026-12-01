import React, { useState } from 'react';
import {
  Layers,
  Search,
  FlaskConical,
  Copy,
} from 'lucide-react';
import { stampSmiles } from '@/plugin/pluginSdk';
import { useTranslation } from '@/i18n';

interface LibraryCompound {
  id: string;
  defaultName: string;
  category: string;
  formula: string;
  mw: number;
  smiles: string;
  defaultTarget?: string;
  logP?: number;
}

const COMPOUND_LIBRARY: LibraryCompound[] = [
  {
    id: 'c1',
    defaultName: 'Imatinib',
    category: 'kinase',
    formula: 'C29H31N7O',
    mw: 493.60,
    smiles: 'Cc1ccc(NC(=O)c2ccc(CN3CCN(C)CC3)cc2)cc1Nc4nccc(n4)c5cccnc5',
    defaultTarget: 'BCR-ABL / KIT',
    logP: 3.5,
  },
  {
    id: 'c2',
    defaultName: 'Aspirin',
    category: 'fda',
    formula: 'C9H8O4',
    mw: 180.16,
    smiles: 'CC(=O)Oc1ccccc1C(=O)O',
    defaultTarget: 'COX-1 / COX-2',
    logP: 1.2,
  },
  {
    id: 'c3',
    defaultName: 'Ibuprofen',
    category: 'fda',
    formula: 'C13H18O2',
    mw: 206.28,
    smiles: 'CC(C)Cc1ccc(cc1)C(C)C(=O)O',
    defaultTarget: 'COX Inhibitor',
    logP: 3.8,
  },
  {
    id: 'c4',
    defaultName: 'Osimertinib',
    category: 'kinase',
    formula: 'C28H33N7O2',
    mw: 499.61,
    smiles: 'C=CC(=O)Nc1cc(Nc2nccc(n2)c3cn(C)c4ccccc34)c(OC)cc1N(C)CCN(C)C',
    defaultTarget: 'EGFR T790M',
    logP: 3.2,
  },
  {
    id: 'c5',
    defaultName: 'Paclitaxel',
    category: 'natural',
    formula: 'C47H51NO14',
    mw: 853.91,
    smiles: 'CC(=O)O[C@H]1C(=O)[C@@]2(C)[C@H](O)C[C@H]3OC[C@]3(OC(=O)C)[C@H]2[C@H](OC(=O)c4ccccc4)[C@]5(O)C[C@@H](OC(=O)[C@H](O)[C@@H](NC(=O)c6ccccc6)c7ccccc7)C(=C1C)C5(C)C',
    defaultTarget: 'Tubulin Polymerization',
    logP: 3.0,
  },
  {
    id: 'c6',
    defaultName: '4-Bromobenzeneboronic Acid',
    category: 'blocks',
    formula: 'C6H6BBrO2',
    mw: 200.83,
    smiles: 'OB(O)c1ccc(Br)cc1',
    defaultTarget: 'Suzuki Coupling Building Block',
    logP: 1.8,
  },
  {
    id: 'c7',
    defaultName: '2-Chloropyrimidin-4-amine',
    category: 'blocks',
    formula: 'C4H4ClN3',
    mw: 129.55,
    smiles: 'Nc1cc(Cl)ncn1',
    defaultTarget: 'Heterocyclic Building Block',
    logP: 0.6,
  },
  {
    id: 'c8',
    defaultName: 'Rapamycin',
    category: 'natural',
    formula: 'C51H79NO13',
    mw: 914.17,
    smiles: 'COc1cc2ccc(C)c(O)c2cc1',
    defaultTarget: 'mTOR Inhibitor',
    logP: 4.3,
  },
];

export const LibraryPanel: React.FC = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [lipinskiOnly, setLipinskiOnly] = useState(false);

  const categories = [
    { id: 'all', label: t('plugin.chem_lib.cat_all', 'All') },
    { id: 'kinase', label: t('plugin.chem_lib.cat_kinase', 'Kinase Inhibitors') },
    { id: 'fda', label: t('plugin.chem_lib.cat_fda', 'FDA Approved') },
    { id: 'blocks', label: t('plugin.chem_lib.cat_blocks', 'Building Blocks') },
    { id: 'natural', label: t('plugin.chem_lib.cat_natural', 'Natural Products') },
  ];

  const getCompoundName = (c: LibraryCompound) =>
    t(`plugin.chem_lib.cmp_${c.id}.name`, c.defaultName);
  const getCompoundTarget = (c: LibraryCompound) =>
    c.defaultTarget ? t(`plugin.chem_lib.cmp_${c.id}.target`, c.defaultTarget) : undefined;

  const filtered = COMPOUND_LIBRARY.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false;
    if (lipinskiOnly && item.mw > 500) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const name = getCompoundName(item).toLowerCase();
      const target = getCompoundTarget(item)?.toLowerCase() || '';
      return (
        item.defaultName.toLowerCase().includes(q) ||
        name.includes(q) ||
        item.formula.toLowerCase().includes(q) ||
        target.includes(q) ||
        item.smiles.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStamp = async (compound: LibraryCompound) => {
    const name = getCompoundName(compound);
    await stampSmiles(compound.smiles, undefined, name);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: t('plugin.chem_lib.stamped_msg', 'Inserted from library: {name}', { name }),
          type: 'success',
        },
      })
    );
  };

  return (
    <div className="h-full flex flex-col bg-white text-slate-700 overflow-hidden select-none text-xs">
      <div className="px-3 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">
            {t('plugin.chem_lib.title', 'Compound Library')}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          {filtered.length} / {COMPOUND_LIBRARY.length}
        </span>
      </div>

      <div className="p-2.5 border-b border-slate-200 bg-slate-50/50 space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-400" />
          <input
            type="text"
            placeholder={t('plugin.chem_lib.search_placeholder', 'Search name, target, SMILES...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded text-xs text-slate-800 focus:border-sky-500 focus:outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                activeCategory === cat.id
                  ? 'bg-sky-600 text-white font-medium'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-1.5 text-[10px] text-slate-600 cursor-pointer pt-0.5">
          <input
            type="checkbox"
            checked={lipinskiOnly}
            onChange={(e) => setLipinskiOnly(e.target.checked)}
            className="rounded border-slate-300 text-sky-600 focus:ring-0"
          />
          <span>{t('plugin.chem_lib.lipinski_filter', 'Lipinski Rule of Five (MW ≤ 500 Da)')}</span>
        </label>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {filtered.map((item) => {
          const name = getCompoundName(item);
          const target = getCompoundTarget(item);
          return (
            <div
              key={item.id}
              className="p-2.5 rounded-lg border border-slate-200/80 bg-white hover:border-sky-300 hover:shadow-2xs transition-all space-y-1.5"
            >
              <div className="flex items-start justify-between gap-1">
                <span className="font-semibold text-slate-800 truncate">{name}</span>
                <span className="text-[10px] font-mono text-sky-700 bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200 shrink-0">
                  MW {item.mw.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                <span className="font-medium text-slate-700">{item.formula}</span>
                {item.logP !== undefined && <span>• LogP: {item.logP}</span>}
                {target && (
                  <span className="text-indigo-600 bg-indigo-50 px-1 rounded truncate font-sans">
                    {target}
                  </span>
                )}
              </div>

              <div
                className="text-[10px] font-mono text-slate-400 truncate bg-slate-50 p-1 rounded border border-slate-100"
                title={item.smiles}
              >
                {item.smiles}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => handleStamp(item)}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-medium transition-colors"
                  title={t('plugin.chem_lib.insert_tip', 'Insert structure onto canvas')}
                >
                  <FlaskConical className="w-3 h-3" />
                  {t('plugin.chem_lib.insert_btn', 'Insert')}
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(item.smiles);
                    window.dispatchEvent(
                      new CustomEvent('chemdraw-notification', {
                        detail: {
                          message: t('plugin.chem_lib.copied_smiles', 'Copied SMILES: {smiles}', {
                            smiles: item.smiles,
                          }),
                          type: 'info',
                        },
                      })
                    );
                  }}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                  title={t('plugin.chem_lib.copy_smiles_tip', 'Copy SMILES string')}
                >
                  <Copy className="w-3 h-3" />
                  {t('action.copy', 'Copy')}
                </button>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-xs">
            {t('plugin.chem_lib.empty', 'No matching compounds found')}
          </div>
        )}
      </div>
    </div>
  );
};
