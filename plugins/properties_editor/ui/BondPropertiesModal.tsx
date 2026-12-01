import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { Bond, BondType } from '@/types/chem';
import { useTranslation } from '@/i18n';

type TopologyChoice = 'Ring' | 'Chain' | 'Any' | 'Unspecified';
type ReactionCenterChoice = NonNullable<Bond['reaction_center']>;
type BondPositionChoice = 'auto' | 'left' | 'center' | 'right';

export const BondPropertiesModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [targetBondId, setTargetBondId] = useState<number | null>(null);

  const [bondType, setBondType] = useState<BondType>('Single');
  const [topology, setTopology] = useState<TopologyChoice>('Unspecified');
  const [reactionCenter, setReactionCenter] = useState<ReactionCenterChoice>('Unspecified');
  const [position, setPosition] = useState<BondPositionChoice>('auto');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ bondId?: number }>;
      let bondId = customEvent.detail?.bondId;
      if (!bondId) {
        const selectedIds = Array.from(documentStore.selectedBondIds);
        if (selectedIds.length > 0) {
          bondId = selectedIds[0];
        }
      }

      if (!bondId) {
        const mol = documentStore.molecule;
        if (mol.bonds && mol.bonds.length > 0) {
          bondId = mol.bonds[0].id;
        }
      }

      if (bondId) {
        const bond = documentStore.molecule.bonds.find((b: Bond) => b.id === bondId);
        if (bond) {
          setTargetBondId(bond.id);
          setBondType(bond.bond_type || 'Single');
          setTopology(bond.topology || 'Unspecified');
          setReactionCenter(bond.reaction_center || 'Unspecified');
          setPosition(bond.position || 'auto');
        }
      }
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-bond-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-bond-properties', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (targetBondId !== null) {
      documentStore.updateBond(targetBondId, {
        bond_type: bondType,
        topology: topology !== 'Unspecified' ? topology : null,
        reaction_center: reactionCenter !== 'Unspecified' ? reactionCenter : null,
        position,
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[440px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">
              {t('plugin.bond_props.title', 'Bond Properties')}
            </span>
            {targetBondId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetBondId}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            title={t('action.close', 'Close')}
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bond_props.bond_type', 'Bond Type / Variation')}
            </label>
            <select
              value={bondType}
              onChange={(e) => setBondType(e.target.value as BondType)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <optgroup label={t('plugin.bond_props.grp_single', 'Single Variations')}>
                <option value="Single">{t('plugin.bond_props.bt_single', 'Plain Single')}</option>
                <option value="HashedLine">{t('plugin.bond_props.bt_hashed_line', 'Dashed / Hashed')}</option>
                <option value="Hash">{t('plugin.bond_props.bt_hash', 'Hashed Wedged')}</option>
                <option value="Bold">{t('plugin.bond_props.bt_bold', 'Bold')}</option>
                <option value="Wedge">{t('plugin.bond_props.bt_wedge', 'Bold Wedged')}</option>
                <option value="HollowWedge">{t('plugin.bond_props.bt_hollow_wedge', 'Hollow Wedged')}</option>
                <option value="Dative">{t('plugin.bond_props.bt_dative', 'Dative')}</option>
                <option value="Wavy">{t('plugin.bond_props.bt_wavy', 'Wavy (Unknown Stereo)')}</option>
              </optgroup>
              <optgroup label={t('plugin.bond_props.grp_double', 'Double Variations')}>
                <option value="Double">{t('plugin.bond_props.bt_double', 'Plain Double')}</option>
                <option value="Aromatic">{t('plugin.bond_props.bt_aromatic', 'Aromatic')}</option>
              </optgroup>
              <optgroup label={t('plugin.bond_props.grp_multi', 'Multi-Bond Variations')}>
                <option value="Triple">{t('plugin.bond_props.bt_triple', 'Triple')}</option>
                <option value="Quadruple">{t('plugin.bond_props.bt_quadruple', 'Quadruple')}</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bond_props.topology', 'Topology Constraint')}
            </label>
            <select
              value={topology}
              onChange={(e) => setTopology(e.target.value as TopologyChoice)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
              <option value="Ring">{t('plugin.bond_props.topo_ring', 'In a Ring')}</option>
              <option value="Chain">{t('plugin.bond_props.topo_chain', 'In a Chain')}</option>
              <option value="Any">{t('plugin.bond_props.topo_any', 'In Ring or Chain')}</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bond_props.rxn_center', 'Reaction Center')}
            </label>
            <select
              value={reactionCenter}
              onChange={(e) => setReactionCenter(e.target.value as ReactionCenterChoice)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
              <option value="Center">{t('plugin.bond_props.rc_center', 'Center')}</option>
              <option value="MakeOrBreak">{t('plugin.bond_props.rc_make_break', 'Make / Break')}</option>
              <option value="Change">{t('plugin.bond_props.rc_change', 'Change')}</option>
              <option value="MakeAndChange">{t('plugin.bond_props.rc_make_change', 'Make & Change')}</option>
              <option value="NotCenter">{t('plugin.bond_props.rc_not_center', 'Not Center')}</option>
              <option value="NotModified">{t('plugin.bond_props.rc_not_modified', 'Not Modified')}</option>
              <option value="Unmapped">{t('plugin.bond_props.rc_unmapped', 'Unmapped')}</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bond_props.position', 'Double Bond Position')}
            </label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as BondPositionChoice)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="auto">{t('plugin.bond_props.pos_auto', 'Automatic')}</option>
              <option value="left">{t('plugin.bond_props.pos_left', 'Left / Top')}</option>
              <option value="center">{t('plugin.bond_props.pos_center', 'Centered')}</option>
              <option value="right">{t('plugin.bond_props.pos_right', 'Right / Bottom')}</option>
            </select>
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={() => {
              setBondType('Single');
              setTopology('Unspecified');
              setReactionCenter('Unspecified');
              setPosition('auto');
            }}
            className="px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {t('plugin.page_setup.reset_defaults', 'Use Defaults')}
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {t('action.cancel', 'Cancel')}
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
            >
              {t('action.apply', 'Apply')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
