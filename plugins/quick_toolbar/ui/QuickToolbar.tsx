import React, { useState, useRef, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { cleanUpStructure } from '@/plugin/structureActions';
import { useToolboxStore, type DockPosition } from '@/store/toolboxStore';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import {
  Undo2,
  Redo2,
  Palette,
  Type,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight,
  FlipHorizontal,
  FlipVertical,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCw,
  ChevronDown,
  Save,
} from 'lucide-react';

const QUICK_COLORS = [
  { name: 'Black', hex: '#0f172a' },
  { name: 'Red', hex: '#dc2626' },
  { name: 'Blue', hex: '#2563eb' },
  { name: 'Green', hex: '#16a34a' },
  { name: 'Orange', hex: '#ea580c' },
  { name: 'Purple', hex: '#9333ea' },
  { name: 'Cyan', hex: '#0284c7' },
  { name: 'Slate', hex: '#64748b' },
];

const QUICK_FONTS = ['Arial', 'Helvetica', 'Times New Roman', 'Inter', 'Courier New', 'Georgia'];
const FONT_SIZES = [8, 9, 10, 12, 14, 16, 18, 20, 24];

interface QuickToolbarProps {
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const QuickToolbar: React.FC<QuickToolbarProps> = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const toolbarConfig = toolbox.getToolbar('quick');
  const dock = toolbarConfig?.dock || 'top';
  const isVertical = dock === 'left' || dock === 'right';

  const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
  const [isVerticalFontMenuOpen, setIsVerticalFontMenuOpen] = useState(false);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left');

  const colorMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (colorMenuRef.current && !colorMenuRef.current.contains(e.target as Node)) {
        setIsColorMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <DockableToolbarFrame
      toolbarId="quick"
      title="快捷工具"
      defaultWidth={isVertical ? 48 : 580}
      minWidth={isVertical ? 48 : 200}
      className={isVertical ? 'w-auto' : ''}
    >
      <div
        className={`flex items-center gap-1.5 h-fit ${
          isVertical ? 'flex-col items-center' : 'flex-row items-center flex-wrap'
        }`}
      >
        {/* 1. Save & History Controls Block */}
        <div
          className={`flex items-center gap-0.5 bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            className={`p-1 rounded transition-colors relative ${
              store.activeDoc?.isDirty
                ? 'text-sky-600 hover:bg-sky-50'
                : 'text-slate-700 hover:bg-slate-200 hover:text-slate-900'
            }`}
            title="保存画稿 (Save, ⌘S)"
            onClick={() => store.saveCurrentFile(store.activeDocId)}
          >
            <Save className="w-3.5 h-3.5" />
            {store.activeDoc?.isDirty && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            )}
          </button>
          <span className={`${isVertical ? 'w-3.5 h-px' : 'w-px h-3.5'} bg-slate-200 shrink-0`} />
          <button
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-35 disabled:hover:bg-transparent"
            title="Undo (撤销, ⌘Z)"
            disabled={!store.getCanUndo()}
            onClick={() => store.undo(store.activeDocId)}
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-35 disabled:hover:bg-transparent"
            title="Redo (重做, ⇧⌘Z)"
            disabled={!store.getCanRedo()}
            onClick={() => store.redo(store.activeDocId)}
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2. Font Quick Settings Block */}
        {!isVertical ? (
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200/80 rounded-lg px-1.5 py-0.5 shadow-2xs shrink-0">
            <select
              value={store.currentFont.family}
              onChange={e => store.setCurrentFont({ family: e.target.value })}
              className="bg-transparent border-none text-[11px] font-medium text-slate-800 focus:outline-none cursor-pointer w-20 shrink-0"
              title="Font Family (字体族)"
            >
              {QUICK_FONTS.map(f => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>

            <span className="w-px h-3.5 bg-slate-200 shrink-0" />

            <select
              value={store.currentFont.size}
              onChange={e => store.setCurrentFont({ size: Number(e.target.value) })}
              className="bg-transparent border-none text-[11px] font-semibold text-slate-800 focus:outline-none cursor-pointer w-12 shrink-0"
              title="Font Size (字号 pt)"
            >
              {FONT_SIZES.map(s => (
                <option key={s} value={s}>
                  {s} pt
                </option>
              ))}
            </select>

            <span className="w-px h-3.5 bg-slate-200 shrink-0" />

            <button
              onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
              className={`px-1.5 py-0.5 rounded text-xs font-bold transition-colors ${
                store.currentFont.bold
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
              title="Bold (粗体, ⌘B)"
            >
              B
            </button>

            <button
              onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
              className={`px-1.5 py-0.5 rounded text-xs italic font-serif transition-colors ${
                store.currentFont.italic
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
              title="Italic (斜体, ⌘I)"
            >
              I
            </button>

            <button
              onClick={() =>
                store.setCurrentFont({
                  subscript: !store.currentFont.subscript,
                  superscript: false,
                })
              }
              className={`px-1 py-0.5 rounded text-[11px] font-medium transition-colors ${
                store.currentFont.subscript
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
              title="Subscript (化学式下标 X₂)"
            >
              X₂
            </button>

            <button
              onClick={() =>
                store.setCurrentFont({
                  superscript: !store.currentFont.superscript,
                  subscript: false,
                })
              }
              className={`px-1 py-0.5 rounded text-[11px] font-medium transition-colors ${
                store.currentFont.superscript
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
              title="Superscript (化学式上标 X²)"
            >
              X²
            </button>
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={() => setIsVerticalFontMenuOpen(!isVerticalFontMenuOpen)}
              className="p-1 rounded bg-slate-50 border border-slate-200/80 hover:bg-slate-200 text-slate-700 transition-colors flex items-center justify-center w-full shadow-2xs"
              title="字体属性设置 (Font Settings)"
            >
              <Type className="w-3.5 h-3.5" />
            </button>
            {isVerticalFontMenuOpen && (
              <div className="absolute left-full top-0 ml-1.5 bg-white border border-slate-200 rounded-lg shadow-xl p-2 w-48 z-50 text-xs flex flex-col gap-2">
                <div className="font-semibold text-slate-700 border-b pb-1">字体样式</div>
                <select
                  value={store.currentFont.family}
                  onChange={e => store.setCurrentFont({ family: e.target.value })}
                  className="bg-slate-50 border border-slate-200 rounded p-1 text-xs"
                >
                  {QUICK_FONTS.map(f => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
                <select
                  value={store.currentFont.size}
                  onChange={e => store.setCurrentFont({ size: Number(e.target.value) })}
                  className="bg-slate-50 border border-slate-200 rounded p-1 text-xs"
                >
                  {FONT_SIZES.map(s => (
                    <option key={s} value={s}>
                      {s} pt
                    </option>
                  ))}
                </select>
                <div className="flex gap-1 justify-between">
                  <button
                    onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
                    className={`flex-1 py-1 rounded font-bold border ${
                      store.currentFont.bold ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-50'
                    }`}
                  >
                    B
                  </button>
                  <button
                    onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
                    className={`flex-1 py-1 rounded italic font-serif border ${
                      store.currentFont.italic ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-50'
                    }`}
                  >
                    I
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        subscript: !store.currentFont.subscript,
                        superscript: false,
                      })
                    }
                    className={`flex-1 py-1 rounded border ${
                      store.currentFont.subscript ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-50'
                    }`}
                  >
                    X₂
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        superscript: !store.currentFont.superscript,
                        subscript: false,
                      })
                    }
                    className={`flex-1 py-1 rounded border ${
                      store.currentFont.superscript ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-50'
                    }`}
                  >
                    X²
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. Text Alignment Block */}
        <div
          className={`flex items-center gap-0.5 bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            onClick={() => setTextAlign('left')}
            className={`p-1 rounded transition-colors ${
              textAlign === 'left'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
            title="左对齐 (Align Left)"
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setTextAlign('center')}
            className={`p-1 rounded transition-colors ${
              textAlign === 'center'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
            title="居中对齐 (Align Center)"
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setTextAlign('right')}
            className={`p-1 rounded transition-colors ${
              textAlign === 'right'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-200'
            }`}
            title="右对齐 (Align Right)"
          >
            <AlignRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4. Color Palette Picker Block */}
        <div
          className={`relative flex items-center bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'w-full justify-center' : ''
          }`}
          ref={colorMenuRef}
        >
          <button
            onClick={() => setIsColorMenuOpen(!isColorMenuOpen)}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-200 transition-colors text-slate-700"
            title="绘图色彩 (Current Color)"
          >
            <Palette className="w-3.5 h-3.5" />
            <span
              className="w-3 h-3 rounded-full border border-slate-400 shadow-2xs shrink-0"
              style={{ backgroundColor: store.currentColor }}
            />
            <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
          </button>

          {isColorMenuOpen && (
            <div
              className={`absolute z-50 bg-white border border-slate-200 rounded-lg shadow-xl p-2 w-44 text-xs select-none animate-in fade-in zoom-in-95 duration-100 ${
                isVertical ? 'left-full top-0 ml-1.5' : 'top-full left-0 mt-1'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1 mb-1.5">
                常用化学标注色
              </div>
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                {QUICK_COLORS.map(c => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      store.setCurrentColor(c.hex);
                      setIsColorMenuOpen(false);
                    }}
                    className={`w-8 h-8 rounded-md flex items-center justify-center border transition-transform hover:scale-110 active:scale-95 shadow-2xs ${
                      store.currentColor === c.hex
                        ? 'border-sky-500 ring-2 ring-sky-300'
                        : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 border-t border-slate-100 pt-1.5 px-1">
                <span className="text-[11px] text-slate-500 font-medium">自定义:</span>
                <input
                  type="color"
                  value={store.currentColor}
                  onChange={e => store.setCurrentColor(e.target.value)}
                  className="w-6 h-6 rounded cursor-pointer border border-slate-300 p-0"
                  title="任意调色盘"
                />
              </div>
            </div>
          )}
        </div>

        {/* 5. Chemical Structure Transformations Block */}
        <div
          className={`flex items-center gap-0.5 bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            onClick={() => store.flipSelected(true)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            title="水平镜像翻转 (Flip Horizontal, ⇧⌘H)"
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.flipSelected(false)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            title="垂直镜像翻转 (Flip Vertical, ⇧⌘V)"
          >
            <FlipVertical className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.rotateSelected(Math.PI / 2)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            title="顺时针旋转 90° (Rotate 90° Clockwise, ⌘R)"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <span className={`${isVertical ? 'w-3.5 h-px' : 'w-px h-3.5'} bg-slate-200 shrink-0`} />
          <button
            onClick={() => cleanUpStructure()}
            className="p-1 rounded hover:bg-amber-100 text-amber-700 transition-colors flex items-center gap-1 text-[11px] font-medium"
            title="2D 结构整理 / 美化 (Clean 2D Structure, ⇧⌘K)"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {!isVertical && <span>Clean 2D</span>}
          </button>
        </div>

        {/* 6. Canvas Zoom & View Controls Block */}
        <div
          className={`flex items-center gap-0.5 bg-slate-50 border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            onClick={() => store.setPanZoom(store.pan, Math.min(store.zoom * 1.2, 5.0), store.activeDocId)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            title="放大画布 (Zoom In, ⌘+)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.setPanZoom(store.pan, Math.max(store.zoom / 1.2, 0.2), store.activeDocId)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            title="缩小画布 (Zoom Out, ⌘-)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.setPanZoom([0, 0], 1.0, store.activeDocId)}
            className="p-1 rounded hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors font-mono text-[10px] font-semibold"
            title="重置缩放至 100% (Reset Zoom 100%, ⌘0)"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
