import React, { useState, useEffect, useMemo } from 'react';
import {
  FlaskConical,
  Dna,
  Pipette,
  Star,
  Search,
  Loader2,
  ChevronRight,
  Plus,
} from 'lucide-react';
import type { Molecule } from '@/types/chem';
import { useDocumentStore } from '@/store';
import categoriesIndex from '../../template_library/assets/categories_index.json';

export interface TemplateItem {
  id?: string;
  name: string;
  category: string;
  cellType?: 'header' | 'spacer';
  isFigure?: boolean;
  atomCount?: number;
  bondCount?: number;
  shapeCount?: number;
  previewSvg?: string;
  cdxml?: string;
  molecule: Molecule;
}

interface CategoryManifest {
  category: string;
  slug: string;
  domain: string;
  count: number;
  gridColumns?: number;
  file: string;
}

interface TemplateThreeLevelMenuProps {
  onSelectTemplate: (item: TemplateItem) => void;
  onDoubleClickTemplate: (item: TemplateItem) => void;
  onClose: () => void;
}

const LOCAL_STORAGE_KEY = 'chemdraw_custom_templates';

// Vite dynamic glob import to lazy-load template json files on demand
const templateModules = import.meta.glob<{ default?: TemplateItem[] } | TemplateItem[]>([
  '../../template_library/assets/templates/*.json',
  '../../biodraw/assets/templates/*.json',
  '../../accessories/assets/templates/*.json',
]);

const DOMAIN_GROUPS = [
  {
    id: 'chemistry',
    name: '化学结构',
    enName: 'Chemistry',
    icon: FlaskConical,
    domainKey: 'template_library',
    badge: '13',
  },
  {
    id: 'biodraw',
    name: '生物绘制',
    enName: 'BioDraw',
    icon: Dna,
    domainKey: 'biodraw',
    badge: '12',
  },
  {
    id: 'accessories',
    name: '仪器与配件',
    enName: 'Labware & Misc',
    icon: Pipette,
    domainKey: 'accessories',
    badge: '5',
  },
  {
    id: 'custom',
    name: '自定义模板',
    enName: 'Custom Figures',
    icon: Star,
    domainKey: 'custom',
    badge: 'DIY',
  },
];

export const TemplateThreeLevelMenu: React.FC<TemplateThreeLevelMenuProps> = ({
  onSelectTemplate,
  onDoubleClickTemplate,
  onClose,
}) => {
  const store = useDocumentStore();

  const [activeDomain, setActiveDomain] = useState<string>(() => {
    const curCat = store.activeTemplate?.category;
    if (curCat) {
      const match = (categoriesIndex as CategoryManifest[]).find(
        c => c.category === curCat || c.category.toLowerCase() === curCat.toLowerCase()
      );
      if (match) {
        if (match.domain === 'template_library') return 'chemistry';
        return match.domain;
      }
    }
    return 'chemistry';
  });

  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const curCat = store.activeTemplate?.category;
    if (curCat) {
      const match = (categoriesIndex as CategoryManifest[]).find(
        c => c.category === curCat || c.category.toLowerCase() === curCat.toLowerCase()
      );
      if (match) return match.slug;
    }
    return 'aromatics';
  });
  const [categoryData, setCategoryData] = useState<Record<string, TemplateItem[]>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [filterText, setFilterText] = useState<string>('');
  const [customTemplates, setCustomTemplates] = useState<TemplateItem[]>([]);

  // Load custom templates from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCustomTemplates(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load custom templates:', e);
    }
  }, []);

  // Categories belonging to active domain
  const domainCategories = useMemo(() => {
    if (activeDomain === 'custom') {
      return [
        {
          category: '自定义图元库',
          slug: 'custom_figures',
          domain: 'custom',
          count: customTemplates.length,
          file: '',
        },
      ];
    }
    const targetDomainKey = DOMAIN_GROUPS.find(d => d.id === activeDomain)?.domainKey;
    return (categoriesIndex as CategoryManifest[]).filter(c => c.domain === targetDomainKey);
  }, [activeDomain, customTemplates.length]);

  // Ensure active category matches active domain
  useEffect(() => {
    if (activeDomain === 'custom') {
      setActiveSlug('custom_figures');
      return;
    }
    const currentBelongs = domainCategories.some(c => c.slug === activeSlug);
    if (!currentBelongs && domainCategories.length > 0) {
      setActiveSlug(domainCategories[0].slug);
    }
  }, [activeDomain, domainCategories, activeSlug]);

  // Find active category manifest
  const activeCategoryMeta = useMemo(() => {
    if (activeDomain === 'custom') {
      return {
        category: '自定义图元库',
        slug: 'custom_figures',
        domain: 'custom',
        count: customTemplates.length,
        file: '',
      };
    }
    return (categoriesIndex as CategoryManifest[]).find(c => c.slug === activeSlug);
  }, [activeDomain, activeSlug, customTemplates.length]);

  // Lazy load category data on hover / selection
  useEffect(() => {
    if (activeDomain === 'custom') return;
    if (!activeCategoryMeta || !activeCategoryMeta.file) return;
    if (categoryData[activeSlug]) return; // Already cached in memory

    let path = '';
    if (activeCategoryMeta.domain === 'biodraw') {
      path = `../../biodraw/assets/templates/${activeCategoryMeta.file}`;
    } else if (activeCategoryMeta.domain === 'accessories') {
      path = `../../accessories/assets/templates/${activeCategoryMeta.file}`;
    } else {
      path = `../../template_library/assets/templates/${activeCategoryMeta.file}`;
    }

    const loader = templateModules[path];
    if (loader) {
      setLoading(true);
      loader()
        .then((mod: { default?: TemplateItem[] } | TemplateItem[]) => {
          const items: TemplateItem[] = Array.isArray(mod) ? mod : (mod.default ?? []);
          setCategoryData(prev => ({ ...prev, [activeSlug]: items }));
        })
        .catch(err => {
          console.error(`Failed to load template category ${activeSlug}:`, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [activeDomain, activeCategoryMeta, activeSlug, categoryData]);

  // Active items in Level 3
  const activeItems = useMemo(() => {
    if (activeDomain === 'custom') {
      if (!filterText.trim()) return customTemplates;
      const q = filterText.toLowerCase();
      return customTemplates.filter(item => item.name.toLowerCase().includes(q));
    }

    const loaded = categoryData[activeSlug] || [];
    if (!filterText.trim()) return loaded;
    const q = filterText.toLowerCase();
    return loaded.filter(item => !item.cellType && item.name.toLowerCase().includes(q));
  }, [activeDomain, customTemplates, categoryData, activeSlug, filterText]);

  const gridCols = useMemo(() => {
    if (filterText.trim()) return 5;
    if (activeDomain === 'custom') return 4;
    return Math.max(1, activeCategoryMeta?.gridColumns || 5);
  }, [activeDomain, activeCategoryMeta, filterText]);

  const selectableCount = useMemo(
    () => activeItems.filter(item => !item.cellType).length,
    [activeItems]
  );

  return (
    <div
      className={`flex ${
        gridCols >= 7 ? 'h-[430px] w-[780px]' : 'h-[400px] w-[680px]'
      } bg-white text-slate-800 select-none overflow-hidden text-xs`}
    >
      {/* ======================================================== */}
      {/* LEVEL 1: DOMAIN DIRECTORY (一级菜单: 领域大类) */}
      {/* ======================================================== */}
      <div className="w-36 bg-slate-50 border-r border-slate-200/80 flex flex-col py-1.5 shrink-0">
        <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          领域目录
        </div>
        <div className="flex flex-col gap-0.5 px-1 mt-0.5 flex-1">
          {DOMAIN_GROUPS.map(d => {
            const Icon = d.icon;
            const isSelected = activeDomain === d.id;
            return (
              <button
                key={d.id}
                onMouseEnter={() => {
                  setActiveDomain(d.id);
                  setFilterText('');
                }}
                onClick={() => {
                  setActiveDomain(d.id);
                  setFilterText('');
                }}
                className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-all ${
                  isSelected
                    ? 'bg-sky-500 text-white font-medium shadow-xs'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{d.name}</span>
                </div>
                <ChevronRight className={`w-3 h-3 shrink-0 ${isSelected ? 'text-white/80' : 'text-slate-400'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* LEVEL 2: CATEGORY SELECTOR (二级菜单: 子分类列表) */}
      {/* ======================================================== */}
      <div className="w-44 bg-slate-50/40 border-r border-slate-200/80 flex flex-col py-1.5 shrink-0">
        <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>分类列表</span>
          <span className="text-[9px] text-slate-400">{domainCategories.length} 类</span>
        </div>
        <div className="flex flex-col gap-0.5 px-1 mt-0.5 flex-1 overflow-y-auto pr-1">
          {domainCategories.map(cat => {
            const isSelected = activeSlug === cat.slug;
            return (
              <button
                key={cat.slug}
                onMouseEnter={() => {
                  setActiveSlug(cat.slug);
                  setFilterText('');
                }}
                onClick={() => {
                  setActiveSlug(cat.slug);
                  setFilterText('');
                }}
                className={`flex items-center justify-between px-2 py-1.5 rounded-md text-left transition-all text-[11px] ${
                  isSelected
                    ? 'bg-sky-100/90 text-sky-800 font-medium border border-sky-300/80 shadow-2xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                }`}
                title={`${cat.category} (${cat.count} 个图元)`}
              >
                <span className="truncate pr-1">{cat.category}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded-full shrink-0 ${
                    isSelected ? 'bg-sky-200/70 text-sky-900' : 'bg-slate-200/70 text-slate-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* LEVEL 3: TEMPLATE FIGURES TABLE GRID (三级菜单: 结构表格显示) */}
      {/* ======================================================== */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden min-w-[340px]">
        {/* Table Header Bar */}
        <div className="h-9 px-2.5 bg-slate-50/80 border-b border-slate-200/80 flex items-center justify-between shrink-0 gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-semibold text-slate-800 truncate text-[11px]">
              {activeCategoryMeta?.category}
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">
              ({selectableCount} 图元 · {gridCols} 列)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Search Input */}
            <div className="relative flex items-center bg-white rounded-md px-1.5 py-0.5 border border-slate-200/80 shadow-2xs">
              <Search className="w-3 h-3 text-slate-400 mr-1 shrink-0" />
              <input
                type="text"
                placeholder="搜索..."
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
                className="w-20 focus:w-28 bg-transparent text-[10px] text-slate-800 focus:outline-none transition-all placeholder:text-slate-400"
              />
              {filterText && (
                <button
                  onClick={() => setFilterText('')}
                  className="text-[9px] text-slate-400 hover:text-slate-600 px-0.5"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table Grid Body (ChemDraw 4-Column Table of Figures) */}
        <div className="flex-1 overflow-y-auto p-1.5 relative min-h-0 bg-slate-50/30">
          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
              <span className="text-[11px]">正在载入图元表格...</span>
            </div>
          )}

          {!loading && activeItems.length > 0 && (
            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
              }}
            >
              {activeItems.map((item, idx) => {
                if (item.cellType === 'spacer') {
                  return <div key={`spacer-${idx}`} className="aspect-square" />;
                }
                if (item.cellType === 'header') {
                  return (
                    <div
                      key={`header-${idx}`}
                      className="flex items-center justify-center p-1 bg-slate-100/90 border border-slate-200/80 rounded-md aspect-square overflow-hidden text-center"
                      title={item.name}
                    >
                      {item.previewSvg ? (
                        <div
                          className="w-full h-full flex items-center justify-center pointer-events-none [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full [&>svg]:object-contain"
                          dangerouslySetInnerHTML={{ __html: item.previewSvg }}
                        />
                      ) : (
                        <span className="text-[9px] font-semibold text-slate-600 leading-tight line-clamp-3">
                          {item.name}
                        </span>
                      )}
                    </div>
                  );
                }

                const isActive =
                  store.activeTool === 'template' &&
                  ((item.id && store.activeTemplate?.id === item.id) ||
                    (!item.id && store.activeTemplate?.name === item.name));

                const detailLine = item.isFigure
                  ? `矢量着色图元 (${item.shapeCount || 0} 图层 · 自动组合)`
                  : `化学结构 (${item.atomCount || 0} 原子 · ${item.bondCount || 0} 键 · 支持螺环/并环吸附)`;

                return (
                  <button
                    key={item.id || `${item.name}-${idx}`}
                    onClick={() => onSelectTemplate(item)}
                    onDoubleClick={() => onDoubleClickTemplate(item)}
                    className={`group relative flex items-center justify-center p-1.5 bg-white hover:bg-sky-50/80 border rounded-md aspect-square overflow-hidden shadow-2xs hover:shadow-xs transition-all cursor-pointer active:scale-95 ${
                      isActive
                        ? 'border-sky-500 ring-1 ring-sky-400 bg-sky-50/60'
                        : 'border-slate-200/90 hover:border-sky-400'
                    }`}
                    title={`${item.name} (${activeCategoryMeta?.category})\n${detailLine}\n• 单击选定：空白处点击/拖拽缩放旋转，或悬停原子/键自动并环吸附\n• 双击直接置入画布中央`}
                  >
                    {/* High-Fidelity Pure-Rust RenderScene Vector SVG Thumbnail */}
                    <div
                      className="w-full h-full flex items-center justify-center pointer-events-none [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full [&>svg]:object-contain"
                      dangerouslySetInnerHTML={{ __html: item.previewSvg || '' }}
                    />
                  </button>
                );
              })}
            </div>
          )}

          {!loading && activeItems.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-1">
              <span className="text-[11px]">
                {activeDomain === 'custom'
                  ? '暂无自定义模板，可在主界面保存当前分子为模板'
                  : '未找到匹配的图元结构'}
              </span>
            </div>
          )}
        </div>

        {/* Footer Hint Bar */}
        <div className="h-5 px-2 bg-slate-100/70 border-t border-slate-200/60 flex items-center justify-between text-[9px] text-slate-500 shrink-0">
          <span>单击选择盖印 · 双击置入画布中央</span>
          <span>按 Esc 退出</span>
        </div>
      </div>
    </div>
  );
};
