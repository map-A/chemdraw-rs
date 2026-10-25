import React, { useState } from 'react';
import {
  Layers,
  Search,
  FlaskConical,
  Copy,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';

interface LibraryCompound {
  id: string;
  name: string;
  category: string;
  formula: string;
  mw: number;
  smiles: string;
  target?: string;
  logP?: number;
}

const COMPOUND_LIBRARY: LibraryCompound[] = [
  {
    id: 'c1',
    name: '伊马替尼 (Imatinib)',
    category: 'kinase',
    formula: 'C29H31N7O',
    mw: 493.60,
    smiles: 'Cc1ccc(NC(=O)c2ccc(CN3CCN(C)CC3)cc2)cc1Nc4nccc(n4)c5cccnc5',
    target: 'BCR-ABL / KIT',
    logP: 3.5,
  },
  {
    id: 'c2',
    name: '阿司匹林 (Aspirin)',
    category: 'fda',
    formula: 'C9H8O4',
    mw: 180.16,
    smiles: 'CC(=O)Oc1ccccc1C(=O)O',
    target: 'COX-1 / COX-2',
    logP: 1.2,
  },
  {
    id: 'c3',
    name: '布洛芬 (Ibuprofen)',
    category: 'fda',
    formula: 'C13H18O2',
    mw: 206.28,
    smiles: 'CC(C)Cc1ccc(cc1)C(C)C(=O)O',
    target: 'COX 抑制剂',
    logP: 3.8,
  },
  {
    id: 'c4',
    name: '奥希替尼 (Osimertinib)',
    category: 'kinase',
    formula: 'C28H33N7O2',
    mw: 499.61,
    smiles: 'C=CC(=O)Nc1cc(Nc2nccc(n2)c3cn(C)c4ccccc34)c(OC)cc1N(C)CCN(C)C',
    target: 'EGFR T790M',
    logP: 3.2,
  },
  {
    id: 'c5',
    name: '紫杉醇 (Paclitaxel)',
    category: 'natural',
    formula: 'C47H51NO14',
    mw: 853.91,
    smiles: 'CC(=O)O[C@H]1C(=O)[C@@]2(C)[C@H](O)C[C@H]3OC[C@]3(OC(=O)C)[C@H]2[C@H](OC(=O)c4ccccc4)[C@]5(O)C[C@@H](OC(=O)[C@H](O)[C@@H](NC(=O)c6ccccc6)c7ccccc7)C(=C1C)C5(C)C',
    target: '微管蛋白聚合',
    logP: 3.0,
  },
  {
    id: 'c6',
    name: '4-溴苯硼酸 (4-Bromobenzeneboronic acid)',
    category: 'blocks',
    formula: 'C6H6BBrO2',
    mw: 200.83,
    smiles: 'OB(O)c1ccc(Br)cc1',
    target: 'Suzuki 偶联砌块',
    logP: 1.8,
  },
  {
    id: 'c7',
    name: '2-氯嘧啶-4-胺 (2-Chloropyrimidin-4-amine)',
    category: 'blocks',
    formula: 'C4H4ClN3',
    mw: 129.55,
    smiles: 'Nc1cc(Cl)ncn1',
    target: '杂环合成砌块',
    logP: 0.6,
  },
  {
    id: 'c8',
    name: '雷帕霉素 (Rapamycin)',
    category: 'natural',
    formula: 'C51H79NO13',
    mw: 914.17,
    smiles: 'COc1cc2ccc(C)c(O)c2cc1',
    target: 'mTOR 抑制剂',
    logP: 4.3,
  },
];

const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'kinase', label: '激酶抑制剂' },
  { id: 'fda', label: 'FDA批准' },
  { id: 'blocks', label: '常用砌块' },
  { id: 'natural', label: '天然产物' },
];

export const LibraryPanel: React.FC = () => {
  const store = useDocumentStore();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [lipinskiOnly, setLipinskiOnly] = useState(false);

  const filtered = COMPOUND_LIBRARY.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false;
    if (lipinskiOnly && item.mw > 500) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q) ||
        (item.target && item.target.toLowerCase().includes(q)) ||
        item.smiles.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleStamp = async (compound: LibraryCompound) => {
    await stampSmiles(compound.smiles, undefined, compound.name);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已从分子库置入: ${compound.name}`, type: 'success' },
      })
    );
  };

  return (
    <div className="h-full flex flex-col bg-white text-slate-700 overflow-hidden select-none text-xs">
      {/* Top Header */}
      <div className="px-3 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">分子库筛选抽屉</span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          {filtered.length} / {COMPOUND_LIBRARY.length}
        </span>
      </div>

      {/* Search & Filters */}
      <div className="p-2.5 border-b border-slate-200 bg-slate-50/50 space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索分子名、靶点、SMILES..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded text-xs text-slate-800 focus:border-sky-500 focus:outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map((cat) => (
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

        {/* Lipinski Rule Filter */}
        <label className="flex items-center gap-1.5 text-[10px] text-slate-600 cursor-pointer pt-0.5">
          <input
            type="checkbox"
            checked={lipinskiOnly}
            onChange={(e) => setLipinskiOnly(e.target.checked)}
            className="rounded border-slate-300 text-sky-600 focus:ring-0"
          />
          <span>Lipinski 五规则限制 (MW ≤ 500 Da)</span>
        </label>
      </div>

      {/* Compound Card List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-2.5 rounded-lg border border-slate-200/80 bg-white hover:border-sky-300 hover:shadow-2xs transition-all space-y-1.5"
          >
            <div className="flex items-start justify-between gap-1">
              <span className="font-semibold text-slate-800 truncate">{item.name}</span>
              <span className="text-[10px] font-mono text-sky-700 bg-sky-50 px-1.5 py-0.2 rounded border border-sky-200 shrink-0">
                MW {item.mw.toFixed(1)}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
              <span className="font-medium text-slate-700">{item.formula}</span>
              {item.logP !== undefined && <span>• LogP: {item.logP}</span>}
              {item.target && (
                <span className="text-indigo-600 bg-indigo-50 px-1 rounded truncate">
                  {item.target}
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
                title="置入分子结构到画布"
              >
                <FlaskConical className="w-3 h-3" />
                置入画布
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(item.smiles);
                  window.dispatchEvent(
                    new CustomEvent('chemdraw-notification', {
                      detail: { message: `已复制 SMILES: ${item.smiles}`, type: 'info' },
                    })
                  );
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                title="复制 SMILES 字符"
              >
                <Copy className="w-3 h-3" />
                复制
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-xs">没有匹配的分子化合物</div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-slate-200 bg-slate-50 text-[10px] text-slate-400 text-right">
        Slot: sidebar
      </div>
    </div>
  );
};
