import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { notificationService } from '@/services/notificationService';
import {
  getFavoriteElements,
  getPeriodicTableElements,
  getRecentAtomicNumbers,
  recordRecentAtomicNumber,
  clearRecentAtomicNumbers,
  type ElementData,
} from './periodicTableData';
import type { ChemTool, ElementSymbol } from '@/types/chem';
import type { ChemOp } from '@/core';
import { ArrowRightLeft, Layers, History, Star, Trash2 } from 'lucide-react';

export const PeriodicTableWindow: React.FC = () => {
  const store = useDocumentStore();
  const [allElements, setAllElements] = useState<ElementData[]>([]);
  const [favoriteElements, setFavoriteElements] = useState<ElementData[]>([]);
  const [recentAtomicNumbers, setRecentAtomicNumbers] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load all elements & favorite elements from SQLite, and recent from localStorage
  const loadData = useCallback(async () => {
    setIsLoading(true);
    const [all, favs] = await Promise.all([
      getPeriodicTableElements(),
      getFavoriteElements(),
    ]);
    setAllElements(all);
    setFavoriteElements(favs);
    setRecentAtomicNumbers(getRecentAtomicNumbers());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadData();

    // Listen for updates from modal (favorites) or other callers (recent)
    const handleFavUpdate = () => {
      getFavoriteElements().then(favs => setFavoriteElements(favs));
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

  // Selected atoms on active canvas
  const selectedAtoms = useMemo(() => {
    const allAtoms = store.activeDoc?.molecule.atoms || [];
    return allAtoms.filter(a => store.selectedAtomIds.has(a.id));
  }, [store.activeDoc, store.selectedAtomIds]);

  const selectedAtomCount = selectedAtoms.length;

  // Active draw tool symbol (e.g. 'atom_c' -> 'C')
  const currentActiveToolSymbol = store.activeTool.startsWith('atom_')
    ? store.activeTool.replace('atom_', '').toUpperCase()
    : null;

  // Map of atomic number to ElementData for instant lookup
  const elementMap = useMemo(() => {
    const map = new Map<number, ElementData>();
    for (const e of allElements) {
      map.set(e.atomic_number, e);
    }
    return map;
  }, [allElements]);

  // Resolved recent elements list
  const recentElements = useMemo(() => {
    const list: ElementData[] = [];
    for (const num of recentAtomicNumbers) {
      const e = elementMap.get(num);
      if (e) list.push(e);
    }
    return list;
  }, [recentAtomicNumbers, elementMap]);

  // Smart Contextual Click Handler
  const handleElementClick = useCallback(
    (elem: ElementData) => {
      // Record to recent elements
      recordRecentAtomicNumber(elem.atomic_number);

      if (selectedAtomCount > 0) {
        // Context 1: Canvas has selected atoms -> Replace them with this element
        const ops: ChemOp[] = selectedAtoms.map(a => ({
          type: 'set_atom_prop',
          id: a.id,
          field: 'element',
          prev: a.element,
          next: elem.symbol as ElementSymbol,
        }));

        store.applyTransaction(ops.length === 1 ? ops[0] : { type: 'batch', ops });
        notificationService.success(
          `已将选中的 ${selectedAtomCount} 个原子替换为 [${elem.symbol}] (${elem.name_zh})`
        );
      } else {
        // Context 2: No atoms selected -> Activate drawing brush for this element
        const toolId = `atom_${elem.symbol.toLowerCase()}` as ChemTool;
        store.setActiveTool(toolId);
        notificationService.info(`已激活 [${elem.symbol}] (${elem.name_zh}) 原子绘图画笔`);
      }
    },
    [selectedAtomCount, selectedAtoms, store]
  );

  // Clear recent elements
  const handleClearRecent = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    clearRecentAtomicNumbers();
  }, []);

  // Open Full 118 Periodic Table Modal
  const handleOpenFullModal = useCallback(() => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
  }, []);

  // Render a single ChemDraw-style element button
  const renderElementButton = (elem: ElementData, isRecent = false) => {
    const isActive = currentActiveToolSymbol === elem.symbol;
    const hasColor = elem.cpk_hex && elem.cpk_hex !== '#ffffff';

    return (
      <button
        key={`${isRecent ? 'recent-' : 'fav-'}${elem.atomic_number}`}
        onClick={() => handleElementClick(elem)}
        className={`group relative w-7 h-7 rounded-md border flex flex-col items-center justify-center transition-all cursor-pointer shadow-2xs ${
          isActive
            ? 'bg-sky-500 text-white border-sky-600 ring-2 ring-sky-300 font-bold z-10 scale-105'
            : isRecent
            ? 'bg-slate-50 hover:bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-xs active:scale-95'
            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-xs active:scale-95'
        }`}
        title={`${elem.atomic_number}. ${elem.symbol} - ${elem.name_zh} (${elem.name_en})\n摩尔质量: ${elem.atomic_weight.toFixed(2)} g/mol\n标称价态: ${elem.standard_valence} 价\n${
          selectedAtomCount > 0
            ? `▶ 点击替换选中的 ${selectedAtomCount} 个原子为 [${elem.symbol}]`
            : '▶ 点击激活画笔工具'
        }`}
      >
        {/* Micro Atomic Number in top-right */}
        <span
          className={`absolute top-0.5 right-1 text-[7px] font-mono leading-none ${
            isActive ? 'text-sky-100' : 'text-slate-400'
          }`}
        >
          {elem.atomic_number}
        </span>

        {/* Element Symbol */}
        <span
          className="font-mono text-xs font-bold leading-none tracking-tight"
          style={{
            color: isActive
              ? '#ffffff'
              : hasColor
              ? elem.cpk_hex
              : '#1e293b',
          }}
        >
          {elem.symbol}
        </span>

        {/* Micro CPK Color Dot indicator at bottom */}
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
      title="常用元素 (Elements)"
      defaultWidth={240}
      minWidth={140}
    >
      <div className="flex flex-col gap-1.5 w-full select-none p-1">
        {/* Context Status Banner if atoms selected */}
        {selectedAtomCount > 0 && (
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-50 border border-sky-200 text-[10px] text-sky-800 font-medium">
            <ArrowRightLeft className="w-3 h-3 text-sky-600 shrink-0" />
            <span className="truncate">点击直接替换选中 ({selectedAtomCount}) 个原子</span>
          </div>
        )}

        {/* SECTION 1: 最近常用 (Recently Used) */}
        {recentElements.length > 0 && (
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-0.5">
              <div className="flex items-center gap-1">
                <History className="w-2.5 h-2.5 text-slate-400" />
                <span>最近常用</span>
                <span className="text-[9px] font-mono text-slate-400">
                  ({recentElements.length})
                </span>
              </div>
              <button
                onClick={handleClearRecent}
                className="text-[9px] text-slate-400 hover:text-slate-600 cursor-pointer flex items-center gap-0.5"
                title="清空最近常用记录"
              >
                <Trash2 className="w-2.5 h-2.5" />
                <span>清空</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1 items-center justify-start">
              {recentElements.map(elem => renderElementButton(elem, true))}
            </div>

            <div className="border-t border-slate-100 my-0.5" />
          </div>
        )}

        {/* SECTION 2: 常用收藏 (Pinned Favorites) */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-0.5">
            <div className="flex items-center gap-1">
              <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-500" />
              <span>常用收藏</span>
              <span className="text-[9px] font-mono text-slate-400">
                ({favoriteElements.length})
              </span>
            </div>
            <button
              onClick={handleOpenFullModal}
              className="text-[9px] text-sky-600 hover:text-sky-700 cursor-pointer hover:underline"
              title="打开完整周期表管理常用元素"
            >
              管理
            </button>
          </div>

          <div className="flex flex-wrap gap-1 items-center justify-start">
            {isLoading && favoriteElements.length === 0 ? (
              <div className="py-2 px-1 text-[11px] text-slate-400 w-full text-center">
                加载常用元素...
              </div>
            ) : (
              <>
                {favoriteElements.map(elem => renderElementButton(elem, false))}

                {/* More / Full Periodic Table Launcher Button */}
                <button
                  onClick={handleOpenFullModal}
                  className="w-7 h-7 rounded-md border border-dashed border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-500 hover:text-sky-600 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  title="⚛ 打开完整 118 元素周期表 / 管理常用元素收藏..."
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
