import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  Grid,
  Palette,
  Ruler,
  Search,
  Settings2,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { useTranslation } from '@/i18n';
import { pluginRegistry } from '@/plugin/pluginRegistry';
import { stampSmiles } from '@/plugin/pluginSdk';
import { resolveChemicalName } from '@/api';
import { useStructureAnalysisStore } from '@/store/structureAnalysis';
import { CrystalCellInspector } from '@plugins/crystal_cell/ui/CrystalCellInspector';
import { BiomacromoleculesInspector } from '@plugins/biomacromolecules/ui/BiomacromoleculesInspector';
import type { JournalPreset } from '@/types/chem';

const JOURNAL_CARDS: { id: JournalPreset; label: string; sub: string }[] = [
  { id: 'ACS1996', label: 'ACS Document 1996', sub: '14.4 pt bond • Arial 10 pt' },
  { id: 'RSC2Col', label: 'RSC Standard', sub: '12.2 pt bond • Times 9 pt' },
  { id: 'NatureResearch', label: 'Nature Research', sub: '12.6 pt bond • Arial 8 pt' },
  { id: 'Wiley', label: 'Wiley Publication', sub: '14.2 pt bond • Helvetica 10 pt' },
  { id: 'ScienceOfSynthesis', label: 'Science of Synthesis', sub: '17.0 pt bond • Arial 10 pt' },
  { id: 'NewSlide', label: 'Presentation Slide', sub: '21.6 pt bold • Arial 14 pt' },
];

export const ContextualDocumentPane: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const spec = useStructureAnalysisStore();
  const { t } = useTranslation();

  const [tab, setTab] = useState<'doc' | 'lab'>('doc');
  const [nameQuery, setNameQuery] = useState('');
  const [nameHint, setNameHint] = useState<string | null>(null);
  const [, setPlugVer] = useState(0);

  useEffect(() => {
    return pluginRegistry.subscribe(() => setPlugVer((v) => v + 1));
  }, []);

  const isCrystalInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.crystal_cell');
  const isBioInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.biomacromolecules');
  const isTlcInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.chromatography');
  const isOrbitalsInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.orbitals');
  const isStoichInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.stoichiometry');
  const isPeriodicInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.periodic_table');
  const hasAnyDomainToolInstalled =
    isTlcInstalled || isOrbitalsInstalled || isStoichInstalled || isPeriodicInstalled;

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
      <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px] font-semibold">
        <button
          type="button"
          onClick={() => setTab('doc')}
          className={`py-1 rounded-md ${
            tab === 'doc' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          {t('plugin_inspector.doc_style_tab', 'Document & Style')}
        </button>
        <button
          type="button"
          onClick={() => setTab('lab')}
          className={`py-1 rounded-md ${
            tab === 'lab' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
          }`}
        >
          {t('plugin_inspector.lab_tools_tab', 'Science & Lab Tools')}
        </button>
      </div>

      {tab === 'doc' ? (
        <div className="space-y-3">
          {/* Journal Style Presets */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                <span>Journal Style Sheet</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('chemdraw-open-document-settings'))
                }
                className="text-[10px] text-sky-700 hover:underline flex items-center gap-0.5"
              >
                <Settings2 className="w-3 h-3" />
                <span>Settings</span>
              </button>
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

          {/* Default Drawing Brush & Page Guides */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="font-bold text-slate-800 flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-slate-600" />
              <span>Canvas Guides &amp; Defaults</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[11px]">Default Ink Color</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={store.currentColor}
                  onChange={(e) => store.setCurrentColor(e.target.value)}
                  className="w-6 h-6 rounded border border-slate-200 p-0.5 bg-white cursor-pointer"
                />
                <span className="font-mono text-[10px] text-slate-600">{store.currentColor}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1 text-[10px]">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'))}
                className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center gap-1"
              >
                <Grid className="w-3 h-3 text-slate-500" /> Grid
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'))}
                className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center gap-1"
              >
                <Compass className="w-3 h-3 text-slate-500" /> Cross
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'))}
                className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center gap-1"
              >
                <Ruler className="w-3 h-3 text-slate-500" /> Ruler
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-0.5 text-[10px]">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'))}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 font-medium"
              >
                Page Setup...
              </button>
              <button
                type="button"
                onClick={() => store.setFontManagerOpen(true)}
                className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 font-medium"
              >
                Font Manager...
              </button>
            </div>
          </div>

          {/* Document Summary */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-[11px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                XCDX Document Summary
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
              <span className="text-slate-500">Atoms / Bonds</span>
              <span className="font-mono font-semibold text-slate-800">
                {store.molecule.atoms.length} / {store.molecule.bonds.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Texts / Graphics</span>
              <span className="font-mono font-semibold text-slate-800">
                {(store.molecule.texts || []).length} /{' '}
                {(store.molecule.arrows || []).length +
                  (store.molecule.brackets || []).length +
                  (store.molecule.shapes || []).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Formula</span>
              <span className="font-mono font-bold text-emerald-700">
                {spec.chemStats.subscript_formula || '—'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Quick Name / SMILES to Structure */}
          <div className="p-2.5 rounded-lg bg-sky-50/70 border border-sky-200 space-y-1.5">
            <div className="font-bold text-sky-900 flex items-center gap-1">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>Quick Name / SMILES → Structure</span>
            </div>
            <div className="flex gap-1">
              <input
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
                Insert
              </button>
            </div>
            {nameHint && <div className="text-[10px] font-mono text-sky-700">Stamped: {nameHint}</div>}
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
                  <span>TLC Plate Tool</span>
                </button>
              )}
              {isOrbitalsInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('orbitals')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-blue-600" />
                  <span>Orbital Stamper</span>
                </button>
              )}
              {isStoichInstalled && (
                <button
                  type="button"
                  onClick={() => toolbox.toggleToolbar('stoichiometry_window')}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-600" />
                  <span>Stoichiometry Win</span>
                </button>
              )}
              {isPeriodicInstalled && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'))}
                  className="py-1.5 px-2 rounded bg-white hover:bg-slate-50 border border-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Grid className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Periodic Table</span>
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
