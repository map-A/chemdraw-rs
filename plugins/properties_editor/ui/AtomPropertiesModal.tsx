import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { Atom, ElementSymbol } from '@/types/chem';

export const AtomPropertiesModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [targetAtomId, setTargetAtomId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'query' | 'stereo'>('general');

  // Form State
  const [element, setElement] = useState<ElementSymbol>('C');
  const [charge, setCharge] = useState<number>(0);
  const [isotope, setIsotope] = useState<string>('');
  const [explicitH, setExplicitH] = useState<string>('');
  const [customLabel, setCustomLabel] = useState<string>('');

  // Query State
  const [substituents, setSubstituents] = useState<string>('Unspecified');
  const [freeSites, setFreeSites] = useState<number>(0);
  const [implicitHydrogens, setImplicitHydrogens] = useState<'allowed' | 'not_allowed'>('allowed');
  const [ringBondCount, setRingBondCount] = useState<string>('Any');
  const [unsaturation, setUnsaturation] = useState<string>('Unspecified');
  const [abnormalValence, setAbnormalValence] = useState<boolean>(false);

  // Stereo & Reaction State
  const [enhancedStereo, setEnhancedStereo] = useState<'AND' | 'OR' | 'Absolute' | 'None'>('None');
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
        // Fallback to first atom if present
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
          setExplicitH(atom.explicit_hydrogens !== null && atom.explicit_hydrogens !== undefined ? String(atom.explicit_hydrogens) : '');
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
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">Atom Properties (原子属性与查询)</span>
            {targetAtomId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetAtomId} {element}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-100/70 px-4 pt-2 gap-1">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'general'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            基础特征 (General)
          </button>
          <button
            onClick={() => setActiveTab('query')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'query'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            查询约束 (Query Attributes)
          </button>
          <button
            onClick={() => setActiveTab('stereo')}
            className={`px-3 py-1.5 font-medium rounded-t border-t border-x transition-colors ${
              activeTab === 'stereo'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold'
                : 'border-transparent text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            手性与反应 (Stereo & Rxn)
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 flex-1 space-y-4 max-h-[380px] overflow-y-auto">
          {activeTab === 'general' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-slate-600 mb-1">元素符号 (Element)</label>
                <input
                  type="text"
                  value={element}
                  onChange={(e) => setElement(e.target.value.toUpperCase() as ElementSymbol)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-sm focus:outline-none focus:border-sky-500"
                  placeholder="C, H, O, N..."
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">形式电荷 (Formal Charge)</label>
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
                <label className="block font-medium text-slate-600 mb-1">同位素质量数 (Isotope Mass)</label>
                <input
                  type="number"
                  value={isotope}
                  onChange={(e) => setIsotope(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder="天然丰度 (如 13, 2)"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">显式氢数目 (Explicit H)</label>
                <input
                  type="number"
                  min={0}
                  max={8}
                  value={explicitH}
                  onChange={(e) => setExplicitH(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder="自动隐式计算"
                />
              </div>

              <div className="col-span-2">
                <label className="block font-medium text-slate-600 mb-1">自定义基团标签 (Custom Label)</label>
                <input
                  type="text"
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:border-sky-500"
                  placeholder="例如: COOH, OMe, NO2, OTs, Ph..."
                />
              </div>
            </div>
          )}

          {activeTab === 'query' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">取代基位点 (Substituents)</label>
                  <select
                    value={substituents}
                    onChange={(e) => setSubstituents(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Unspecified">Unspecified (未指定)</option>
                    <option value="FreeSites">Free Sites (剩余自由位点)</option>
                    <option value="UpTo">Up To (最多允许取代)</option>
                    <option value="Exactly">Exactly (精确指定数量)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">位点数量 (0~15)</label>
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
                  <label className="block font-medium text-slate-600 mb-1">隐式氢 (Implicit Hydrogens)</label>
                  <select
                    value={implicitHydrogens}
                    onChange={(e) => setImplicitHydrogens(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="allowed">Allowed (允许自动填氢)</option>
                    <option value="not_allowed">Not allowed (禁止隐式氢)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">环键数量 (Ring Bond Count)</label>
                  <select
                    value={ringBondCount}
                    onChange={(e) => setRingBondCount(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Any">Any (任意环数)</option>
                    <option value="NoRingBonds">No Ring Bonds (无环键/开链)</option>
                    <option value="AsDrawn">As Drawn (保持如所绘制)</option>
                    <option value="SimpleRing">Simple Ring (简单独立单环)</option>
                    <option value="Fusion">Fusion (稠合环节点)</option>
                    <option value="Spiro">Spiro or higher (螺环或更高阶)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">不饱和度 (Unsaturation)</label>
                  <select
                    value={unsaturation}
                    onChange={(e) => setUnsaturation(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Unspecified">Unspecified (未指定)</option>
                    <option value="MustBeAbsent">Must Be Absent (必须饱和)</option>
                    <option value="MustBePresent">Must Be Present (必须不饱和)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">异常价态 (Abnormal Valence)</label>
                  <select
                    value={abnormalValence ? 'allowed' : 'not_allowed'}
                    onChange={(e) => setAbnormalValence(e.target.value === 'allowed')}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="not_allowed">Not allowed (必须标准八隅体)</option>
                    <option value="allowed">Allowed (允许超价/非标价态)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stereo' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-600 mb-1">扩展手性标注 (Enhanced Stereo)</label>
                  <select
                    value={enhancedStereo}
                    onChange={(e) => setEnhancedStereo(e.target.value as any)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="None">None (传统立体构型)</option>
                    <option value="Absolute">Absolute (已知绝对单一构型: ABS)</option>
                    <option value="OR">OR Group (相对已知手性: or1, or2)</option>
                    <option value="AND">AND Group (外消旋等比混合: &1, &2)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">立体群组编号 (Group #)</label>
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
                  <label className="block font-medium text-slate-600 mb-1">反应变化约束 (Reaction Change)</label>
                  <select
                    value={rxnChange}
                    onChange={(e) => setRxnChange(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="MayBeAnything">May Be Anything (允许任意改变)</option>
                    <option value="MustBeAsSpecified">Must Be As Specified (必须保持指定)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-600 mb-1">反应立体化学 (Reaction Stereo)</label>
                  <select
                    value={rxnStereo}
                    onChange={(e) => setRxnStereo(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Any">Any (任意构型结果)</option>
                    <option value="Inversion">Inversion (Walden 翻转)</option>
                    <option value="Retention">Retention (构型保持)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-600 mb-1">同位素丰度 (Isotopic Abundance)</label>
                <select
                  value={isotopicAbundance}
                  onChange={(e) => setIsotopicAbundance(e.target.value)}
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Unspecified">Unspecified (未指定)</option>
                  <option value="Natural">Natural (天然同位素丰度)</option>
                  <option value="Enriched">Enriched (同位素富集)</option>
                  <option value="Deficient">Deficient (同位素贫化)</option>
                  <option value="Nonnatural">Nonnatural (非天然丰度)</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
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
            恢复默认 (Use Defaults)
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
            >
              取消 (Cancel)
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
            >
              应用保存 (Apply)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
