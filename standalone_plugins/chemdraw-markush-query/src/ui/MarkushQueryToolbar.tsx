import React, { useState } from 'react';
import { useTranslation } from '@/i18n';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import {
  Network,
  FileSpreadsheet,
  Plus,
  Trash2,
  Download,
  SlidersHorizontal,
  GitBranch,
  LayoutGrid,
} from 'lucide-react';
import { stampSmiles } from '@/plugin/pluginSdk';
import { docApplyStructureAction, moleculeToSmiles } from '@/api';
import {
  markushEnumerateLibrary,
  type MarkushEnumeratedItemDto,
  type RLogicRuleDto,
} from '@/api/modules/domainCalculations';
import {
  addMultiCenterAttachment,
  addVariableAttachment,
  expandGenericStructure,
} from '@/plugin/structureActions';
import { notificationService } from '@/services/notificationService';
import { useDocumentStore } from '@/store';
import type { ChemTool } from '@/types/chem';

interface QueryBrushItem {
  id: string;
  defaultName: string;
  tool?: ChemTool;
  wildcardSmiles?: string;
  defaultDesc: string;
}

const QUERY_ITEMS: QueryBrushItem[] = [
  { id: 'C', defaultName: 'Carbon (C)', tool: 'atom_c', defaultDesc: 'Standard carbon atom brush' },
  { id: 'N', defaultName: 'Nitrogen (N)', tool: 'atom_n', defaultDesc: 'Standard nitrogen heteroatom brush' },
  { id: 'O', defaultName: 'Oxygen (O)', tool: 'atom_o', defaultDesc: 'Standard oxygen heteroatom brush' },
  { id: 'S', defaultName: 'Sulfur (S)', tool: 'atom_s', defaultDesc: 'Standard sulfur heteroatom brush' },
  { id: 'P', defaultName: 'Phosphorus (P)', tool: 'atom_p', defaultDesc: 'Standard phosphorus heteroatom brush' },
  { id: 'X', defaultName: 'Halogen (X)', wildcardSmiles: 'C[Cl]', defaultDesc: 'Generic halogen query group (F, Cl, Br, I)' },
  { id: 'A', defaultName: 'Any Atom (A)', wildcardSmiles: '[*]', defaultDesc: 'Any non-hydrogen heavy atom wildcard' },
  { id: 'Q', defaultName: 'Heteroatom (Q)', wildcardSmiles: '[#7,#8,#16]', defaultDesc: 'Any non-C/H heteroatom wildcard' },
  { id: 'M', defaultName: 'Metal (M)', wildcardSmiles: '[Fe]', defaultDesc: 'Transition metal center wildcard' },
  { id: 'R1', defaultName: 'Substituent R1', wildcardSmiles: 'c1ccccc1[R1]', defaultDesc: 'Markush R-group 1' },
  { id: 'R2', defaultName: 'Substituent R2', wildcardSmiles: '[R2]', defaultDesc: 'Markush R-group 2' },
  { id: 'R3', defaultName: 'Substituent R3', wildcardSmiles: '[R3]', defaultDesc: 'Markush R-group 3' },
  { id: 'R4', defaultName: 'Substituent R4', wildcardSmiles: '[R4]', defaultDesc: 'Markush R-group 4' },
];

interface RGroupRow {
  label: string;
  variants: string;
}

export const MarkushQueryToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [coreScaffold, setCoreScaffold] = useState<string>('c1c([R1])ccc([R2])c1');
  const [rGroupRows, setRGroupRows] = useState<RGroupRow[]>([
    { label: 'R1', variants: 'H, C, CC, OC, Cl, F' },
    { label: 'R2', variants: 'H, C(=O)O, [N+](=O)[O-], C#N' },
  ]);
  const [enumeratedList, setEnumeratedList] = useState<MarkushEnumeratedItemDto[]>([]);
  const [sdfContent, setSdfContent] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showRLogic, setShowRLogic] = useState<boolean>(false);
  const [rLogicRules, setRLogicRules] = useState<RLogicRuleDto[]>([
    { r_group: 'R1', occurrence: '0, 1', rest_h: true, if_then: '' },
    { r_group: 'R2', occurrence: '0, 1', rest_h: true, if_then: '' },
  ]);
  const [metalCenter, setMetalCenter] = useState<string>('Fe');
  const [varLabel, setVarLabel] = useState<string>('R');

  const selectedAtomIds = Array.from(store.selectedAtomIds);

  const handleQueryAtomClick = async (q: QueryBrushItem) => {
    const localizedName = t(`plugin.query.${q.id}.name`, q.defaultName);
    const doc = store.activeDoc;

    // Authoritative backend replacement when atoms are selected (zero direct frontend Molecule mutation)
    if (doc && selectedAtomIds.length > 0) {
      const res = await docApplyStructureAction(
        doc.id,
        'replace_atom_elements',
        selectedAtomIds,
        [],
        q.id
      );
      if (res) {
        await store.syncBackendState(doc.id, res.document_state);
      }
      notificationService.success(
        t('plugin.query.marked_atoms', 'Marked {count} selected atom(s) as [{id}]', {
          count: selectedAtomIds.length,
          id: q.id,
        }),
        { source: 'Markush' }
      );
      return;
    }

    if (q.tool) {
      store.setActiveTool(q.tool);
      notificationService.info(
        t('plugin.query.activated_tool', 'Activated query tool: {name}', { name: localizedName }),
        { source: 'Markush' }
      );
    } else {
      // Append placeholder token to core scaffold if R1..R4 or stamp fragment onto canvas
      if (q.id.startsWith('R') && !coreScaffold.includes(`[${q.id}]`)) {
        setCoreScaffold((prev) => `${prev}([${q.id}])`);
        if (!rGroupRows.some((r) => r.label === q.id)) {
          setRGroupRows((prev) => [...prev, { label: q.id, variants: 'H, C, F, Cl' }]);
        }
        notificationService.info(
          t('plugin.markush.added_r_placeholder', 'Added [{id}] substituent site to scaffold', {
            id: q.id,
          }),
          { source: 'Markush' }
        );
      } else if (q.wildcardSmiles) {
        await stampSmiles(q.wildcardSmiles, undefined, localizedName);
      }
    }
  };

  const handleExtractFromCanvas = async () => {
    const doc = store.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) {
      notificationService.warning(
        t('plugin.markush.empty_canvas_warn', 'Draw or select a core structure on canvas first'),
        { source: 'Markush' }
      );
      return;
    }
    try {
      const smiles = await moleculeToSmiles(doc.molecule);
      if (smiles && smiles.trim()) {
        setCoreScaffold(smiles.trim());
        notificationService.success(
          t('plugin.markush.extracted_scaffold', 'Extracted scaffold SMILES from canvas'),
          { source: 'Markush' }
        );
      }
    } catch {
      notificationService.warning(
        t('plugin.markush.extract_failed', 'Unable to extract SMILES from current canvas'),
        { source: 'Markush' }
      );
    }
  };

  const handleAddRGroupRow = () => {
    const nextIdx = rGroupRows.length + 1;
    if (nextIdx > 6) return;
    const nextLabel = `R${nextIdx}`;
    setRGroupRows((prev) => [...prev, { label: nextLabel, variants: 'H, C, OC, F' }]);
  };

  const handleRemoveRGroupRow = (label: string) => {
    if (rGroupRows.length <= 1) return;
    setRGroupRows((prev) => prev.filter((r) => r.label !== label));
  };

  const handleUpdateRGroupVariants = (label: string, variants: string) => {
    setRGroupRows((prev) =>
      prev.map((row) => (row.label === label ? { ...row, variants } : row))
    );
  };

  const runEnumeration = async () => {
    const rGroups = rGroupRows.map((row) => ({
      label: row.label,
      substituents: row.variants
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    }));
    const activeRules = rLogicRules.filter(
      (rl) => rl.if_then.trim() !== '' || rl.occurrence.trim() !== '0, 1' || !rl.rest_h
    );
    const res = await markushEnumerateLibrary(
      coreScaffold,
      rGroups,
      store.activeDoc?.id ?? null,
      activeRules.length > 0 ? activeRules : null
    );
    if (!res) return null;
    setEnumeratedList(res.items);
    setSdfContent(res.sdf_content);
    setIsExpanded(true);
    return res;
  };

  const handleEnumerate = async () => {
    const res = await runEnumeration();
    if (res) {
      notificationService.success(
        t('plugin.markush.enum_toast', 'Enumerated {count} Markush structures', {
          count: res.items.length,
        }),
        { source: 'Markush' }
      );
    }
  };

  const handleStampCompound = async (mol: MarkushEnumeratedItemDto) => {
    await stampSmiles(mol.smiles, undefined, `Markush #${mol.index} (${mol.labels_summary})`);
  };

  const handleExportSDF = async () => {
    let sdf = sdfContent;
    let count = enumeratedList.length;
    if (!sdf) {
      const res = await runEnumeration();
      if (!res) return;
      sdf = res.sdf_content;
      count = res.items.length;
    }
    if (!sdf) return;

    const blob = new Blob([sdf], { type: 'chemical/x-mdl-sdfile;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markush_library_${count}_compounds.sdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    notificationService.success(
      t('plugin.markush.export_sdf_toast', 'Exported SD library ({count} compounds)', { count }),
      { source: 'Markush' }
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="markush_query"
      title={t('plugin.markush.title', 'Markush & Query Tools')}
      defaultWidth={276}
      minWidth={220}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        {/* 1. Query Atom & R-Group Tagging Strip (merged from query_tools) */}
        <div className="border border-slate-200 rounded-lg p-1.5 bg-slate-50/70 space-y-1">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-slate-600">
              {t('plugin.markush.query_atoms_header', 'Query & R-Group Tags')}
            </span>
            {selectedAtomIds.length > 0 && (
              <span className="text-purple-700 font-mono font-semibold">
                {t('plugin.markush.replace_selected_count', 'Replace {count} sel.', {
                  count: selectedAtomIds.length,
                })}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {QUERY_ITEMS.map((q) => {
              const isActive = Boolean(q.tool && store.activeTool === q.tool);
              const localizedName = t(`plugin.query.${q.id}.name`, q.defaultName);
              const localizedDesc = t(`plugin.query.${q.id}.desc`, q.defaultDesc);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => void handleQueryAtomClick(q)}
                  className={`h-6 min-w-6 px-1.5 rounded border text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-purple-600 text-white border-purple-700 shadow-2xs'
                      : q.id.startsWith('R')
                        ? 'bg-purple-50 text-purple-800 border-purple-200 hover:bg-purple-100'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                  title={`${localizedName}\n${localizedDesc}`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1b. Organometallic Multi-Center & Variable Positional Attachment */}
        <div className="border border-slate-200 rounded-lg p-1.5 bg-slate-50/70 space-y-1">
          <div className="text-[10px] font-semibold text-slate-600 flex items-center gap-1">
            <GitBranch className="w-3 h-3 text-purple-600" />
            <span>{t('plugin.markush.coord_var_header', 'Multi-Center & Variable Bonds')}</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div className="flex gap-0.5">
              <select
                value={metalCenter}
                onChange={(e) => setMetalCenter(e.target.value)}
                className="py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px] font-mono"
              >
                {['Fe', 'Ru', 'Cr', 'Pd', 'Pt', 'Co', 'Ni'].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => addMultiCenterAttachment(metalCenter)}
                className="flex-1 py-0.5 px-1 rounded bg-white hover:bg-purple-50 border border-slate-200 text-slate-700 font-semibold text-[9.5px] truncate cursor-pointer"
                title={t(
                  'plugin.markush.multicenter_tip',
                  'Attach organometallic eta-centroid coordination node to selected ring'
                )}
              >
                {t('plugin.markush.multicenter_btn', 'Multi-Center')}
              </button>
            </div>
            <div className="flex gap-0.5">
              <input
                type="text"
                value={varLabel}
                onChange={(e) => setVarLabel(e.target.value)}
                className="w-8 py-0.5 px-1 bg-white border border-slate-200 rounded text-[10px] font-mono text-center"
              />
              <button
                type="button"
                onClick={() => addVariableAttachment(varLabel)}
                className="flex-1 py-0.5 px-1 rounded bg-white hover:bg-purple-50 border border-slate-200 text-slate-700 font-semibold text-[9.5px] truncate cursor-pointer"
                title={t(
                  'plugin.markush.variable_tip',
                  'Add positional variation bond across selected ring atoms'
                )}
              >
                {t('plugin.markush.variable_btn', 'Variable Pos')}
              </button>
            </div>
          </div>
        </div>

        {/* 2. Core Scaffold SMILES + Extract from Canvas */}
        <div className="space-y-0.5">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-semibold text-slate-600">
              {t('plugin.markush.scaffold_label', 'Core Scaffold SMILES:')}
            </label>
            <button
              type="button"
              onClick={() => void handleExtractFromCanvas()}
              className="text-[10px] text-purple-600 hover:text-purple-800 font-medium flex items-center gap-0.5 cursor-pointer hover:underline"
              title={t('plugin.markush.from_canvas_tip', 'Extract scaffold SMILES from active canvas molecule')}
            >
              <Download className="w-2.5 h-2.5" />
              <span>{t('plugin.markush.from_canvas_btn', 'From Canvas')}</span>
            </button>
          </div>
          <input
            type="text"
            value={coreScaffold}
            onChange={(e) => setCoreScaffold(e.target.value)}
            className="w-full py-0.5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-purple-900 focus:outline-none focus:ring-1 focus:ring-purple-400"
          />
        </div>

        {/* 3. Dynamic R1..Rn Substituent Definitions */}
        <div className="border border-purple-100 rounded-lg p-1.5 bg-purple-50/40 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-purple-900">
              {t('plugin.markush.rgroups_header', 'R-Group Substituents')}
            </span>
            {rGroupRows.length < 6 && (
              <button
                type="button"
                onClick={handleAddRGroupRow}
                className="text-[10px] text-purple-700 hover:text-purple-900 font-semibold flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>R{rGroupRows.length + 1}</span>
              </button>
            )}
          </div>

          {rGroupRows.map((row) => (
            <div key={row.label} className="flex items-center gap-1">
              <span className="w-6 text-[10px] font-mono font-bold text-purple-800 shrink-0">
                {row.label}:
              </span>
              <input
                type="text"
                value={row.variants}
                onChange={(e) => handleUpdateRGroupVariants(row.label, e.target.value)}
                className="flex-1 py-0.5 px-1.5 bg-white border border-purple-200 rounded text-[10px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
              {rGroupRows.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveRGroupRow(row.label)}
                  className="text-slate-400 hover:text-rose-600 p-0.5 shrink-0 cursor-pointer"
                  title={t('common.delete', 'Delete')}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}

          <div className="flex items-center justify-between pt-0.5">
            <button
              type="button"
              onClick={() => setShowRLogic((v) => !v)}
              className="text-[10px] text-purple-700 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>{t('plugin.markush.r_logic_toggle', 'R-Logic Conditions')}</span>
            </button>
          </div>

          {showRLogic && (
            <div className="space-y-1 p-1.5 rounded bg-white/90 border border-purple-200 text-[9.5px]">
              {rGroupRows.map((row) => {
                const existing = rLogicRules.find((rl) => rl.r_group === row.label) || {
                  r_group: row.label,
                  occurrence: '0, 1',
                  rest_h: true,
                  if_then: '',
                };
                const updateRule = (patch: Partial<RLogicRuleDto>) => {
                  setRLogicRules((prev) => {
                    const others = prev.filter((x) => x.r_group !== row.label);
                    return [...others, { ...existing, ...patch }];
                  });
                };
                return (
                  <div key={`rl_${row.label}`} className="grid grid-cols-12 gap-1 items-center">
                    <span className="col-span-2 font-mono font-bold text-purple-800">
                      {row.label}
                    </span>
                    <select
                      value={existing.occurrence}
                      onChange={(e) => updateRule({ occurrence: e.target.value })}
                      className="col-span-3 py-0.5 px-0.5 border border-slate-200 rounded bg-white font-mono"
                      title="Occurrence"
                    >
                      <option value="0, 1">0, 1</option>
                      <option value="1">1</option>
                      <option value=">0">&gt;0</option>
                      <option value="0">0</option>
                    </select>
                    <label className="col-span-3 flex items-center gap-0.5 truncate">
                      <input
                        type="checkbox"
                        checked={existing.rest_h}
                        onChange={(e) => updateRule({ rest_h: e.target.checked })}
                      />
                      <span>RestH</span>
                    </label>
                    <input
                      type="text"
                      value={existing.if_then}
                      onChange={(e) => updateRule({ if_then: e.target.value })}
                      placeholder="IF R1"
                      className="col-span-4 py-0.5 px-1 border border-slate-200 rounded font-mono"
                    />
                  </div>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-3 gap-1 pt-0.5">
            <button
              type="button"
              onClick={() => void handleEnumerate()}
              className="py-1 px-1 rounded bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors shadow-2xs cursor-pointer"
              title={t('plugin.markush.enumerate_tooltip', 'Combinatorially enumerate Markush library')}
            >
              <Network className="w-3 h-3" />
              <span>{t('plugin.markush.enumerate_btn', 'Enumerate')}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                expandGenericStructure(
                  JSON.stringify({
                    scaffold_smiles: coreScaffold,
                    r_groups: rGroupRows.map((row) => ({
                      label: row.label,
                      substituents: row.variants
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })),
                    r_logic_rules: rLogicRules,
                  })
                )
              }
              className="py-1 px-1 rounded bg-white hover:bg-purple-50 border border-purple-200 text-purple-800 font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
              title={t('plugin.markush.expand_grid_tip', 'Stamp enumerated Markush grid onto canvas')}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>{t('plugin.markush.expand_grid_btn', '+Canvas')}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleExportSDF()}
              className="py-1 px-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
              title={t('plugin.markush.export_sdf_tooltip', 'Export enumerated library as V2000 SDF')}
            >
              <FileSpreadsheet className="w-3 h-3 text-purple-600" />
              <span>SDF</span>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 px-0.5">
              <span>
                {t('plugin.markush.results_header', 'Library ({count}):', {
                  count: enumeratedList.length,
                })}
              </span>
              <span className="text-purple-600 font-mono">
                {t('plugin.markush.click_to_stamp', 'Click to insert')}
              </span>
            </div>
            <div className="max-h-36 overflow-y-auto space-y-1 border border-slate-200 rounded-lg p-1 bg-slate-50/70">
              {enumeratedList.map((mol) => (
                <div
                  key={mol.index}
                  onClick={() => void handleStampCompound(mol)}
                  className="p-1 rounded bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 cursor-pointer transition-all flex items-center justify-between shadow-2xs group"
                  title={mol.smiles}
                >
                  <div className="flex items-center gap-1.5 truncate flex-1 min-w-0 pr-1">
                    <span className="text-[9px] font-bold text-purple-700 font-mono">#{mol.index}</span>
                    <span className="text-[9px] text-slate-500 font-medium">{mol.labels_summary}</span>
                    <span className="text-[9px] font-mono text-slate-400 truncate">{mol.smiles}</span>
                  </div>
                  <span className="text-[9px] text-purple-600 font-semibold shrink-0 group-hover:underline">
                    {t('plugin.bio.stamp_btn', 'Insert')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
