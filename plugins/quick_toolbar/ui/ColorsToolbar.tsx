import React, { useState, useRef } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { colorByElement } from '@/plugin/structureActions';
import { useToolboxStore } from '@/store/toolboxStore';
import { Pipette, Sparkles, Highlighter, CircleDot, Sliders } from 'lucide-react';

const DEFAULT_OTHER_SLOTS = [
  '#ef4444', // Other #1 Red
  '#3b82f6', // Other #2 Blue
  '#10b981', // Other #3 Green
  '#f59e0b', // Other #4 Amber
  '#8b5cf6', // Other #5 Purple
  '#ec4899', // Other #6 Pink
];

export const ColorsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const colorPickerRef = useRef<HTMLInputElement>(null);

  const [colorMode, setColorMode] = useState<'foreground' | 'fill'>('foreground');
  const [otherSlots, setOtherSlots] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('chemdraw_other_colors');
      return saved ? JSON.parse(saved) : DEFAULT_OTHER_SLOTS;
    } catch {
      return DEFAULT_OTHER_SLOTS;
    }
  });
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);

  const standardPalette = [
    '#000000', '#475569', '#94a3b8', '#dc2626',
    '#ea580c', '#d97706', '#16a34a', '#0d9488',
    '#0284c7', '#2563eb', '#9333ea', '#c026d3',
  ];

  const handleApplyColor = (hex: string) => {
    store.setCurrentColor(hex);
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hex = e.target.value;
    handleApplyColor(hex);
    if (activeSlotIndex !== null) {
      const updated = [...otherSlots];
      updated[activeSlotIndex] = hex;
      setOtherSlots(updated);
      try {
        localStorage.setItem('chemdraw_other_colors', JSON.stringify(updated));
      } catch {
        // Ignore localStorage error
      }
    }
  };

  const handleOpenPickerForSlot = (idx: number, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSlotIndex(idx);
    colorPickerRef.current?.click();
  };

  return (
    <DockableToolbarFrame toolbarId="colors" title="标准化学色彩 (Colors)" defaultWidth={208} minWidth={180}>
      <div className="flex flex-col gap-2 w-full min-w-[180px] select-none text-xs">
        {/* 1. Target mode: Foreground vs Fill */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded border border-slate-200">
          <button
            onClick={() => setColorMode('foreground')}
            className={`flex-1 py-0.5 px-1.5 rounded text-[10px] font-medium transition-colors ${
              colorMode === 'foreground'
                ? 'bg-white text-slate-800 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            title="前景色 / 描边颜色 (Foreground)"
          >
            前景色 (Stroke)
          </button>
          <button
            onClick={() => setColorMode('fill')}
            className={`flex-1 py-0.5 px-1.5 rounded text-[10px] font-medium transition-colors ${
              colorMode === 'fill'
                ? 'bg-white text-slate-800 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            title="填充颜色 (Fill)"
          >
            填充色 (Fill)
          </button>
        </div>

        {/* 2. Standard ChemDraw Palette */}
        <div>
          <div className="text-[10px] text-slate-400 mb-1 flex items-center justify-between">
            <span>标准色板 (Standard)</span>
            <span className="font-mono text-[9px] text-slate-500">{store.currentColor}</span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {standardPalette.map(hex => (
              <button
                key={hex}
                onClick={() => handleApplyColor(hex)}
                className={`w-6 h-6 rounded border transition-transform hover:scale-110 active:scale-95 shadow-2xs ${
                  store.currentColor.toLowerCase() === hex.toLowerCase()
                    ? 'ring-2 ring-sky-500 border-white scale-105'
                    : 'border-slate-300'
                }`}
                style={{ backgroundColor: hex }}
                title={`标准颜色: ${hex}`}
              />
            ))}
          </div>
        </div>

        {/* 3. Custom slots: Other #1 ~ #6 & Other... */}
        <div>
          <div className="text-[10px] text-slate-400 mb-1 flex items-center justify-between">
            <span>自定义槽 (Other #1 ~ #6)</span>
            <span className="text-[9px] text-slate-400">右键修改槽位</span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {otherSlots.map((hex, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveSlotIndex(idx);
                  handleApplyColor(hex);
                }}
                onContextMenu={(e) => handleOpenPickerForSlot(idx, e)}
                className={`w-6 h-6 rounded border transition-transform hover:scale-110 active:scale-95 shadow-2xs relative flex items-center justify-center ${
                  store.currentColor.toLowerCase() === hex.toLowerCase()
                    ? 'ring-2 ring-sky-500 border-white scale-105'
                    : 'border-slate-300'
                }`}
                style={{ backgroundColor: hex }}
                title={`Other #${idx + 1}: ${hex} (点击应用，右键修改)`}
              >
                <span className="text-[8px] font-mono text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] font-bold">
                  {idx + 1}
                </span>
              </button>
            ))}
          </div>

          {/* Other... Native Color Picker */}
          <div className="mt-1.5 flex items-center gap-1">
            <button
              onClick={() => {
                setActiveSlotIndex(null);
                colorPickerRef.current?.click();
              }}
              className="flex-1 py-1 px-2 rounded border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 flex items-center justify-center gap-1.5 text-[10px] text-slate-600 transition-colors"
              title="打开系统拾色器选择任意颜色 (Other...)"
            >
              <Pipette className="w-3 h-3 text-sky-600" />
              <span>拾色器 (Other...)</span>
            </button>
            <input
              ref={colorPickerRef}
              type="color"
              value={store.currentColor}
              onChange={handleCustomColorChange}
              className="sr-only"
            />
            <button
              onClick={() => store.setColorManagerOpen(true)}
              className="p-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
              title="颜色管理器 (Color Manager)"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4. Chemical Coloring: By Element (CPK) */}
        <div className="pt-1 border-t border-slate-100">
          <button
            onClick={() => colorByElement()}
            className="w-full py-1 px-2 rounded border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 flex items-center justify-center gap-1.5 text-[10px] font-medium transition-colors"
            title="根据国际 CPK 元素配色规范一键为原子上色 (碳灰、氧红、氮蓝、氯绿等)"
          >
            <Sparkles className="w-3 h-3 text-indigo-600" />
            <span>按元素类型着色 (By Element CPK)</span>
          </button>
        </div>

        {/* 5. Toolbars Linking: Highlight Colors & Ring Fill */}
        <div className="pt-1 border-t border-slate-100 flex flex-col gap-1">
          <div className="text-[10px] text-slate-400">专用色彩工具箱联动:</div>
          <div className="flex gap-1">
            <button
              onClick={() => toolbox.toggleToolbar('highlight_color')}
              className={`flex-1 py-1 px-1.5 rounded border text-[10px] flex items-center justify-center gap-1 transition-colors ${
                toolbox.toolbars['highlight_color']?.visible
                  ? 'bg-amber-100 text-amber-800 border-amber-300 font-medium'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
              }`}
              title="显示/隐藏高亮色彩工具栏 (Show Highlight Colors Toolbar)"
            >
              <Highlighter className="w-3 h-3 text-amber-500" />
              <span>高亮色工具箱</span>
            </button>
            <button
              onClick={() => toolbox.toggleToolbar('ring_fill')}
              className={`flex-1 py-1 px-1.5 rounded border text-[10px] flex items-center justify-center gap-1 transition-colors ${
                toolbox.toolbars['ring_fill']?.visible
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-medium'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
              }`}
              title="显示/隐藏环填充色彩工具栏 (Show Ring Fill Colors Toolbar)"
            >
              <CircleDot className="w-3 h-3 text-emerald-500" />
              <span>环填充工具箱</span>
            </button>
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
