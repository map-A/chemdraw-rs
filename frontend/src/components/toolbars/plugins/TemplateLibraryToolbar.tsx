import React, { useState } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { Search } from 'lucide-react';

interface TemplateItem {
  name: string;
  smiles: string;
}

interface TemplateCategoryGroup {
  category: string;
  items: TemplateItem[];
}

const TEMPLATE_DATABASE: TemplateCategoryGroup[] = [
  {
    category: '芳香环 (Aromatics)',
    items: [
      { name: '苯 (Benzene)', smiles: 'c1ccccc1' },
      { name: '萘 (Naphthalene)', smiles: 'c1ccc2ccccc2c1' },
      { name: '蒽 (Anthracene)', smiles: 'c1ccc2cc3ccccc3cc2c1' },
      { name: '菲 (Phenanthrene)', smiles: 'c1ccc2c(c1)ccc3ccccc32' },
      { name: '吡啶 (Pyridine)', smiles: 'c1ccncc1' },
      { name: '呋喃 (Furan)', smiles: 'c1ccoc1' },
      { name: '噻吩 (Thiophene)', smiles: 'c1ccsc1' },
      { name: '吡咯 (Pyrrole)', smiles: 'c1cc[nH]c1' },
    ],
  },
  {
    category: '环烷烃 (Cycloalkanes)',
    items: [
      { name: '环丙烷 (Cyclopropane)', smiles: 'C1CC1' },
      { name: '环丁烷 (Cyclobutane)', smiles: 'C1CCC1' },
      { name: '环戊烷 (Cyclopentane)', smiles: 'C1CCCC1' },
      { name: '环己烷 (Cyclohexane)', smiles: 'C1CCCCC1' },
      { name: '环庚烷 (Cycloheptane)', smiles: 'C1CCCCCC1' },
      { name: '环辛烷 (Cyclooctane)', smiles: 'C1CCCCCCC1' },
    ],
  },
  {
    category: '天然氨基酸 (Amino Acids)',
    items: [
      { name: '甘氨酸 (Gly)', smiles: 'C(C(=O)O)N' },
      { name: '丙氨酸 (Ala)', smiles: 'CC(C(=O)O)N' },
      { name: '缬氨酸 (Val)', smiles: 'CC(C)C(C(=O)O)N' },
      { name: '苯丙氨酸 (Phe)', smiles: 'C1=CC=C(C=C1)CC(C(=O)O)N' },
      { name: '酪氨酸 (Tyr)', smiles: 'C1=CC(=CC=C1CC(C(=O)O)N)O' },
      { name: '色氨酸 (Trp)', smiles: 'C1=CC=C2C(=C1)C(=CN2)CC(C(=O)O)N' },
    ],
  },
  {
    category: '单糖类 (Hexoses)',
    items: [
      { name: 'D-葡萄糖 (Glucose)', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O' },
      { name: 'D-果糖 (Fructose)', smiles: 'OC[C@@H]1OC(O)(CO)[C@@H](O)[C@H]1O' },
      { name: 'D-半乳糖 (Galactose)', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@H](O)[C@@H]1O' },
      { name: 'D-核糖 (Ribose)', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H]1O' },
    ],
  },
  {
    category: '常用官能团 (Functional Groups)',
    items: [
      { name: '羧基 (-COOH)', smiles: 'CC(=O)O' },
      { name: '乙酰基 (-Ac)', smiles: 'CC(=O)C' },
      { name: '硝基 (-NO₂)', smiles: 'C[N+](=O)[O-]' },
      { name: '磺酸基 (-SO₃H)', smiles: 'CS(=O)(=O)O' },
      { name: '三氟甲基 (-CF₃)', smiles: 'CC(F)(F)F' },
      { name: '叔丁基 (-tBu)', smiles: 'CC(C)(C)C' },
    ],
  },
  {
    category: '二环桥环 (Bicyclics)',
    items: [
      { name: '降冰片烷 (Norbornane)', smiles: 'C1CC2CCC1C2' },
      { name: '十氢萘 (Decalin)', smiles: 'C1CCC2CCCCC2C1' },
      { name: '螺[4.5]癸烷', smiles: 'C1CCCC12CCCCC2' },
      { name: '金刚烷 (Adamantane)', smiles: 'C1C2CC3CC1CC(C2)C3' },
    ],
  },
  {
    category: 'DNA 碱基 (DNA Templates)',
    items: [
      { name: '腺嘌呤 (Adenine, A)', smiles: 'c1ncnc2[nH]cnc12' },
      { name: '胞嘧啶 (Cytosine, C)', smiles: 'Nc1ccnc(=O)[nH]1' },
      { name: '鸟嘌呤 (Guanine, G)', smiles: 'Nc1nc2c([nH]1)nc(=O)[nH]c2=O' },
      { name: '胸腺嘧啶 (Thymine, T)', smiles: 'Cc1c[nH]c(=O)nc1=O' },
    ],
  },
  {
    category: '手性构型 (Stereocenters)',
    items: [
      { name: 'R-手性构型 (R-Center)', smiles: 'C[C@H](O)CC' },
      { name: 'S-手性构型 (S-Center)', smiles: 'C[C@@H](O)CC' },
      { name: '顺式-1,2-二甲基环己烷', smiles: 'C[C@H]1CCCC[C@H]1C' },
      { name: '反式-1,2-二甲基环己烷', smiles: 'C[C@H]1CCCC[C@@H]1C' },
    ],
  },
];

export const TemplateLibraryToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const [selectedCat, setSelectedCat] = useState(TEMPLATE_DATABASE[0].category);
  const [filterText, setFilterText] = useState('');

  const currentGroup = TEMPLATE_DATABASE.find(g => g.category === selectedCat);

  const displayedItems = filterText
    ? TEMPLATE_DATABASE.flatMap(g => g.items).filter(it =>
        it.name.toLowerCase().includes(filterText.toLowerCase()) ||
        it.smiles.toLowerCase().includes(filterText.toLowerCase())
      )
    : currentGroup?.items || [];

  return (
    <DockableToolbarFrame toolbarId="templates_plugin" title="领域模板库 (Templates)" defaultWidth={256} minWidth={190}>
      <div className="flex flex-col gap-1.5 w-full min-w-[190px] text-xs select-none p-0.5">
        {/* Search */}
        <div className="flex items-center gap-1 bg-slate-100 rounded px-1.5 py-0.5 border border-slate-200">
          <Search className="w-3 h-3 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="搜索模板分子与 SMILES..."
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            className="w-full bg-transparent text-[11px] text-slate-700 focus:outline-none placeholder:text-slate-400"
          />
          {filterText && (
            <button onClick={() => setFilterText('')} className="text-[10px] text-slate-400 hover:text-slate-600">×</button>
          )}
        </div>

        {/* Category Pills */}
        {!filterText && (
          <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto p-0.5 border-b border-slate-100 pb-1">
            {TEMPLATE_DATABASE.map(g => (
              <button
                key={g.category}
                onClick={() => setSelectedCat(g.category)}
                className={`px-1.5 py-0.5 rounded text-[10px] transition-colors border ${
                  selectedCat === g.category
                    ? 'bg-sky-500 text-white border-sky-600 font-semibold'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                {g.category.split(' (')[0]}
              </button>
            ))}
          </div>
        )}

        {/* Items List */}
        <div className="flex flex-col gap-1 max-h-36 overflow-y-auto p-0.5">
          {displayedItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => store.stampSmiles(item.smiles, undefined, item.name)}
              className="flex items-center justify-between px-2 py-1 bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 rounded text-left transition-all hover:scale-[1.01] active:scale-[0.99] shadow-2xs"
              title={`${item.name}\nSMILES: ${item.smiles}\n点击直接置入画布`}
            >
              <span className="font-medium text-slate-700 text-[11px] truncate">{item.name}</span>
              <span className="text-[10px] text-sky-600 font-mono font-semibold ml-2 shrink-0">置入</span>
            </button>
          ))}
          {displayedItems.length === 0 && (
            <div className="py-4 text-center text-slate-400 text-xs">
              未找到匹配的化学模板
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
