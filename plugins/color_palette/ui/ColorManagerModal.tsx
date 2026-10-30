import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import {
  Palette,
  X,
  Check,
  Pipette,
  Sparkles,
  RotateCcw,
  Plus,
  Trash2,
  Sliders,
  Layers,
  CircleDot,
  BookmarkPlus
} from 'lucide-react';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { colorByElement } from '@/plugin/structureActions';

// 1. Standard ChemDraw Palette
const STANDARD_PALETTE = [
  { name: 'Black (标准黑)', hex: '#0f172a', category: 'standard' },
  { name: 'Slate Gray (石板灰)', hex: '#64748b', category: 'standard' },
  { name: 'Oxygen Red (氧原子红)', hex: '#dc2626', category: 'standard' },
  { name: 'Nitrogen Blue (氮原子蓝)', hex: '#2563eb', category: 'standard' },
  { name: 'Chlorine Green (氯/卤素绿)', hex: '#16a34a', category: 'standard' },
  { name: 'Phosphorus Orange (磷原子橙)', hex: '#ea580c', category: 'standard' },
  { name: 'Sulfur Amber (硫原子黄)', hex: '#d97706', category: 'standard' },
  { name: 'Bromine Maroon (溴原子褐红)', hex: '#991b1b', category: 'standard' },
  { name: 'Iodine Purple (碘原子紫)', hex: '#9333ea', category: 'standard' },
  { name: 'Boron Amber (硼原子金黄)', hex: '#f59e0b', category: 'standard' },
  { name: 'Cyan Sky (天青蓝)', hex: '#0284c7', category: 'standard' },
  { name: 'Teal (水绿色)', hex: '#0d9488', category: 'standard' },
  { name: 'Violet (罗兰紫)', hex: '#7c3aed', category: 'standard' },
  { name: 'Rose (玫瑰红)', hex: '#e11d48', category: 'standard' },
  { name: 'Zinc Cyan (锌蓝色)', hex: '#0284c7', category: 'standard' },
  { name: 'Iron Gold (铁金黄)', hex: '#b45309', category: 'standard' },
];

// 2. High-Contrast Journal Publication Palettes
const JOURNAL_PALETTES = [
  { name: 'ACS Classic Navy', hex: '#1e3a8a', label: 'ACS 经典深蓝' },
  { name: 'Nature Crimson', hex: '#991b1b', label: 'Nature 绯红' },
  { name: 'Wiley Royal Blue', hex: '#1d4ed8', label: 'Wiley 皇家蓝' },
  { name: 'RSC Forest Green', hex: '#166534', label: 'RSC 森林绿' },
  { name: 'Science Coral', hex: '#ea580c', label: 'Science 珊瑚橙' },
  { name: 'Cell Deep Teal', hex: '#115e59', label: 'Cell 深水青' },
  { name: 'Angewandte Purple', hex: '#6b21a8', label: 'Angewandte 紫' },
  { name: 'Monochrome Dark', hex: '#18181b', label: '黑白印刷暗灰' },
];

// 3. Ring Fills & Highlighting (Pastel / Soft tones)
const SOFT_HIGHLIGHT_PALETTE = [
  { name: 'Soft Yellow', hex: '#fef08a', label: '荧光柠檬黄' },
  { name: 'Soft Rose', hex: '#fecaca', label: '柔粉红' },
  { name: 'Soft Green', hex: '#bbf7d0', label: '浅荧光绿' },
  { name: 'Soft Sky', hex: '#bfdbfe', label: '浅晴蓝' },
  { name: 'Soft Purple', hex: '#e9d5ff', label: '浅香芋紫' },
  { name: 'Soft Orange', hex: '#fed7aa', label: '浅暖橙' },
  { name: 'Soft Cyan', hex: '#cffafe', label: '浅水青' },
  { name: 'Soft Amber', hex: '#fef3c7', label: '浅琥珀' },
];

// 4. Element CPK Palette Definitions
const CPK_ELEMENT_LIST = [
  { symbol: 'H', name: '氢 (Hydrogen)', hex: ELEMENT_CPK_HEX['H'] || '#71717a' },
  { symbol: 'C', name: '碳 (Carbon)', hex: ELEMENT_CPK_HEX['C'] || '#0f172a' },
  { symbol: 'N', name: '氮 (Nitrogen)', hex: ELEMENT_CPK_HEX['N'] || '#2563eb' },
  { symbol: 'O', name: '氧 (Oxygen)', hex: ELEMENT_CPK_HEX['O'] || '#dc2626' },
  { symbol: 'F', name: '氟 (Fluorine)', hex: ELEMENT_CPK_HEX['F'] || '#16a34a' },
  { symbol: 'Cl', name: '氯 (Chlorine)', hex: ELEMENT_CPK_HEX['Cl'] || '#16a34a' },
  { symbol: 'Br', name: '溴 (Bromine)', hex: ELEMENT_CPK_HEX['Br'] || '#991b1b' },
  { symbol: 'I', name: '碘 (Iodine)', hex: ELEMENT_CPK_HEX['I'] || '#7c3aed' },
  { symbol: 'P', name: '磷 (Phosphorus)', hex: ELEMENT_CPK_HEX['P'] || '#ea580c' },
  { symbol: 'S', name: '硫 (Sulfur)', hex: ELEMENT_CPK_HEX['S'] || '#ca8a04' },
  { symbol: 'B', name: '硼 (Boron)', hex: ELEMENT_CPK_HEX['B'] || '#f59e0b' },
  { symbol: 'Si', name: '硅 (Silicon)', hex: ELEMENT_CPK_HEX['Si'] || '#d97706' },
  { symbol: 'Fe', name: '铁 (Iron)', hex: ELEMENT_CPK_HEX['Fe'] || '#ea580c' },
  { symbol: 'Cu', name: '铜 (Copper)', hex: ELEMENT_CPK_HEX['Cu'] || '#c2410c' },
  { symbol: 'Zn', name: '锌 (Zinc)', hex: ELEMENT_CPK_HEX['Zn'] || '#64748b' },
  { symbol: 'Na', name: '钠 (Sodium)', hex: ELEMENT_CPK_HEX['Na'] || '#9333ea' },
];

const CUSTOM_COLORS_STORAGE_KEY = 'chemdraw_custom_color_swatches';
const DEFAULT_CUSTOM_SWATCHES = ['#38bdf8', '#fb7185', '#a3e635', '#c084fc', '#f43f5e', '#14b8a6'];

export const ColorManagerModal: React.FC = () => {
  const store = useDocumentStore();
  const [selectedColor, setSelectedColor] = useState(store.currentColor);
  const [customHex, setCustomHex] = useState(store.currentColor);
  const [activeTab, setActiveTab] = useState<'standard' | 'cpk' | 'journal' | 'highlights' | 'custom'>('standard');
  const [applyTarget, setApplyTarget] = useState<'all' | 'atoms' | 'bonds' | 'shapes'>('all');

  // Custom User Swatches
  const [customSwatches, setCustomSwatches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_COLORS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_CUSTOM_SWATCHES;
    } catch {
      return DEFAULT_CUSTOM_SWATCHES;
    }
  });

  const saveCustomSwatches = (newSwatches: string[]) => {
    setCustomSwatches(newSwatches);
    try {
      localStorage.setItem(CUSTOM_COLORS_STORAGE_KEY, JSON.stringify(newSwatches));
    } catch (e) {
      console.error('Failed to save custom colors', e);
    }
  };

  useEffect(() => {
    const handleOpen = () => {
      setSelectedColor(store.currentColor);
      setCustomHex(store.currentColor);
      store.setColorManagerOpen(true);
    };
    window.addEventListener('chemdraw-open-color-manager', handleOpen);
    return () => window.removeEventListener('chemdraw-open-color-manager', handleOpen);
  }, [store]);

  if (!store.isColorManagerOpen) return null;

  const doc = store.activeDoc;
  const selAtomIds = doc?.selectedAtomIds || new Set();
  const selBondIds = doc?.selectedBondIds || new Set();
  const selShapeIds = doc?.selectedShapeIds || new Set();
  const selTextIds = doc?.selectedTextIds || new Set();

  const hasSelection = selAtomIds.size > 0 || selBondIds.size > 0 || selShapeIds.size > 0 || selTextIds.size > 0;

  // Apply chosen color to store / selection
  const handleApplyColor = (colorToApply: string = selectedColor) => {
    const targetColor = colorToApply.trim();
    if (!targetColor) return;

    if (!hasSelection) {
      // No selection: set as default active drawing color
      store.setCurrentColor(targetColor);
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: {
            message: `已设置当前绘图默认前景色为 ${targetColor}`,
            type: 'info',
          },
        })
      );
    } else {
      // Apply to selected elements according to applyTarget
      const mol = store.molecule;
      let nextAtoms = mol.atoms;
      let nextBonds = mol.bonds;
      let nextShapes = mol.shapes;
      let nextTexts = mol.texts;

      if (applyTarget === 'all' || applyTarget === 'atoms') {
        if (selAtomIds.size > 0) {
          nextAtoms = mol.atoms.map(a => (selAtomIds.has(a.id) ? { ...a, color: targetColor } : a));
        }
      }

      if (applyTarget === 'all' || applyTarget === 'bonds') {
        if (selBondIds.size > 0) {
          nextBonds = mol.bonds.map(b => (selBondIds.has(b.id) ? { ...b, color: targetColor } : b));
        }
      }

      if (applyTarget === 'all' || applyTarget === 'shapes') {
        if (selShapeIds.size > 0 && mol.shapes) {
          nextShapes = mol.shapes.map(s =>
            selShapeIds.has(s.id)
              ? {
                  ...s,
                  stroke_color: targetColor,
                  fill_color: activeTab === 'highlights' ? targetColor : s.fill_color,
                }
              : s
          );
        }
      }

      if (applyTarget === 'all' && selTextIds.size > 0 && mol.texts) {
        nextTexts = mol.texts.map(t => (selTextIds.has(t.id) ? { ...t, color: targetColor } : t));
      }

      store.setMolecule({ ...mol, atoms: nextAtoms, bonds: nextBonds, shapes: nextShapes, texts: nextTexts }, true);
      store.setCurrentColor(targetColor);

      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: {
            message: `已将色彩 ${targetColor} 应用至选区对象`,
            type: 'success',
          },
        })
      );
    }

    store.setColorManagerOpen(false);
  };

  // One-click CPK Coloring by Element
  const handleColorByElementAll = () => {
    colorByElement();
    store.setColorManagerOpen(false);
  };

  // Add current custom color to saved swatches
  const handleSaveToSwatches = () => {
    if (!customSwatches.map(s => s.toLowerCase()).includes(selectedColor.toLowerCase())) {
      const next = [selectedColor, ...customSwatches].slice(0, 18);
      saveCustomSwatches(next);
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已将颜色 ${selectedColor} 保存至常用配色库`, type: 'success' },
        })
      );
    }
  };

  const handleDeleteSwatch = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = customSwatches.filter((_, i) => i !== idx);
    saveCustomSwatches(next);
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-sky-100 text-sky-700 rounded-lg">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Color Palette Manager (色彩与配色管理)</h2>
              <p className="text-[11px] text-slate-500">配置原子元素配色、高对比度期刊调色板、环填充及分子选区色彩</p>
            </div>
          </div>
          <button
            onClick={() => store.setColorManagerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {/* 1. Active Color Preview, Custom Hex Input & Pipette */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div
              className="w-12 h-12 rounded-lg border-2 border-white shadow-md shrink-0 flex items-center justify-center transition-transform hover:scale-105"
              style={{ backgroundColor: selectedColor }}
            >
              <Pipette className="w-4 h-4 text-white/90 drop-shadow" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase">当前选定色彩 (Selected Color)</span>
                <button
                  onClick={handleSaveToSwatches}
                  className="flex items-center gap-1 text-[10px] text-sky-600 hover:text-sky-700 font-medium"
                  title="收藏到常用自定义色板"
                >
                  <BookmarkPlus className="w-3 h-3" />
                  <span>收藏至色板</span>
                </button>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  value={customHex}
                  onChange={e => {
                    setCustomHex(e.target.value);
                    if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                      setSelectedColor(e.target.value);
                    }
                  }}
                  placeholder="#000000"
                  className="w-24 px-2 py-1 text-xs font-mono font-semibold bg-white border border-slate-200 rounded focus:outline-none focus:border-sky-500"
                />
                <input
                  type="color"
                  value={selectedColor}
                  onChange={e => {
                    setSelectedColor(e.target.value);
                    setCustomHex(e.target.value);
                  }}
                  className="w-8 h-7 p-0.5 border border-slate-200 rounded cursor-pointer bg-white"
                  title="调用系统调色板选择颜色"
                />
                <button
                  onClick={() => {
                    setSelectedColor('#0f172a');
                    setCustomHex('#0f172a');
                  }}
                  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] rounded font-medium transition-colors"
                  title="重置为默认石板黑"
                >
                  重置为黑
                </button>
              </div>
            </div>

            {hasSelection && (
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-medium shrink-0">
                  已选 {selAtomIds.size} 原子 · {selBondIds.size} 键 · {selShapeIds.size} 图元
                </span>
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <label>范围:</label>
                  <select
                    value={applyTarget}
                    onChange={e => setApplyTarget(e.target.value as any)}
                    className="bg-white border border-slate-200 rounded px-1 py-0.5 text-[10px]"
                  >
                    <option value="all">全部选中对象</option>
                    <option value="atoms">仅原子</option>
                    <option value="bonds">仅化学键</option>
                    <option value="shapes">仅矢量图元</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 2. Color Palette Tab Bar */}
          <div className="flex items-center gap-1 border-b border-slate-200 pb-1 text-xs">
            <button
              onClick={() => setActiveTab('standard')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'standard' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              标准化学色板
            </button>
            <button
              onClick={() => setActiveTab('cpk')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'cpk' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              CPK 元素配色
            </button>
            <button
              onClick={() => setActiveTab('journal')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'journal' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              期刊印刷色板
            </button>
            <button
              onClick={() => setActiveTab('highlights')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'highlights' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              高亮与环填充
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'custom' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              自定义色板 ({customSwatches.length})
            </button>
          </div>

          {/* 3. Tab Contents */}
          <div className="min-h-[190px]">
            {/* Standard Chemical Palette */}
            {activeTab === 'standard' && (
              <div className="grid grid-cols-4 gap-2">
                {STANDARD_PALETTE.map(item => {
                  const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                  return (
                    <button
                      key={item.hex}
                      onClick={() => {
                        setSelectedColor(item.hex);
                        setCustomHex(item.hex);
                      }}
                      className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                          style={{ backgroundColor: item.hex }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <span className="text-[10px] font-medium text-slate-700 truncate">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* CPK Element Palette */}
            {activeTab === 'cpk' && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] text-slate-500">IUPAC / CPK 国际标准化学元素着色方案</span>
                  <button
                    onClick={handleColorByElementAll}
                    className="flex items-center gap-1 px-2 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] rounded font-medium shadow-xs transition-colors"
                    title="根据元素周期表规范对当前全画板或选中分子批量上色"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>一键 CPK 元素智能着色</span>
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {CPK_ELEMENT_LIST.map(item => {
                    const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                    return (
                      <button
                        key={item.symbol}
                        onClick={() => {
                          setSelectedColor(item.hex);
                          setCustomHex(item.hex);
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-xs text-slate-800">{item.symbol}</span>
                          <div
                            className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                            style={{ backgroundColor: item.hex }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-500 truncate">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* High-Contrast Journal Palette */}
            {activeTab === 'journal' && (
              <div className="grid grid-cols-4 gap-2">
                {JOURNAL_PALETTES.map(item => {
                  const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                  return (
                    <button
                      key={item.hex}
                      onClick={() => {
                        setSelectedColor(item.hex);
                        setCustomHex(item.hex);
                      }}
                      className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                          style={{ backgroundColor: item.hex }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <span className="text-[10px] font-medium text-slate-700 truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Highlights & Ring Fill Palettes */}
            {activeTab === 'highlights' && (
              <div className="space-y-2">
                <div className="text-[11px] text-slate-500">适用于芳香环填充、官能团区域标记及机制高亮柔和配色</div>
                <div className="grid grid-cols-4 gap-2">
                  {SOFT_HIGHLIGHT_PALETTE.map(item => {
                    const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                    return (
                      <button
                        key={item.hex}
                        onClick={() => {
                          setSelectedColor(item.hex);
                          setCustomHex(item.hex);
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className="w-5 h-5 rounded-md border border-slate-300 shadow-2xs"
                            style={{ backgroundColor: item.hex }}
                          />
                          {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                        </div>
                        <span className="text-[10px] font-medium text-slate-700 truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom User Swatches */}
            {activeTab === 'custom' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">用户收藏的常用配色 (保存在本地存储)</span>
                  <button
                    onClick={handleSaveToSwatches}
                    className="flex items-center gap-1 px-2 py-0.5 bg-sky-600 hover:bg-sky-700 text-white text-[10px] rounded font-medium shadow-xs"
                  >
                    <Plus className="w-3 h-3" />
                    <span>添加当前颜色 ({selectedColor})</span>
                  </button>
                </div>

                {customSwatches.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs">
                    暂未收藏自定义颜色，点击上方“添加当前颜色”进行收藏！
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2">
                    {customSwatches.map((hex, idx) => {
                      const isSelected = selectedColor.toLowerCase() === hex.toLowerCase();
                      return (
                        <div
                          key={`${hex}-${idx}`}
                          onClick={() => {
                            setSelectedColor(hex);
                            setCustomHex(hex);
                          }}
                          className={`group relative p-2 rounded-lg border text-left flex flex-col gap-1.5 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                              : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div
                              className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                              style={{ backgroundColor: hex }}
                            />
                            <button
                              onClick={e => handleDeleteSwatch(idx, e)}
                              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-rose-100 text-rose-600 rounded transition-opacity"
                              title="删除此常用色"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-600 truncate">{hex}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-500">
            {hasSelection ? '已选择对象，点击确定立即上色' : '无选中对象，将设为当前默认绘图颜色'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => store.setColorManagerOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              取消 (Cancel)
            </button>
            <button
              onClick={() => handleApplyColor()}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              {hasSelection ? '应用色彩至选区' : '设为默认前景色'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
