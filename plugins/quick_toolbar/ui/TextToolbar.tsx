import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import {
  Bold as BoldIcon,
  Italic as ItalicIcon,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Plus,
  Minus,
  Sparkles,
  Sliders,
} from 'lucide-react';
import { CHEMDRAW_STANDARD_FONTS, CHEMDRAW_FONT_SIZES } from '@/types/fontPresets';

export const TextToolbar: React.FC = () => {
  const store = useDocumentStore();
  const font = store.currentFont;

  const fontOptions = React.useMemo(() => {
    const list = CHEMDRAW_STANDARD_FONTS.map(f => ({ label: f.label, value: f.family }));
    if (store.systemFonts && store.systemFonts.length > 0) {
      for (const sysFont of store.systemFonts) {
        if (!list.some(item => item.value.toLowerCase() === sysFont.toLowerCase())) {
          list.push({ label: sysFont, value: sysFont });
        }
      }
    }
    return list;
  }, [store.systemFonts]);

  return (
    <DockableToolbarFrame toolbarId="text" title="文本排版工具箱 (Text)" defaultWidth={224} minWidth={190}>
      <div className="flex flex-col gap-2 w-full min-w-[190px] select-none text-xs text-slate-700">
        {/* 1. Font Family & Font Manager trigger */}
        <div className="flex items-center gap-1">
          <select
            value={font.family}
            onChange={e => store.setCurrentFont({ family: e.target.value })}
            className="flex-1 py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] font-sans focus:outline-none focus:ring-1 focus:ring-sky-400"
            title="选择字体族 (Font Family)"
          >
            {fontOptions.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => store.setFontManagerOpen(true)}
            className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors"
            title="打开高级字体管理器 (Font Manager)"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>

        {/* 2. Font Size, Steppers & Preset Badges */}
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <button
              onClick={() => store.adjustFontSize(-1)}
              className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition-colors"
              title="字号减小 1 pt"
            >
              <Minus className="w-3 h-3" />
            </button>
            <input
              type="number"
              min="6"
              max="72"
              value={font.size}
              onChange={e => store.setCurrentFont({ size: parseInt(e.target.value) || 12 })}
              className="w-14 py-0.5 px-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-center focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
            <span className="text-[10px] text-slate-400">pt</span>
            <button
              onClick={() => store.adjustFontSize(1)}
              className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 transition-colors"
              title="字号增加 1 pt"
            >
              <Plus className="w-3 h-3" />
            </button>

            {/* Quick Presets */}
            <div className="flex gap-0.5 ml-auto">
              {[8, 9, 10, 12, 14, 18].map(sz => (
                <button
                  key={sz}
                  onClick={() => store.setCurrentFont({ size: sz })}
                  className={`px-1 py-0.5 text-[9px] font-mono rounded border transition-colors ${
                    font.size === sz
                      ? 'bg-sky-500 text-white border-sky-600 font-bold'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                  title={`${sz} pt (期刊快捷字号)`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Character Styles: Bold, Italic, Subscript, Superscript */}
        <div className="grid grid-cols-4 gap-1">
          <button
            onClick={() => store.setCurrentFont({ bold: !font.bold })}
            className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
              font.bold
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold ring-1 ring-sky-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title="粗体 (Bold, ⌘B)"
          >
            <BoldIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.setCurrentFont({ italic: !font.italic })}
            className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
              font.italic
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold ring-1 ring-sky-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title="斜体 (Italic, ⌘I)"
          >
            <ItalicIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() =>
              store.setCurrentFont({
                subscript: !font.subscript,
                superscript: false,
              })
            }
            className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
              font.subscript
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold ring-1 ring-sky-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title="下标 (Subscript)"
          >
            <SubscriptIcon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() =>
              store.setCurrentFont({
                superscript: !font.superscript,
                subscript: false,
              })
            }
            className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
              font.superscript
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold ring-1 ring-sky-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title="上标 (Superscript)"
          >
            <SuperscriptIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4. Alignments & Line Spacing */}
        <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-100">
          <div className="flex gap-0.5">
            <button
              onClick={() => store.setTextAlignment('left')}
              className={`p-1 rounded border transition-colors ${
                (font.alignment || 'left') === 'left'
                  ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              title="左对齐 (Flush Left)"
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.setTextAlignment('center')}
              className={`p-1 rounded border transition-colors ${
                font.alignment === 'center'
                  ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              title="居中对齐 (Centered)"
            >
              <AlignCenter className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.setTextAlignment('right')}
              className={`p-1 rounded border transition-colors ${
                font.alignment === 'right'
                  ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              title="右对齐 (Flush Right)"
            >
              <AlignRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.setTextAlignment('justify')}
              className={`p-1 rounded border transition-colors ${
                font.alignment === 'justify'
                  ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              title="两端对齐 (Justified)"
            >
              <AlignJustify className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] text-slate-400">行距:</span>
            <select
              value={font.lineSpacing || 1.2}
              onChange={e => store.setLineSpacing(parseFloat(e.target.value))}
              className="py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px] focus:outline-none"
            >
              <option value="1.0">1.0x</option>
              <option value="1.2">1.2x</option>
              <option value="1.5">1.5x</option>
              <option value="2.0">2.0x</option>
            </select>
          </div>
        </div>

        {/* 5. Auto Chemical Formula Format (⇧⌘F) */}
        <div className="pt-1 border-t border-slate-100">
          <button
            onClick={async () => {
              const selectedTexts = Array.from(store.selectedTextIds);
              const selectedAtoms = Array.from(store.selectedAtomIds);
              if (selectedTexts.length === 0 && selectedAtoms.length === 0) return;

              for (const tid of selectedTexts) {
                await store.applyChemTool({
                  action: 'TextOperation',
                  payload: {
                    op: {
                      type: 'FormatFormula',
                      payload: { text_id: tid },
                    },
                  },
                });
              }
              for (const aid of selectedAtoms) {
                await store.applyChemTool({
                  action: 'TextOperation',
                  payload: {
                    op: {
                      type: 'FormatFormula',
                      payload: { atom_id: aid },
                    },
                  },
                });
              }
            }}
            className="w-full py-1 px-2 rounded border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 flex items-center justify-center gap-1.5 text-[10px] font-medium transition-colors"
            title="ChemDraw 智能分子式格式化 (⇧⌘F): 自动将文本标号转为化学下标"
          >
            <Sparkles className="w-3 h-3 text-indigo-600" />
            <span>分子式智能格式化 (⇧⌘F)</span>
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
