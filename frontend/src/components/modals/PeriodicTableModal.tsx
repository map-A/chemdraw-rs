import React, { useState, useEffect, useMemo } from 'react';
import { X, Search, Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import {
  PERIODIC_TABLE,
  type ElementData,
} from '../../constants/periodicTable';
import { useMoleculeStore } from '../../store/moleculeStore';
import type { ChemTool } from '../../types/chem';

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
  'Metalloid': {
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
  'Lanthanide': {
    bg: 'bg-indigo-50 hover:bg-indigo-100',
    border: 'border-indigo-300',
    text: 'text-indigo-900',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  'Actinide': {
    bg: 'bg-pink-50 hover:bg-pink-100',
    border: 'border-pink-300',
    text: 'text-pink-900',
    badge: 'bg-pink-100 text-pink-800 border-pink-200',
  },
  'Unknown': {
    bg: 'bg-slate-100 hover:bg-slate-200',
    border: 'border-slate-300',
    text: 'text-slate-800',
    badge: 'bg-slate-200 text-slate-700 border-slate-300',
  },
};

const CATEGORIES = [
  'All',
  'Reactive nonmetal',
  'Noble gas',
  'Alkali metal',
  'Alkaline earth metal',
  'Transition metal',
  'Post-transition metal',
  'Metalloid',
  'Lanthanide',
  'Actinide',
];

export const PeriodicTableModal: React.FC = () => {
  const store = useMoleculeStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedElem, setSelectedElem] = useState<ElementData>(PERIODIC_TABLE[5]); // Default Carbon (C)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-periodic-table', handleOpen);
    return () => window.removeEventListener('chemdraw-open-periodic-table', handleOpen);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const filteredElements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PERIODIC_TABLE.filter(elem => {
      const matchSearch =
        !q ||
        elem.symbol.toLowerCase().includes(q) ||
        elem.name.toLowerCase().includes(q) ||
        elem.nameZh.includes(q) ||
        elem.atomicNumber.toString() === q;
      const matchCategory =
        selectedCategory === 'All' || elem.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  const filteredSet = useMemo(() => {
    return new Set(filteredElements.map(e => e.atomicNumber));
  }, [filteredElements]);

  if (!isOpen) return null;

  const handleSelectAsDrawTool = (elem: ElementData) => {
    const toolId = `atom_${elem.symbol.toLowerCase()}` as ChemTool;
    store.setActiveTool(toolId);
    setIsOpen(false);
  };

  const isCurrentActiveTool =
    store.activeTool === (`atom_${selectedElem.symbol.toLowerCase()}` as ChemTool);

  // Helper to render an element card in the grid
  const renderCell = (elem: ElementData) => {
    const isSelected = selectedElem.atomicNumber === elem.atomicNumber;
    const isMatched = filteredSet.has(elem.atomicNumber);
    const catStyle = CATEGORY_COLORS[elem.category] || CATEGORY_COLORS.Unknown;

    return (
      <button
        key={elem.atomicNumber}
        onClick={() => setSelectedElem(elem)}
        onDoubleClick={() => handleSelectAsDrawTool(elem)}
        className={`relative flex flex-col justify-between p-1 rounded border transition-all text-left select-none ${
          catStyle.bg
        } ${catStyle.border} ${
          isSelected
            ? 'ring-2 ring-sky-600 shadow-md scale-105 z-10'
            : isMatched
            ? 'opacity-100 hover:shadow-xs'
            : 'opacity-25 grayscale'
        }`}
        style={{ width: '48px', height: '52px' }}
        title={`${elem.atomicNumber}. ${elem.symbol} - ${elem.nameZh} (${elem.name})\n摩尔质量: ${elem.atomicWeight} g/mol`}
      >
        <div className="flex items-center justify-between leading-none w-full">
          <span className="text-[9px] font-mono font-semibold text-slate-500">
            {elem.atomicNumber}
          </span>
          <span className="text-[9px] font-medium text-slate-600 truncate max-w-[24px]">
            {elem.nameZh}
          </span>
        </div>
        <div className="text-center font-bold font-mono text-sm tracking-tight text-slate-900 leading-none">
          {elem.symbol}
        </div>
        <div className="text-[8px] font-mono text-slate-500 text-center truncate w-full leading-none">
          {elem.atomicWeight > 100 ? elem.atomicWeight.toFixed(1) : elem.atomicWeight.toFixed(2)}
        </div>
      </button>
    );
  };

  // Map elements by grid position: period (1-7), group (1-18)
  const mainGridMap = new Map<string, ElementData>();
  const lanthanides: ElementData[] = [];
  const actinides: ElementData[] = [];

  for (const e of PERIODIC_TABLE) {
    if (e.atomicNumber >= 57 && e.atomicNumber <= 71) {
      lanthanides.push(e);
    } else if (e.atomicNumber >= 89 && e.atomicNumber <= 103) {
      actinides.push(e);
    } else {
      mainGridMap.set(`${e.period}-${e.group}`, e);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 flex flex-col w-[1160px] max-w-[98vw] max-h-[94vh] overflow-hidden">
        {/* Header Bar */}
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <h2 className="text-base font-bold text-slate-800 tracking-tight">
              IUPAC 元素周期表 (Periodic Table of Elements 1-118)
            </h2>
            <span className="text-xs text-slate-500 bg-slate-200/60 px-2 py-0.5 rounded-full font-mono">
              高精度标准摩尔质量基准
            </span>
          </div>

          {/* Quick Search */}
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="搜索元素名称、符号、序号..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1 text-xs border border-slate-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-sky-500"
              />
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
              title="关闭 (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="px-5 py-2 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-xs shrink-0 bg-slate-50/50">
          <span className="text-slate-400 text-[11px] font-medium mr-1 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3" /> 分类:
          </span>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat === 'All' ? '全部元素' : cat}
            </button>
          ))}
        </div>

        {/* Main Body: Periodic Table Grid (Left) + Element Detail Inspector (Right) */}
        <div className="flex-1 flex flex-row overflow-hidden p-4 gap-4 bg-slate-50/30">
          {/* Periodic Table 18-column Grid */}
          <div className="flex-1 overflow-auto p-1 bg-white border border-slate-200 rounded-lg shadow-2xs">
            {/* Standard Periods 1 to 7 (18 columns) */}
            <div className="grid grid-cols-18 gap-1 w-max">
              {Array.from({ length: 7 }).map((_, rIdx) => {
                const period = rIdx + 1;
                return Array.from({ length: 18 }).map((_, cIdx) => {
                  const group = cIdx + 1;

                  // Placeholder for Lanthanides/Actinides marker in Group 3
                  if (period === 6 && group === 3) {
                    return (
                      <div
                        key="la-marker"
                        className="w-[48px] h-[52px] rounded border border-indigo-200 bg-indigo-50/50 flex flex-col items-center justify-center text-[10px] font-mono text-indigo-700 font-bold"
                        title="镧系元素 (57-71)"
                      >
                        57-71
                        <span className="text-[9px] font-normal">La-Lu</span>
                      </div>
                    );
                  }
                  if (period === 7 && group === 3) {
                    return (
                      <div
                        key="ac-marker"
                        className="w-[48px] h-[52px] rounded border border-pink-200 bg-pink-50/50 flex flex-col items-center justify-center text-[10px] font-mono text-pink-700 font-bold"
                        title="锕系元素 (89-103)"
                      >
                        89-103
                        <span className="text-[9px] font-normal">Ac-Lr</span>
                      </div>
                    );
                  }

                  const elem = mainGridMap.get(`${period}-${group}`);
                  if (elem) {
                    return renderCell(elem);
                  }
                  return <div key={`${period}-${group}`} className="w-[48px] h-[52px]" />;
                });
              })}
            </div>

            {/* Lanthanides & Actinides sub-rows */}
            <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-col gap-1 w-max pl-[104px]">
              {/* Lanthanides */}
              <div className="flex items-center gap-1">
                <span className="w-20 text-[10px] font-bold text-indigo-700 font-mono text-right pr-2">
                  镧系 57-71:
                </span>
                {lanthanides.map(elem => renderCell(elem))}
              </div>
              {/* Actinides */}
              <div className="flex items-center gap-1">
                <span className="w-20 text-[10px] font-bold text-pink-700 font-mono text-right pr-2">
                  锕系 89-103:
                </span>
                {actinides.map(elem => renderCell(elem))}
              </div>
            </div>
          </div>

          {/* Right Inspector: Detailed Properties Card */}
          <div className="w-72 shrink-0 bg-white border border-slate-200 rounded-lg p-4 shadow-2xs flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Hero Banner for Selected Element */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-lg flex flex-col items-center justify-center border font-mono shadow-2xs"
                    style={{
                      backgroundColor: selectedElem.cpkHex + '18',
                      borderColor: selectedElem.cpkHex,
                    }}
                  >
                    <span className="text-xs font-bold text-slate-500 leading-none">
                      {selectedElem.atomicNumber}
                    </span>
                    <span
                      className="text-xl font-black leading-tight"
                      style={{ color: selectedElem.cpkHex === '#ffffff' ? '#333' : selectedElem.cpkHex }}
                    >
                      {selectedElem.symbol}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {selectedElem.nameZh}{' '}
                      <span className="text-sm font-normal text-slate-500">
                        {selectedElem.name}
                      </span>
                    </h3>
                    <span
                      className={`inline-block px-2 py-0.5 mt-1 rounded text-[10px] font-medium border ${
                        CATEGORY_COLORS[selectedElem.category]?.badge || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {selectedElem.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* High-Precision Properties Matrix */}
              <div className="mt-3 space-y-2 text-xs">
                <div className="bg-slate-50 rounded-md p-2 border border-slate-100">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    标准摩尔质量 (Atomic Weight)
                  </div>
                  <div className="font-mono font-bold text-slate-800 text-sm">
                    {selectedElem.atomicWeight}{' '}
                    <span className="text-xs font-normal text-slate-500">g/mol</span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-md p-2 border border-slate-100">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    单同位素精确质量 (Monoisotopic Mass)
                  </div>
                  <div className="font-mono font-bold text-slate-800 text-sm">
                    {selectedElem.monoisotopicMass}{' '}
                    <span className="text-xs font-normal text-slate-500">Da</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-50 rounded p-2 border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      标称标准价态
                    </div>
                    <div className="font-mono font-bold text-slate-700">
                      {selectedElem.standardValence} 价
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded p-2 border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      鲍林电负性
                    </div>
                    <div className="font-mono font-bold text-slate-700">
                      {selectedElem.electronegativity ?? '—'}
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded p-2 border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      周期 / 族
                    </div>
                    <div className="font-mono font-bold text-slate-700">
                      第 {selectedElem.period} 周期 / 第 {selectedElem.group} 族
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded p-2 border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">
                      CPK 配色
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-slate-700">
                      <span
                        className="w-3.5 h-3.5 rounded border border-slate-300 shrink-0"
                        style={{ backgroundColor: selectedElem.cpkHex }}
                      />
                      <span className="text-[11px]">{selectedElem.cpkHex}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-md p-2 border border-slate-100">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    核外电子排布 (Electron Configuration)
                  </div>
                  <div className="font-mono text-slate-700 text-xs mt-0.5">
                    {selectedElem.electronConfiguration}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 shrink-0">
              <button
                onClick={() => handleSelectAsDrawTool(selectedElem)}
                className={`w-full py-2 px-3 rounded-md font-medium text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                  isCurrentActiveTool
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-sky-600 text-white hover:bg-sky-700'
                }`}
              >
                {isCurrentActiveTool ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    当前绘图工具 ({selectedElem.symbol})
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    设为当前绘图工具 ({selectedElem.symbol})
                  </>
                )}
              </button>

              <div className="text-[10px] text-slate-400 text-center">
                双击元素卡片可直接选择为画布工具
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
