import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { Atom, ElementSymbol } from '@/types/chem';
import { useTranslation } from '@/i18n';

type ImplicitHChoice = 'allowed' | 'not_allowed';
type EnhancedStereoChoice = 'AND' | 'OR' | 'Absolute' | 'None';

export const AtomPropertiesModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [targetAtomId, setTargetAtomId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'query' | 'stereo'>('general');

  const [element, setElement] = useState<ElementSymbol>('C');
  const [charge, setCharge] = useState<number>(0);
  const [isotope, setIsotope] = useState<string>('');
  const [explicitH, setExplicitH] = useState<string>('');
  const [customLabel, setCustomLabel] = useState<string>('');

  const [substituents, setSubstituents] = useState<string>('Unspecified');
  const [freeSites, setFreeSites] = useState<number>(0);
  const [implicitHydrogens, setImplicitHydrogens] = useState<ImplicitHChoice>('allowed');
  const [ringBondCount, setRingBondCount] = useState<string>('Any');
  const [unsaturation, setUnsaturation] = useState<string>('Unspecified');
  const [abnormalValence, setAbnormalValence] = useState<boolean>(false);

  const [enhancedStereo, setEnhancedStereo] = useState<EnhancedStereoChoice>('None');
  const [stereoGroup, setStereoGroup] = useState<number>(1);
  const [rxnChange, setRxnChange] = useState<string>('MayBeAnything');
  const [rxnStereo, setRxnStereo] = useState<string>('Any');
  const [isotopicAbundance, setIsotopicAbundance] = useState<string>('Unspecified');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ atomId?: number }>;
      let atomId = customEvent.detail?.atomId;
      if (!atomId) {
        const selectedIds = Array.from(documentStore.selectedAtomIds);
        if (selectedIds.length > 0) {
          atomId = selectedIds[0];
        }
      }

      if (!atomId) {
        const mol = documentStore.molecule;
        if (mol.atoms && mol.atoms.length > 0) {
          atomId = mol.atoms[0].id;
        }
      }

      if (atomId) {
        const atom = documentStore.molecule.atoms.find((a: Atom) => a.id === atomId);
        if (atom) {
          setTargetAtomId(atom.id);
          setElement(atom.element || 'C');
          setCharge(atom.charge || 0);
          setIsotope(atom.isotope ? String(atom.isotope) : '');
          setExplicitH(
            atom.explicit_hydrogens !== null && atom.explicit_hydrogens !== undefined
              ? String(atom.explicit_hydrogens)
              : ''
          );
          setCustomLabel(atom.custom_label || '');

          setSubstituents(atom.substituents || 'Unspecified');
          setFreeSites(atom.free_sites || 0);
          setImplicitHydrogens(atom.implicit_hydrogens || 'allowed');
          setRingBondCount(atom.ring_bond_count || 'Any');
          setUnsaturation(atom.unsaturation || 'Unspecified');
          setAbnormalValence(Boolean(atom.abnormal_valence));

          setEnhancedStereo(atom.enhanced_stereo || 'None');
          setStereoGroup(atom.stereo_group || 1);
          setRxnChange(atom.reaction_change || 'MayBeAnything');
          setRxnStereo(atom.reaction_stereo || 'Any');
          setIsotopicAbundance(atom.isotopic_abundance || 'Unspecified');
        }
      }
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-atom-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-atom-properties', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (targetAtomId !== null) {
      documentStore.updateAtom(targetAtomId, {
        element,
        charge,
        isotope: isotope.trim() ? parseInt(isotope.trim(), 10) : null,
        explicit_hydrogens: explicitH.trim() ? parseInt(explicitH.trim(), 10) : null,
        custom_label: customLabel.trim() || undefined,
        substituents: substituents !== 'Unspecified' ? substituents : null,
        free_sites: substituents !== 'Unspecified' ? freeSites : null,
        implicit_hydrogens: implicitHydrogens,
        ring_bond_count: ringBondCount !== 'Any' ? ringBondCount : null,
        unsaturation: unsaturation !== 'Unspecified' ? unsaturation : null,
        abnormal_valence: abnormalValence,
        enhanced_stereo: enhancedStereo !== 'None' ? enhancedStereo : null,
        stereo_group: enhancedStereo === 'OR' || enhancedStereo === 'AND' ? stereoGroup : null,
        reaction_change: rxnChange !== 'MayBeAnything' ? rxnChange : null,
        reaction_stereo: rxnStereo !== 'Any' ? rxnStereo : null,
        isotopic_abundance: isotopicAbundance !== 'Unspecified' ? isotopicAbundance : null,
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[500px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">
              {t('plugin.atom_props.title', 'Atom Properties & Query')}
            </span>
            {targetAtomId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetAtomId} {element}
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

        <div className="flex border-b border-slate-200 bg-slate-100/70 px-4 pt-2 gap-1">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'general'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            {t('plugin.atom_props.tab_general', 'General')}
          </button>
          <button
            onClick={() => setActiveTab('query')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'query'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            {t('plugin.atom_props.tab_query', 'Query Attributes')}
          </button>
          <button
            onClick={() => setActiveTab('stereo')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'stereo'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            {t('plugin.atom_props.tab_stereo', 'Stereo & Reaction')}
          </button>
        </div>

        <div className="p-5 flex-1 space-y-4 max-h-[380px] overflow-y-auto">
          {activeTab === 'general' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.element', 'Element')}
                </label>
                <input
                  type="text"
                  value={element}
                  onChange={(e) => setElement(e.target.value.toUpperCase() as ElementSymbol)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-sm focus:outline-none focus:border-sky-500"
                  placeholder="C, H, O, N..."
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.charge', 'Formal Charge')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={-4}
                    max={4}
                    value={charge}
                    onChange={(e) => setCharge(parseInt(e.target.value, 10) || 0)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  />
                  <span className="text-slate-400 font-mono text-xs">(-4 ~ +4)</span>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.isotope', 'Isotope Mass')}
                </label>
                <input
                  type="number"
                  value={isotope}
                  onChange={(e) => setIsotope(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder={t('plugin.atom_props.isotope_placeholder', 'Natural (e.g. 13, 2)')}
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.explicit_h', 'Explicit Hydrogens')}
                </label>
                <input
                  type="number"
                  min={0}
                  max={8}
                  value={explicitH}
                  onChange={(e) => setExplicitH(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder={t('plugin.atom_props.explicit_h_placeholder', 'Automatic implicit')}
                />
              </div>

              <div className="col-span-2">
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.custom_label', 'Custom Group Label')}
                </label>
                <input
                  type="text"
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder={t('plugin.atom_props.custom_label_placeholder', 'e.g. COOH, OMe, NO2, OTs, Ph...')}
                />
              </div>
            </div>
          )}

          {activeTab === 'query' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.substituents', 'Substituents')}
                  </label>
                  <select
                    value={substituents}
                    onChange={(e) => setSubstituents(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
                    <option value="FreeSites">{t('plugin.atom_props.sub_free_sites', 'Free Sites')}</option>
                    <option value="UpTo">{t('plugin.atom_props.sub_up_to', 'Up To')}</option>
                    <option value="Exactly">{t('plugin.atom_props.sub_exactly', 'Exactly')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.site_count', 'Count (0 ~ 15)')}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    disabled={substituents === 'Unspecified'}
                    value={freeSites}
                    onChange={(e) => setFreeSites(parseInt(e.target.value, 10) || 0)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.implicit_h', 'Implicit Hydrogens')}
                  </label>
                  <select
                    value={implicitHydrogens}
                    onChange={(e) => setImplicitHydrogens(e.target.value as ImplicitHChoice)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="allowed">{t('plugin.atom_props.ih_allowed', 'Allowed')}</option>
                    <option value="not_allowed">{t('plugin.atom_props.ih_not_allowed', 'Not Allowed')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.ring_bond_count', 'Ring Bond Count')}
                  </label>
                  <select
                    value={ringBondCount}
                    onChange={(e) => setRingBondCount(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Any">{t('plugin.atom_props.rb_any', 'Any')}</option>
                    <option value="NoRingBonds">{t('plugin.atom_props.rb_none', 'No Ring Bonds')}</option>
                    <option value="AsDrawn">{t('plugin.atom_props.rb_as_drawn', 'As Drawn')}</option>
                    <option value="SimpleRing">{t('plugin.atom_props.rb_simple', 'Simple Ring')}</option>
                    <option value="Fusion">{t('plugin.atom_props.rb_fusion', 'Fusion')}</option>
                    <option value="Spiro">{t('plugin.atom_props.rb_spiro', 'Spiro or Higher')}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.unsaturation', 'Unsaturation')}
                  </label>
                  <select
                    value={unsaturation}
                    onChange={(e) => setUnsaturation(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
                    <option value="MustBeAbsent">{t('plugin.atom_props.unsat_absent', 'Must Be Absent')}</option>
                    <option value="MustBePresent">{t('plugin.atom_props.unsat_present', 'Must Be Present')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.abnormal_valence', 'Abnormal Valence')}
                  </label>
                  <select
                    value={abnormalValence ? 'allowed' : 'not_allowed'}
                    onChange={(e) => setAbnormalValence(e.target.value === 'allowed')}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="not_allowed">{t('plugin.atom_props.ih_not_allowed', 'Not Allowed')}</option>
                    <option value="allowed">{t('plugin.atom_props.ih_allowed', 'Allowed')}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stereo' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.enhanced_stereo', 'Enhanced Stereo')}
                  </label>
                  <select
                    value={enhancedStereo}
                    onChange={(e) => setEnhancedStereo(e.target.value as EnhancedStereoChoice)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="None">{t('plugin.atom_props.stereo_none', 'None (Classic)')}</option>
                    <option value="Absolute">{t('plugin.atom_props.stereo_abs', 'Absolute (ABS)')}</option>
                    <option value="OR">{t('plugin.atom_props.stereo_or', 'OR Group (or1, or2)')}</option>
                    <option value="AND">{t('plugin.atom_props.stereo_and', 'AND Group (&1, &2)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.stereo_group', 'Stereo Group #')}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={32}
                    disabled={enhancedStereo !== 'OR' && enhancedStereo !== 'AND'}
                    value={stereoGroup}
                    onChange={(e) => setStereoGroup(parseInt(e.target.value, 10) || 1)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.rxn_change', 'Reaction Change')}
                  </label>
                  <select
                    value={rxnChange}
                    onChange={(e) => setRxnChange(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="MayBeAnything">{t('plugin.atom_props.rxn_any', 'May Be Anything')}</option>
                    <option value="MustBeAsSpecified">{t('plugin.atom_props.rxn_specified', 'Must Be As Specified')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">
                    {t('plugin.atom_props.rxn_stereo', 'Reaction Stereo')}
                  </label>
                  <select
                    value={rxnStereo}
                    onChange={(e) => setRxnStereo(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Any">{t('plugin.atom_props.rb_any', 'Any')}</option>
                    <option value="Inversion">{t('plugin.atom_props.rxn_inversion', 'Inversion')}</option>
                    <option value="Retention">{t('plugin.atom_props.rxn_retention', 'Retention')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">
                  {t('plugin.atom_props.iso_abundance', 'Isotopic Abundance')}
                </label>
                <select
                  value={isotopicAbundance}
                  onChange={(e) => setIsotopicAbundance(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
                  <option value="Natural">{t('plugin.atom_props.iso_natural', 'Natural')}</option>
                  <option value="Enriched">{t('plugin.atom_props.iso_enriched', 'Enriched')}</option>
                  <option value="Deficient">{t('plugin.atom_props.iso_deficient', 'Deficient')}</option>
                  <option value="Nonnatural">{t('plugin.atom_props.iso_nonnatural', 'Nonnatural')}</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={() => {
              setElement('C');
              setCharge(0);
              setIsotope('');
              setExplicitH('');
              setCustomLabel('');
              setSubstituents('Unspecified');
              setFreeSites(0);
              setRingBondCount('Any');
              setUnsaturation('Unspecified');
              setAbnormalValence(false);
              setEnhancedStereo('None');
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
