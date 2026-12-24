import React, { useState, useEffect, useMemo } from 'react';
import {
  FlaskConical,
  Dna,
  Pipette,
  Star,
  Search,
  Loader2,
  ChevronRight,
} from 'lucide-react';
import type { Molecule } from '@/types/chem';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import categoriesIndex from '@plugins/template_library/assets/categories_index.json';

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
  onClose?: () => void;
}

const LOCAL_STORAGE_KEY = 'chemdraw_custom_templates';

const templateModules = import.meta.glob<{ default?: TemplateItem[] } | TemplateItem[]>([
  '@plugins/template_library/assets/templates/*.json',
  '@plugins/biodraw/assets/templates/*.json',
  '@plugins/accessories/assets/templates/*.json',
]);

export const TemplateThreeLevelMenu: React.FC<TemplateThreeLevelMenuProps> = ({
  onSelectTemplate,
  onDoubleClickTemplate,
}) => {
  const { t } = useTranslation();
  const store = useDocumentStore();

  const domainGroups = useMemo(
    () => [
      {
        id: 'chemistry',
        name: t('plugin.templates.domain_chemistry', 'Chemistry'),
        icon: FlaskConical,
        domainKey: 'template_library',
      },
      {
        id: 'biodraw',
        name: t('plugin.templates.domain_biodraw', 'BioDraw'),
        icon: Dna,
        domainKey: 'biodraw',
      },
      {
        id: 'accessories',
        name: t('plugin.templates.domain_accessories', 'Labware & Misc'),
        icon: Pipette,
        domainKey: 'accessories',
      },
      {
        id: 'custom',
        name: t('plugin.templates.domain_custom', 'Custom Templates'),
        icon: Star,
        domainKey: 'custom',
      },
    ],
    [t]
  );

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

  const customCategoryTitle = t('plugin.templates.custom_library', 'Custom Figures');

  const domainCategories = useMemo(() => {
    if (activeDomain === 'custom') {
      return [
        {
          category: customCategoryTitle,
          slug: 'custom_figures',
          domain: 'custom',
          count: customTemplates.length,
          file: '',
        },
      ];
    }
    const targetDomainKey = domainGroups.find(d => d.id === activeDomain)?.domainKey;
    return (categoriesIndex as CategoryManifest[]).filter(c => c.domain === targetDomainKey);
  }, [activeDomain, customTemplates.length, customCategoryTitle, domainGroups]);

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

  const activeCategoryMeta = useMemo(() => {
    if (activeDomain === 'custom') {
      return {
        category: customCategoryTitle,
        slug: 'custom_figures',
        domain: 'custom',
        count: customTemplates.length,
        file: '',
      };
    }
    return (categoriesIndex as CategoryManifest[]).find(c => c.slug === activeSlug);
  }, [activeDomain, activeSlug, customTemplates.length, customCategoryTitle]);

  useEffect(() => {
    if (activeDomain === 'custom') return;
    if (!activeCategoryMeta || !activeCategoryMeta.file) return;
    if (categoryData[activeSlug]) return;

    let targetSuffix = '';
    if (activeCategoryMeta.domain === 'biodraw') {
      targetSuffix = `/biodraw/assets/templates/${activeCategoryMeta.file}`;
    } else if (activeCategoryMeta.domain === 'accessories') {
      targetSuffix = `/accessories/assets/templates/${activeCategoryMeta.file}`;
    } else {
      targetSuffix = `/template_library/assets/templates/${activeCategoryMeta.file}`;
    }

    const matchedEntry = Object.entries(templateModules).find(([k]) => k.endsWith(targetSuffix));
    const loader = matchedEntry?.[1];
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

  const localizeCategoryName = (cat: { slug: string; category: string }) =>
    t(`template_cat.${cat.slug}`, cat.category);

  return (
    <div
      className={`flex ${
        gridCols >= 7 ? 'h-[430px] w-[780px]' : 'h-[400px] w-[680px]'
      } bg-white text-slate-800 select-none overflow-hidden text-xs`}
    >
      {/* LEVEL 1: DOMAIN DIRECTORY */}
      <div className="w-36 bg-slate-50 border-r border-slate-200/80 flex flex-col py-1.5 shrink-0">
        <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          {t('plugin.templates.domains_header', 'Domains')}
        </div>
        <div className="flex flex-col gap-0.5 px-1 mt-0.5 flex-1">
          {domainGroups.map(d => {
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

      {/* LEVEL 2: CATEGORY SELECTOR */}
      <div className="w-44 bg-slate-50/40 border-r border-slate-200/80 flex flex-col py-1.5 shrink-0">
        <div className="px-2.5 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>{t('plugin.templates.categories_header', 'Categories')}</span>
          <span className="text-[9px] text-slate-400">
            {t('plugin.templates.category_count', '{count} sets', { count: domainCategories.length })}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-1 mt-0.5 flex-1 overflow-y-auto pr-1">
          {domainCategories.map(cat => {
            const isSelected = activeSlug === cat.slug;
            const catLabel = localizeCategoryName(cat);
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
                title={t('plugin.templates.category_tip', '{category} ({count} figures)', {
                  category: catLabel,
                  count: cat.count,
                })}
              >
                <span className="truncate pr-1">{catLabel}</span>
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

      {/* LEVEL 3: TEMPLATE FIGURES TABLE GRID */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden min-w-[340px]">
        <div className="h-9 px-2.5 bg-slate-50/80 border-b border-slate-200/80 flex items-center justify-between shrink-0 gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-semibold text-slate-800 truncate text-[11px]">
              {activeCategoryMeta ? localizeCategoryName(activeCategoryMeta) : ''}
            </span>
            <span className="text-[10px] text-slate-400 shrink-0">
              {t('plugin.templates.grid_meta', '({count} figures · {cols} cols)', {
                count: selectableCount,
                cols: gridCols,
              })}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex items-center bg-white rounded-md px-1.5 py-0.5 border border-slate-200/80 shadow-2xs">
              <Search className="w-3 h-3 text-slate-400 mr-1 shrink-0" />
              <input
                type="text"
                placeholder={t('plugin.templates.search_placeholder', 'Search...')}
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

        <div className="flex-1 overflow-y-auto p-1.5 relative min-h-0 bg-slate-50/30">
          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
              <span className="text-[11px]">
                {t('plugin.templates.loading', 'Loading template figures...')}
              </span>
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
                  ? t('plugin.templates.figure_detail', 'Vector figure ({shapes} layers · auto-grouped)', {
                      shapes: item.shapeCount || 0,
                    })
                  : t(
                      'plugin.templates.structure_detail',
                      'Chemical structure ({atoms} atoms · {bonds} bonds · spiro/fused snapping)',
                      {
                        atoms: item.atomCount || 0,
                        bonds: item.bondCount || 0,
                      }
                    );

                const catName = activeCategoryMeta ? localizeCategoryName(activeCategoryMeta) : item.category;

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
                    title={`${item.name} (${catName})\n${detailLine}\n${t(
                      'plugin.templates.usage_hint',
                      '• Click to select stamp or fuse onto atoms/bonds\n• Double-click to place at canvas center'
                    )}`}
                  >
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
                  ? t('plugin.templates.empty_custom', 'No custom templates yet. Save any structure as a template from the workspace.')
                  : t('plugin.templates.empty_search', 'No matching template structures found')}
              </span>
            </div>
          )}
        </div>

        <div className="h-5 px-2 bg-slate-100/70 border-t border-slate-200/60 flex items-center justify-between text-[9px] text-slate-500 shrink-0">
          <span>{t('plugin.templates.footer_left', 'Click to select stamp · Double-click to insert at center')}</span>
          <span>{t('plugin.templates.footer_right', 'Press Esc to close')}</span>
        </div>
      </div>
    </div>
  );
};
