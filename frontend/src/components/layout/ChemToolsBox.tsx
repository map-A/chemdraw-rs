import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useMoleculeStore } from '../../store/moleculeStore';
import { useToolboxStore, type DockPosition } from '../../store/toolboxStore';
import type { ChemTool, ElementSymbol } from '../../types/chem';
import { ChemIcon } from '../ui/ChemIcon';
import { DockableToolbarFrame } from '../toolbars/DockableToolbarFrame';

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
  { id: 'ring_chair', label: 'Chair Conformation (椅式环己烷)' },
  { id: 'ring_cycloheptane', label: 'Cycloheptane 7-Ring (环庚烷)' },
  { id: 'ring_cyclooctane', label: 'Cyclooctane 8-Ring (环辛烷)' },
];

const ELEMENTS: ElementSymbol[] = ['C', 'H', 'O', 'N', 'S', 'P', 'F', 'Cl', 'Br', 'I'];

interface ChemToolsBoxProps {
  onDragSnapChange?: (edge: DockPosition | null) => void;
}

export const ChemToolsBox: React.FC<ChemToolsBoxProps> = () => {
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();

  const toolbarConfig = toolbox.getToolbar('main');
  const dock = toolbarConfig?.dock || 'floating';
  const isVertical = dock === 'left' || dock === 'right' || dock === 'floating';

  const [openFlyout, setOpenFlyout] = useState<string | null>(null);
  const [flyoutCoords, setFlyoutCoords] = useState<{ top: number; left: number } | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, ChemTool>>({
    arrows_linear: 'arrow_reaction',
    arrows_curved: 'arrow_curved',
    bonds_solid: 'bond_single',
    bonds_stereo: 'bond_wedge',
    brackets: 'bracket_polymer',
    charges: 'charge_plus',
  });

  const flyoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (flyoutRef.current && !flyoutRef.current.contains(e.target as Node)) {
        setOpenFlyout(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

  const handleSelectTool = async (toolId: ChemTool, isDoubleClick = false) => {
    store.setActiveTool(toolId);
    setOpenFlyout(null);

    if (isDoubleClick) {
      const targetDocId = store.activeDocId;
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

        await store.addRing([400, 300], sides, aromatic, radius, toolId, targetDocId);
      } else if (toolId.startsWith('atom_')) {
        const handled = await store.applyToolActionWithBackend(toolId, [400, 300], undefined, undefined, undefined, targetDocId);
        if (!handled) {
          const elem = toolId.replace('atom_', '').toUpperCase() as ElementSymbol;
          store.addAtom(elem, [400, 300], targetDocId);
        }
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
          className={`w-[27px] h-[27px] relative rounded flex items-center justify-center transition-all border ${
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
            style={{
              position: 'fixed',
              top: `${flyoutCoords.top}px`,
              left: `${flyoutCoords.left}px`,
            }}
            className="z-50 bg-white border border-slate-200/90 rounded-xl shadow-xl p-2 min-w-48 text-xs select-none animate-in fade-in zoom-in-95 duration-100 backdrop-blur-md"
          >
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 mb-1 border-b border-slate-100">
              {group.title}
            </div>
            <div className="flex flex-col gap-1">
              {group.variants.map(v => (
                <button
                  key={v.id}
                  onClick={() => handleGroupVariantSelect(group.groupId, v.id)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors ${
                    activeToolId === v.id
                      ? 'bg-sky-500 text-white font-medium shadow-xs'
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <ChemIcon name={v.id} size={15} />
                  <span className="truncate">{v.label}</span>
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
      </div>
    );
  };

  const renderFixedToolButton = (t: ToolItem) => {
    const isActive = store.activeTool === t.id;
    return (
      <button
        key={t.id}
        onClick={() => handleSelectTool(t.id)}
        onDoubleClick={() => handleSelectTool(t.id, true)}
        title={`${t.label} (双击画布快速放置)`}
        className={`w-[27px] h-[27px] rounded flex items-center justify-center transition-all border shrink-0 ${
          isActive
            ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
            : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
        }`}
      >
        <ChemIcon name={t.id} size={15} />
      </button>
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="main"
      title="ChemDraw 工具"
      minWidth={68}
      contentClassName="p-0.5"
    >
      <div className={`flex ${isVertical ? 'flex-col items-center gap-1 w-full h-fit' : 'flex-row items-center gap-1 h-fit'}`}>
        {/* 1. Tool Buttons Grid / Flex Strip */}
        <div
          className={`${
            isVertical
              ? 'grid grid-cols-[repeat(auto-fill,minmax(27px,1fr))] gap-0.5 w-full justify-items-center h-fit self-start'
              : 'flex flex-wrap items-center gap-0.5 shrink-0 h-fit'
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
          <div className="w-full h-px bg-slate-200 my-0.5 shrink-0" />
        ) : (
          <span className="w-px h-5 bg-slate-200 mx-0.5 shrink-0" />
        )}

        {/* 2. Elements Palette */}
        <div
          className={`${
            isVertical
              ? 'grid grid-cols-[repeat(auto-fill,minmax(27px,1fr))] gap-0.5 w-full justify-items-center h-fit self-start'
              : 'flex flex-wrap items-center gap-0.5 shrink-0 h-fit'
          }`}
        >
          {ELEMENTS.map(elem => {
            const toolId = `atom_${elem.toLowerCase()}` as ChemTool;
            const isActive = store.activeTool === toolId;
            return (
              <button
                key={elem}
                onClick={() => handleSelectTool(toolId)}
                onDoubleClick={() => handleSelectTool(toolId, true)}
                title={`元素: ${elem} (双击画布添加原子)`}
                className={`w-[27px] h-[27px] rounded font-mono font-bold text-xs flex items-center justify-center transition-all border shrink-0 ${
                  isActive
                    ? 'bg-sky-500 text-white border-sky-600 shadow-inner'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 shadow-2xs'
                }`}
              >
                {elem}
              </button>
            );
          })}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
