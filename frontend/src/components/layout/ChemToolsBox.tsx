import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useMoleculeStore } from '../../store/moleculeStore';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import type { ChemTool, ElementSymbol } from '../../types/chem';
import { ChemIcon } from '../ui/ChemIcon';
import {
  GripVertical,
  GripHorizontal,
  Move,
  PanelTop,
  PanelBottom,
  PanelLeft,
  PanelRight,
  X,
} from 'lucide-react';

interface ToolItem {
  id: ChemTool;
  label: string;
}

interface MultiToolGroup {
  groupId: string;
  title: string;
  defaultTool: ChemTool;
  variants: ToolItem[];
}

const ARROW_GROUP: MultiToolGroup = {
  groupId: 'arrows_linear',
  title: 'Reaction Arrows (反应箭头)',
  defaultTool: 'arrow_reaction',
  variants: [
    { id: 'arrow_reaction', label: 'Reaction Arrow (正向反应箭头)' },
    { id: 'arrow_equilibrium', label: 'Equilibrium (平衡箭头 ⇄)' },
    { id: 'arrow_resonance', label: 'Resonance (共振双向箭头 ↔)' },
    { id: 'arrow_retrosynthetic', label: 'Retrosynthetic (逆合成箭头 ⇨)' },
    { id: 'arrow_dashed', label: 'Dashed Arrow (推测/虚线反应箭头 ⇢)' },
    { id: 'arrow_failed', label: 'No Reaction (不反应/失败箭头 ⤅)' },
  ],
};

const CURVED_ARROW_GROUP: MultiToolGroup = {
  groupId: 'arrows_curved',
  title: 'Curved Mechanism Arrows (电子转移弯箭头)',
  defaultTool: 'arrow_curved',
  variants: [
    { id: 'arrow_curved', label: 'Full Curved Arrow (两电子转移弯箭头 ↷)' },
    { id: 'arrow_curved_half', label: 'Radical Half-head Arrow (单电子鱼钩箭头 ⤻)' },
  ],
};

const SOLID_BOND_GROUP: MultiToolGroup = {
  groupId: 'bonds_solid',
  title: 'Solid Bonds (共价与重键)',
  defaultTool: 'bond_single',
  variants: [
    { id: 'bond_single', label: 'Single Bond (实线单键)' },
    { id: 'bond_double', label: 'Double Bond (双键)' },
    { id: 'bond_triple', label: 'Triple Bond (三键)' },
    { id: 'bond_quadruple', label: 'Quadruple Bond (四键)' },
    { id: 'bond_bold', label: 'Bold Bond (粗共价键)' },
    { id: 'bond_dative', label: 'Dative Bond (配位配体键 ➔)' },
  ],
};

const STEREO_BOND_GROUP: MultiToolGroup = {
  groupId: 'bonds_stereo',
  title: 'Stereobonds (立体与构型键)',
  defaultTool: 'bond_wedge',
  variants: [
    { id: 'bond_wedge', label: 'Wedged Up (实线楔形指向键 ▲)' },
    { id: 'bond_hash', label: 'Hashed Down (虚线楔形背向键 ▤)' },
    { id: 'bond_hashed_line', label: 'Hashed Line (虚线键 ╌)' },
    { id: 'bond_wavy', label: 'Wavy Bond (波浪键 / 未知构型 〰)' },
    { id: 'bond_hollow_wedge', label: 'Hollow Wedged (空心楔形键 ◿)' },
  ],
};

const BRACKET_GROUP: MultiToolGroup = {
  groupId: 'brackets',
  title: 'Brackets & Polymers (括号与聚合物标记)',
  defaultTool: 'bracket_polymer',
  variants: [
    { id: 'bracket_polymer', label: 'Polymer Bracket [ ]n (聚合物括号)' },
    { id: 'bracket_square', label: 'Square Bracket [ ] (方括号)' },
    { id: 'bracket_curve', label: 'Parenthesis ( ) (圆括号)' },
  ],
};

const CHARGE_GROUP: MultiToolGroup = {
  groupId: 'charges',
  title: 'Charges & Electron Symbols (电荷与电子基元)',
  defaultTool: 'charge_plus',
  variants: [
    { id: 'charge_plus', label: 'Positive Charge (+) (正电荷 ⊕)' },
    { id: 'charge_minus', label: 'Negative Charge (-) (负电荷 ⊖)' },
    { id: 'radical', label: 'Radical Dot (·) (自由基单电子 •)' },
    { id: 'lone_pair', label: 'Lone Pair (:) (孤对电子 ••)' },
    { id: 'delta_plus', label: 'Partial Positive Charge (δ+)' },
    { id: 'delta_minus', label: 'Partial Negative Charge (δ−)' },
  ],
};

const FIXED_TOOLS = [
  { id: 'lasso' as ChemTool, label: 'Lasso Select (套索框选)' },
  { id: 'marquee' as ChemTool, label: 'Marquee Select (矩形框选)' },
  { id: 'rotate_3d' as ChemTool, label: '3D Orbit (三维透视)' },
  { id: 'eraser' as ChemTool, label: 'Eraser (橡皮擦)' },
  { id: 'text' as ChemTool, label: 'Text / Atom (文字标注)' },
];

const RING_TOOLS: ToolItem[] = [
  { id: 'ring_benzene', label: 'Benzene 6-Ring (芳香苯环)' },
  { id: 'ring_cyclohexane', label: 'Cyclohexane 6-Ring (环己烷)' },
  { id: 'ring_cyclopentane', label: 'Cyclopentane 5-Ring (环戊烷)' },
  { id: 'ring_cyclopentadiene', label: 'Cyclopentadiene (环戊二烯)' },
  { id: 'ring_cyclobutane', label: 'Cyclobutane 4-Ring (环丁烷)' },
  { id: 'ring_cyclopropane', label: 'Cyclopropane 3-Ring (环丙烷)' },
  { id: 'ring_chair', label: 'Chair Conformation (椅式构象)' },
  { id: 'ring_cycloheptane', label: 'Cycloheptane 7-Ring (环庚烷)' },
  { id: 'ring_cyclooctane', label: 'Cyclooctane 8-Ring (环辛烷)' },
];

const ELEMENTS: ElementSymbol[] = ['C', 'H', 'O', 'N', 'S', 'P', 'F', 'Cl', 'Br', 'I'];

interface ChemToolsBoxProps {
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const ChemToolsBox: React.FC<ChemToolsBoxProps> = ({ onDragSnapChange }) => {
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();

  const [selectedVariants, setSelectedVariants] = useState<Record<string, ChemTool>>({
    arrows_linear: 'arrow_reaction',
    arrows_curved: 'arrow_curved',
    bonds_solid: 'bond_single',
    bonds_stereo: 'bond_wedge',
    brackets: 'bracket_polymer',
    charges: 'charge_plus',
  });

  const [openFlyout, setOpenFlyout] = useState<string | null>(null);
  const [flyoutCoords, setFlyoutCoords] = useState<{ top: number; left: number } | null>(null);
  const [isDockMenuOpen, setIsDockMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const dockMenuRef = useRef<HTMLDivElement>(null);
  const flyoutRef = useRef<HTMLDivElement>(null);

  const dragStartRef = useRef<{ mouseX: number; mouseY: number; boxX: number; boxY: number }>({
    mouseX: 0,
    mouseY: 0,
    boxX: 0,
    boxY: 0,
  });

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dockMenuRef.current && !dockMenuRef.current.contains(e.target as Node)) {
        setIsDockMenuOpen(false);
      }
      if (flyoutRef.current && !flyoutRef.current.contains(e.target as Node)) {
        setOpenFlyout(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

    const currentX = boxRect ? boxRect.left - rootRect.left : toolbox.chemToolsPos.x;
    const currentY = boxRect ? boxRect.top - rootRect.top : toolbox.chemToolsPos.y;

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

      newX = Math.max(8, Math.min(newX, rootRect.width - 100));
      newY = Math.max(8, Math.min(newY, rootRect.height - 100));

      toolbox.setChemToolsPos({ x: newX, y: newY });

      const distTop = e.clientY - rootRect.top;
      const distBottom = rootRect.bottom - e.clientY;
      const distLeft = e.clientX - rootRect.left;
      const distRight = rootRect.right - e.clientX;

      const SNAP_THRESHOLD = 75;

      if (distLeft < SNAP_THRESHOLD) {
        hoverEdge = 'left';
      } else if (distRight < SNAP_THRESHOLD) {
        hoverEdge = 'right';
      } else if (distTop < SNAP_THRESHOLD) {
        hoverEdge = 'top';
      } else if (distBottom < SNAP_THRESHOLD) {
        hoverEdge = 'bottom';
      } else {
        hoverEdge = null;
      }

      if (onDragSnapChange) onDragSnapChange(hoverEdge);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (hoverEdge) {
        toolbox.setChemToolsDock(hoverEdge);
      } else {
        toolbox.setChemToolsDock('floating');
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

  const toggleFlyout = (groupId: string, triggerEl: HTMLElement) => {
    if (openFlyout === groupId) {
      setOpenFlyout(null);
      setFlyoutCoords(null);
    } else {
      const rect = triggerEl.getBoundingClientRect();
      const popupHeight = 240;
      const top = Math.max(8, Math.min(rect.top, window.innerHeight - popupHeight - 16));
      const left = Math.min(rect.right + 4, window.innerWidth - 200);
      setFlyoutCoords({ top, left });
      setOpenFlyout(groupId);
    }
  };

  const handleSelectTool = (toolId: ChemTool, isDoubleClick = false) => {
    store.setActiveTool(toolId);
    setOpenFlyout(null);

    const mol = store.getMolecule();
    const shouldStamp = isDoubleClick || mol.atoms.length === 0;

    if (shouldStamp) {
      if (toolId.startsWith('ring_')) {
        let sides = 6;
        let aromatic = false;
        let radius = 42;
        if (toolId === 'ring_benzene') { sides = 6; aromatic = true; radius = 42; }
        else if (toolId === 'ring_cyclohexane') { sides = 6; radius = 42; }
        else if (toolId === 'ring_cyclopentane') { sides = 5; radius = 38; }
        else if (toolId === 'ring_cyclopentadiene') { sides = 5; radius = 38; }
        else if (toolId === 'ring_cyclobutane') { sides = 4; radius = 32; }
        else if (toolId === 'ring_cyclopropane') { sides = 3; radius = 28; }
        else if (toolId === 'ring_chair') { sides = 6; radius = 42; }
        else if (toolId === 'ring_cycloheptane') { sides = 7; radius = 45; }
        else if (toolId === 'ring_cyclooctane') { sides = 8; radius = 48; }

        store.addRing([400, 300], sides, aromatic, radius, toolId);
      } else if (toolId.startsWith('atom_')) {
        const elem = toolId.replace('atom_', '').toUpperCase() as ElementSymbol;
        store.addAtom(elem, [400, 300]);
      }
    }
  };

  const handleGroupVariantSelect = (groupId: string, toolId: ChemTool) => {
    setSelectedVariants(prev => ({ ...prev, [groupId]: toolId }));
    handleSelectTool(toolId);
  };

  const renderMultiToolButton = (group: MultiToolGroup) => {
    const activeToolId = selectedVariants[group.groupId] || group.defaultTool;
    const currentVariant = group.variants.find(v => v.id === activeToolId) || group.variants[0];
    const isGroupActive = store.activeTool === currentVariant.id || group.variants.some(v => v.id === store.activeTool);
    const isOpen = openFlyout === group.groupId;

    return (
      <div className="relative inline-flex flex-shrink-0" key={group.groupId}>
        <button
          className={`w-7 h-7 relative rounded flex items-center justify-center transition-all border ${
            isGroupActive
              ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
          }`}
          onClick={() => handleSelectTool(currentVariant.id)}
          onContextMenu={e => {
            e.preventDefault();
            toggleFlyout(group.groupId, e.currentTarget);
          }}
          title={`${currentVariant.label} (右键或角标展开更多)`}
        >
          <ChemIcon name={currentVariant.id} size={15} />
          <span
            className={`absolute bottom-0 right-0 w-2 h-2 cursor-pointer flex items-center justify-center text-[7px] leading-none select-none ${
              isGroupActive ? 'text-white/90' : 'text-slate-400'
            }`}
            onClick={e => {
              e.stopPropagation();
              const parentBtn = (e.currentTarget as HTMLElement).closest('button');
              toggleFlyout(group.groupId, parentBtn || (e.currentTarget as HTMLElement));
            }}
          >
            ▾
          </span>
        </button>

        {isOpen && flyoutCoords && createPortal(
          <div
            ref={flyoutRef}
            className="fixed z-[99999] bg-white border border-slate-300 rounded-lg shadow-2xl p-1.5 flex flex-col gap-1 min-w-[185px] ring-1 ring-black/5"
            style={{
              top: `${flyoutCoords.top}px`,
              left: `${flyoutCoords.left}px`,
            }}
          >
            <div className="text-[10px] font-bold text-slate-400 px-1 pb-1 border-b border-slate-100 flex items-center justify-between">
              <span>{group.title}</span>
              <span className="text-[9px] text-slate-400 font-normal">ESC关闭</span>
            </div>
            <div className="flex flex-col gap-0.5 max-h-60 overflow-y-auto">
              {group.variants.map(v => (
                <button
                  key={v.id}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded text-left text-xs transition-colors ${
                    store.activeTool === v.id
                      ? 'bg-sky-500 text-white font-semibold'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                  onClick={() => handleGroupVariantSelect(group.groupId, v.id)}
                >
                  <span className="w-5 flex justify-center flex-shrink-0">
                    <ChemIcon name={v.id} size={15} />
                  </span>
                  <span className="truncate">{v.label.split('(')[0]}</span>
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
      </div>
    );
  };

  const renderFixedToolButton = (tool: { id: ChemTool; label: string }) => {
    const isActive = store.activeTool === tool.id;
    return (
      <button
        key={tool.id}
        className={`w-7 h-7 flex-shrink-0 rounded flex items-center justify-center transition-all border ${
          isActive
            ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
            : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
        }`}
        onClick={() => handleSelectTool(tool.id)}
        onDoubleClick={() => handleSelectTool(tool.id, true)}
        title={tool.label}
      >
        <ChemIcon name={tool.id} size={15} />
      </button>
    );
  };

  if (!toolbox.chemToolsVisible) return null;

  const isVertical = toolbox.chemToolsDock === 'left' || toolbox.chemToolsDock === 'right' || toolbox.chemToolsDock === 'floating';

  // Position & layout styling
  const isFloating = isDragging || toolbox.chemToolsDock === 'floating';

  return (
    <div
      ref={boxRef}
      style={
        isFloating
          ? {
              left: `${toolbox.chemToolsPos.x}px`,
              top: `${toolbox.chemToolsPos.y}px`,
            }
          : undefined
      }
      className={`${
        isFloating
          ? 'absolute z-40 shadow-xl rounded-xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-1.5 max-h-[85vh] overflow-y-auto'
          : isVertical
          ? 'h-full w-[78px] bg-white flex flex-col p-1 overflow-y-auto select-none border-r border-slate-200/90'
          : 'w-full bg-white flex flex-row items-center p-1 overflow-x-auto select-none border-b border-slate-200/90'
      } text-xs text-slate-700 select-none ${isDragging ? 'ring-2 ring-sky-500 cursor-grabbing' : ''}`}
    >
      {/* 1. Header / Grip Bar */}
      <div
        className={`relative flex items-center justify-between rounded-lg bg-slate-100/90 border border-slate-200/60 p-0.5 mb-1.5 text-slate-400 hover:text-slate-700 transition-colors ${
          isVertical ? 'w-full' : 'shrink-0 mr-1.5'
        }`}
        ref={dockMenuRef}
      >
        <div
          onMouseDown={handleDragStart}
          onDoubleClick={() =>
            toolbox.setChemToolsDock(
              toolbox.chemToolsDock === 'floating' ? 'left' : 'floating'
            )
          }
          className="p-1 cursor-grab active:cursor-grabbing hover:bg-slate-200/60 rounded transition-colors flex items-center justify-center flex-1"
          title="按住拖拽手柄可吸附四周或自由浮动 (Drag to snap around)"
        >
          {isVertical ? (
            <GripHorizontal className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <GripVertical className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>

        <div className="flex items-center gap-0.5 shrink-0 relative">
          <button
            onClick={() => setIsDockMenuOpen(!isDockMenuOpen)}
            className="p-1 hover:bg-slate-200/60 rounded text-slate-500 hover:text-slate-900 transition-colors"
            title="选择吸附方位 (Dock position)"
          >
            <Move className="w-3 h-3" />
          </button>

          {isFloating && (
            <button
              onClick={() => toolbox.setChemToolsVisible(false)}
              className="p-1 hover:bg-slate-200/60 rounded text-slate-400 hover:text-slate-700 transition-colors"
              title="隐藏工具箱 (Hide)"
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
                Chem Tools 停靠
              </div>
              <button
                onClick={() => {
                  toolbox.setChemToolsDock('left');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.chemToolsDock === 'left' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
                左侧吸附 (Left)
              </button>
              <button
                onClick={() => {
                  toolbox.setChemToolsDock('right');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.chemToolsDock === 'right' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelRight className="w-3.5 h-3.5 text-slate-500" />
                右侧吸附 (Right)
              </button>
              <button
                onClick={() => {
                  toolbox.setChemToolsDock('top');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.chemToolsDock === 'top' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelTop className="w-3.5 h-3.5 text-slate-500" />
                顶部吸附 (Top)
              </button>
              <button
                onClick={() => {
                  toolbox.setChemToolsDock('bottom');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.chemToolsDock === 'bottom' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <PanelBottom className="w-3.5 h-3.5 text-slate-500" />
                底部吸附 (Bottom)
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                onClick={() => {
                  toolbox.setChemToolsDock('floating');
                  setIsDockMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-slate-100 text-left transition-colors ${
                  toolbox.chemToolsDock === 'floating' ? 'text-sky-600 font-semibold bg-sky-50' : ''
                }`}
              >
                <Move className="w-3.5 h-3.5 text-slate-500" />
                自由浮动 (Floating)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. Tool Buttons Grid / Flex Strip */}
      <div
        className={`${
          isVertical
            ? 'grid grid-cols-2 gap-1 w-full justify-items-center mb-2'
            : 'flex items-center gap-1 shrink-0'
        }`}
      >
        {FIXED_TOOLS.map(t => renderFixedToolButton(t))}

        {renderMultiToolButton(SOLID_BOND_GROUP)}
        {renderMultiToolButton(STEREO_BOND_GROUP)}

        {renderMultiToolButton(ARROW_GROUP)}
        {renderMultiToolButton(CURVED_ARROW_GROUP)}

        {renderMultiToolButton(BRACKET_GROUP)}
        {renderMultiToolButton(CHARGE_GROUP)}

        {RING_TOOLS.map(ring => renderFixedToolButton(ring))}
      </div>

      {isVertical ? (
        <div className="w-full h-px bg-slate-200 my-1.5" />
      ) : (
        <span className="w-px h-5 bg-slate-200 mx-1 shrink-0" />
      )}

      {/* 3. Elements Palette */}
      <div
        className={`${
          isVertical
            ? 'grid grid-cols-2 gap-1 w-full justify-items-center'
            : 'flex items-center gap-1 shrink-0'
        }`}
      >
        {ELEMENTS.map(elem => {
          const toolId = `atom_${elem.toLowerCase()}` as ChemTool;
          const isActive = store.activeTool === toolId;
          return (
            <button
              key={elem}
              className={`w-7 h-6 rounded flex items-center justify-center font-mono font-bold text-xs border transition-all ${
                isActive
                  ? 'bg-sky-600 text-white border-sky-700 shadow-inner'
                  : 'bg-slate-50 hover:bg-slate-200 text-slate-700 border-slate-200 shadow-2xs'
              }`}
              onClick={() => handleSelectTool(toolId)}
              onDoubleClick={() => handleSelectTool(toolId, true)}
              title={`Element ${elem}`}
            >
              {elem}
            </button>
          );
        })}

        {/* Dynamic badge for any element chosen from the full periodic table */}
        {store.activeTool.startsWith('atom_') &&
          !ELEMENTS.some(e => `atom_${e.toLowerCase()}` === store.activeTool) && (
            <button
              className="w-7 h-6 rounded flex items-center justify-center font-mono font-bold text-xs border transition-all bg-sky-600 text-white border-sky-700 shadow-inner"
              title={`当前选定元素: ${store.activeTool.replace('atom_', '').toUpperCase()}`}
            >
              {store.activeTool.replace('atom_', '').toUpperCase()}
            </button>
          )}

        {/* Full Periodic Table Modal Trigger */}
        <button
          className="w-7 h-6 rounded flex items-center justify-center font-mono font-bold text-[10px] border transition-all bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300 shadow-2xs"
          onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'))}
          title="完整元素周期表 (1-118号所有元素)..."
        >
          Pt.
        </button>
      </div>
    </div>
  );
};
