import React, { useState, useRef, useEffect } from 'react';
import { useMoleculeStore } from '../../store/moleculeStore';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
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
  GripVertical,
  GripHorizontal,
  PanelTop,
  PanelBottom,
  PanelLeft,
  PanelRight,
  Move,
  X,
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

export const QuickToolbar: React.FC<QuickToolbarProps> = ({ onDragSnapChange }) => {
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();

  const [isDragging, setIsDragging] = useState(false);
  const [isDockMenuOpen, setIsDockMenuOpen] = useState(false);
  const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
  const [isVerticalFontMenuOpen, setIsVerticalFontMenuOpen] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; boxX: number; boxY: number }>({
    mouseX: 0,
    mouseY: 0,
    boxX: 0,
    boxY: 0,
  });
  const colorMenuRef = useRef<HTMLDivElement>(null);
  const dockMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (colorMenuRef.current && !colorMenuRef.current.contains(e.target as Node)) {
        setIsColorMenuOpen(false);
      }
      if (dockMenuRef.current && !dockMenuRef.current.contains(e.target as Node)) {
        setIsDockMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  // Handle Dragging
  const handleDragStart = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();

    const rootElem = document.getElementById('workbench-root') || boxRef.current?.parentElement;
    const rootRect = rootElem?.getBoundingClientRect() || {
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
    const boxRect = boxRef.current?.getBoundingClientRect();

    const currentX = boxRect ? boxRect.left - rootRect.left : toolbox.quickToolbarPos.x;
    const currentY = boxRect ? boxRect.top - rootRect.top : toolbox.quickToolbarPos.y;

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      boxX: currentX,
      boxY: currentY,
    };

    setIsDragging(true);
    if (onDragSnapChange) onDragSnapChange(null);
  };

  useEffect(() => {
    if (!isDragging) return;

    let hoverEdge: DockPosition | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      const rootElem = document.getElementById('workbench-root') || boxRef.current?.parentElement;
      const rootRect = rootElem?.getBoundingClientRect() || {
        left: 0,
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        width: window.innerWidth,
        height: window.innerHeight,
      };

      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;

      let newX = dragStartRef.current.boxX + dx;
      let newY = dragStartRef.current.boxY + dy;

      newX = Math.max(8, Math.min(newX, rootRect.width - 150));
      newY = Math.max(8, Math.min(newY, rootRect.height - 60));

      toolbox.setQuickToolbarPos({ x: newX, y: newY });

      const distTop = e.clientY - rootRect.top;
      const distBottom = rootRect.bottom - e.clientY;
      const distLeft = e.clientX - rootRect.left;
      const distRight = rootRect.right - e.clientX;

      const SNAP_THRESHOLD = 75;

      if (distTop < SNAP_THRESHOLD) {
        hoverEdge = 'top';
      } else if (distBottom < SNAP_THRESHOLD) {
        hoverEdge = 'bottom';
      } else if (distLeft < SNAP_THRESHOLD) {
        hoverEdge = 'left';
      } else if (distRight < SNAP_THRESHOLD) {
        hoverEdge = 'right';
      } else {
        hoverEdge = null;
      }

      if (onDragSnapChange) onDragSnapChange(hoverEdge);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (hoverEdge) {
        toolbox.setQuickToolbarDock(hoverEdge);
      } else {
        toolbox.setQuickToolbarDock('floating');
      }
      if (onDragSnapChange) onDragSnapChange(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, toolbox, onDragSnapChange]);

  if (!toolbox.quickToolbarVisible) return null;

  const isVertical = toolbox.quickToolbarDock === 'left' || toolbox.quickToolbarDock === 'right';
  const isFloating = isDragging || toolbox.quickToolbarDock === 'floating';

  return (
    <div
      ref={boxRef}
      style={
        isFloating
          ? {
              left: `${toolbox.quickToolbarPos.x}px`,
              top: `${toolbox.quickToolbarPos.y}px`,
            }
          : undefined
      }
      className={`${
        isFloating
          ? 'absolute z-40 shadow-xl rounded-xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-1.5'
          : isVertical
          ? 'h-full w-auto bg-white flex flex-col p-1 overflow-y-auto select-none border-r border-slate-200/90'
          : 'w-full bg-white flex flex-row items-center p-1 overflow-x-auto select-none border-b border-slate-200/90'
      } text-xs text-slate-700 select-none ${isDragging ? 'ring-2 ring-sky-500 cursor-grabbing' : ''}`}
    >
      <div
        className={`flex items-center gap-1.5 ${
          isVertical ? 'flex-col items-center' : 'flex-row items-center flex-wrap'
        }`}
      >
        {/* 1. Drag Grip & Dock Switcher Menu */}
        <div
          className={`relative flex items-center justify-center rounded-lg bg-slate-100/90 border border-slate-200/60 p-0.5 text-slate-400 hover:text-slate-700 transition-colors ${
            isVertical ? 'w-full flex-col' : ''
          }`}
          ref={dockMenuRef}
        >
          {/* Drag Handle */}
          <div
            onMouseDown={handleDragStart}
            onDoubleClick={() =>
              toolbox.setQuickToolbarDock(
                toolbox.quickToolbarDock === 'floating' ? 'top' : 'floating'
              )
            }
            className="p-1 cursor-grab active:cursor-grabbing hover:bg-slate-200/60 rounded transition-colors flex items-center justify-center"
            title="按住拖拽手柄吸附四周，双击切换自由浮动 / 顶部 (Drag to snap around)"
          >
            {isVertical ? (
              <GripHorizontal className="w-3.5 h-3.5 text-slate-500" />
            ) : (
              <GripVertical className="w-3.5 h-3.5 text-slate-500" />
            )}
          </div>

          {/* Dock Position Switcher Button */}
          <button
            onClick={() => setIsDockMenuOpen(!isDockMenuOpen)}
            className="p-1 hover:bg-slate-200/60 rounded text-slate-500 hover:text-slate-900 transition-colors"
            title="吸附位置设置 (Dock Position)"
          >
            <Move className="w-3 h-3" />
          </button>

          {isFloating && (
            <button
              onClick={() => toolbox.setQuickToolbarVisible(false)}
              className="p-1 hover:bg-slate-200/60 rounded text-slate-400 hover:text-slate-700 transition-colors"
              title="隐藏工具栏"
            >
              <X className="w-3 h-3" />
            </button>
          )}

          {/* Position Picker Popup */}
          {isDockMenuOpen && (
            <div
              className={`absolute z-50 bg-white border border-slate-200 rounded-lg shadow-xl p-1.5 w-36 text-xs text-slate-700 font-medium animate-in fade-in zoom-in-95 duration-100 ${
                isVertical ? 'left-full top-0 ml-1.5' : 'top-full left-0 mt-1'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1 py-0.5 mb-1">
                快捷栏停靠
              </div>
              <button
                onClick={() => {
                  toolbox.setQuickToolbarDock('top');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.quickToolbarDock === 'top' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelTop className="w-3.5 h-3.5 text-slate-500" />
                顶部吸附 (Top)
              </button>
              <button
                onClick={() => {
                  toolbox.setQuickToolbarDock('bottom');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.quickToolbarDock === 'bottom' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelBottom className="w-3.5 h-3.5 text-slate-500" />
                底部吸附 (Bottom)
              </button>
              <button
                onClick={() => {
                  toolbox.setQuickToolbarDock('left');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.quickToolbarDock === 'left' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
                左侧吸附 (Left)
              </button>
              <button
                onClick={() => {
                  toolbox.setQuickToolbarDock('right');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.quickToolbarDock === 'right' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelRight className="w-3.5 h-3.5 text-slate-500" />
                右侧吸附 (Right)
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                onClick={() => {
                  toolbox.setQuickToolbarDock('floating');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.quickToolbarDock === 'floating' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <Move className="w-3.5 h-3.5 text-slate-500" />
                自由浮动 (Floating)
              </button>
            </div>
          )}
        </div>

        {/* 2. History Controls Block */}
        <div
          className={`flex items-center gap-0.5 bg-white border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            className="p-1.5 rounded hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-35 disabled:hover:bg-transparent"
            title="Undo (撤销, ⌘Z)"
            disabled={!store.getCanUndo()}
            onClick={() => store.undo()}
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            className="p-1.5 rounded hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-35 disabled:hover:bg-transparent"
            title="Redo (重做, ⇧⌘Z)"
            disabled={!store.getCanRedo()}
            onClick={() => store.redo()}
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3. Font Quick Settings Block */}
        {!isVertical ? (
          <div className="flex items-center gap-1 bg-white border border-slate-200/80 rounded-lg px-1.5 py-0.5 shadow-2xs shrink-0">
            <select
              value={store.currentFont.family}
              onChange={e => store.setCurrentFont({ family: e.target.value })}
              className="bg-transparent border-none text-[11px] font-medium text-slate-800 focus:outline-none cursor-pointer w-22 shrink-0"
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
              className="bg-transparent border-none text-[11px] font-semibold text-slate-800 focus:outline-none cursor-pointer w-14 shrink-0"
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
                  : 'text-slate-700 hover:bg-slate-100'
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
                  : 'text-slate-700 hover:bg-slate-100'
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
                  : 'text-slate-700 hover:bg-slate-100'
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
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
              title="Superscript (离子电荷上标 X²)"
            >
              X²
            </button>

            <button
              onClick={() => store.setFontManagerOpen(true)}
              className="p-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Open Font Manager (打开字体管理器)..."
            >
              <Type className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="relative flex flex-col items-center bg-white border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 w-full">
            <button
              onClick={() => setIsVerticalFontMenuOpen(!isVerticalFontMenuOpen)}
              className="p-1.5 rounded hover:bg-slate-100 text-slate-700 transition-colors relative"
              title="字体设置 (Font Settings)"
            >
              <Type className="w-3.5 h-3.5" />
              <span className="absolute bottom-0 right-0 text-[8px] font-bold text-sky-600">
                {store.currentFont.size}
              </span>
            </button>

            {isVerticalFontMenuOpen && (
              <div
                className={`absolute z-50 bg-white border border-slate-200 rounded-lg shadow-xl p-2.5 w-48 text-xs text-slate-700 font-medium animate-in fade-in zoom-in-95 duration-100 ${
                  toolbox.quickToolbarDock === 'left' ? 'left-full top-0 ml-1.5' : 'right-full top-0 mr-1.5'
                }`}
              >
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Typography (字体快捷)
                </div>
                <div className="space-y-2">
                  <select
                    value={store.currentFont.family}
                    onChange={e => store.setCurrentFont({ family: e.target.value })}
                    className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                  >
                    {QUICK_FONTS.map(f => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-1">
                    <select
                      value={store.currentFont.size}
                      onChange={e => store.setCurrentFont({ size: Number(e.target.value) })}
                      className="flex-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                    >
                      {FONT_SIZES.map(s => (
                        <option key={s} value={s}>
                          {s} pt
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
                      className={`px-2 py-1 rounded text-xs font-bold ${
                        store.currentFont.bold ? 'bg-sky-600 text-white' : 'bg-slate-100'
                      }`}
                    >
                      B
                    </button>
                    <button
                      onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
                      className={`px-2 py-1 rounded text-xs italic font-serif ${
                        store.currentFont.italic ? 'bg-sky-600 text-white' : 'bg-slate-100'
                      }`}
                    >
                      I
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        setIsVerticalFontMenuOpen(false);
                        store.setFontManagerOpen(true);
                      }}
                      className="text-[11px] text-sky-600 hover:text-sky-700 font-semibold"
                    >
                      全功能字体管理器...
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. Color Quick Settings Block */}
        <div
          className={`relative flex items-center gap-1 bg-white border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : 'px-1.5'
          }`}
          ref={colorMenuRef}
        >
          <button
            onClick={() => setIsColorMenuOpen(!isColorMenuOpen)}
            className="flex items-center gap-1 p-1 hover:bg-slate-100 rounded text-xs font-medium transition-all"
            title="Active Drawing Color (当前绘图颜色)"
          >
            <span
              className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-2xs shrink-0"
              style={{ backgroundColor: store.currentColor }}
            />
            {!isVertical && <ChevronDown className="w-3 h-3 text-slate-400" />}
          </button>

          {isColorMenuOpen && (
            <div
              className={`absolute z-50 bg-white border border-slate-200 rounded-lg shadow-xl p-2.5 w-48 animate-in fade-in zoom-in-95 duration-100 ${
                isVertical
                  ? toolbox.quickToolbarDock === 'left'
                    ? 'left-full top-0 ml-1.5'
                    : 'right-full top-0 mr-1.5'
                  : 'top-full left-0 mt-1'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Quick Palette
              </div>
              <div className="grid grid-cols-4 gap-1.5 mb-2.5">
                {QUICK_COLORS.map(c => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      store.setCurrentColor(c.hex);
                      setIsColorMenuOpen(false);
                    }}
                    className="w-8 h-8 rounded-md border border-slate-200 hover:scale-105 transition-all flex items-center justify-center shadow-2xs"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {store.currentColor.toLowerCase() === c.hex.toLowerCase() && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer font-medium hover:text-slate-900">
                  <input
                    type="color"
                    value={store.currentColor}
                    onChange={e => store.setCurrentColor(e.target.value)}
                    className="w-5 h-5 p-0 border border-slate-200 rounded cursor-pointer bg-white"
                  />
                  <span>Custom</span>
                </label>

                <button
                  onClick={() => {
                    setIsColorMenuOpen(false);
                    store.setColorManagerOpen(true);
                  }}
                  className="text-[11px] text-sky-600 hover:text-sky-700 font-semibold"
                >
                  More...
                </button>
              </div>
            </div>
          )}

          {!isVertical && (
            <button
              onClick={() => store.setColorManagerOpen(true)}
              className="p-1 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Open Color Manager (打开颜色管理器)..."
            >
              <Palette className="w-3.5 h-3.5 text-slate-700" />
            </button>
          )}
        </div>

        {/* 5. CAD Structure Operations Block */}
        <div
          className={`flex items-center gap-0.5 bg-white border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : ''
          }`}
        >
          <button
            onClick={() => store.cleanUp()}
            className={`p-1.5 hover:bg-sky-50 text-slate-700 hover:text-sky-700 rounded flex items-center gap-1 font-semibold transition-colors text-[11px] ${
              isVertical ? 'w-full justify-center' : 'px-1.5'
            }`}
            title="Clean Up Structure (2D Force-Directed Layout, ⌘K)"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            {!isVertical && <span>Clean Up</span>}
          </button>

          {!isVertical ? (
            <span className="w-px h-3.5 bg-slate-200 shrink-0" />
          ) : (
            <span className="h-px w-3.5 bg-slate-200 shrink-0 my-0.5" />
          )}

          <button
            onClick={() => store.alignSelected('left')}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Align Left (左对齐)"
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.alignSelected('center_x')}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Center X (水平居中)"
          >
            <AlignCenter className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.alignSelected('right')}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Align Right (右对齐)"
          >
            <AlignRight className="w-3.5 h-3.5" />
          </button>

          {!isVertical ? (
            <span className="w-px h-3.5 bg-slate-200 shrink-0" />
          ) : (
            <span className="h-px w-3.5 bg-slate-200 shrink-0 my-0.5" />
          )}

          <button
            onClick={() => store.flipSelected(true)}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Flip Horizontal (水平翻转)"
          >
            <FlipHorizontal className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.flipSelected(false)}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Flip Vertical (垂直翻转)"
          >
            <FlipVertical className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.rotateSelected(Math.PI / 2)}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Rotate CW 90° (顺时针旋转 90°)"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 6. View & Zoom Controls Block */}
        <div
          className={`flex items-center gap-0.5 bg-white border border-slate-200/80 rounded-lg p-0.5 shadow-2xs shrink-0 ${
            isVertical ? 'flex-col w-full' : 'ml-auto'
          }`}
        >
          <button
            onClick={() => (store.zoom = Math.max(0.2, store.zoom / 1.25))}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Zoom Out (缩小)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="text-[10px] font-mono font-semibold text-slate-600 px-1 min-w-[34px] text-center">
            {Math.round(store.zoom * 100)}%
          </span>

          <button
            onClick={() => (store.zoom = Math.min(5.0, store.zoom * 1.25))}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Zoom In (放大)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              store.zoom = 1.0;
              store.pan = [0, 0];
            }}
            className="p-1.5 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            title="Fit 100% (适应窗口)"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
