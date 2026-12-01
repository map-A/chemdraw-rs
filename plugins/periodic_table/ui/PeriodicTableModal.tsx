import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  X,
  Check,
  Sparkles,
  Plus,
  ArrowRightLeft,
  Layers,
  Star,
  Search,
  Bookmark,
} from 'lucide-react';
import {
  getPeriodicTableElements,
  toggleFavoriteElement,
  getRecentAtomicNumbers,
  recordRecentAtomicNumber,
  type ElementData,
} from './periodicTableData';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docApplyStructureAction } from '@/api';
import type { ChemTool, ElementSymbol } from '@/types/chem';

const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  'Reactive nonmetal': {
    bg: 'bg-sky-50 hover:bg-sky-100',
    border: 'border-sky-300',
    text: 'text-sky-900',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  'Noble gas': {
    bg: 'bg-purple-50 hover:bg-purple-100',
    border: 'border-purple-300',
    text: 'text-purple-900',
    badge: 'bg-purple-100 text-purple-800 border-purple-200',
  },
  'Alkali metal': {
    bg: 'bg-red-50 hover:bg-red-100',
    border: 'border-red-300',
    text: 'text-red-900',
    badge: 'bg-red-100 text-red-800 border-red-200',
  },
  'Alkaline earth metal': {
    bg: 'bg-orange-50 hover:bg-orange-100',
    border: 'border-orange-300',
    text: 'text-orange-900',
    badge: 'bg-orange-100 text-orange-800 border-orange-200',
  },
  Metalloid: {
    bg: 'bg-emerald-50 hover:bg-emerald-100',
    border: 'border-emerald-300',
    text: 'text-emerald-900',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  'Post-transition metal': {
    bg: 'bg-teal-50 hover:bg-teal-100',
    border: 'border-teal-300',
    text: 'text-teal-900',
    badge: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  'Transition metal': {
    bg: 'bg-amber-50 hover:bg-amber-100',
    border: 'border-amber-300',
    text: 'text-amber-900',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  Lanthanide: {
    bg: 'bg-indigo-50 hover:bg-indigo-100',
    border: 'border-indigo-300',
    text: 'text-indigo-900',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  Actinide: {
    bg: 'bg-pink-50 hover:bg-pink-100',
    border: 'border-pink-300',
    text: 'text-pink-900',
    badge: 'bg-pink-100 text-pink-800 border-pink-200',
  },
  Unknown: {
    bg: 'bg-slate-100 hover:bg-slate-200',
    border: 'border-slate-300',
    text: 'text-slate-800',
    badge: 'bg-slate-200 text-slate-700 border-slate-300',
  },
};

const CATEGORIES: { id: string; key: string; fallback: string }[] = [
  { id: 'All', key: 'plugin_ptable.cat_all', fallback: 'All (118)' },
  { id: 'Reactive nonmetal', key: 'plugin_ptable.cat_nonmetal', fallback: 'Reactive Nonmetal' },
  { id: 'Noble gas', key: 'plugin_ptable.cat_noble', fallback: 'Noble Gas' },
  { id: 'Alkali metal', key: 'plugin_ptable.cat_alkali', fallback: 'Alkali Metal' },
  {
    id: 'Alkaline earth metal',
    key: 'plugin_ptable.cat_alkaline',
    fallback: 'Alkaline Earth Metal',
  },
  { id: 'Transition metal', key: 'plugin_ptable.cat_transition', fallback: 'Transition Metal' },
  {
    id: 'Post-transition metal',
    key: 'plugin_ptable.cat_post_transition',
    fallback: 'Post-Transition Metal',
  },
  { id: 'Metalloid', key: 'plugin_ptable.cat_metalloid', fallback: 'Metalloid' },
  { id: 'Lanthanide', key: 'plugin_ptable.cat_lanthanide', fallback: 'Lanthanide' },
  { id: 'Actinide', key: 'plugin_ptable.cat_actinide', fallback: 'Actinide' },
];

const COMMON_GROUPS: {
  titleKey: string;
  titleFallback: string;
  descKey: string;
  descFallback: string;
  symbols: string[];
}[] = [
  {
    titleKey: 'plugin_ptable.grp_organic',
    titleFallback: 'Organic Core',
    descKey: 'plugin_ptable.grp_organic_desc',
    descFallback: 'Primary organic & biochemical scaffold elements',
    symbols: ['C', 'H', 'N', 'O', 'P', 'S'],
  },
  {
    titleKey: 'plugin_ptable.grp_halogens',
    titleFallback: 'Halogens',
    descKey: 'plugin_ptable.grp_halogens_desc',
    descFallback: 'Common leaving groups & halogenation reagents',
    symbols: ['F', 'Cl', 'Br', 'I'],
  },
  {
    titleKey: 'plugin_ptable.grp_bases',
    titleFallback: 'Bases & Counterions',
    descKey: 'plugin_ptable.grp_bases_desc',
    descFallback: 'Strong bases & counter-cations',
    symbols: ['Li', 'Na', 'K', 'Mg', 'Ca'],
  },
  {
    titleKey: 'plugin_ptable.grp_catalysts',
    titleFallback: 'Catalysts & Heteroatoms',
    descKey: 'plugin_ptable.grp_catalysts_desc',
    descFallback: 'Cross-coupling catalysts, boron & silicon reagents',
    symbols: ['B', 'Si', 'Fe', 'Cu', 'Pd'],
  },
];

export const PeriodicTableModal: React.FC = () => {
  const store = useDocumentStore();
  const { t, locale } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'common' | 'full'>('common');
  const [elements, setElements] = useState<ElementData[]>([]);
  const [selectedElem, setSelectedElem] = useState<ElementData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentAtomicNumbers, setRecentAtomicNumbers] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getElemLabel = useCallback(
    (elem: ElementData) => (locale === 'en-US' ? elem.name_en : elem.name_zh),
    [locale]
  );

  const loadElements = useCallback(async () => {
    setIsLoading(true);
    const list = await getPeriodicTableElements();
    setElements(list);
    setRecentAtomicNumbers(getRecentAtomicNumbers());
    setIsLoading(false);
    if (list.length > 0 && !selectedElem) {
      const carbon = list.find((e) => e.atomic_number === 6) || list[0];
      setSelectedElem(carbon);
    }
  }, [selectedElem]);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      void loadElements();
    };
    const handleRecentUpdate = () => {
      setRecentAtomicNumbers(getRecentAtomicNumbers());
    };
    window.addEventListener('chemdraw-open-periodic-table', handleOpen);
    window.addEventListener('chemdraw-recent-elements-updated', handleRecentUpdate);
    return () => {
      window.removeEventListener('chemdraw-open-periodic-table', handleOpen);
      window.removeEventListener('chemdraw-recent-elements-updated', handleRecentUpdate);
    };
  }, [loadElements]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const selectedAtomIds = useMemo(
    () => Array.from(store.selectedAtomIds),
    [store.selectedAtomIds]
  );
  const selectedAtomCount = selectedAtomIds.length;

  const handleToggleFavorite = useCallback(
    async (atomicNumber: number, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      const nextFav = await toggleFavoriteElement(atomicNumber);
      setElements((prev) =>
        prev.map((item) =>
          item.atomic_number === atomicNumber ? { ...item, is_favorite: nextFav } : item
        )
      );
      if (selectedElem && selectedElem.atomic_number === atomicNumber) {
        setSelectedElem((prev) => (prev ? { ...prev, is_favorite: nextFav } : null));
      }
      window.dispatchEvent(new CustomEvent('chemdraw-element-favorites-updated'));
      notificationService.info(
        nextFav
          ? t('plugin_ptable.fav_added', 'Added element to favorites')
          : t('plugin_ptable.fav_removed', 'Removed element from favorites')
      );
    },
    [selectedElem, t]
  );

  const handleSelectAsDrawTool = useCallback(
    (elem: ElementData) => {
      recordRecentAtomicNumber(elem.atomic_number);
      const toolId = `atom_${elem.symbol.toLowerCase()}` as ChemTool;
      store.setActiveTool(toolId);
      notificationService.info(
        t('plugin_ptable.activated_brush_toast', 'Activated [{symbol}] ({name}) brush', {
          symbol: elem.symbol,
          name: getElemLabel(elem),
        })
      );
      setIsOpen(false);
    },
    [store, t, getElemLabel]
  );

  const handleReplaceSelectedAtoms = useCallback(
    async (elem: ElementData) => {
      if (selectedAtomIds.length === 0 || !store.activeDoc) return;
      recordRecentAtomicNumber(elem.atomic_number);

      const res = await docApplyStructureAction(
        store.activeDoc.id,
        'replace_atom_elements',
        selectedAtomIds,
        [],
        elem.symbol
      );
      if (res) {
        await store.syncBackendState(store.activeDoc.id, res.document_state);
      }
      notificationService.success(
        t('plugin_ptable.replaced_atoms_toast', 'Replaced {count} atoms with [{symbol}] ({name})', {
          count: selectedAtomIds.length,
          symbol: elem.symbol,
          name: getElemLabel(elem),
        })
      );
      setIsOpen(false);
    },
    [selectedAtomIds, store, t, getElemLabel]
  );

  const handleInsertAtomToCanvas = useCallback(
    (elem: ElementData) => {
      recordRecentAtomicNumber(elem.atomic_number);
      store.addAtom(elem.symbol as ElementSymbol, [350, 300]);
      notificationService.success(
        t('plugin_ptable.inserted_atom_toast', 'Inserted [{symbol}] ({name}) onto canvas', {
          symbol: elem.symbol,
          name: getElemLabel(elem),
        })
      );
      setIsOpen(false);
    },
    [store, t, getElemLabel]
  );

  const handleCellDoubleClick = useCallback(
    (elem: ElementData) => {
      if (selectedAtomCount > 0) {
        void handleReplaceSelectedAtoms(elem);
      } else {
        handleSelectAsDrawTool(elem);
      }
    },
    [selectedAtomCount, handleReplaceSelectedAtoms, handleSelectAsDrawTool]
  );

  const filteredElements = useMemo(() => {
    if (!searchQuery.trim()) return elements;
    const q = searchQuery.trim().toLowerCase();
    return elements.filter(
      (e) =>
        e.symbol.toLowerCase().includes(q) ||
        e.name_zh.includes(q) ||
        e.name_en.toLowerCase().includes(q) ||
        e.atomic_number.toString() === q
    );
  }, [elements, searchQuery]);

  const { mainGridMap, lanthanides, actinides } = useMemo(() => {
    const gridMap = new Map<string, ElementData>();
    const lanth: ElementData[] = [];
    const act: ElementData[] = [];

    for (const e of elements) {
      if (e.atomic_number >= 57 && e.atomic_number <= 71) {
        lanth.push(e);
      } else if (e.atomic_number >= 89 && e.atomic_number <= 103) {
        act.push(e);
      } else {
        gridMap.set(`${e.period}-${e.group_num}`, e);
      }
    }
    return { mainGridMap: gridMap, lanthanides: lanth, actinides: act };
  }, [elements]);

  const favoriteElements = useMemo(() => elements.filter((e) => e.is_favorite), [elements]);

  const groupedFavorites = useMemo(() => {
    const groups: { title: string; desc: string; items: ElementData[] }[] = [];

    const elementMap = new Map<number, ElementData>(elements.map((e) => [e.atomic_number, e]));
    const recentItems: ElementData[] = [];
    for (const num of recentAtomicNumbers) {
      const e = elementMap.get(num);
      if (e) recentItems.push(e);
    }
    if (recentItems.length > 0) {
      groups.push({
        title: `🕒 ${t('plugin_ptable.recent', 'Recently Used')}`,
        desc: t('plugin_ptable.recent_desc', 'Elements recently drawn or selected on canvas'),
        items: recentItems,
      });
    }

    const favMap = new Map<string, ElementData>(favoriteElements.map((e) => [e.symbol, e]));

    for (const g of COMMON_GROUPS) {
      const items: ElementData[] = [];
      for (const sym of g.symbols) {
        const item = favMap.get(sym);
        if (item) {
          items.push(item);
          favMap.delete(sym);
        }
      }
      if (items.length > 0) {
        groups.push({
          title: t(g.titleKey, g.titleFallback),
          desc: t(g.descKey, g.descFallback),
          items,
        });
      }
    }

    if (favMap.size > 0) {
      const customItems = Array.from(favMap.values()).sort(
        (a, b) => a.atomic_number - b.atomic_number
      );
      groups.push({
        title: t('plugin_ptable.grp_custom', 'Custom Pinned'),
        desc: t('plugin_ptable.grp_custom_desc', 'User-pinned favorite elements'),
        items: customItems,
      });
    }

    return groups;
  }, [elements, recentAtomicNumbers, favoriteElements, t]);

  if (!isOpen) return null;

  const currentActiveToolSymbol = store.activeTool.startsWith('atom_')
    ? store.activeTool.replace('atom_', '').toUpperCase()
    : null;

  const renderGridCell = (elem: ElementData) => {
    const isSelected = selectedElem?.atomic_number === elem.atomic_number;
    const isCatMatched = selectedCategory === 'All' || elem.category === selectedCategory;
    const isQueryMatched =
      !searchQuery.trim() ||
      elem.symbol.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      elem.name_zh.includes(searchQuery.trim()) ||
      elem.name_en.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const catStyle = CATEGORY_COLORS[elem.category] || CATEGORY_COLORS.Unknown;
    const label = getElemLabel(elem);

    return (
      <button
        key={elem.atomic_number}
        onClick={() => setSelectedElem(elem)}
        onDoubleClick={() => handleCellDoubleClick(elem)}
        className={`relative flex flex-col justify-between p-1 rounded-sm border transition-all text-left select-none cursor-pointer ${
          catStyle.bg
        } ${catStyle.border} ${
          isSelected
            ? 'ring-2 ring-sky-600 shadow-md scale-105 z-10 font-bold border-sky-600'
            : isCatMatched && isQueryMatched
            ? 'opacity-100 hover:shadow-xs hover:border-slate-400'
            : 'opacity-20 grayscale'
        }`}
        style={{ width: '44px', height: '48px' }}
        title={`${elem.atomic_number}. ${elem.symbol} - ${label}\nMW: ${elem.atomic_weight} g/mol`}
      >
        <div className="flex items-center justify-between leading-none w-full">
          <span className="text-[9px] font-mono font-semibold text-slate-500">
            {elem.atomic_number}
          </span>
          {elem.is_favorite ? (
            <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-500 shrink-0" />
          ) : (
            <span className="text-[8px] font-medium text-slate-600 truncate max-w-[22px]">
              {locale === 'en-US' ? '' : elem.name_zh}
            </span>
          )}
        </div>
        <div className="text-center font-bold font-mono text-sm tracking-tight text-slate-900 leading-none">
          {elem.symbol}
        </div>
        <div className="text-[8px] font-mono text-slate-500 text-center truncate w-full leading-none">
          {elem.atomic_weight > 100
            ? elem.atomic_weight.toFixed(1)
            : elem.atomic_weight.toFixed(2)}
        </div>
      </button>
    );
  };

  const renderWorkbenchCard = (elem: ElementData) => {
    const isSelected = selectedElem?.atomic_number === elem.atomic_number;
    const isToolActive = currentActiveToolSymbol === elem.symbol;
    const primaryLabel = getElemLabel(elem);
    const secondaryLabel = locale === 'en-US' ? elem.symbol : elem.name_en;

    return (
      <div
        key={elem.atomic_number}
        onClick={() => setSelectedElem(elem)}
        onDoubleClick={() => handleCellDoubleClick(elem)}
        className={`group relative flex flex-col justify-between p-2.5 rounded-lg border transition-all cursor-pointer select-none bg-white ${
          isSelected
            ? 'border-sky-500 ring-2 ring-sky-500/20 shadow-md bg-sky-50/20'
            : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-semibold text-slate-400">
            #{elem.atomic_number}
          </span>
          <button
            onClick={(e) => void handleToggleFavorite(elem.atomic_number, e)}
            className="p-1 rounded text-slate-300 hover:text-amber-500 hover:bg-amber-50 transition-colors"
            title={
              elem.is_favorite
                ? t('plugin_ptable.unpin_fav', 'Remove from favorites')
                : t('plugin_ptable.pin_fav', 'Add to favorites')
            }
          >
            <Star
              className={`w-3.5 h-3.5 ${
                elem.is_favorite
                  ? 'fill-amber-400 text-amber-500'
                  : 'text-slate-300 hover:text-amber-400'
              }`}
            />
          </button>
        </div>

        <div className="my-1 flex items-baseline gap-2">
          <span
            className="text-2xl font-black font-mono tracking-tight leading-none"
            style={{ color: elem.cpk_hex === '#ffffff' ? '#1e293b' : elem.cpk_hex }}
          >
            {elem.symbol}
          </span>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-slate-800 leading-tight truncate">
              {primaryLabel}
            </span>
            <span className="text-[10px] text-slate-400 leading-none truncate max-w-[80px]">
              {secondaryLabel}
            </span>
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-100 pt-1.5">
          <span className="font-mono bg-slate-100 px-1.5 py-0.2 rounded text-slate-600 font-medium">
            {t('plugin_ptable.valence_badge', 'Val {v}', { v: elem.standard_valence })}
          </span>
          <span className="font-mono text-slate-400">{elem.atomic_weight.toFixed(2)}</span>
        </div>

        {isToolActive && (
          <div className="absolute top-1.5 right-6 px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-semibold flex items-center gap-0.5">
            <Check className="w-2.5 h-2.5" />
            {t('plugin_ptable.brush_badge', 'Brush')}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div
        style={{
          width: '82vw',
          minWidth: '840px',
          maxWidth: '1120px',
          height: '76vh',
          minHeight: '490px',
          maxHeight: '660px',
        }}
        className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs select-none"
      >
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-800 tracking-tight leading-tight">
                  {t('plugin_ptable.modal_title', 'Periodic Table & Element Workbench')}
                </h2>
                <span className="text-[10px] font-mono text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded">
                  IUPAC
                </span>
              </div>
              <div className="text-[10px] text-slate-500 flex items-center gap-2 mt-0.5">
                <span>
                  {t('plugin_ptable.favorites', 'Favorites')} ({favoriteElements.length})
                </span>
                <span>•</span>
                <span>{t('plugin_ptable.all_118', '118 Elements')}</span>
                {selectedAtomCount > 0 && (
                  <>
                    <span>•</span>
                    <span className="text-sky-700 font-semibold bg-sky-100/80 px-1.5 py-0.2 rounded">
                      {t('plugin_ptable.selected_count', '{count} atoms selected', {
                        count: selectedAtomCount,
                      })}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-200/70 p-0.5 rounded-lg flex items-center text-xs">
              <button
                onClick={() => setActiveTab('common')}
                className={`px-3 py-1 rounded-md font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'common'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{t('plugin_ptable.tab_workbench', 'Workbench')}</span>
                <span className="text-[10px] font-mono px-1 rounded bg-slate-100 text-slate-600">
                  {favoriteElements.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('full')}
                className={`px-3 py-1 rounded-md font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'full'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-sky-600" />
                <span>{t('plugin_ptable.tab_full', 'Full 118 Table')}</span>
              </button>
            </div>

            <div className="relative w-44">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('plugin_ptable.search_placeholder', 'Search symbol / name...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-6 py-1 bg-white border border-slate-200 rounded-md text-[11px] focus:outline-none focus:border-sky-500 text-slate-700"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
              title={t('common.close', 'Close')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {activeTab === 'full' && (
          <div className="px-5 py-2 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-xs shrink-0 bg-slate-50/50">
            <span className="text-slate-400 text-[11px] font-medium mr-1 shrink-0">
              {t('plugin_ptable.category_filter', 'Category:')}
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-sky-600 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t(cat.key, cat.fallback)}
              </button>
            ))}
          </div>
        )}

        <div
          style={{ minHeight: 0, flex: '1 1 0%' }}
          className="flex flex-row overflow-hidden p-3 gap-3 bg-slate-50/20"
        >
          {activeTab === 'common' && (
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="overflow-y-auto p-4 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-4"
            >
              {isLoading ? (
                <div className="h-full flex items-center justify-center text-slate-400 font-medium text-xs">
                  {t('common.loading', 'Loading...')}
                </div>
              ) : searchQuery.trim() ? (
                <div>
                  <div className="text-xs font-semibold text-slate-500 mb-2">
                    {t('plugin_ptable.search_results', 'Matched Elements')} (
                    {filteredElements.length})
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                    {filteredElements.map((elem) => renderWorkbenchCard(elem))}
                  </div>
                </div>
              ) : groupedFavorites.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                  <Bookmark className="w-8 h-8 text-slate-300" />
                  <p className="text-xs">
                    {t('plugin_ptable.empty_favs', 'No favorite elements pinned yet.')}
                  </p>
                  <button
                    onClick={() => setActiveTab('full')}
                    className="mt-2 px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 rounded text-xs font-medium hover:bg-sky-100"
                  >
                    {t('plugin_ptable.tab_full', 'Full 118 Table')}
                  </button>
                </div>
              ) : (
                groupedFavorites.map((group) => (
                  <div key={group.title} className="space-y-2">
                    <div className="flex items-baseline justify-between border-b border-slate-100 pb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-3.5 bg-sky-600 rounded-full" />
                        <h4 className="text-xs font-bold text-slate-800">{group.title}</h4>
                      </div>
                      <span className="text-[10px] text-slate-400">{group.desc}</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                      {group.items.map((elem) => renderWorkbenchCard(elem))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'full' && (
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="overflow-auto p-2 bg-white border border-slate-200 rounded-lg shadow-2xs"
            >
              {isLoading ? (
                <div className="h-full flex items-center justify-center text-slate-400 font-medium text-xs">
                  {t('common.loading', 'Loading...')}
                </div>
              ) : (
                <div className="w-max mx-auto">
                  <div className="grid grid-cols-18 gap-1">
                    {Array.from({ length: 7 }).map((_, rIdx) => {
                      const period = rIdx + 1;
                      return Array.from({ length: 18 }).map((_, cIdx) => {
                        const group = cIdx + 1;

                        if (period === 6 && group === 3) {
                          return (
                            <div
                              key="la-marker"
                              className="w-[44px] h-[48px] rounded-sm border border-indigo-200 bg-indigo-50/60 flex flex-col items-center justify-center text-[10px] font-mono text-indigo-700 font-bold"
                            >
                              57-71
                              <span className="text-[8px] font-normal">La-Lu</span>
                            </div>
                          );
                        }
                        if (period === 7 && group === 3) {
                          return (
                            <div
                              key="ac-marker"
                              className="w-[44px] h-[48px] rounded-sm border border-pink-200 bg-pink-50/60 flex flex-col items-center justify-center text-[10px] font-mono text-pink-700 font-bold"
                            >
                              89-103
                              <span className="text-[8px] font-normal">Ac-Lr</span>
                            </div>
                          );
                        }

                        const elem = mainGridMap.get(`${period}-${group}`);
                        if (elem) {
                          return renderGridCell(elem);
                        }
                        return <div key={`${period}-${group}`} className="w-[44px] h-[48px]" />;
                      });
                    })}
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex flex-col gap-1 pl-[96px]">
                    <div className="flex items-center gap-1">
                      <span className="w-20 text-[10px] font-bold text-indigo-700 font-mono text-right pr-2">
                        57-71:
                      </span>
                      {lanthanides.map((elem) => renderGridCell(elem))}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-20 text-[10px] font-bold text-pink-700 font-mono text-right pr-2">
                        89-103:
                      </span>
                      {actinides.map((elem) => renderGridCell(elem))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {selectedElem && (
            <div
              style={{ minHeight: 0 }}
              className="w-72 shrink-0 bg-white border border-slate-200 rounded-lg p-3.5 shadow-2xs flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-start gap-3 border-b border-slate-100 pb-3">
                  <div
                    className="w-13 h-13 rounded-lg flex flex-col items-center justify-center border font-mono shadow-2xs shrink-0"
                    style={{
                      backgroundColor: selectedElem.cpk_hex + '22',
                      borderColor: selectedElem.cpk_hex,
                    }}
                  >
                    <span className="text-[11px] font-bold text-slate-500 leading-none">
                      {selectedElem.atomic_number}
                    </span>
                    <span
                      className="text-lg font-black leading-tight"
                      style={{
                        color:
                          selectedElem.cpk_hex === '#ffffff' ? '#1e293b' : selectedElem.cpk_hex,
                      }}
                    >
                      {selectedElem.symbol}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-slate-900 leading-tight truncate">
                        {getElemLabel(selectedElem)}
                      </h3>
                      <button
                        onClick={(e) => void handleToggleFavorite(selectedElem.atomic_number, e)}
                        className={`p-1 rounded transition-colors ${
                          selectedElem.is_favorite
                            ? 'text-amber-500 hover:bg-amber-50'
                            : 'text-slate-300 hover:text-amber-500 hover:bg-slate-100'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            selectedElem.is_favorite ? 'fill-amber-400' : ''
                          }`}
                        />
                      </button>
                    </div>
                    <span
                      className={`inline-block px-1.5 py-0.5 mt-1 rounded text-[10px] font-medium border ${
                        CATEGORY_COLORS[selectedElem.category]?.badge ||
                        'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {selectedElem.category}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 space-y-1.5 text-xs">
                  <div className="bg-slate-50 rounded p-1.5 border border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">
                      {t('plugin_ptable.atomic_weight', 'Atomic Weight:')}
                    </span>
                    <span className="font-mono font-bold text-slate-800">
                      {selectedElem.atomic_weight}{' '}
                      <span className="font-normal text-slate-400">g/mol</span>
                    </span>
                  </div>

                  <div className="bg-slate-50 rounded p-1.5 border border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">
                      {t('plugin_ptable.monoisotopic_mass', 'Monoisotopic Mass:')}
                    </span>
                    <span className="font-mono font-bold text-slate-800">
                      {selectedElem.monoisotopic_mass}{' '}
                      <span className="font-normal text-slate-400">Da</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="bg-slate-50 rounded p-1.5 border border-slate-100">
                      <div className="text-[10px] text-slate-400">
                        {t('plugin_ptable.standard_valence', 'Valence')}
                      </div>
                      <div className="font-mono font-bold text-slate-700 mt-0.5">
                        {selectedElem.standard_valence}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded p-1.5 border border-slate-100">
                      <div className="text-[10px] text-slate-400">
                        {t('plugin_ptable.electronegativity', 'Electronegativity')}
                      </div>
                      <div className="font-mono font-bold text-slate-700 mt-0.5">
                        {selectedElem.electronegativity ?? '—'}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded p-1.5 border border-slate-100">
                      <div className="text-[10px] text-slate-400">
                        {t('plugin_ptable.period_group', 'Period / Group')}
                      </div>
                      <div className="font-mono font-bold text-slate-700 mt-0.5">
                        {selectedElem.period} / {selectedElem.group_num}
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded p-1.5 border border-slate-100">
                      <div className="text-[10px] text-slate-400">CPK</div>
                      <div className="flex items-center gap-1.5 font-mono text-slate-700 mt-0.5">
                        <span
                          className="w-3 h-3 rounded-xs border border-slate-300 shrink-0"
                          style={{ backgroundColor: selectedElem.cpk_hex }}
                        />
                        <span className="text-[10px] truncate">{selectedElem.cpk_hex}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded p-1.5 border border-slate-100">
                    <div className="text-[10px] text-slate-400">
                      {t('plugin_ptable.electron_config', 'Electron Configuration')}
                    </div>
                    <div className="font-mono text-slate-700 text-[11px] mt-0.5">
                      {selectedElem.electron_configuration}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-col gap-1.5 shrink-0">
                {selectedAtomCount > 0 && (
                  <button
                    onClick={() => void handleReplaceSelectedAtoms(selectedElem)}
                    className="w-full py-1.5 px-2.5 rounded-md font-semibold text-xs bg-sky-600 text-white hover:bg-sky-700 flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    {t(
                      'plugin_ptable.replace_action_btn',
                      'Replace {count} atoms with [{symbol}]',
                      { count: selectedAtomCount, symbol: selectedElem.symbol }
                    )}
                  </button>
                )}

                <button
                  onClick={() => handleSelectAsDrawTool(selectedElem)}
                  className={`w-full py-1.5 px-2.5 rounded-md font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer ${
                    currentActiveToolSymbol === selectedElem.symbol
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : selectedAtomCount > 0
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      : 'bg-sky-600 text-white hover:bg-sky-700'
                  }`}
                >
                  {currentActiveToolSymbol === selectedElem.symbol ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      {t('plugin_ptable.active_brush_btn', 'Active Brush ({symbol})', {
                        symbol: selectedElem.symbol,
                      })}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      {t('plugin_ptable.set_brush_btn', 'Set as Brush ({symbol})', {
                        symbol: selectedElem.symbol,
                      })}
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleInsertAtomToCanvas(selectedElem)}
                  className="w-full py-1.5 px-2.5 rounded-md font-medium text-xs bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {t('plugin_ptable.insert_atom_btn', 'Insert Atom to Canvas')}
                </button>

                <div className="text-[10px] text-slate-400 text-center mt-0.5">
                  {t('plugin_ptable.dblclick_hint', 'Double-click element to apply (Esc to close)')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
