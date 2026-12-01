import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docApplyStructureAction } from '@/api';
import {
  getFavoriteElements,
  getPeriodicTableElements,
  getRecentAtomicNumbers,
  recordRecentAtomicNumber,
  clearRecentAtomicNumbers,
  type ElementData,
} from './periodicTableData';
import type { ChemTool } from '@/types/chem';
import { ArrowRightLeft, Layers, History, Star, Trash2 } from 'lucide-react';

export const PeriodicTableWindow: React.FC = () => {
  const store = useDocumentStore();
  const { t, locale } = useTranslation();
  const [allElements, setAllElements] = useState<ElementData[]>([]);
  const [favoriteElements, setFavoriteElements] = useState<ElementData[]>([]);
  const [recentAtomicNumbers, setRecentAtomicNumbers] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    const [all, favs] = await Promise.all([getPeriodicTableElements(), getFavoriteElements()]);
    setAllElements(all);
    setFavoriteElements(favs);
    setRecentAtomicNumbers(getRecentAtomicNumbers());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadData();

    const handleFavUpdate = () => {
      void getFavoriteElements().then((favs) => setFavoriteElements(favs));
    };
    const handleRecentUpdate = () => {
      setRecentAtomicNumbers(getRecentAtomicNumbers());
    };

    window.addEventListener('chemdraw-element-favorites-updated', handleFavUpdate);
    window.addEventListener('chemdraw-recent-elements-updated', handleRecentUpdate);

    return () => {
      window.removeEventListener('chemdraw-element-favorites-updated', handleFavUpdate);
      window.removeEventListener('chemdraw-recent-elements-updated', handleRecentUpdate);
    };
  }, [loadData]);

  const selectedAtomIds = useMemo(
    () => Array.from(store.selectedAtomIds),
    [store.selectedAtomIds]
  );
  const selectedAtomCount = selectedAtomIds.length;

  const currentActiveToolSymbol = store.activeTool.startsWith('atom_')
    ? store.activeTool.replace('atom_', '').toUpperCase()
    : null;

  const elementMap = useMemo(() => {
    const map = new Map<number, ElementData>();
    for (const e of allElements) {
      map.set(e.atomic_number, e);
    }
    return map;
  }, [allElements]);

  const recentElements = useMemo(() => {
    const list: ElementData[] = [];
    for (const num of recentAtomicNumbers) {
      const e = elementMap.get(num);
      if (e) list.push(e);
    }
    return list;
  }, [recentAtomicNumbers, elementMap]);

  const getElemLabel = useCallback(
    (elem: ElementData) => (locale === 'en-US' ? elem.name_en : elem.name_zh),
    [locale]
  );

  const handleElementClick = useCallback(
    async (elem: ElementData) => {
      recordRecentAtomicNumber(elem.atomic_number);
      const label = getElemLabel(elem);

      if (selectedAtomCount > 0 && store.activeDoc) {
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
            count: selectedAtomCount,
            symbol: elem.symbol,
            name: label,
          })
        );
      } else {
        const toolId = `atom_${elem.symbol.toLowerCase()}` as ChemTool;
        store.setActiveTool(toolId);
        notificationService.info(
          t('plugin_ptable.activated_brush_toast', 'Activated [{symbol}] ({name}) brush', {
            symbol: elem.symbol,
            name: label,
          })
        );
      }
    },
    [selectedAtomCount, selectedAtomIds, store, getElemLabel, t]
  );

  const handleClearRecent = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    clearRecentAtomicNumbers();
  }, []);

  const handleOpenFullModal = useCallback(() => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
  }, []);

  const renderElementButton = (elem: ElementData, isRecent = false) => {
    const isActive = currentActiveToolSymbol === elem.symbol;
    const hasColor = elem.cpk_hex && elem.cpk_hex !== '#ffffff';
    const label = getElemLabel(elem);

    return (
      <button
        key={`${isRecent ? 'recent-' : 'fav-'}${elem.atomic_number}`}
        onClick={() => void handleElementClick(elem)}
        className={`group relative w-7 h-7 rounded-md border flex flex-col items-center justify-center transition-all cursor-pointer shadow-2xs ${
          isActive
            ? 'bg-sky-500 text-white border-sky-600 ring-2 ring-sky-300 font-bold z-10 scale-105'
            : isRecent
            ? 'bg-slate-50 hover:bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-xs active:scale-95'
            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-xs active:scale-95'
        }`}
        title={`${elem.atomic_number}. ${elem.symbol} - ${label}\nMW: ${elem.atomic_weight.toFixed(
          2
        )} g/mol`}
      >
        <span
          className={`absolute top-0.5 right-1 text-[7px] font-mono leading-none ${
            isActive ? 'text-sky-100' : 'text-slate-400'
          }`}
        >
          {elem.atomic_number}
        </span>

        <span
          className="font-mono text-xs font-bold leading-none tracking-tight"
          style={{
            color: isActive ? '#ffffff' : hasColor ? elem.cpk_hex : '#1e293b',
          }}
        >
          {elem.symbol}
        </span>

        <span
          className="absolute bottom-0.5 w-1 h-1 rounded-full border border-black/10"
          style={{
            backgroundColor: elem.cpk_hex || '#94a3b8',
          }}
        />
      </button>
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="periodic_table_window"
      title={t('plugin_ptable.window_title', 'Elements')}
      defaultWidth={240}
      minWidth={140}
    >
      <div className="flex flex-col gap-1.5 w-full select-none p-1">
        {selectedAtomCount > 0 && (
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-[10px] text-sky-800 font-medium">
            <ArrowRightLeft className="w-3 h-3 text-sky-600 shrink-0" />
            <span className="truncate">
              {t('plugin_ptable.replace_banner', 'Click to replace ({count}) selected atoms', {
                count: selectedAtomCount,
              })}
            </span>
          </div>
        )}

        {recentElements.length > 0 && (
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-0.5">
              <div className="flex items-center gap-1">
                <History className="w-2.5 h-2.5 text-slate-400" />
                <span>{t('plugin_ptable.recent', 'Recent')}</span>
                <span className="text-[9px] font-mono text-slate-400">
                  ({recentElements.length})
                </span>
              </div>
              <button
                onClick={handleClearRecent}
                className="text-[9px] text-slate-400 hover:text-slate-600 cursor-pointer flex items-center gap-0.5"
                title={t('common.clear', 'Clear')}
              >
                <Trash2 className="w-2.5 h-2.5" />
                <span>{t('common.clear', 'Clear')}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1 items-center justify-start">
              {recentElements.map((elem) => renderElementButton(elem, true))}
            </div>

            <div className="border-t border-slate-100 my-0.5" />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-0.5">
            <div className="flex items-center gap-1">
              <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-500" />
              <span>{t('plugin_ptable.favorites', 'Favorites')}</span>
              <span className="text-[9px] font-mono text-slate-400">
                ({favoriteElements.length})
              </span>
            </div>
            <button
              onClick={handleOpenFullModal}
              className="text-[9px] text-sky-600 hover:text-sky-700 cursor-pointer hover:underline"
            >
              {t('plugin_ptable.manage', 'Manage')}
            </button>
          </div>

          <div className="flex flex-wrap gap-1 items-center justify-start">
            {isLoading && favoriteElements.length === 0 ? (
              <div className="py-2 px-1 text-[11px] text-slate-400 w-full text-center">
                {t('common.loading', 'Loading...')}
              </div>
            ) : (
              <>
                {favoriteElements.map((elem) => renderElementButton(elem, false))}

                <button
                  onClick={handleOpenFullModal}
                  className="w-7 h-7 rounded-md border border-dashed border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-500 hover:text-sky-600 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  title={t('plugin_ptable.open_full', 'Open Full 118 Periodic Table')}
                >
                  <Layers className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
