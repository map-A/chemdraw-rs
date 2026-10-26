import React, { useState } from 'react';
import type { ElementSymbol, BondType, Atom, Bond } from '../../types/chem';
import type { DocumentManager } from '../../store/documentStore';

export interface CanvasContextMenuProps {
  visible: boolean;
  x: number;
  y: number;
  targetAtomId?: number | null;
  targetBondId?: number | null;
  docId: string;
  store: DocumentManager;
  onClose: () => void;
}

export const CanvasContextMenu: React.FC<CanvasContextMenuProps> = ({
  visible,
  x,
  y,
  targetAtomId,
  targetBondId,
  docId,
  store,
  onClose,
}) => {
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  if (!visible) return null;

  const mol = store.getMolecule(docId);
  const targetAtom = targetAtomId ? mol.atoms.find((a: Atom) => a.id === targetAtomId) : null;
  const targetBond = targetBondId ? mol.bonds.find((b: Bond) => b.id === targetBondId) : null;

  const handleUpdateAtom = (patch: Partial<Atom>) => {
    if (targetAtomId) {
      store.updateAtom(targetAtomId, patch, docId);
    }
    onClose();
  };

  const handleUpdateBond = (patch: Partial<Bond>) => {
    if (targetBondId) {
      store.updateBond(targetBondId, patch, docId);
    }
    onClose();
  };

  // Adjust menu position so it stays within viewport
  const adjustedX = Math.min(x, window.innerWidth - 240);
  const adjustedY = Math.min(y, window.innerHeight - 340);

  return (
    <div
      className="fixed z-50 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-lg shadow-2xl py-1 text-xs text-slate-700 min-w-[190px] select-none animate-fade-in"
      style={{ left: adjustedX, top: adjustedY }}
      onMouseLeave={() => setActiveSubmenu(null)}
    >
      {/* ================= ATOM TARGET ================= */}
      {targetAtomId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px] flex items-center justify-between">
            <span>Atom #{targetAtomId} ({targetAtom?.element || 'C'})</span>
            <span className="text-slate-400 font-mono text-[9px]">/ 属性</span>
          </div>

          <button
            className="w-full px-3 py-1.5 text-left hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between font-medium"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent('chemdraw-open-atom-properties', { detail: { atomId: targetAtomId } })
              );
              onClose();
            }}
          >
            <span>Atom Properties... (原子微观属性)</span>
            <span className="text-slate-400 text-[10px]">/</span>
          </button>

          <div className="border-t border-slate-100 my-0.5" />

          {/* Substituents Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('substituents')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Substituents (取代基位点)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'substituents' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ substituents: null, free_sites: null })}
                >
                  Unspecified (未指定)
                </button>
                <div className="border-t border-slate-100 my-0.5" />
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={`free_${n}`}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                    onClick={() => handleUpdateAtom({ substituents: 'FreeSites', free_sites: n })}
                  >
                    <span>Free Sites: {n}</span>
                    <span className="text-slate-400 font-mono text-[10px]">s{n}</span>
                  </button>
                ))}
                <div className="border-t border-slate-100 my-0.5" />
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={`upto_${n}`}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100"
                    onClick={() => handleUpdateAtom({ substituents: 'UpTo', free_sites: n })}
                  >
                    Up To: {n}
                  </button>
                ))}
                <div className="border-t border-slate-100 my-0.5" />
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={`exact_${n}`}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100"
                    onClick={() => handleUpdateAtom({ substituents: 'Exactly', free_sites: n })}
                  >
                    Exactly: {n}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Ring Bond Count Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('ring_bond')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Ring Bond Count (环键数量)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'ring_bond' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Any' })}
                >
                  Any (任意)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'NoRingBonds' })}
                >
                  No Ring Bonds (开链脂肪)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'AsDrawn' })}
                >
                  As Drawn (如所绘制)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'SimpleRing' })}
                >
                  Simple Ring (独立单环)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Fusion' })}
                >
                  Fusion (稠环接合点)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Spiro' })}
                >
                  Spiro or Higher (螺环点)
                </button>
              </div>
            )}
          </div>

          {/* Implicit Hydrogens Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('implicit_h')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Implicit Hydrogens (隐式氢)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'implicit_h' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[130px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ implicit_hydrogens: 'allowed' })}
                >
                  Allowed (允许填氢)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ implicit_hydrogens: 'not_allowed' })}
                >
                  Not Allowed (禁止隐式氢)
                </button>
              </div>
            )}
          </div>

          {/* Enhanced Stereochemistry Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('enhanced_stereo')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Enhanced Stereo (扩展手性)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'enhanced_stereo' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[160px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: null, stereo_group: null })}
                >
                  Clear All (清除手性标记)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'Absolute', stereo_group: null })}
                >
                  <span>Mark as Absolute</span>
                  <span className="font-mono text-slate-400 text-[10px]">(abs)</span>
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'OR', stereo_group: 1 })}
                >
                  <span>Create Or Group</span>
                  <span className="font-mono text-slate-400 text-[10px]">or1</span>
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'AND', stereo_group: 1 })}
                >
                  <span>Create And Group</span>
                  <span className="font-mono text-slate-400 text-[10px]">&1</span>
                </button>
              </div>
            )}
          </div>

          {/* Generic Query Label Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('generic_label')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Generic Query (通配符基团)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'generic_label' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[160px] z-50">
                {[
                  { sym: 'A', desc: 'Any non-hydrogen (非氢原子)' },
                  { sym: 'Q', desc: 'Any heteroatom (杂原子)' },
                  { sym: 'M', desc: 'Any metal (金属元素)' },
                  { sym: 'X', desc: 'Any halogen (卤素 F/Cl/Br/I)' },
                  { sym: 'Ar', desc: 'Aryl group (芳基)' },
                  { sym: 'Cy', desc: 'Cycloalkyl (环烷基)' },
                  { sym: 'Hal', desc: 'Halogen (卤素)' },
                  { sym: 'Het', desc: 'Heteroaryl (杂芳基)' },
                  { sym: 'Alk', desc: 'Alkyl (烷基)' },
                ].map(({ sym, desc }) => (
                  <button
                    key={sym}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                    onClick={() => handleUpdateAtom({ custom_label: sym })}
                  >
                    <span className="font-mono font-bold text-sky-700">{sym}</span>
                    <span className="text-slate-400 text-[10px]">{desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Change Element Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('change_elem')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Change Element (更改元素)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'change_elem' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl p-1.5 grid grid-cols-4 gap-1 min-w-[130px] z-50">
                {(['C', 'H', 'O', 'N', 'S', 'P', 'F', 'Cl', 'Br', 'I', 'B', 'Si'] as ElementSymbol[]).map((el) => (
                  <button
                    key={el}
                    className="py-1 px-1.5 font-mono font-bold hover:bg-sky-100 text-slate-800 rounded text-center text-xs"
                    onClick={() => handleUpdateAtom({ element: el, custom_label: undefined })}
                  >
                    {el}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 my-0.5" />
          <button
            className="w-full px-3 py-1 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => handleUpdateAtom({ charge: (targetAtom?.charge || 0) + 1 })}
          >
            <span>Add Positive Charge (+)</span>
            <span className="text-sky-600 font-bold">⊕</span>
          </button>
          <button
            className="w-full px-3 py-1 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => handleUpdateAtom({ charge: (targetAtom?.charge || 0) - 1 })}
          >
            <span>Add Negative Charge (−)</span>
            <span className="text-sky-600 font-bold">⊖</span>
          </button>
        </>
      )}

      {/* ================= BOND TARGET ================= */}
      {targetBondId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px] flex items-center justify-between">
            <span>Bond #{targetBondId} ({targetBond?.bond_type || 'Single'})</span>
          </div>

          <button
            className="w-full px-3 py-1.5 text-left hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between font-medium"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent('chemdraw-open-bond-properties', { detail: { bondId: targetBondId } })
              );
              onClose();
            }}
          >
            <span>Bond Properties... (化学键属性)</span>
          </button>

          <div className="border-t border-slate-100 my-0.5" />

          {/* Single Bond Variations Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('single_var')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Single Variations (单键变体)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'single_var' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                {[
                  { type: 'Single', label: 'Plain (标准实线单键)' },
                  { type: 'HashedLine', label: 'Dashed (虚线单键)' },
                  { type: 'Hash', label: 'Hashed Wedged (虚楔形键)' },
                  { type: 'Bold', label: 'Bold (加粗实线键)' },
                  { type: 'Wedge', label: 'Bold Wedged (实楔形键)' },
                  { type: 'HollowWedge', label: 'Hollow Wedged (空心楔形)' },
                  { type: 'Dative', label: 'Dative (配位键箭头)' },
                  { type: 'Wavy', label: 'Wavy (波浪键 / 未知构型)' },
                ].map(({ type, label }) => (
                  <button
                    key={type}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100"
                    onClick={() => handleUpdateBond({ bond_type: type as BondType })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Double Bond Variations Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('double_var')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Double Variations (双键变体)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'double_var' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Double' })}
                >
                  Plain Double (标准双键)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Aromatic' })}
                >
                  Aromatic (芳香共轭虚实双键)
                </button>
              </div>
            )}
          </div>

          {/* Multi-Bond Variations Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('multi_bond')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Multi-Bonds (多重键)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'multi_bond' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[140px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Triple' })}
                >
                  Triple (标准三键)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Quadruple' })}
                >
                  Quadruple (金属四重键)
                </button>
              </div>
            )}
          </div>

          {/* Topology Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('topology')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Topology (拓扑环境)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'topology' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[140px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Ring' })}
                >
                  In a Ring (必须在环内)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Chain' })}
                >
                  In a Chain (必须在开链)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Any' })}
                >
                  Ring or Chain (环或链均可)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: null })}
                >
                  Unspecified (未指定)
                </button>
              </div>
            )}
          </div>

          {/* Reaction Center Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('reaction_center')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>Reaction Center (反应中心)</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'reaction_center' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'Center' })}
                >
                  Center (属于反应中心)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'MakeOrBreak' })}
                >
                  Make/Break (断键或成键)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'Change' })}
                >
                  Change (键级改变)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'MakeAndChange' })}
                >
                  Make & Change (成键且变级)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'NotCenter' })}
                >
                  Not Center (非反应中心)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'NotModified' })}
                >
                  Not Modified (未修饰保持)
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: null })}
                >
                  Unspecified (未指定)
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ================= CANVAS EMPTY TARGET ================= */}
      {!targetAtomId && !targetBondId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px]">
            Canvas Actions (画卷结构操作)
          </div>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={async () => {
              const { executeWasmAction } = await import('../../plugin/wasmDispatcher');
              await executeWasmAction('struct.cleanup');
              onClose();
            }}
          >
            <span>Clean Up Structure (2D 美化)</span>
            <span className="text-slate-400 font-mono text-[10px]">⌘K</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={async () => {
              const { executeWasmAction } = await import('../../plugin/wasmDispatcher');
              await executeWasmAction('struct.check_structure');
              onClose();
            }}
          >
            <span>Check Structure (化学校验)</span>
            <span className="text-slate-400 font-mono text-[10px]">⇧⌘K</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('chemdraw-open-name-to-structure'));
              onClose();
            }}
          >
            <span>Name to Structure... (品名转结构)</span>
            <span className="text-slate-400 font-mono text-[10px]">⇧⌘N</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              store.selectAll(docId);
              onClose();
            }}
          >
            <span>Select All (全选)</span>
            <span className="text-slate-400 font-mono text-[10px]">⌘A</span>
          </button>
        </>
      )}

      {/* Common Delete Action */}
      {(targetAtomId || targetBondId) && (
        <>
          <div className="border-t border-slate-100 my-0.5" />
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-red-50 text-red-600 flex items-center justify-between"
            onClick={() => {
              if (targetAtomId) {
                store.setSelection([targetAtomId], [], [], [], [], [], docId);
                store.deleteSelected(docId);
              } else if (targetBondId) {
                store.setSelection([], [targetBondId], [], [], [], [], docId);
                store.deleteSelected(docId);
              }
              onClose();
            }}
          >
            <span>Delete (删除)</span>
            <span className="font-mono text-[10px]">Del</span>
          </button>
        </>
      )}
    </div>
  );
};
