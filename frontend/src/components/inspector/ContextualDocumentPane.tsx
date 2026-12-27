import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BookMarked,
  BookOpen,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  Grid,
  Ruler,
  Search,
  Settings2,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useToolboxStore } from '../../store/toolboxStore';
import { useTranslation } from '../../i18n';
import { pluginRegistry } from '../../plugin/pluginRegistry';
import { stampSmiles } from '../../plugin/pluginSdk';
import { resolveChemicalName } from '../../api';
import { useStructureAnalysisStore } from '../../store/structureAnalysis';
import { CrystalCellInspector } from '@plugins/crystal_cell/ui/CrystalCellInspector';
import { BiomacromoleculesInspector } from '@plugins/biomacromolecules/ui/BiomacromoleculesInspector';
import type { JournalPreset } from '../../types/chem';
import { InlineColorPaletteCard } from './InlineColorPaletteCard';
import { InlineFontTypographyCard } from './InlineFontTypographyCard';
import { AnalysisAndPropertiesSection } from './AnalysisAndPropertiesSection';
import { StructureDiagnosticsCard } from './StructureDiagnosticsCard';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

const JOURNAL_CARDS: { id: JournalPreset; label: string; sub: string }[] = [
  { id: 'ACS1996', label: 'ACS Document 1996', sub: '14.4 pt bond • Arial 10 pt' },
  { id: 'RSC2Col', label: 'RSC Standard', sub: '12.2 pt bond • Times 9 pt' },
  { id: 'NatureResearch', label: 'Nature Research', sub: '12.6 pt bond • Arial 8 pt' },
  { id: 'Wiley', label: 'Wiley Publication', sub: '14.2 pt bond • Helvetica 10 pt' },
  { id: 'ScienceOfSynthesis', label: 'Science of Synthesis', sub: '17.0 pt bond • Arial 10 pt' },
  { id: 'NewSlide', label: 'Presentation Slide', sub: '21.6 pt bold • Arial 14 pt' },
];

export type DocumentSubTab = 'style' | 'analysis' | 'lab';

export interface ContextualDocumentPaneProps {
  requestedTab?: DocumentSubTab | null;
}

export const ContextualDocumentPane: React.FC<ContextualDocumentPaneProps> = ({
  requestedTab = null,
}) => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const spec = useStructureAnalysisStore();
  const { t } = useTranslation();

  const [tab, setTab] = useState<DocumentSubTab>(requestedTab ?? 'style');
  const [expandThermoByDefault, setExpandThermoByDefault] = useState(false);
  const [expandDiagnostics, setExpandDiagnostics] = useState(false);
  const [nameQuery, setNameQuery] = useState('');
  const [nameHint, setNameHint] = useState<string | null>(null);
  const [, setPlugVer] = useState(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (requestedTab) {
      setTab(requestedTab);
    }
  }, [requestedTab]);

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (!detail) return;
      if (detail.target === 'analysis') {
        setTab('analysis');
      } else if (detail.target === 'diagnostics') {
        setExpandDiagnostics(true);
        setTab('analysis');
      } else if (detail.target === 'properties') {
        setExpandThermoByDefault(true);
        setTab('analysis');
      } else if (detail.target === 'naming') {
        setTab('lab');
        if (detail.prefillText) {
          setNameQuery(detail.prefillText);
        }
        setTimeout(() => nameInputRef.current?.focus(), 40);
      } else if (detail.target === 'color' || detail.target === 'font') {
        setTab('style');
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
  }, []);

  useEffect(() => {
    return pluginRegistry.subscribe(() => setPlugVer((v) => v + 1));
  }, []);

  const isCrystalInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.crystal_cell');
  const isBioInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.biomacromolecules');
  const isTlcInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.chromatography');
  const isOrbitalsInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.orbitals');
  const isStoichInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.stoichiometry');
  const isPeriodicInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.periodic_table');
  const isMetaInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.object_metadata');
  const isFramesInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.publication_frames');
  const isNicknamesInstalled = pluginRegistry.isPluginInstalled(
    'chemdraw.plugin.nicknames_dictionary'
  );
  const isNmrInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.nmr_spectroscopy');
  const hasAnyDomainToolInstalled =
    isTlcInstalled ||
    isOrbitalsInstalled ||
    isStoichInstalled ||
    isPeriodicInstalled ||
    isMetaInstalled ||
    isFramesInstalled ||
    isNicknamesInstalled ||
    isNmrInstalled;

  const handleQuickNameInsert = async () => {
    const q = nameQuery.trim();
    if (!q) return;
    try {
      const resolved = await resolveChemicalName(q);
      if (resolved?.smiles) {
        await stampSmiles(resolved.smiles, undefined, resolved.matched_name);
        setNameHint(`${resolved.matched_name} (${resolved.formula})`);
        setNameQuery('');
      }
    } catch {
      await stampSmiles(q);
    }
  };

  return (
    <div className="space-y-3 text-xs">
      {/* 3-Tab Contextual Document Switcher: Style & Theme | Analysis & Props | Lab Tools */}
      <div className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] font-semibold">
        <button
          type="button"
          onClick={() => setTab('style')}
          className={`py-1 px-1 rounded-md truncate ${
            tab === 'style' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          {t('inspector.doc_tab_style', 'Style & Theme')}
        </button>
        <button
          type="button"
          onClick={() => setTab('analysis')}
          className={`py-1 px-1 rounded-md truncate ${
            tab === 'analysis'
              ? 'bg-white text-emerald-700 shadow-2xs font-bold'
              : 'text-slate-600'
          }`}
        >
          {t('inspector.doc_tab_analysis', 'Analysis & Props')}
        </button>
        <button
          type="button"
          onClick={() => setTab('lab')}
          className={`py-1 px-1 rounded-md truncate ${
            tab === 'lab' ? 'bg-white text-sky-700 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          {t('inspector.doc_tab_lab', 'Lab Tools')}
        </button>
      </div>

      {tab === 'style' && (
        <div className="space-y-3">
          {/* Journal Style Presets */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                <span>{t('inspector.journal_sheet_title', 'Journal Style Sheet')}</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void store.browseStationeryFile(false)}
                  className="text-[10px] text-slate-600 hover:text-sky-700 hover:underline"
                >
                  {t('inspector.apply_style_file_btn', 'From File...')}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'))
                  }
                  className="text-[10px] text-sky-700 hover:underline flex items-center gap-0.5"
                >
                  <Settings2 className="w-3 h-3" />
                  <span>{t('inspector.doc_settings_short', 'Settings')}</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {JOURNAL_CARDS.map((jc) => (
                <button
                  key={jc.id}
                  type="button"
                  onClick={() => store.applyJournalPreset(jc.id, undefined, true)}
                  className="p-1.5 rounded bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 text-left transition-colors"
                >
                  <div className="font-semibold text-slate-800 text-[10px] truncate">
                    {jc.label}
                  </div>
                  <div className="text-[9px] text-slate-400 truncate">{jc.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Fused Color Palette & Themes Card */}
          <InlineColorPaletteCard />

          {/* Fused Typography & System Fonts Card */}
          <InlineFontTypographyCard />

          {/* Page Guides & Setup */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <Ruler className="w-3.5 h-3.5 text-slate-600" />
                <span>{t('inspector.canvas_guides_title', 'Canvas Guides & Page')}</span>
              </span>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'))}
                className="text-[10px] text-sky-700 hover:underline font-medium"
              >
                {t('inspector.page_setup_btn', 'Page Setup...')}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1 text-[10px]">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'))}
                className={`py-1 px-1.5 rounded border flex items-center justify-center gap-1 ${
                  toolbox.showGrid
                    ? 'bg-sky-50 border-sky-300 text-sky-800 font-semibold'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                <Grid className="w-3 h-3" />
                <span>{t('inspector.guide_grid', 'Grid')}</span>
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'))}
                className={`py-1 px-1.5 rounded border flex items-center justify-center gap-1 ${
                  toolbox.showCrosshair
                    ? 'bg-sky-50 border-sky-300 text-sky-800 font-semibold'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>{t('inspector.guide_cross', 'Cross')}</span>
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'))}
                className={`py-1 px-1.5 rounded border flex items-center justify-center gap-1 ${
                  toolbox.showRuler
                    ? 'bg-sky-50 border-sky-300 text-sky-800 font-semibold'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                <Ruler className="w-3 h-3" />
                <span>{t('inspector.guide_ruler', 'Ruler')}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-0.5 text-[10px]">
              <button
                type="button"
                onClick={() => store.toggleShowStereochemistry()}
                className={`py-1 px-2 rounded border font-medium truncate ${
                  store.activeDoc?.style?.show_stereochemistry
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                {t('inspector.show_stereo_btn', 'R/S & E/Z Stereo')}
              </button>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('chemdraw-open-fixed-parameters-dialog'))
                }
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium truncate"
              >
                {t('inspector.fixed_constraints_btn', 'Fixed Constraints...')}
              </button>
            </div>
          </div>

          {/* Document Summary */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-[11px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                {t('inspector.doc_summary_title', 'XCDX Document Summary')}
              </span>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('chemdraw-open-document-properties'))
                }
                className="text-[10px] text-sky-700 hover:underline font-medium cursor-pointer"
              >
                {t('plugin_inspector.doc_properties_btn', 'Properties...')}
              </button>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t('inspector.atoms_bonds_count', 'Atoms / Bonds')}</span>
              <span className="font-mono font-semibold text-slate-800">
                {store.molecule.atoms.length} / {store.molecule.bonds.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">
                {t('inspector.texts_graphics_count', 'Texts / Graphics')}
              </span>
              <span className="font-mono font-semibold text-slate-800">
                {(store.molecule.texts || []).length} /{' '}
                {(store.molecule.arrows || []).length +
                  (store.molecule.brackets || []).length +
                  (store.molecule.shapes || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t('inspector.total_formula', 'Total Formula')}</span>
              <button
                type="button"
                onClick={() => setTab('analysis')}
                className="font-mono font-bold text-emerald-700 hover:underline"
              >
                {spec.chemStats.subscript_formula || '—'}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'analysis' && (
        <div className="space-y-3">
          <StructureDiagnosticsCard autoExpand={expandDiagnostics} />
          <AnalysisAndPropertiesSection defaultExpandThermo={expandThermoByDefault} />
        </div>
      )}

      {tab === 'lab' && (
        <div className="space-y-3">
          {/* Quick Name / SMILES to Structure */}
          <div className="p-2.5 rounded-lg bg-sky-50/70 border border-sky-200 space-y-1.5">
            <div className="font-bold text-sky-900 flex items-center gap-1">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>{t('inspector.quick_name_smiles', 'Quick Name / SMILES → Structure')}</span>
            </div>
            <div className="flex gap-1">
              <input
                ref={nameInputRef}
                type="text"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void handleQuickNameInsert();
                }}
                placeholder="aspirin, caffeine, benzene, CCO..."
                className="flex-1 py-1 px-2 bg-white border border-sky-200 rounded text-[11px] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => void handleQuickNameInsert()}
                className="px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-700 text-white font-semibold text-[10px]"
              >
                {t('inspector.insert_btn', 'Insert')}
              </button>
            </div>
            {nameHint && (
              <div className="text-[10px] font-mono text-sky-700">
                {t('inspector.stamped_hint', 'Stamped: {name}', { name: nameHint })}
              </div>
            )}
          </div>

          {/* Domain Tool Launchers (visible only for installed optional plugins) */}
          {hasAnyDomainToolInstalled && (
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              {isTlcInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('chromatography')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('inspector.tool_tlc', 'TLC Plate Tool')}</span>
                </button>
              )}
              {isOrbitalsInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('orbitals')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t('inspector.tool_orbitals', 'Orbital Stamper')}</span>
                </button>
              )}
              {isStoichInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('stoichiometry_window')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t('inspector.tool_stoich', 'Stoichiometry Win')}</span>
                </button>
              )}
              {isPeriodicInstalled && (
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'))
                  }
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Grid className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{t('inspector.tool_periodic', 'Periodic Table')}</span>
                </button>
              )}
              {isMetaInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('object_metadata')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-teal-600" />
                  <span>{t('inspector.tool_metadata', 'Object Metadata')}</span>
                </button>
              )}
              {isFramesInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('publication_frames')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-rose-600" />
                  <span>{t('inspector.tool_pub_frames', 'Publication Frames')}</span>
                </button>
              )}
              {isNicknamesInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('nicknames_dictionary')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('inspector.tool_nicknames', 'Nicknames Dict')}</span>
                </button>
              )}
              {isNmrInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('nmr_spectroscopy')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Activity className="w-3.5 h-3.5 text-sky-600" />
                  <span>{t('inspector.tool_nmr_workbench', 'NMR Workbench')}</span>
                </button>
              )}
            </div>
          )}

          {isBioInstalled && <BiomacromoleculesInspector />}
          {isCrystalInstalled && <CrystalCellInspector />}
        </div>
      )}
    </div>
  );
};
