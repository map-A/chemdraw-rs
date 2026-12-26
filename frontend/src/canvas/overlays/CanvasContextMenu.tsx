import React, { useState } from 'react';
import { t } from '../../i18n';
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
            <span>{t('context.atom_header', 'Atom #{id} ({element})', { id: targetAtomId, element: targetAtom?.element || 'C' })}</span>
          </div>

          <button
            className="w-full px-3 py-1.5 text-left hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between font-medium"
            onClick={async () => {
              store.setSelection([targetAtomId], [], [], [], [], [], docId);
              const { focusInspectorSection } = await import(
                '../../components/inspector/inspectorEvents'
              );
              focusInspectorSection('structure_props');
              onClose();
            }}
          >
            <span>{t('context.atom_properties', 'Atom Properties...')}</span>
            <span className="text-slate-400 text-[10px]">/</span>
          </button>

          <div className="border-t border-slate-100 my-0.5" />

          {/* Substituents Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('substituents')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>{t('context.substituents', 'Substituents')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'substituents' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ substituents: null, free_sites: null })}
                >
                  {t('context.unspecified', 'Unspecified')}
                </button>
                <div className="border-t border-slate-100 my-0.5" />
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={`free_${n}`}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                    onClick={() => handleUpdateAtom({ substituents: 'FreeSites', free_sites: n })}
                  >
                    <span>{t('context.free_sites', 'Free Sites: {n}', { n })}</span>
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
                    {t('context.up_to', 'Up To: {n}', { n })}
                  </button>
                ))}
                <div className="border-t border-slate-100 my-0.5" />
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={`exact_${n}`}
                    className="w-full px-3 py-1 text-left hover:bg-slate-100"
                    onClick={() => handleUpdateAtom({ substituents: 'Exactly', free_sites: n })}
                  >
                    {t('context.exactly', 'Exactly: {n}', { n })}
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
              <span>{t('context.ring_bond_count', 'Ring Bond Count')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'ring_bond' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Any' })}
                >
                  {t('context.any', 'Any')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'NoRingBonds' })}
                >
                  {t('context.no_ring_bonds', 'No Ring Bonds')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'AsDrawn' })}
                >
                  {t('context.as_drawn', 'As Drawn')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'SimpleRing' })}
                >
                  {t('context.simple_ring', 'Simple Ring')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Fusion' })}
                >
                  {t('context.fusion', 'Fusion')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ ring_bond_count: 'Spiro' })}
                >
                  {t('context.spiro', 'Spiro or Higher')}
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
              <span>{t('context.implicit_hydrogens', 'Implicit Hydrogens')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'implicit_h' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[130px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ implicit_hydrogens: 'allowed' })}
                >
                  {t('context.allowed', 'Allowed')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ implicit_hydrogens: 'not_allowed' })}
                >
                  {t('context.not_allowed', 'Not Allowed')}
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
              <span>{t('context.enhanced_stereo', 'Enhanced Stereo')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'enhanced_stereo' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[160px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: null, stereo_group: null })}
                >
                  {t('context.clear_stereo', 'Clear All')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'Absolute', stereo_group: null })}
                >
                  <span>{t('context.mark_absolute', 'Mark as Absolute')}</span>
                  <span className="font-mono text-slate-400 text-[10px]">(abs)</span>
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'OR', stereo_group: 1 })}
                >
                  <span>{t('context.create_or_group', 'Create Or Group')}</span>
                  <span className="font-mono text-slate-400 text-[10px]">or1</span>
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100 flex justify-between"
                  onClick={() => handleUpdateAtom({ enhanced_stereo: 'AND', stereo_group: 1 })}
                >
                  <span>{t('context.create_and_group', 'Create And Group')}</span>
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
              <span>{t('context.generic_query', 'Generic Query')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'generic_label' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[160px] z-50">
                {[
                  { sym: 'A', desc: 'Any non-hydrogen' },
                  { sym: 'Q', desc: 'Any heteroatom' },
                  { sym: 'M', desc: 'Any metal' },
                  { sym: 'X', desc: 'Any halogen' },
                  { sym: 'Ar', desc: 'Aryl group' },
                  { sym: 'Cy', desc: 'Cycloalkyl' },
                  { sym: 'Hal', desc: 'Halogen' },
                  { sym: 'Het', desc: 'Heteroaryl' },
                  { sym: 'Alk', desc: 'Alkyl' },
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
              <span>{t('context.change_element', 'Change Element')}</span>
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
            <span>{t('context.add_pos_charge', 'Add Positive Charge (+)')}</span>
            <span className="text-sky-600 font-bold">⊕</span>
          </button>
          <button
            className="w-full px-3 py-1 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => handleUpdateAtom({ charge: (targetAtom?.charge || 0) - 1 })}
          >
            <span>{t('context.add_neg_charge', 'Add Negative Charge (−)')}</span>
            <span className="text-sky-600 font-bold">⊖</span>
          </button>
        </>
      )}

      {/* ================= BOND TARGET ================= */}
      {targetBondId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px] flex items-center justify-between">
            <span>{t('context.bond_header', 'Bond #{id} ({type})', { id: targetBondId, type: targetBond?.bond_type || 'Single' })}</span>
          </div>

          <button
            className="w-full px-3 py-1.5 text-left hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between font-medium"
            onClick={async () => {
              store.setSelection([], [targetBondId], [], [], [], [], docId);
              const { focusInspectorSection } = await import(
                '../../components/inspector/inspectorEvents'
              );
              focusInspectorSection('structure_props');
              onClose();
            }}
          >
            <span>{t('context.bond_properties', 'Bond Properties...')}</span>
          </button>

          <div className="border-t border-slate-100 my-0.5" />

          {/* Single Bond Variations Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveSubmenu('single_var')}
          >
            <div className="px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 flex items-center justify-between cursor-pointer">
              <span>{t('context.single_variations', 'Single Variations')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'single_var' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                {[
                  { type: 'Single', label: 'Plain' },
                  { type: 'HashedLine', label: 'Dashed' },
                  { type: 'Hash', label: 'Hashed Wedged' },
                  { type: 'Bold', label: 'Bold' },
                  { type: 'Wedge', label: 'Bold Wedged' },
                  { type: 'HollowWedge', label: 'Hollow Wedged' },
                  { type: 'Dative', label: 'Dative' },
                  { type: 'Wavy', label: 'Wavy' },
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
              <span>{t('context.double_variations', 'Double Variations')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'double_var' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Double' })}
                >
                  Plain Double
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Aromatic' })}
                >
                  Aromatic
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
              <span>{t('context.multi_bonds', 'Multi-Bonds')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'multi_bond' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[140px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Triple' })}
                >
                  Triple
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ bond_type: 'Quadruple' })}
                >
                  Quadruple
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
              <span>{t('context.topology', 'Topology')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'topology' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[140px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Ring' })}
                >
                  {t('context.in_ring', 'In a Ring')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Chain' })}
                >
                  {t('context.in_chain', 'In a Chain')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: 'Any' })}
                >
                  {t('context.ring_or_chain', 'Ring or Chain')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ topology: null })}
                >
                  {t('context.unspecified', 'Unspecified')}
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
              <span>{t('context.reaction_center', 'Reaction Center')}</span>
              <span className="text-slate-400 text-[10px]">▶</span>
            </div>
            {activeSubmenu === 'reaction_center' && (
              <div className="absolute left-full top-0 ml-0.5 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[150px] z-50">
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'Center' })}
                >
                  {t('context.center', 'Center')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'MakeOrBreak' })}
                >
                  {t('context.make_or_break', 'Make/Break')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'Change' })}
                >
                  {t('context.change', 'Change')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'MakeAndChange' })}
                >
                  {t('context.make_and_change', 'Make & Change')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'NotCenter' })}
                >
                  {t('context.not_center', 'Not Center')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: 'NotModified' })}
                >
                  {t('context.not_modified', 'Not Modified')}
                </button>
                <button
                  className="w-full px-3 py-1 text-left hover:bg-slate-100"
                  onClick={() => handleUpdateBond({ reaction_center: null })}
                >
                  {t('context.unspecified', 'Unspecified')}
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
            {t('context.canvas_actions', 'Canvas Actions')}
          </div>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={async () => {
              const { executeWasmAction } = await import('../../plugin/wasmDispatcher');
              await executeWasmAction('struct.cleanup');
              onClose();
            }}
          >
            <span>{t('context.cleanup', 'Clean Up Structure')}</span>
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
            <span>{t('context.check_structure', 'Check Structure')}</span>
            <span className="text-slate-400 font-mono text-[10px]">⇧⌘K</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={async () => {
              const { focusInspectorSection } = await import(
                '../../components/inspector/inspectorEvents'
              );
              focusInspectorSection('naming');
              onClose();
            }}
          >
            <span>{t('context.name_to_structure', 'Name to Structure...')}</span>
            <span className="text-slate-400 font-mono text-[10px]">⇧⌘N</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              store.selectAll(docId);
              onClose();
            }}
          >
            <span>{t('context.select_all', 'Select All')}</span>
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
            <span>{t('context.delete', 'Delete')}</span>
            <span className="font-mono text-[10px]">Del</span>
          </button>
        </>
      )}
    </div>
  );
};
