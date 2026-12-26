import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Atom as AtomIcon,
  Box,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  GitFork,
  Link as BondIcon,
  Network,
  Sparkles,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useToolboxStore } from '../../store/toolboxStore';
import { useTranslation } from '../../i18n';
import { ELEMENT_CPK_HEX } from '../../constants/cadConstants';
import { stampSmiles } from '../../plugin/pluginSdk';
import {
  augmentedCleanUpReaction,
  autonumberReaction,
  cleanUpReaction,
  colorByElement,
  contractSelectedLabels,
  convertStructureToName,
  expandGenericStructure,
  expandSelectedLabels,
  generateConformer3D,
  mapReactionAtoms,
  toggleAromaticDisplay,
  toggleHydrogenDisplay,
  toggleStructurePerspective,
} from '../../plugin/structureActions';
import {
  docAnalyzeRetrosynthesis,
  docAnalyzeStructureProps,
  docApplyStructureAction,
  docGenerate3D,
  docGenerateDftDeck,
  docPredictNmr,
  markushEnumerateLibrary,
  type ChemicalPropertyReportDto,
  type MarkushEnumeratedItemDto,
  type Molecule3D,
  type NmrSpectrumResultDto,
  type RetroRouteNodeDto,
} from '../../api';
import type { Atom, Bond, BondType, ElementSymbol } from '../../types/chem';
import { AnalysisAndPropertiesSection } from './AnalysisAndPropertiesSection';
import { InlineColorPaletteCard } from './InlineColorPaletteCard';
import { StructureDiagnosticsCard } from './StructureDiagnosticsCard';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

const COMMON_ELEMENTS: ElementSymbol[] = ['C', 'H', 'N', 'O', 'S', 'P', 'F', 'Cl', 'Br', 'I'];
const BOND_TYPES: { id: BondType; label: string }[] = [
  { id: 'Single', label: 'Single' },
  { id: 'Double', label: 'Double' },
  { id: 'Triple', label: 'Triple' },
  { id: 'Aromatic', label: 'Aromatic' },
  { id: 'Wedge', label: 'Wedge' },
  { id: 'Hash', label: 'Hash' },
  { id: 'Wavy', label: 'Wavy' },
  { id: 'Bold', label: 'Bold' },
  { id: 'Dative', label: 'Dative' },
];

export type StructureSubTab = 'format' | 'nmr' | 'quantum3d' | 'retro';

export interface ContextualStructurePaneProps {
  selectedAtoms: Atom[];
  selectedBonds: Bond[];
  requestedSubTab?: StructureSubTab | null;
}

export const ContextualStructurePane: React.FC<ContextualStructurePaneProps> = ({
  selectedAtoms,
  selectedBonds,
  requestedSubTab = null,
}) => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const { t } = useTranslation();
  const [subTab, setSubTab] = useState<StructureSubTab>(requestedSubTab ?? 'format');
  const [expandThermoByDefault, setExpandThermoByDefault] = useState(false);
  const [expandDiagnostics, setExpandDiagnostics] = useState(false);
  const [showAdvancedAtomQuery, setShowAdvancedAtomQuery] = useState(false);
  const [showAdvancedBondQuery, setShowAdvancedBondQuery] = useState(false);
  const [contractAbbrInput, setContractAbbrInput] = useState('');
  const [nmrNucleus, setNmrNucleus] = useState<'1H' | '13C'>('1H');
  const [propsReport, setPropsReport] = useState<ChemicalPropertyReportDto | null>(null);
  const [nmrResult, setNmrResult] = useState<NmrSpectrumResultDto | null>(null);
  const [mol3D, setMol3D] = useState<Molecule3D | null>(null);
  const [rot3D, setRot3D] = useState<[number, number]>([0.38, 0.55]);
  const [dftEngine, setDftEngine] = useState<'orca' | 'gaussian' | 'xyz'>('orca');
  const [dftMethod, setDftMethod] = useState('B3LYP');
  const [dftBasis, setDftBasis] = useState('def2-SVP');
  const [dftTask, setDftTask] = useState<'Opt+Freq' | 'SP' | 'TDDFT'>('Opt+Freq');
  const [dftDeck, setDftDeck] = useState('');
  const [retroRoute, setRetroRoute] = useState<RetroRouteNodeDto | null>(null);
  const [markushScaffold, setMarkushScaffold] = useState('c1c([R1])ccc([R2])c1');
  const [r1Subs, setR1Subs] = useState('H, C, OC, Cl, F');
  const [r2Subs, setR2Subs] = useState('H, C(=O)O, C#N');
  const [markushItems, setMarkushItems] = useState<MarkushEnumeratedItemDto[]>([]);
  const [markushSdf, setMarkushSdf] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const canvas3dRef = useRef<HTMLCanvasElement | null>(null);
  const drag3dRef = useRef<{ active: boolean; last: [number, number] }>({
    active: false,
    last: [0, 0],
  });

  const docId = store.activeDoc?.id || '';
  const atomIds = selectedAtoms.map((a) => a.id);
  const scopeIds =
    atomIds.length > 0
      ? atomIds
      : Array.from(new Set(selectedBonds.flatMap((b) => [b.source, b.target])));
  const selKey = `${atomIds.join(',')}|${selectedBonds.map((b) => b.id).join(',')}`;
  const focusedAtom = selectedAtoms[0];
  const focusedBond = selectedBonds[0];

  useEffect(() => {
    if (requestedSubTab) {
      setSubTab(requestedSubTab);
    }
  }, [requestedSubTab]);

  useEffect(() => {
    const onFocusTab = (ev: Event) => {
      const detail = (ev as CustomEvent<{ tab?: string; nucleus?: '1H' | '13C' }>).detail;
      if (detail?.tab === 'nmr') {
        setSubTab('nmr');
        if (detail.nucleus) setNmrNucleus(detail.nucleus);
      }
    };
    const onFocusInspector = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (!detail) return;
      if (detail.target === 'analysis') {
        setSubTab('nmr');
      } else if (detail.target === 'properties') {
        setExpandThermoByDefault(true);
        setSubTab('nmr');
      } else if (detail.target === 'nmr') {
        setSubTab('nmr');
        if (detail.nucleus) setNmrNucleus(detail.nucleus);
      } else if (detail.target === 'color' || detail.target === 'structure_props') {
        setSubTab('format');
        if (detail.target === 'structure_props') {
          setShowAdvancedAtomQuery(true);
        }
      } else if (detail.target === 'diagnostics') {
        setSubTab('format');
        setExpandDiagnostics(true);
      }
    };
    window.addEventListener('chemdraw-focus-contextual-tab', onFocusTab);
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocusInspector);
    return () => {
      window.removeEventListener('chemdraw-focus-contextual-tab', onFocusTab);
      window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocusInspector);
    };
  }, []);

  // Fetch chemical properties & NMR when active or on selection change
  useEffect(() => {
    if (!docId) return;
    let alive = true;
    void docAnalyzeStructureProps(docId, scopeIds).then((rep) => {
      if (alive) setPropsReport(rep);
    });
    if (subTab === 'nmr') {
      void docPredictNmr(docId, nmrNucleus, scopeIds).then((res) => {
        if (alive) setNmrResult(res);
      });
    } else if (subTab === 'quantum3d') {
      void docGenerate3D(docId).then((m3) => {
        if (alive) setMol3D(m3);
      });
      void docGenerateDftDeck(
        docId,
        dftEngine,
        dftMethod,
        dftBasis,
        dftTask,
        0,
        1,
        scopeIds
      ).then((deck) => {
        if (alive) setDftDeck(deck);
      });
    } else if (subTab === 'retro') {
      void docAnalyzeRetrosynthesis(docId, scopeIds).then((rt) => {
        if (alive) setRetroRoute(rt);
      });
    }
    return () => {
      alive = false;
    };
  }, [
    docId,
    store.molecule,
    selKey,
    subTab,
    nmrNucleus,
    dftEngine,
    dftMethod,
    dftBasis,
    dftTask,
  ]);

  // Render inline 3D ball-and-stick preview
  useEffect(() => {
    if (subTab !== 'quantum3d') return;
    const canvas = canvas3dRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!mol3D || mol3D.atoms.length === 0) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t('inspector.no_3d_coords', 'No 3D coordinates'), w * 0.5, h * 0.5);
      return;
    }

    const scopeSet = atomIds.length > 0 ? new Set(atomIds) : null;
    const atomsSrc =
      scopeSet && mol3D.atoms.some((a) => scopeSet.has(a.id))
        ? mol3D.atoms.filter((a) => scopeSet.has(a.id))
        : mol3D.atoms;
    const allowedIds = new Set(atomsSrc.map((a) => a.id));

    const [rx, ry] = rot3D;
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);

    const projected = atomsSrc.map((a) => {
      const x1 = a.pos[0] * cosY + a.pos[2] * sinY;
      const z1 = -a.pos[0] * sinY + a.pos[2] * cosY;
      const y2 = a.pos[1] * cosX - z1 * sinX;
      const z2 = a.pos[1] * sinX + z1 * cosX;
      const pers = 320 / (320 + z2);
      return {
        id: a.id,
        sx: w * 0.5 + x1 * 20 * pers,
        sy: h * 0.5 - y2 * 20 * pers,
        sz: z2,
        r: (a.element === 'H' ? 4.5 : 7.5) * pers,
        color: ELEMENT_CPK_HEX[a.element] || '#0284c7',
      };
    });
    const pMap = new Map(projected.map((p) => [p.id, p]));

    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (const b of mol3D.bonds) {
      if (!allowedIds.has(b.source) || !allowedIds.has(b.target)) continue;
      const p1 = pMap.get(b.source);
      const p2 = pMap.get(b.target);
      if (!p1 || !p2) continue;
      ctx.strokeStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();
    }

    projected.sort((a, b) => a.sz - b.sz);
    for (const p of projected) {
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, Math.max(2, p.r), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,23,42,0.35)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }, [subTab, mol3D, rot3D, selKey, t]);

  const copyText = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard write error
    }
  };

  const applyBatchAtoms = (patch: Partial<Atom>) => {
    for (const a of selectedAtoms) {
      store.updateAtom(a.id, patch);
    }
  };

  const applyBatchBonds = (patch: Partial<Bond>) => {
    for (const b of selectedBonds) {
      store.updateBond(b.id, patch);
    }
  };

  const handleRunMarkush = async () => {
    const res = await markushEnumerateLibrary(
      markushScaffold,
      [
        {
          label: 'R1',
          substituents: r1Subs
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
        {
          label: 'R2',
          substituents: r2Subs
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        },
      ],
      docId || null
    );
    if (res) {
      setMarkushItems(res.items);
      setMarkushSdf(res.sdf_content);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      {/* Compact Live Formula Banner */}
      {propsReport && propsReport.formula && (
        <div className="px-2.5 py-1.5 rounded-lg bg-emerald-50/80 border border-emerald-200 flex items-center justify-between">
          <div className="font-mono font-bold text-emerald-900 text-[12px]">
            {propsReport.subscript_formula}
          </div>
          <div className="text-[10px] font-mono text-emerald-700">
            MW {propsReport.molecular_weight.toFixed(2)} • Exact{' '}
            {propsReport.exact_mass.toFixed(3)}
          </div>
        </div>
      )}

      {/* Dual-Layer Contextual Sub-Tab Strip */}
      <div className="grid grid-cols-4 gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] font-semibold">
        {(
          [
            { id: 'format', label: t('plugin_inspector.tab_format', 'Format') },
            { id: 'nmr', label: t('inspector.tab_analysis_nmr', 'Analysis & NMR') },
            { id: 'quantum3d', label: t('plugin_inspector.tab_3d_dft', '3D & DFT') },
            { id: 'retro', label: t('plugin_inspector.tab_retro', 'Retro & R') },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`py-1 px-1 rounded-md transition-all truncate ${
              subTab === tab.id
                ? 'bg-white text-emerald-700 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: STRUCTURE FORMAT, QUERY PROPERTIES & SCOPED COLOR PALETTE */}
      {subTab === 'format' && (
        <div className="space-y-3">
          {/* Authoritative RDKit Structure Health & Valence Diagnostics */}
          <StructureDiagnosticsCard scopeAtomIds={scopeIds} autoExpand={expandDiagnostics} />

          {focusedAtom && (
            <div className="space-y-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 flex items-center gap-1">
                  <AtomIcon className="w-3.5 h-3.5 text-emerald-600" />
                  {t('plugin_inspector.atom_props', 'Atom Properties')}
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdvancedAtomQuery((v) => !v)}
                  className="text-[10px] text-emerald-700 hover:underline flex items-center gap-0.5 font-medium"
                >
                  {showAdvancedAtomQuery ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                  <span>{t('inspector.adv_query_rxn', 'Query & Reaction')}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1">
                {COMMON_ELEMENTS.map((el) => (
                  <button
                    key={el}
                    type="button"
                    onClick={() => applyBatchAtoms({ element: el, custom_label: undefined })}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border transition-colors ${
                      focusedAtom.element === el && !focusedAtom.custom_label
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {el}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('plugin_inspector.charge_label', 'Formal Charge')}
                  </label>
                  <div className="grid grid-cols-5 gap-0.5">
                    {[-2, -1, 0, 1, 2].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => applyBatchAtoms({ charge: c })}
                        className={`py-0.5 rounded text-[10px] font-mono font-bold border ${
                          focusedAtom.charge === c
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {c > 0 ? `+${c}` : c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('plugin_inspector.isotope_label', 'Isotope / Radical')}
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      placeholder="Mass"
                      value={focusedAtom.isotope ?? ''}
                      onChange={(e) => {
                        const raw = e.target.value.trim();
                        applyBatchAtoms({ isotope: raw ? parseInt(raw, 10) : null });
                      }}
                      className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[11px] font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => applyBatchAtoms({ has_radical: !focusedAtom.has_radical })}
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold shrink-0 ${
                        focusedAtom.has_radical
                          ? 'bg-amber-500 text-white border-amber-600'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                      title={t('inspector.toggle_radical', 'Toggle Radical (•)')}
                    >
                      •
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('plugin_inspector.custom_label', 'Label / Group')}
                  </label>
                  <input
                    type="text"
                    placeholder={focusedAtom.element}
                    value={focusedAtom.custom_label || ''}
                    onChange={(e) =>
                      applyBatchAtoms({
                        custom_label: e.target.value.trim() ? e.target.value : undefined,
                      })
                    }
                    className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[11px] font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('plugin_inspector.stereo_group', 'Enhanced Stereo')}
                  </label>
                  <div className="flex gap-1">
                    <select
                      value={focusedAtom.enhanced_stereo || 'None'}
                      onChange={(e) => {
                        const val = e.target.value;
                        applyBatchAtoms({
                          enhanced_stereo:
                            val === 'None' ? null : (val as Atom['enhanced_stereo']),
                          stereo_group:
                            val === 'AND' || val === 'OR'
                              ? (focusedAtom.stereo_group ?? 1)
                              : null,
                        });
                      }}
                      className="flex-1 py-0.5 px-1 bg-white border border-slate-200 rounded text-[11px]"
                    >
                      <option value="None">None</option>
                      <option value="Absolute">Absolute (abs)</option>
                      <option value="OR">Relative (or)</option>
                      <option value="AND">Racemic (&amp;)</option>
                    </select>
                    {(focusedAtom.enhanced_stereo === 'OR' ||
                      focusedAtom.enhanced_stereo === 'AND') && (
                      <input
                        type="number"
                        min={1}
                        max={16}
                        value={focusedAtom.stereo_group ?? 1}
                        onChange={(e) =>
                          applyBatchAtoms({
                            stereo_group: Math.max(1, parseInt(e.target.value, 10) || 1),
                          })
                        }
                        className="w-11 py-0.5 px-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-center"
                        title={t('inspector.stereo_group_num', 'Stereo Group Number')}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('inspector.query_ring_bonds', 'Query Ring Bonds')}
                  </label>
                  <select
                    value={focusedAtom.ring_bond_count || 'Any'}
                    onChange={(e) =>
                      applyBatchAtoms({
                        ring_bond_count: e.target.value === 'Any' ? null : e.target.value,
                      })
                    }
                    className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px]"
                  >
                    <option value="Any">Any</option>
                    <option value="NoRingBonds">Chain Only (0)</option>
                    <option value="AsDrawn">As Drawn</option>
                    <option value="SimpleRing">Simple Ring (2)</option>
                    <option value="Fusion">Fusion (&gt;=3)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('inspector.substituents_label', 'Substituents')}
                  </label>
                  <select
                    value={focusedAtom.substituents || 'Unspecified'}
                    onChange={(e) =>
                      applyBatchAtoms({
                        substituents: e.target.value === 'Unspecified' ? null : e.target.value,
                      })
                    }
                    className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px]"
                  >
                    <option value="Unspecified">Unspecified</option>
                    <option value="FreeSites">Free Sites</option>
                    <option value="UpTo">Up To As Drawn</option>
                    <option value="Exactly">Exactly As Drawn</option>
                  </select>
                </div>
              </div>

              {showAdvancedAtomQuery && (
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                    <div>
                      <label className="text-slate-500 block mb-0.5">
                        {t('inspector.explicit_h_count', 'Explicit H')}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={6}
                        placeholder="Auto"
                        value={focusedAtom.explicit_hydrogens ?? ''}
                        onChange={(e) => {
                          const raw = e.target.value.trim();
                          applyBatchAtoms({
                            explicit_hydrogens: raw === '' ? null : Math.max(0, parseInt(raw, 10) || 0),
                          });
                        }}
                        className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-slate-500 block mb-0.5">
                        {t('inspector.free_sites_count', 'Free Sites')}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={6}
                        value={focusedAtom.free_sites ?? 0}
                        onChange={(e) =>
                          applyBatchAtoms({
                            free_sites: Math.max(0, parseInt(e.target.value, 10) || 0),
                          })
                        }
                        className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-slate-500 block mb-0.5">
                        {t('inspector.unsaturation_label', 'Unsaturation')}
                      </label>
                      <select
                        value={focusedAtom.unsaturation || 'Unspecified'}
                        onChange={(e) =>
                          applyBatchAtoms({
                            unsaturation: e.target.value === 'Unspecified' ? null : e.target.value,
                          })
                        }
                        className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded"
                      >
                        <option value="Unspecified">Any</option>
                        <option value="MustBeAbsent">Saturated</option>
                        <option value="MustBePresent">Unsaturated</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    <div>
                      <label className="text-slate-500 block mb-0.5">
                        {t('inspector.rxn_stereo_label', 'Reaction Stereo')}
                      </label>
                      <select
                        value={focusedAtom.reaction_stereo || 'Any'}
                        onChange={(e) =>
                          applyBatchAtoms({
                            reaction_stereo: e.target.value === 'Any' ? null : e.target.value,
                          })
                        }
                        className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded"
                      >
                        <option value="Any">Any</option>
                        <option value="Inversion">Inversion</option>
                        <option value="Retention">Retention</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-500 block mb-0.5">
                        {t('inspector.rxn_change_label', 'Reaction Change')}
                      </label>
                      <select
                        value={focusedAtom.reaction_change || 'MayBeAnything'}
                        onChange={(e) =>
                          applyBatchAtoms({
                            reaction_change:
                              e.target.value === 'MayBeAnything' ? null : e.target.value,
                          })
                        }
                        className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded"
                      >
                        <option value="MayBeAnything">Any</option>
                        <option value="MustBeAsSpecified">As Specified</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-center gap-1.5 text-[10px] text-slate-700 cursor-pointer pt-0.5">
                    <input
                      type="checkbox"
                      checked={Boolean(focusedAtom.abnormal_valence)}
                      onChange={(e) =>
                        applyBatchAtoms({ abnormal_valence: e.target.checked })
                      }
                      className="rounded border-slate-300"
                    />
                    <span>
                      {t('inspector.allow_abnormal_valence', 'Permit hypervalent / abnormal valence')}
                    </span>
                  </label>
                </div>
              )}
            </div>
          )}

          {focusedBond && (
            <div className="space-y-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 flex items-center gap-1">
                  <BondIcon className="w-3.5 h-3.5 text-sky-600" />
                  {t('plugin_inspector.bond_props', 'Bond Properties')}
                </span>
                <button
                  type="button"
                  onClick={() => setShowAdvancedBondQuery((v) => !v)}
                  className="text-[10px] text-sky-700 hover:underline flex items-center gap-0.5 font-medium"
                >
                  {showAdvancedBondQuery ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronRight className="w-3 h-3" />
                  )}
                  <span>{t('inspector.rxn_center_toggle', 'Reaction Center')}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1">
                {BOND_TYPES.map((bt) => (
                  <button
                    key={bt.id}
                    type="button"
                    onClick={() => applyBatchBonds({ bond_type: bt.id })}
                    className={`py-1 px-1 rounded text-[10px] font-medium border truncate ${
                      focusedBond.bond_type === bt.id
                        ? 'bg-sky-600 text-white border-sky-600 font-bold'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {bt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('inspector.bond_topology', 'Topology')}
                  </label>
                  <select
                    value={focusedBond.topology || 'Unspecified'}
                    onChange={(e) =>
                      applyBatchBonds({
                        topology:
                          e.target.value === 'Unspecified'
                            ? null
                            : (e.target.value as Bond['topology']),
                      })
                    }
                    className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px]"
                  >
                    <option value="Unspecified">Unspecified</option>
                    <option value="Ring">Ring Bond</option>
                    <option value="Chain">Chain Bond</option>
                    <option value="Any">Ring or Chain</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('inspector.double_align', 'Double Align')}
                  </label>
                  <select
                    value={focusedBond.position || 'auto'}
                    onChange={(e) =>
                      applyBatchBonds({ position: e.target.value as Bond['position'] })
                    }
                    className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px]"
                  >
                    <option value="auto">Auto</option>
                    <option value="center">Center</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </div>
              </div>

              {showAdvancedBondQuery && (
                <div className="pt-1.5 border-t border-slate-200">
                  <label className="text-[10px] text-slate-500 block mb-0.5">
                    {t('inspector.bond_rxn_center', 'Reaction Center Semantics')}
                  </label>
                  <select
                    value={focusedBond.reaction_center || 'Unspecified'}
                    onChange={(e) =>
                      applyBatchBonds({
                        reaction_center:
                          e.target.value === 'Unspecified'
                            ? null
                            : (e.target.value as Bond['reaction_center']),
                      })
                    }
                    className="w-full py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px]"
                  >
                    <option value="Unspecified">Unspecified</option>
                    <option value="Center">Reaction Center</option>
                    <option value="MakeOrBreak">Make or Break</option>
                    <option value="Change">Bond Order Change</option>
                    <option value="MakeAndChange">Make and Change</option>
                    <option value="NotCenter">Not a Center</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Inline Scoped Color Palette & Themes */}
          <InlineColorPaletteCard compact />

          {/* Quick Chemistry Action Grid */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              {t('plugin_inspector.quick_chem_ops', 'Structure Operations')}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => void store.cleanUpStructure()}
                className="py-1.5 px-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] flex items-center justify-center gap-1 shadow-2xs"
              >
                <Sparkles className="w-3 h-3" />
                <span>{t('inspector.op_cleanup_2d', 'Clean Up 2D')}</span>
              </button>
              <button
                type="button"
                onClick={() => generateConformer3D()}
                className="py-1.5 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[11px] flex items-center justify-center gap-1"
              >
                <Box className="w-3 h-3 text-sky-600" />
                <span>{t('inspector.op_conformer_3d', '3D Conformer')}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleHydrogenDisplay()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_toggle_h', 'Toggle Explicit H')}
              </button>
              <button
                type="button"
                onClick={() => toggleAromaticDisplay()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_kekule_arom', 'Kekulé / Aromatic')}
              </button>
              <button
                type="button"
                onClick={() => colorByElement()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_cpk_color', 'CPK Element Color')}
              </button>
              <button
                type="button"
                onClick={() => void convertStructureToName()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_struct_to_name', 'Structure → Name')}
              </button>
              <button
                type="button"
                onClick={() => expandSelectedLabels()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_expand_label', 'Expand Label')}
              </button>
              <div className="flex gap-1">
                <input
                  type="text"
                  value={contractAbbrInput}
                  onChange={(e) => setContractAbbrInput(e.target.value)}
                  placeholder="Auto"
                  className="w-12 py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px] font-mono"
                  title={t(
                    'inspector.contract_abbr_tip',
                    'Leave empty for RDKit auto-detection (Ph, COOH, Boc...) or enter custom label'
                  )}
                />
                <button
                  type="button"
                  onClick={() => contractSelectedLabels(contractAbbrInput)}
                  className="flex-1 py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] truncate"
                >
                  {t('inspector.op_contract_short', 'Contract')}
                </button>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!docId) return;
                  const res = await docApplyStructureAction(
                    docId,
                    'flatten_3d',
                    scopeIds,
                    [],
                    null
                  );
                  if (res?.document_state) {
                    await store.syncBackendState(docId, res.document_state);
                  } else {
                    store.flattenObjects();
                  }
                }}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_flatten_3d', 'Flatten 3D → 2D')}
              </button>
              <button
                type="button"
                onClick={() => toggleStructurePerspective()}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px]"
              >
                {t('inspector.op_perspective', '3D Perspective')}
              </button>
            </div>
          </div>

          {/* Inline Reaction Scheme Quick Bar (visible whenever arrows or multiple fragments exist) */}
          {((store.molecule.arrows || []).length > 0 || store.molecule.atoms.length > 1) && (
            <div className="p-2 rounded-lg bg-amber-50/50 border border-amber-200 space-y-1.5">
              <div className="text-[10px] font-bold text-amber-900">
                {t('inspector.rxn_scheme_ops', 'Reaction Scheme Layout & Mapping')}
              </div>
              <div className="grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => void cleanUpReaction()}
                  className="py-1 px-1.5 rounded bg-white hover:bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-medium truncate"
                >
                  {t('inspector.rxn_clean_baseline', 'Align Reaction')}
                </button>
                <button
                  type="button"
                  onClick={() => augmentedCleanUpReaction()}
                  className="py-1 px-1.5 rounded bg-white hover:bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-medium truncate"
                >
                  {t('inspector.rxn_align_conds', 'Align Conditions')}
                </button>
                <button
                  type="button"
                  onClick={() => mapReactionAtoms()}
                  className="py-1 px-1.5 rounded bg-white hover:bg-amber-50 border border-amber-200 text-slate-700 text-[10px] truncate"
                >
                  {t('inspector.rxn_mcs_map', 'MCS Atom Map')}
                </button>
                <button
                  type="button"
                  onClick={() => autonumberReaction()}
                  className="py-1 px-1.5 rounded bg-white hover:bg-amber-50 border border-amber-200 text-slate-700 text-[10px] truncate"
                >
                  {t('inspector.rxn_autonumber', 'Auto-Number (1, 2…)')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FUSED ELEMENTAL ANALYSIS, PHYSICOCHEMICAL PROPERTIES & INLINE 1H / 13C NMR */}
      {subTab === 'nmr' && (
        <div className="space-y-3">
          <AnalysisAndPropertiesSection
            scopeAtomIds={scopeIds}
            defaultExpandThermo={expandThermoByDefault}
          />

          {/* Inline NMR Predictor */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">
                {t('inspector.nmr_shift_title', 'NMR Shift Prediction')}
              </span>
              <div className="flex bg-white rounded border border-slate-200 p-0.5 text-[10px] font-mono">
                {(['1H', '13C'] as const).map((nuc) => (
                  <button
                    key={nuc}
                    type="button"
                    onClick={() => setNmrNucleus(nuc)}
                    className={`px-2 py-0.5 rounded ${
                      nmrNucleus === nuc
                        ? 'bg-sky-600 text-white font-bold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {nuc}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual SVG Stick Spectrum */}
            <div className="h-20 bg-slate-900 rounded-md p-2 relative overflow-hidden border border-slate-800">
              <svg viewBox="0 0 240 60" className="w-full h-full">
                <line x1="8" y1="50" x2="232" y2="50" stroke="#475569" strokeWidth="1" />
                {(nmrResult?.peaks || []).map((pk, idx) => {
                  const maxPpm = nmrNucleus === '13C' ? 220 : 12;
                  const x =
                    228 - (Math.min(maxPpm, Math.max(0, pk.shift_ppm)) / maxPpm) * 216;
                  const h = Math.min(40, Math.max(10, pk.intensity * 0.9));
                  return (
                    <line
                      key={idx}
                      x1={x}
                      y1={50}
                      x2={x}
                      y2={50 - h}
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
              <div className="absolute bottom-0.5 left-2 right-2 flex justify-between text-[8px] font-mono text-slate-400">
                <span>{nmrNucleus === '13C' ? '220' : '12'} ppm</span>
                <span>0 ppm (TMS)</span>
              </div>
            </div>

            <div className="space-y-1 max-h-44 overflow-y-auto">
              {(nmrResult?.peaks || []).map((pk, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (pk.atom_ids && pk.atom_ids.length > 0) {
                      store.setSelection(pk.atom_ids, [], [], [], [], []);
                    }
                  }}
                  className="w-full text-left px-2 py-1 rounded bg-white hover:bg-sky-50 border border-slate-200 flex items-center justify-between gap-1 text-[10px]"
                >
                  <span className="font-mono font-bold text-sky-700 shrink-0">
                    δ {pk.shift_ppm.toFixed(2)} ({pk.splitting})
                  </span>
                  <span className="text-slate-600 truncate">{pk.assignment}</span>
                </button>
              ))}
              {(!nmrResult || nmrResult.peaks.length === 0) && (
                <div className="text-center text-slate-400 py-2 text-[10px]">
                  {t('inspector.nmr_empty', 'No observable {nucleus} signals on selection', {
                    nucleus: nmrNucleus,
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 3D CONFORMER & QUANTUM DFT INPUT DECK */}
      {subTab === 'quantum3d' && (
        <div className="space-y-2.5">
          <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-slate-300">
              <span className="font-semibold flex items-center gap-1">
                <Box className="w-3 h-3 text-sky-400" />
                <span>{t('inspector.interactive_3d', 'Interactive 3D Conformer')}</span>
              </span>
              <button
                type="button"
                onClick={() => generateConformer3D()}
                className="px-1.5 py-0.5 rounded bg-sky-600 hover:bg-sky-500 text-white text-[9px] font-semibold"
              >
                {t('inspector.apply_to_2d', 'Apply to 2D')}
              </button>
            </div>
            <canvas
              ref={canvas3dRef}
              width={260}
              height={136}
              onMouseDown={(e) => {
                drag3dRef.current = { active: true, last: [e.clientX, e.clientY] };
              }}
              onMouseMove={(e) => {
                if (!drag3dRef.current.active) return;
                const dx = e.clientX - drag3dRef.current.last[0];
                const dy = e.clientY - drag3dRef.current.last[1];
                drag3dRef.current.last = [e.clientX, e.clientY];
                setRot3D(([rx, ry]) => [rx + dy * 0.015, ry + dx * 0.015]);
              }}
              onMouseUp={() => {
                drag3dRef.current.active = false;
              }}
              onMouseLeave={() => {
                drag3dRef.current.active = false;
              }}
              className="w-full h-32 cursor-grab active:cursor-grabbing rounded bg-slate-950"
            />
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t('inspector.dft_deck_title', 'DFT Quantum Deck')}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => void copyText('dft', dftDeck)}
                  className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] flex items-center gap-0.5"
                >
                  {copiedKey === 'dft' ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{t('action.copy', 'Copy')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const ext =
                      dftEngine === 'orca' ? 'inp' : dftEngine === 'gaussian' ? 'gjf' : 'xyz';
                    const blob = new Blob([dftDeck], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `quantum_${dftEngine}.${ext}`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-1.5 py-0.5 bg-indigo-600 text-white rounded text-[10px] flex items-center gap-0.5"
                >
                  <Download className="w-3 h-3" />
                  <span>{t('inspector.save_btn', 'Save')}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <select
                value={dftEngine}
                onChange={(e) => setDftEngine(e.target.value as 'orca' | 'gaussian' | 'xyz')}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded"
              >
                <option value="orca">ORCA (*.inp)</option>
                <option value="gaussian">Gaussian (*.gjf)</option>
                <option value="xyz">Cartesian (*.xyz)</option>
              </select>
              <select
                value={dftMethod}
                onChange={(e) => setDftMethod(e.target.value)}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded"
              >
                <option value="B3LYP">B3LYP</option>
                <option value="PBE0">PBE0</option>
                <option value="wB97X-D3">wB97X-D3</option>
                <option value="M06-2X">M06-2X</option>
              </select>
              <select
                value={dftBasis}
                onChange={(e) => setDftBasis(e.target.value)}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded"
              >
                <option value="def2-SVP">def2-SVP</option>
                <option value="def2-TZVP">def2-TZVP</option>
                <option value="6-31G(d)">6-31G(d)</option>
              </select>
              <select
                value={dftTask}
                onChange={(e) => setDftTask(e.target.value as 'Opt+Freq' | 'SP' | 'TDDFT')}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded"
              >
                <option value="Opt+Freq">Opt + Freq</option>
                <option value="SP">Single Point</option>
                <option value="TDDFT">TD-DFT</option>
              </select>
            </div>

            <textarea
              readOnly
              rows={6}
              value={dftDeck}
              className="w-full p-2 rounded bg-slate-900 text-slate-100 font-mono text-[10px] resize-none focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* TAB 4: RETROSYNTHESIS & MARKUSH / R-LOGIC */}
      {subTab === 'retro' && (
        <div className="space-y-3">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="font-bold text-slate-800 flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5 text-sky-600 rotate-180" />
              <span>{t('inspector.retro_title', 'Retrosynthesis Disconnections')}</span>
            </div>
            {(retroRoute?.disconnections || []).map((disc, idx) => (
              <div
                key={idx}
                className="p-2 rounded bg-white border border-slate-200 space-y-1.5 text-[10px]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-slate-800 truncate">{disc.reaction_name}</span>
                  <span className="font-mono text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200 shrink-0">
                    {disc.estimated_yield}
                  </span>
                </div>
                <div className="text-slate-500 font-mono text-[9px]">{disc.conditions}</div>
                <div className="space-y-1">
                  {disc.precursors.map((p, pIdx) => (
                    <div
                      key={pIdx}
                      className="flex items-center justify-between bg-slate-50 px-1.5 py-1 rounded"
                    >
                      <span className="truncate font-medium text-slate-700">{p.name}</span>
                      <button
                        type="button"
                        onClick={() => void stampSmiles(p.smiles, undefined, p.name)}
                        className="px-1.5 py-0.5 rounded bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-semibold shrink-0"
                      >
                        {t('inspector.insert_arrow_btn', 'Insert ↗')}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-2.5 rounded-lg bg-purple-50/50 border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-900 flex items-center gap-1">
                <Network className="w-3.5 h-3.5 text-purple-600" />
                <span>{t('inspector.markush_title', 'Markush & R-Logic')}</span>
              </span>
              <button
                type="button"
                onClick={() => toolbox.setToolbarVisible('markush_query', true)}
                className="px-1.5 py-0.5 rounded bg-white border border-purple-200 text-purple-700 text-[10px] font-semibold"
              >
                {t('inspector.r_logic_toolbar_btn', 'Markush Suite...')}
              </button>
            </div>
            <input
              type="text"
              value={markushScaffold}
              onChange={(e) => setMarkushScaffold(e.target.value)}
              className="w-full py-1 px-1.5 bg-white border border-purple-200 rounded font-mono text-[10px]"
              placeholder="Scaffold SMILES ([R1], [R2])"
            />
            <div className="grid grid-cols-2 gap-1">
              <input
                type="text"
                value={r1Subs}
                onChange={(e) => setR1Subs(e.target.value)}
                className="py-1 px-1.5 bg-white border border-purple-200 rounded font-mono text-[10px]"
                placeholder="R1 list"
              />
              <input
                type="text"
                value={r2Subs}
                onChange={(e) => setR2Subs(e.target.value)}
                className="py-1 px-1.5 bg-white border border-purple-200 rounded font-mono text-[10px]"
                placeholder="R2 list"
              />
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => void handleRunMarkush()}
                className="flex-1 py-1 rounded bg-purple-600 hover:bg-purple-700 text-white font-semibold text-[10px]"
              >
                {t('inspector.enumerate_lib_btn', 'Enumerate Library')}
              </button>
              <button
                type="button"
                onClick={() =>
                  expandGenericStructure(
                    JSON.stringify({
                      scaffold_smiles: markushScaffold,
                      r_groups: [
                        {
                          label: 'R1',
                          substituents: r1Subs
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                        {
                          label: 'R2',
                          substituents: r2Subs
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                      ],
                    })
                  )
                }
                className="px-2 py-1 rounded bg-white border border-purple-200 text-purple-800 font-semibold text-[10px]"
              >
                {t('inspector.expand_to_canvas_btn', '+Grid')}
              </button>
              {markushSdf && (
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([markushSdf], { type: 'chemical/x-mdl-sdfile' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `markush_${markushItems.length}.sdf`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-2 py-1 rounded bg-white border border-purple-200 text-purple-800 font-semibold text-[10px]"
                >
                  SDF
                </button>
              )}
            </div>
            {markushItems.length > 0 && (
              <div className="max-h-32 overflow-y-auto space-y-1">
                {markushItems.slice(0, 12).map((item) => (
                  <div
                    key={item.index}
                    className="flex items-center justify-between bg-white px-2 py-1 rounded border border-purple-100 text-[10px]"
                  >
                    <span className="font-mono truncate">
                      #{item.index} {item.labels_summary} ({item.formula})
                    </span>
                    <button
                      type="button"
                      onClick={() => void stampSmiles(item.smiles)}
                      className="text-purple-700 font-bold hover:underline ml-1 shrink-0"
                    >
                      +Canvas
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
