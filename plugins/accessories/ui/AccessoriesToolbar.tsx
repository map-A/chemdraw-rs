import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2 } from 'lucide-react';
import type { Molecule } from '@/types/chem';

export interface AccessoryItem {
  name: string;
  category: string;
  atomCount?: number;
  bondCount?: number;
  previewSvg?: string;
  molecule: Molecule;
  keywords?: string[];
  formula?: string;
  smiles?: string;
  bp?: string;
  density?: string;
  dielectric?: string;
  cas?: string;
}

interface CategoryMeta {
  id: string;
  name: string;
  shortName: string;
  file: string;
  count: number;
}

const ACCESSORY_CATEGORIES: CategoryMeta[] = [
  { id: 'solvents', name: '常用溶剂 (Solvents)', shortName: '常用溶剂', file: '../assets/templates/solvents.json', count: 35 },
  { id: 'clipware_part_1', name: '玻璃仪器 1 (Glassware 1)', shortName: '玻璃仪器 1', file: '../assets/templates/clipware_part_1.json', count: 45 },
  { id: 'clipware_part_2', name: '冷凝配件 2 (Glassware 2)', shortName: '冷凝配件 2', file: '../assets/templates/clipware_part_2.json', count: 48 },
  { id: 'bio_instruments', name: '仪器设备 (Instruments)', shortName: '仪器设备', file: '../assets/templates/bio_instruments.json', count: 48 },
  { id: 'shapes', name: '图表形状 (Shapes)', shortName: '图表形状', file: '../assets/templates/shapes.json', count: 35 },
];

const templateModules = import.meta.glob<AccessoryItem[]>('../assets/templates/*.json');

export const AccessoriesToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [selectedCatId, setSelectedCatId] = useState<string>('solvents');
  const [filterText, setFilterText] = useState<string>('');
  const [categoryData, setCategoryData] = useState<Record<string, AccessoryItem[]>>({});
  const [loading, setLoading] = useState<boolean>(false);

  // Lazy load JSON template data
  useEffect(() => {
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
  const handleSelectItem = (item: AccessoryItem) => {
    if (item.molecule) {
      store.setActiveTemplate(item.molecule, item.name, item.category);
    }
  };

  const handleDoubleClickItem = (item: AccessoryItem) => {
    if (item.molecule) {
      store.stampMolecule(item.molecule, undefined, item.name);
    }
  };

  const currentCatMeta = ACCESSORY_CATEGORIES.find(c => c.id === selectedCatId);
  const totalCount = categoryData[selectedCatId]?.length ?? currentCatMeta?.count ?? 0;

  return (
    <DockableToolbarFrame toolbarId="accessories" title="实验仪器与溶剂 (Accessories)" defaultWidth={240} minWidth={200}>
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
              placeholder="搜索名称 / 缩写 / CAS / 分子式..."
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
          <div className="flex items-center justify-between px-2 py-1 bg-sky-50 border border-sky-200 rounded text-[10px] text-sky-800 animate-in fade-in">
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
        <div className="grid grid-cols-3 gap-1 max-h-68 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200 min-h-[140px]">
          {loading && (
            <div className="col-span-3 py-10 flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
              <span className="text-[10px]">加载图元资产库...</span>
            </div>
          )}

          {!loading && currentItems.map((it, idx) => {
            const isSolvent = selectedCatId === 'solvents';
            const primaryTitle = it.name.split(' (')[0];
            const secondaryTitle = it.name.includes(' (') ? it.name.slice(it.name.indexOf('(') + 1, -1) : '';
            const isCurrentActive = store.activeTool === 'template' && store.activeTemplate?.name === it.name;

            // Tooltip formatting
            let tooltip = `${it.name}\n分类: ${it.category}`;
            if (isSolvent) {
              if (it.formula) tooltip += `\n分子式: ${it.formula}`;
              if (it.cas) tooltip += `\nCAS: ${it.cas}`;
              if (it.bp) tooltip += `\n沸点: ${it.bp}`;
              if (it.density) tooltip += `\n密度: ${it.density}`;
              if (it.dielectric) tooltip += `\n介电常数 ε: ${it.dielectric}`;
              if (it.smiles) tooltip += `\nSMILES: ${it.smiles}`;
            } else {
              const shapesCount = it.molecule?.shapes?.length ?? 0;
              const atomsCount = it.molecule?.atoms?.length ?? 0;
              tooltip += `\n包含 ${shapesCount ? `${shapesCount} 个矢量图元` : `${atomsCount} 个原子`}`;
            }
            tooltip += '\n• 单击选择图元，在画布上点击任意位置置入\n• 双击直接置入画布中央';

            return (
              <button
                key={`${it.name}-${idx}`}
                onClick={() => handleSelectItem(it)}
                onDoubleClick={() => handleDoubleClickItem(it)}
                className={`p-1 rounded transition-all flex flex-col items-center justify-between aspect-square group shadow-2xs overflow-hidden ${
                  isCurrentActive
                    ? 'ring-2 ring-sky-500 bg-sky-100/90 border-sky-400 font-semibold shadow-xs scale-102'
                    : 'bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 hover:scale-102 active:scale-98'
                }`}
                title={tooltip}
              >
                <div
                  className="w-full flex-1 flex items-center justify-center pointer-events-none p-0.5 overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: it.previewSvg || '' }}
                />
                <div className="w-full text-center flex flex-col items-center justify-center leading-tight mt-0.5">
                  <span className={`w-full text-[9px] truncate ${
                    isCurrentActive ? 'font-semibold text-sky-800' : 'font-medium text-slate-700 group-hover:text-sky-700'
                  }`}>
                    {primaryTitle}
                  </span>
                  {isSolvent && it.formula ? (
                    <span className="text-[8px] font-mono text-sky-600 truncate max-w-full">
                      {it.formula}
                    </span>
                  ) : secondaryTitle ? (
                    <span className="text-[8px] text-slate-400 truncate max-w-full">
                      {secondaryTitle.split(',')[0]}
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-10 text-center text-slate-400 text-[11px]">
              未检索到与 “{filterText}” 匹配的图元
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
