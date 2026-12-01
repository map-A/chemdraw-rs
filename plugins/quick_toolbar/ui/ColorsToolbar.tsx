import React, { useState, useRef } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { colorByElement } from '@/plugin/structureActions';
import { useToolboxStore } from '@/store/toolboxStore';
import { Pipette, Sparkles, Highlighter, CircleDot, Sliders } from 'lucide-react';
import { useTranslation } from '@/i18n';

const DEFAULT_OTHER_SLOTS = [
  '#ef4444',
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
];

export const ColorsToolbar: React.FC = () => {
  const { t } = useTranslation();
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
    <DockableToolbarFrame
      toolbarId="colors"
      title={t('toolbar_title.colors', 'Colors')}
      defaultWidth={208}
      minWidth={36}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs">
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded border border-slate-200">
          <button
            onClick={() => setColorMode('foreground')}
            className={`flex-1 py-0.5 px-1.5 rounded text-[10px] font-medium transition-colors ${
              colorMode === 'foreground'
                ? 'bg-white text-slate-800 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            title={t('plugin.colors.foreground_tip', 'Foreground / Stroke Color')}
          >
            {t('plugin.colors.foreground', 'Stroke')}
          </button>
          <button
            onClick={() => setColorMode('fill')}
            className={`flex-1 py-0.5 px-1.5 rounded text-[10px] font-medium transition-colors ${
              colorMode === 'fill'
                ? 'bg-white text-slate-800 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            title={t('plugin.colors.fill_tip', 'Fill Color')}
          >
            {t('plugin.colors.fill', 'Fill')}
          </button>
        </div>

        <div>
          <div className="text-[10px] text-slate-400 mb-1 flex items-center justify-between">
            <span>{t('plugin.colors.standard', 'Standard Palette')}</span>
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
                title={t('plugin.colors.standard_tip', 'Standard color: {hex}', { hex })}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="text-[10px] text-slate-400 mb-1 flex items-center justify-between">
            <span>{t('plugin.colors.custom_slots', 'Custom Slots (#1 ~ #6)')}</span>
            <span className="text-[9px] text-slate-400">
              {t('plugin.colors.right_click_edit', 'Right-click to edit')}
            </span>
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
                title={t('plugin.colors.slot_tip', 'Slot #{idx}: {hex} (Click to apply, right-click to edit)', {
                  idx: idx + 1,
                  hex,
                })}
              >
                <span className="text-[8px] font-mono text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] font-bold">
                  {idx + 1}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-1.5 flex items-center gap-1">
            <button
              onClick={() => {
                setActiveSlotIndex(null);
                colorPickerRef.current?.click();
              }}
              className="flex-1 py-1 px-2 rounded border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 flex items-center justify-center gap-1.5 text-[10px] text-slate-600 transition-colors"
              title={t('plugin.colors.picker_tip', 'Open system color picker (Other...)')}
            >
              <Pipette className="w-3 h-3 text-sky-600" />
              <span>{t('plugin.colors.picker', 'Color Picker...')}</span>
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
              title={t('plugin.colors.manager', 'Color Manager')}
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-1 border-t border-slate-100">
          <button
            onClick={() => colorByElement()}
            className="w-full py-1 px-2 rounded border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 flex items-center justify-center gap-1.5 text-[10px] font-medium transition-colors"
            title={t('plugin.colors.cpk_tip', 'Color atoms by international CPK element palette')}
          >
            <Sparkles className="w-3 h-3 text-indigo-600" />
            <span>{t('plugin.colors.cpk_btn', 'Color by Element (CPK)')}</span>
          </button>
        </div>

        <div className="pt-1 border-t border-slate-100 flex flex-col gap-1">
          <div className="text-[10px] text-slate-400">
            {t('plugin.colors.linked_toolbars', 'Color Toolbars:')}
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => toolbox.toggleToolbar('highlight_color')}
              className={`flex-1 py-1 px-1.5 rounded border text-[10px] flex items-center justify-center gap-1 transition-colors ${
                toolbox.toolbars['highlight_color']?.visible
                  ? 'bg-amber-100 text-amber-800 border-amber-300 font-medium'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
              }`}
              title={t('plugin.colors.toggle_highlight', 'Show / Hide Highlight Colors Toolbar')}
            >
              <Highlighter className="w-3 h-3 text-amber-500" />
              <span>{t('plugin.colors.highlight_short', 'Highlight')}</span>
            </button>
            <button
              onClick={() => toolbox.toggleToolbar('ring_fill')}
              className={`flex-1 py-1 px-1.5 rounded border text-[10px] flex items-center justify-center gap-1 transition-colors ${
                toolbox.toolbars['ring_fill']?.visible
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300 font-medium'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
              }`}
              title={t('plugin.colors.toggle_ring_fill', 'Show / Hide Ring Fill Toolbar')}
            >
              <CircleDot className="w-3 h-3 text-emerald-500" />
              <span>{t('plugin.colors.ring_fill_short', 'Ring Fill')}</span>
            </button>
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
