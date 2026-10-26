import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { Palette, X, Check, Pipette } from 'lucide-react';

const STANDARD_PALETTE = [
  { name: 'Black (标准黑)', hex: '#0f172a' },
  { name: 'Oxygen Red (氧原子红)', hex: '#dc2626' },
  { name: 'Nitrogen Blue (氮原子蓝)', hex: '#2563eb' },
  { name: 'Chlorine Green (氯/卤素绿)', hex: '#16a34a' },
  { name: 'Phosphorus Orange (磷原子橙)', hex: '#ea580c' },
  { name: 'Sulfur Amber (硫原子黄)', hex: '#d97706' },
  { name: 'Bromine Maroon (溴原子褐红)', hex: '#991b1b' },
  { name: 'Iodine Purple (碘原子紫)', hex: '#9333ea' },
  { name: 'Boron Pink (硼原子粉)', hex: '#db2777' },
  { name: 'Cyan Sky (天蓝色)', hex: '#0284c7' },
  { name: 'Teal (水绿色)', hex: '#0d9488' },
  { name: 'Slate Gray (石板灰)', hex: '#64748b' },
  { name: 'Violet (罗兰紫)', hex: '#7c3aed' },
  { name: 'Rose (玫瑰红)', hex: '#e11d48' },
  { name: 'Zinc Cyan (锌蓝色)', hex: '#0284c7' },
  { name: 'Iron Gold (铁金黄)', hex: '#b45309' },
];

export const ColorManagerModal: React.FC = () => {
  const store = useDocumentStore();
  const [selectedColor, setSelectedColor] = useState(store.currentColor);
  const [customHex, setCustomHex] = useState(store.currentColor);

  useEffect(() => {
    const handleOpen = () => store.setColorManagerOpen(true);
    window.addEventListener('chemdraw-open-color-manager', handleOpen);
    return () => window.removeEventListener('chemdraw-open-color-manager', handleOpen);
  }, [store]);

  if (!store.isColorManagerOpen) return null;

  const handleApply = () => {
    store.setCurrentColor(selectedColor);
    store.setColorManagerOpen(false);
  };

  const hasSelection = store.selectedAtomIds.size > 0 || store.selectedBondIds.size > 0;

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-sky-100 text-sky-700 rounded-lg">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Color Manager (颜色管理器)</h2>
              <p className="text-[11px] text-slate-500">配置化学分子与图元的高对比度渲染色彩</p>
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
        <div className="p-5 space-y-4">
          {/* Active Color Preview & Custom Picker */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div
              className="w-12 h-12 rounded-lg border-2 border-white shadow-md shrink-0 flex items-center justify-center transition-transform hover:scale-105"
              style={{ backgroundColor: selectedColor }}
            >
              <Pipette className="w-4 h-4 text-white/80 drop-shadow" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-slate-500 uppercase">Selected Color (当前颜色)</div>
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
                  title="Choose Custom Color"
                />
              </div>
            </div>

            {hasSelection && (
              <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-1 rounded font-medium shrink-0">
                应用至选区
              </span>
            )}
          </div>

          {/* Standard Palette Grid */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-2">Standard Chemical Palette (预设化学调色板)</div>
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
                    <span className="text-[10px] font-medium text-slate-700 truncate">{item.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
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
              Cancel (取消)
            </button>
            <button
              onClick={handleApply}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              Apply Color (应用)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
