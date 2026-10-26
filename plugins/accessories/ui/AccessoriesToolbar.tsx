import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2 } from 'lucide-react';
import type { Molecule } from '@/types/chem';
import { stampSmiles } from '@/plugin/pluginSdk';

interface TemplateItem {
  name: string;
  category: string;
  atomCount: number;
  bondCount: number;
  previewSvg?: string;
  molecule: Molecule;
}

interface SolventItem {
  name: string;
  category: string;
  smiles: string;
  previewSvg?: string;
}

const COMMON_SOLVENTS: SolventItem[] = [
  { name: '水 (Water, H₂O)', category: '常用溶剂', smiles: 'O' },
  { name: '乙醇 (Ethanol, EtOH)', category: '常用溶剂', smiles: 'CCO' },
  { name: '二甲基亚砜 (DMSO)', category: '常用溶剂', smiles: 'CS(=O)C' },
  { name: '三氯甲烷 (Chloroform)', category: '常用溶剂', smiles: 'ClC(Cl)Cl' },
  { name: '甲醇 (Methanol, MeOH)', category: '常用溶剂', smiles: 'CO' },
  { name: '乙腈 (Acetonitrile, MeCN)', category: '常用溶剂', smiles: 'CC#N' },
  { name: '丙酮 (Acetone)', category: '常用溶剂', smiles: 'CC(=O)C' },
  { name: '四氢呋喃 (THF)', category: '常用溶剂', smiles: 'C1CCOC1' },
  { name: 'N,N-二甲基甲酰胺 (DMF)', category: '常用溶剂', smiles: 'CN(C)C=O' },
  { name: '二氯甲烷 (DCM)', category: '常用溶剂', smiles: 'ClCCl' },
  { name: '甲苯 (Toluene)', category: '常用溶剂', smiles: 'Cc1ccccc1' },
  { name: '正己烷 (Hexane)', category: '常用溶剂', smiles: 'CCCCCC' },
  { name: '吡啶 (Pyridine)', category: '常用溶剂', smiles: 'c1ccncc1' },
  { name: '乙酸乙酯 (EtOAc)', category: '常用溶剂', smiles: 'CCOC(=O)C' },
];

const ACCESSORY_CATEGORIES = [
  { id: 'bio_instruments', name: '仪器设备 (Instruments)', file: '../assets/templates/bio_instruments.json' },
  { id: 'clipware_part_1', name: '剪贴画 1 (Clipware 1)', file: '../assets/templates/clipware_part_1.json' },
  { id: 'clipware_part_2', name: '剪贴画 2 (Clipware 2)', file: '../assets/templates/clipware_part_2.json' },
  { id: 'shapes', name: '图表形状 (Shapes)', file: '../assets/templates/shapes.json' },
  { id: 'solvents', name: '实验溶剂 (Solvents)', file: '' },
];

const templateModules = import.meta.glob<TemplateItem[]>('../assets/templates/*.json');

export const AccessoriesToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [selectedCatId, setSelectedCatId] = useState<string>('bio_instruments');
  const [filterText, setFilterText] = useState<string>('');
  const [categoryData, setCategoryData] = useState<Record<string, TemplateItem[]>>({});
  const [loading, setLoading] = useState<boolean>(false);

  // Lazy load JSON template data
  useEffect(() => {
    if (selectedCatId === 'solvents') return;
    if (categoryData[selectedCatId]) return;

    const catMeta = ACCESSORY_CATEGORIES.find(c => c.id === selectedCatId);
    if (!catMeta || !catMeta.file) return;

    const loader = templateModules[catMeta.file];
    if (loader) {
      setLoading(true);
      loader()
        .then(mod => {
          const items = (mod as any).default || mod;
          setCategoryData(prev => ({ ...prev, [selectedCatId]: items }));
        })
        .catch(err => {
          console.error(`Failed to load accessories category ${selectedCatId}:`, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [selectedCatId, categoryData]);

  const currentItems = useMemo(() => {
    if (selectedCatId === 'solvents') {
      if (!filterText.trim()) return COMMON_SOLVENTS;
      const q = filterText.toLowerCase();
      return COMMON_SOLVENTS.filter(s => s.name.toLowerCase().includes(q));
    }
    const loaded = categoryData[selectedCatId] || [];
    if (!filterText.trim()) return loaded;
    const q = filterText.toLowerCase();
    return loaded.filter(it => it.name.toLowerCase().includes(q));
  }, [selectedCatId, categoryData, filterText]);

  const handleInsertItem = async (item: TemplateItem | SolventItem) => {
    if ('molecule' in item) {
      store.stampMolecule(item.molecule, undefined, item.name);
    } else if ('smiles' in item) {
      await stampSmiles(item.smiles, undefined, item.name);
    }
  };

  return (
    <DockableToolbarFrame toolbarId="accessories" title="实验仪器与溶剂 (Accessories)" defaultWidth={230} minWidth={190}>
      <div className="flex flex-col gap-1.5 w-full select-none text-xs p-1">
        {/* Category Selector Pills */}
        <div className="flex flex-wrap gap-1 border-b border-slate-100 pb-1">
          {ACCESSORY_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCatId(cat.id)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors border ${
                selectedCatId === cat.id
                  ? 'bg-sky-500 text-white border-sky-600 font-semibold shadow-2xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {cat.name.split(' (')[0]}
            </button>
          ))}
        </div>

        {/* Filter Input */}
        <div className="relative flex items-center bg-slate-100 rounded px-2 py-0.5 border border-slate-200">
          <Search className="w-3 h-3 text-slate-400 mr-1.5 shrink-0" />
          <input
            type="text"
            placeholder="筛选仪器/溶剂..."
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            className="w-full bg-transparent text-[11px] text-slate-800 focus:outline-none placeholder:text-slate-400"
          />
          {filterText && (
            <button
              onClick={() => setFilterText('')}
              className="text-[10px] text-slate-400 hover:text-slate-600 px-0.5"
            >
              ×
            </button>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 gap-1 max-h-64 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200 min-h-[120px]">
          {loading && (
            <div className="col-span-3 py-8 flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
              <span className="text-[10px]">加载仪器图元库...</span>
            </div>
          )}

          {!loading && selectedCatId === 'solvents' && (
            <>
              {(currentItems as SolventItem[]).map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleInsertItem(s)}
                  className="p-1 rounded bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 text-left transition-all hover:scale-102 flex flex-col justify-between aspect-square text-[10px]"
                  title={`${s.name}\nSMILES: ${s.smiles}\n点击将真实化学结构置入画布`}
                >
                  <span className="font-bold text-slate-800 line-clamp-2">{s.name.split(' (')[0]}</span>
                  <span className="font-mono text-[9px] text-sky-600 truncate">{s.smiles}</span>
                </button>
              ))}
            </>
          )}

          {!loading && selectedCatId !== 'solvents' && (
            <>
              {(currentItems as TemplateItem[]).map((it, idx) => (
                <button
                  key={`${it.name}-${idx}`}
                  onClick={() => handleInsertItem(it)}
                  className="p-1 rounded bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 transition-all hover:scale-103 active:scale-97 flex flex-col items-center justify-between aspect-square group shadow-2xs overflow-hidden"
                  title={`${it.name}\n包含 ${it.atomCount} 个点位/图元\n点击置入画布中心`}
                >
                  <div
                    className="w-full flex-1 flex items-center justify-center pointer-events-none p-0.5"
                    dangerouslySetInnerHTML={{ __html: it.previewSvg || '' }}
                  />
                  <span className="w-full text-center text-[9px] font-medium text-slate-600 truncate group-hover:text-sky-700">
                    {it.name}
                  </span>
                </button>
              ))}
            </>
          )}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-8 text-center text-slate-400 text-[11px]">
              未检索到匹配的图元
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
