import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2 } from 'lucide-react';
import type { Molecule } from '@/types/chem';

interface BioTemplateItem {
  name: string;
  category: string;
  atomCount: number;
  bondCount: number;
  previewSvg?: string;
  molecule: Molecule;
}

const BIODRAW_CATEGORIES = [
  { id: 'amino_acids', name: '天然氨基酸 (Amino Acids)', file: '../assets/templates/amino_acids.json' },
  { id: 'amino_acid_side_chains', name: '侧链基团 (Side Chains)', file: '../assets/templates/amino_acid_side_chains.json' },
  { id: 'dna_templates', name: 'DNA 结构 (DNA)', file: '../assets/templates/dna_templates.json' },
  { id: 'rna_templates', name: 'RNA 结构 (RNA)', file: '../assets/templates/rna_templates.json' },
  { id: 'polypeptides', name: '多肽链 (Polypeptides)', file: '../assets/templates/polypeptides.json' },
  { id: 'anatomy', name: '人体/器官 (Anatomy)', file: '../assets/templates/anatomy.json' },
  { id: 'animals', name: '动物模型 (Animals)', file: '../assets/templates/animals.json' },
  { id: 'organelles', name: '细胞器 (Organelles)', file: '../assets/templates/organelles.json' },
  { id: 'microorganisms', name: '微生物/菌类 (Microbes)', file: '../assets/templates/microorganisms.json' },
  { id: 'bugs', name: '模式昆虫 (Bugs)', file: '../assets/templates/bugs.json' },
  { id: 'bioart', name: '科研图示 (BioArt)', file: '../assets/templates/bioart.json' },
  { id: 'advanced_biodraw', name: '高级生物绘制 (Advanced)', file: '../assets/templates/advanced_biodraw.json' },
];

const templateModules = import.meta.glob<BioTemplateItem[]>('../assets/templates/*.json');

export const BioDrawToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [selectedCatId, setSelectedCatId] = useState<string>('amino_acids');
  const [filterText, setFilterText] = useState<string>('');
  const [categoryData, setCategoryData] = useState<Record<string, BioTemplateItem[]>>({});
  const [loading, setLoading] = useState<boolean>(false);

  // Lazy load JSON template data
  useEffect(() => {
    if (categoryData[selectedCatId]) return;

    const catMeta = BIODRAW_CATEGORIES.find(c => c.id === selectedCatId);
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
          console.error(`Failed to load biodraw category ${selectedCatId}:`, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [selectedCatId, categoryData]);

  const currentItems = useMemo(() => {
    const loaded = categoryData[selectedCatId] || [];
    if (!filterText.trim()) return loaded;
    const q = filterText.toLowerCase();
    return loaded.filter(it => it.name.toLowerCase().includes(q));
  }, [selectedCatId, categoryData, filterText]);

  const handleInsertItem = (item: BioTemplateItem) => {
    store.stampMolecule(item.molecule, undefined, item.name);
  };

  return (
    <DockableToolbarFrame toolbarId="biodraw" title="BioDraw 生物绘制 (BioDraw)" defaultWidth={240} minWidth={190}>
      <div className="flex flex-col gap-1.5 w-full select-none text-xs p-1">
        {/* Category Selector Scroll Bar */}
        <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto border-b border-slate-100 pb-1">
          {BIODRAW_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCatId(cat.id)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors border ${
                selectedCatId === cat.id
                  ? 'bg-emerald-600 text-white border-emerald-700 font-semibold shadow-2xs'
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
            placeholder="筛选生物图元名称..."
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
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span className="text-[10px]">加载生物结构组件...</span>
            </div>
          )}

          {!loading && currentItems.map((it, idx) => (
            <button
              key={`${it.name}-${idx}`}
              onClick={() => handleInsertItem(it)}
              className="p-1 rounded bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 transition-all hover:scale-103 active:scale-97 flex flex-col items-center justify-between aspect-square group shadow-2xs overflow-hidden"
              title={`${it.name}\n包含 ${it.atomCount} 个原子/节点, ${it.bondCount} 根连接线\n点击以生物矢量拓扑结构置入画布`}
            >
              <div
                className="w-full flex-1 flex items-center justify-center pointer-events-none p-0.5"
                dangerouslySetInnerHTML={{ __html: it.previewSvg || '' }}
              />
              <span className="w-full text-center text-[9px] font-medium text-slate-600 truncate group-hover:text-emerald-700">
                {it.name}
              </span>
            </button>
          ))}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-8 text-center text-slate-400 text-[11px]">
              未检索到匹配的生物图元
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
