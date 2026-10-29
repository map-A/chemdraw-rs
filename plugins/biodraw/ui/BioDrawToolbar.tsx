import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2 } from 'lucide-react';
import type { Molecule } from '@/types/chem';

export interface BioTemplateItem {
  name: string;
  category: string;
  atomCount?: number;
  bondCount?: number;
  previewSvg?: string;
  molecule: Molecule;
  keywords?: string[];
  formula?: string;
  smiles?: string;
  cas?: string;
  type?: string;
}

interface CategoryMeta {
  id: string;
  name: string;
  shortName: string;
  file: string;
  count: number;
}

const BIODRAW_CATEGORIES: CategoryMeta[] = [
  { id: 'amino_acids', name: '天然氨基酸 (Amino Acids)', shortName: '天然氨基酸', file: '../assets/templates/amino_acids.json', count: 20 },
  { id: 'amino_acid_side_chains', name: '侧链基团 (Side Chains)', shortName: '氨基酸侧链', file: '../assets/templates/amino_acid_side_chains.json', count: 20 },
  { id: 'dna_templates', name: 'DNA 结构 (DNA Templates)', shortName: 'DNA 结构', file: '../assets/templates/dna_templates.json', count: 16 },
  { id: 'rna_templates', name: 'RNA 结构 (RNA Templates)', shortName: 'RNA 结构', file: '../assets/templates/rna_templates.json', count: 16 },
  { id: 'polypeptides', name: '多肽链 (Polypeptides)', shortName: '多肽链', file: '../assets/templates/polypeptides.json', count: 15 },
  { id: 'advanced_biodraw', name: '高级生物绘制 (Advanced)', shortName: '膜与受体', file: '../assets/templates/advanced_biodraw.json', count: 44 },
  { id: 'organelles', name: '细胞器 (Organelles)', shortName: '细胞器', file: '../assets/templates/organelles.json', count: 14 },
  { id: 'microorganisms', name: '微生物/菌类 (Microbes)', shortName: '微生物/病毒', file: '../assets/templates/microorganisms.json', count: 9 },
  { id: 'bugs', name: '模式昆虫 (Bugs)', shortName: '模式昆虫', file: '../assets/templates/bugs.json', count: 18 },
  { id: 'bioart', name: '科研图示 (BioArt)', shortName: '科研图示', file: '../assets/templates/bioart.json', count: 14 },
  { id: 'animals', name: '动物模型 (Animals)', shortName: '动物模型', file: '../assets/templates/animals.json', count: 48 },
  { id: 'anatomy', name: '人体解剖 (Anatomy)', shortName: '人体解剖', file: '../assets/templates/anatomy.json', count: 54 },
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
    const q = filterText.toLowerCase().trim();

    return loaded.filter(it => {
      if (it.name && it.name.toLowerCase().includes(q)) return true;
      if (it.category && it.category.toLowerCase().includes(q)) return true;
      if (it.formula && it.formula.toLowerCase().includes(q)) return true;
      if (it.smiles && it.smiles.toLowerCase().includes(q)) return true;
      if (it.cas && it.cas.includes(q)) return true;
      if (it.keywords && it.keywords.some(k => k.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [selectedCatId, categoryData, filterText]);

  // Click selects tool and arms stamping; Double click directly stamps at center
  const handleSelectItem = (item: BioTemplateItem) => {
    if (item.molecule) {
      store.setActiveTemplate(item.molecule, item.name, item.category);
    }
  };

  const handleDoubleClickItem = (item: BioTemplateItem) => {
    if (item.molecule) {
      store.stampMolecule(item.molecule, undefined, item.name);
    }
  };

  const currentCatMeta = BIODRAW_CATEGORIES.find(c => c.id === selectedCatId);
  const totalCount = categoryData[selectedCatId]?.length ?? currentCatMeta?.count ?? 0;

  return (
    <DockableToolbarFrame toolbarId="biodraw" title="BioDraw 生物绘制 (BioDraw)" defaultWidth={240} minWidth={200}>
      <div className="flex flex-col gap-1.5 w-full select-none text-xs p-1">
        {/* Category Selector Pills */}
        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto border-b border-slate-100 pb-1 scrollbar-thin">
          {BIODRAW_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCatId(cat.id)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors border ${
                selectedCatId === cat.id
                  ? 'bg-emerald-600 text-white border-emerald-700 font-semibold shadow-2xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
              title={`${cat.name} (${cat.count} 项)`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Filter Input & Status Bar */}
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1 flex items-center bg-slate-100 rounded px-2 py-0.5 border border-slate-200">
            <Search className="w-3 h-3 text-slate-400 mr-1.5 shrink-0" />
            <input
              type="text"
              placeholder="搜索名称 / 英文 / 缩写 / 分子式..."
              value={filterText}
              onChange={e => setFilterText(e.target.value)}
              className="w-full bg-transparent text-[11px] text-slate-800 focus:outline-none placeholder:text-slate-400"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="text-[10px] text-slate-400 hover:text-slate-600 px-0.5"
                title="清空搜索"
              >
                ×
              </button>
            )}
          </div>
          <span className="text-[10px] text-slate-400 whitespace-nowrap tabular-nums">
            {filterText ? `${currentItems.length}/${totalCount}` : `${totalCount}项`}
          </span>
        </div>

        {/* Ready to Stamp Active Prompt Banner */}
        {store.activeTool === 'template' && store.activeTemplate && (
          <div className="flex items-center justify-between px-2 py-1 bg-emerald-50 border border-emerald-200 rounded text-[10px] text-emerald-800 animate-in fade-in">
            <span className="truncate">
              已就绪: <strong>{store.activeTemplate.name.split(' (')[0]}</strong> (点击画布置入)
            </span>
            <button
              onClick={() => store.clearActiveTemplate()}
              className="text-slate-400 hover:text-slate-600 px-1 font-bold"
              title="取消选择"
            >
              ×
            </button>
          </div>
        )}

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 gap-1 max-h-68 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200 min-h-[140px] scrollbar-thin">
          {loading && (
            <div className="col-span-3 py-10 flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span className="text-[10px]">加载生物图元资产库...</span>
            </div>
          )}

          {!loading && currentItems.map((it, idx) => {
            const primaryTitle = it.name.split(' (')[0];
            const secondaryTitle = it.name.includes(' (') ? it.name.slice(it.name.indexOf('(') + 1, -1) : '';
            const isCurrentActive = store.activeTool === 'template' && store.activeTemplate?.name === it.name;

            // Tooltip formatting
            let tooltip = `${it.name}\n分类: ${it.category}`;
            if (it.formula) tooltip += `\n分子式/规格: ${it.formula}`;
            if (it.type) tooltip += `\n特性: ${it.type}`;
            if (it.cas) tooltip += `\nCAS: ${it.cas}`;
            if (it.smiles) tooltip += `\nSMILES: ${it.smiles}`;

            const shapesCount = it.molecule?.shapes?.length ?? 0;
            const atomsCount = it.molecule?.atoms?.length ?? 0;
            if (shapesCount > 0) {
              tooltip += `\n包含 ${shapesCount} 个矢量图元`;
            } else if (atomsCount > 0) {
              tooltip += `\n包含 ${atomsCount} 个原子, ${it.molecule?.bonds?.length ?? 0} 根化学键`;
            }
            tooltip += '\n• 单击选择图元，在画布上点击任意位置置入\n• 双击直接置入画布中央';

            return (
              <button
                key={`${it.name}-${idx}`}
                onClick={() => handleSelectItem(it)}
                onDoubleClick={() => handleDoubleClickItem(it)}
                className={`p-1 rounded transition-all flex flex-col items-center justify-between aspect-square group shadow-2xs overflow-hidden ${
                  isCurrentActive
                    ? 'ring-2 ring-emerald-500 bg-emerald-100/90 border-emerald-400 font-semibold shadow-xs scale-102'
                    : 'bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 hover:scale-102 active:scale-98'
                }`}
                title={tooltip}
              >
                <div
                  className="w-full flex-1 flex items-center justify-center pointer-events-none p-0.5 overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: it.previewSvg || '' }}
                />
                <div className="w-full text-center flex flex-col items-center justify-center leading-tight mt-0.5">
                  <span className={`w-full text-[9px] truncate ${
                    isCurrentActive ? 'font-semibold text-emerald-800' : 'font-medium text-slate-700 group-hover:text-emerald-700'
                  }`}>
                    {primaryTitle}
                  </span>
                  {secondaryTitle ? (
                    <span className="text-[8px] text-slate-400 truncate max-w-full">
                      {secondaryTitle.split(',')[0]}
                    </span>
                  ) : it.formula ? (
                    <span className="text-[8px] font-mono text-emerald-600 truncate max-w-full">
                      {it.formula}
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-10 text-center text-slate-400 text-[11px]">
              未检索到与 “{filterText}” 匹配的生物图元
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
