import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { CrystalCellInspector } from '@plugins/crystal_cell/ui/CrystalCellInspector';
import { BiomacromoleculesInspector } from '@plugins/biomacromolecules/ui/BiomacromoleculesInspector';
import { autoFormatFormula } from '@/plugin/structureActions';
import { useToolboxStore } from '@/store/toolboxStore';
import { pluginRegistry } from '@/plugin/pluginRegistry';
import type { Atom, Bond, BondType, CurveSettings, ElementSymbol } from '@/types/chem';
import {
  ExternalLink,
  Palette,
  Type,
  Atom as AtomIcon,
  Link as BondIcon,
  Square,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold as BoldIcon,
  Italic as ItalicIcon,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Plus,
  Minus,
  MoveRight,
} from 'lucide-react';

const COMMON_ELEMENTS: ElementSymbol[] = ['C', 'H', 'N', 'O', 'S', 'P', 'F', 'Cl', 'Br', 'I'];
const BOND_TYPES: { id: BondType; key: string; fallback: string }[] = [
  { id: 'Single', key: 'plugin_inspector.bond_single', fallback: 'Single' },
  { id: 'Double', key: 'plugin_inspector.bond_double', fallback: 'Double' },
  { id: 'Triple', key: 'plugin_inspector.bond_triple', fallback: 'Triple' },
  { id: 'Aromatic', key: 'plugin_inspector.bond_aromatic', fallback: 'Aromatic' },
  { id: 'Wedge', key: 'plugin_inspector.bond_wedge', fallback: 'Wedge' },
  { id: 'Hash', key: 'plugin_inspector.bond_hash', fallback: 'Hash' },
  { id: 'Dative', key: 'plugin_inspector.bond_dative', fallback: 'Dative' },
];

export const InspectorPanel: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const spec = useStructureAnalysisStore();
  const toolbox = useToolboxStore();

  const [, setPluginVersion] = useState(0);
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      setPluginVersion((v) => v + 1);
    });
  }, []);

  const isCrystalInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.crystal_cell');
  const isBioInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.biomacromolecules');

  const selectedAtoms = store.molecule.atoms.filter((a) => store.selectedAtomIds.has(a.id));
  const selectedBonds = store.molecule.bonds.filter((b) => store.selectedBondIds.has(b.id));

  const isAtomSelected = selectedAtoms.length > 0;
  const isBondSelected = selectedBonds.length > 0;

  const focusedAtom = selectedAtoms[0];
  const focusedBond = selectedBonds[0];

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700 space-y-4">
      {isAtomSelected && focusedAtom ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
            <div className="text-[12px] font-bold text-indigo-700 flex items-center gap-1.5">
              <AtomIcon className="w-4 h-4 text-indigo-600" />
              <span>{t('plugin_inspector.atom_props', 'Atom Properties')}</span>
            </div>
            <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200">
              #{focusedAtom.id} {selectedAtoms.length > 1 ? `(+${selectedAtoms.length - 1})` : ''}
            </span>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">
              {t('plugin_inspector.element_label', 'Element')}
            </label>
            <div className="flex flex-wrap gap-1">
              {COMMON_ELEMENTS.map((el) => (
                <button
                  key={el}
                  onClick={() => store.updateAtom(focusedAtom.id, { element: el })}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border transition-colors ${
                    focusedAtom.element === el
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {el}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.charge_label', 'Formal Charge')}
              </label>
              <div className="flex items-center gap-1">
                {[-1, 0, 1].map((c) => (
                  <button
                    key={c}
                    onClick={() => store.updateAtom(focusedAtom.id, { charge: c })}
                    className={`flex-1 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                      focusedAtom.charge === c
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {c > 0 ? `+${c}` : c}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.hydrogens_label', 'Hydrogens')}
              </label>
              <select
                value={focusedAtom.explicit_hydrogens ?? ''}
                onChange={(e) =>
                  store.updateAtom(focusedAtom.id, {
                    explicit_hydrogens:
                      e.target.value === '' ? null : parseInt(e.target.value, 10),
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">{t('plugin_inspector.h_auto', 'Implicit (Auto)')}</option>
                <option value="0">0</option>
                <option value="1">1 (H)</option>
                <option value="2">2 (H₂)</option>
                <option value="3">3 (H₃)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.stereo_label', 'Enhanced Stereo')}
              </label>
              <select
                value={focusedAtom.enhanced_stereo || ''}
                onChange={(e) =>
                  store.updateAtom(focusedAtom.id, {
                    enhanced_stereo: (e.target.value as Atom['enhanced_stereo']) || null,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">{t('common.none', 'None')}</option>
                <option value="Absolute">{t('plugin_inspector.stereo_abs', 'Absolute')}</option>
                <option value="AND">{t('plugin_inspector.stereo_and', 'Racemic (AND)')}</option>
                <option value="OR">{t('plugin_inspector.stereo_or', 'Relative (OR)')}</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.isotope_label', 'Isotope')}
              </label>
              <input
                type="number"
                placeholder={t('plugin_inspector.isotope_natural', 'Natural')}
                value={focusedAtom.isotope ?? ''}
                onChange={(e) =>
                  store.updateAtom(focusedAtom.id, {
                    isotope: e.target.value ? parseInt(e.target.value, 10) : null,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">
              {t('plugin_inspector.custom_label', 'Custom Label')}
            </label>
            <input
              type="text"
              placeholder="OBz, COOMe, R1..."
              value={focusedAtom.custom_label || ''}
              onChange={(e) =>
                store.updateAtom(focusedAtom.id, { custom_label: e.target.value || undefined })
              }
              className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>

          <div className="text-[10px] text-slate-400 flex justify-between pt-1">
            <span>
              {t('plugin_inspector.coords_label', 'Pos')}: ({focusedAtom.pos[0].toFixed(0)},{' '}
              {focusedAtom.pos[1].toFixed(0)})
            </span>
          </div>
        </div>
      ) : null}

      {isBondSelected && focusedBond ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
            <div className="text-[12px] font-bold text-sky-700 flex items-center gap-1.5">
              <BondIcon className="w-4 h-4 text-sky-600" />
              <span>{t('plugin_inspector.bond_props', 'Bond Properties')}</span>
            </div>
            <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded border border-sky-200">
              #{focusedBond.id}
            </span>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">
              {t('plugin_inspector.bond_type_label', 'Bond Type')}
            </label>
            <select
              value={focusedBond.bond_type}
              onChange={(e) =>
                store.updateBond(focusedBond.id, { bond_type: e.target.value as BondType })
              }
              className="w-full py-1.5 px-2 bg-slate-50 border border-slate-200 rounded text-[11px] font-medium focus:outline-none focus:ring-1 focus:ring-sky-400"
            >
              {BOND_TYPES.map((bt) => (
                <option key={bt.id} value={bt.id}>
                  {t(bt.key, bt.fallback)}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.topology_label', 'Topology')}
              </label>
              <select
                value={focusedBond.topology || 'Any'}
                onChange={(e) =>
                  store.updateBond(focusedBond.id, {
                    topology: e.target.value as NonNullable<Bond['topology']>,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-sky-400"
              >
                <option value="Any">{t('plugin_inspector.topo_any', 'Any')}</option>
                <option value="Ring">{t('plugin_inspector.topo_ring', 'In Ring')}</option>
                <option value="Chain">{t('plugin_inspector.topo_chain', 'In Chain')}</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">
                {t('plugin_inspector.geom_stereo_label', 'Cis/Trans Stereo')}
              </label>
              <select
                value={focusedBond.stereo || 'None'}
                onChange={(e) =>
                  store.updateBond(focusedBond.id, {
                    stereo: e.target.value as NonNullable<Bond['stereo']>,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-sky-400"
              >
                <option value="None">{t('common.none', 'None')}</option>
                <option value="Cis">{t('plugin_inspector.stereo_cis', 'Cis / Z')}</option>
                <option value="Trans">{t('plugin_inspector.stereo_trans', 'Trans / E')}</option>
              </select>
            </div>
          </div>
        </div>
      ) : null}

      {store.molecule.brackets && store.molecule.brackets.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Square className="w-3.5 h-3.5 text-slate-600" />
            <span>{t('plugin_inspector.bracket_props', 'Brackets & Polymers')}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
            {store.molecule.brackets.map((brk) => (
              <div key={brk.id} className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700">
                  #{brk.id} ({brk.bracket_type})
                </span>
                <input
                  type="text"
                  placeholder="n"
                  value={brk.subscript || ''}
                  onChange={(e) => store.updateBracket(brk.id, { subscript: e.target.value })}
                  className="w-20 py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px] font-mono text-right"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {store.molecule.arrows && store.molecule.arrows.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <MoveRight className="w-3.5 h-3.5 text-slate-600" />
            <span>{t('plugin_inspector.arrow_props', 'Reaction Arrows')}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2 text-[11px]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">
                {t('plugin_inspector.stroke_style', 'Stroke Style:')}
              </span>
              <select
                value={store.currentCurveSettings.strokeStyle}
                onChange={(e) =>
                  store.setCurveSettings({
                    strokeStyle: e.target.value as CurveSettings['strokeStyle'],
                  })
                }
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="plain">{t('plugin_inspector.stroke_plain', 'Plain')}</option>
                <option value="dashed">{t('plugin_inspector.stroke_dashed', 'Dashed')}</option>
                <option value="bold">{t('plugin_inspector.stroke_bold', 'Bold')}</option>
                <option value="doubled">{t('plugin_inspector.stroke_doubled', 'Doubled')}</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">
                {t('plugin_inspector.arrowhead_end', 'Arrowhead:')}
              </span>
              <select
                value={store.currentCurveSettings.arrowheadEnd}
                onChange={(e) =>
                  store.setCurveSettings({
                    arrowheadEnd: e.target.value as CurveSettings['arrowheadEnd'],
                  })
                }
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="full">{t('plugin_inspector.head_full', 'Full')}</option>
                <option value="half_left">
                  {t('plugin_inspector.head_half_l', 'Half Left')}
                </option>
                <option value="half_right">
                  {t('plugin_inspector.head_half_r', 'Half Right')}
                </option>
                <option value="none">{t('common.none', 'None')}</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">
                {t('plugin_inspector.fill_style', 'Fill Style:')}
              </span>
              <select
                value={store.currentCurveSettings.fillStyle}
                onChange={(e) =>
                  store.setCurveSettings({
                    fillStyle: e.target.value as CurveSettings['fillStyle'],
                  })
                }
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="plain">{t('plugin_inspector.fill_plain', 'Plain')}</option>
                <option value="closed">{t('plugin_inspector.fill_closed', 'Closed')}</option>
                <option value="filled">{t('plugin_inspector.fill_filled', 'Filled')}</option>
                <option value="shaded">{t('plugin_inspector.fill_shaded', 'Shaded')}</option>
                <option value="faded">{t('plugin_inspector.fill_faded', 'Faded')}</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="bg-sky-50 border border-sky-200 rounded-lg p-2.5 space-y-2">
        <div className="font-semibold text-sky-900 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />{' '}
            {t('plugin_inspector.live_windows', 'Live Analysis Windows')}
          </span>
          <span className="text-[10px] bg-sky-200 text-sky-800 px-1.5 py-0.2 rounded font-mono">
            Live
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => toolbox.toggleToolbar('analysis_window')}
            className="py-1 px-1.5 rounded bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 font-medium text-[10px] flex items-center justify-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3 text-sky-600" />
            <span>{t('plugin_analysis.title', 'Structure Analysis')}</span>
          </button>
          <button
            onClick={() => toolbox.toggleToolbar('stoichiometry_window')}
            className="py-1 px-1.5 rounded bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 font-medium text-[10px] flex items-center justify-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3 text-sky-600" />
            <span>{t('plugin_inspector.stoich_btn', 'Stoichiometry')}</span>
          </button>
        </div>
      </div>

      {!isAtomSelected && !isBondSelected && (
        <>
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-slate-600" />
              <span>{t('plugin_inspector.brush_color', 'Brush & Color')}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">
                  {t('plugin_inspector.primary_color', 'Primary Color:')}
                </span>
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: store.currentColor }}
                  />
                  <span className="font-mono font-medium text-[11px]">{store.currentColor}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">
                  {t('plugin_inspector.active_tool', 'Active Tool:')}
                </span>
                <span className="font-mono text-sky-600 font-semibold text-[11px]">
                  {store.activeTool}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-slate-600" />
                <span>{t('plugin_inspector.typography', 'Typography')}</span>
              </span>
              <button
                onClick={() => store.setFontManagerOpen(true)}
                className="text-[10px] text-sky-600 hover:text-sky-800 underline"
              >
                {t('plugin_inspector.font_library', 'Fonts')}
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2 text-[11px]">
              <div className="space-y-1">
                <div className="flex justify-between text-slate-500 text-[10px]">
                  <span>{t('plugin_inspector.font_family', 'Font Family:')}</span>
                  <span className="font-mono text-slate-700">{store.currentFont.family}</span>
                </div>
                <select
                  value={store.currentFont.family}
                  onChange={(e) => store.setCurrentFont({ family: e.target.value })}
                  className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] font-sans focus:outline-none"
                >
                  <option value="Arial">Arial (ACS)</option>
                  <option value="Helvetica">Helvetica (Wiley / Nature)</option>
                  <option value="Times New Roman">Times New Roman (RSC)</option>
                  <option value="Inter">Inter</option>
                  <option value="Courier New">Courier New</option>
                  <option value="Georgia">Georgia</option>
                </select>
              </div>

              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">
                  {t('plugin_inspector.font_size', 'Font Size:')}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => store.adjustFontSize(-1)}
                    className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <input
                    type="number"
                    min="6"
                    max="72"
                    value={store.currentFont.size}
                    onChange={(e) =>
                      store.setCurrentFont({ size: parseInt(e.target.value, 10) || 12 })
                    }
                    className="flex-1 py-0.5 px-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-center focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400">pt</span>
                  <button
                    onClick={() => store.adjustFontSize(1)}
                    className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">
                  {t('plugin_inspector.font_style', 'Style:')}
                </span>
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.bold
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <BoldIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.italic
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <ItalicIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        subscript: !store.currentFont.subscript,
                        superscript: false,
                      })
                    }
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.subscript
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <SubscriptIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        superscript: !store.currentFont.superscript,
                        subscript: false,
                      })
                    }
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.superscript
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <SuperscriptIcon className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">
                  {t('plugin_inspector.alignment', 'Alignment:')}
                </span>
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={() => store.setTextAlignment('left')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      (store.currentFont.alignment || 'left') === 'left'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlignLeft className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('center')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'center'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlignCenter className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('right')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'right'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlignRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('justify')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'justify'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlignJustify className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <span className="text-slate-500 text-[10px]">
                  {t('plugin_inspector.line_spacing', 'Line Spacing:')}
                </span>
                <select
                  value={store.currentFont.lineSpacing || 1.2}
                  onChange={(e) => store.setLineSpacing(parseFloat(e.target.value))}
                  className="py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
                >
                  <option value="1.0">1.0x</option>
                  <option value="1.2">1.2x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2.0">2.0x</option>
                </select>
              </div>

              <button
                onClick={() => void autoFormatFormula()}
                className="w-full py-1 px-2 mt-1 rounded border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 flex items-center justify-center gap-1.5 text-[10px] font-medium transition-colors"
              >
                <Sparkles className="w-3 h-3 text-indigo-600" />
                <span>{t('plugin_inspector.auto_formula', 'Auto-Format Formula (⇧⌘F)')}</span>
              </button>
            </div>
          </div>

          {isCrystalInstalled && <CrystalCellInspector />}

          {isBioInstalled && <BiomacromoleculesInspector />}

          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <span>{t('plugin_inspector.canvas_summary', 'Canvas Summary')}</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('info_window.atoms', 'Atoms')}:</span>
                <span className="font-mono text-slate-800">{store.molecule.atoms.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('info_window.bonds', 'Bonds')}:</span>
                <span className="font-mono text-slate-800">{store.molecule.bonds.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('analysis.formula', 'Formula')}:</span>
                <span className="font-mono font-bold text-slate-800">
                  {spec.chemStats.subscript_formula || '—'}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
