import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { useStructureAnalysisStore, structureAnalysisStore } from './structureAnalysisStore';
import { PieChart, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';

export const AnalysisWindow: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const spec = useStructureAnalysisStore();
  const report = spec.report;
  const stats = spec.chemStats;
  const doc = store.activeDoc;
  const selAtoms = store.selectedAtomIds.size;
  const selBonds = store.selectedBondIds.size;

  const formatFormula = (formula: string) => {
    return formula.split(/(\d+)/).map((part, i) => {
      if (/^\d+$/.test(part)) {
        return (
          <sub key={i} className="text-[11px] bottom-[-2px]">
            {part}
          </sub>
        );
      }
      return part;
    });
  };

  const [decimals, setDecimals] = React.useState<number>(3);

  const handlePasteToCanvas = () => {
    if (!report && !stats.raw_formula) return;
    const formulaStr = report?.formula || stats.raw_formula || '—';
    const mwStr = (report?.molecular_weight || stats.molecular_weight || 0).toFixed(decimals);
    const exactStr = report?.exact_mass ? report.exact_mass.toFixed(decimals + 1) : '';
    const textLines = [
      `Formula: ${formulaStr}`,
      `MW: ${mwStr} g/mol`,
      exactStr ? `Exact Mass: ${exactStr} Da` : '',
    ]
      .filter(Boolean)
      .join('\n');

    store.addTextAnnotation({
      text: textLines,
      pos: [250, 250],
      fontSize: 12,
      fontFamily: 'Arial',
    });

    notificationService.info(
      t('plugin_analysis.pasted_msg', 'Analysis summary pasted onto canvas')
    );
  };

  const hasAtoms = (doc?.molecule.atoms.length ?? 0) > 0;

  return (
    <DockableToolbarFrame
      toolbarId="analysis_window"
      title={t('plugin_analysis.title', 'Structure Analysis')}
      defaultWidth={256}
      minWidth={200}
    >
      <div className="flex flex-col gap-2.5 w-full min-w-[200px] p-1 text-xs select-none">
        <div className="flex items-center justify-between gap-1 text-[11px] text-slate-600 bg-slate-50 p-1.5 rounded border border-slate-200">
          <span className="text-[10px] text-slate-500">
            {t('plugin_analysis.decimals', 'Decimals:')}
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4].map((d) => (
              <button
                key={d}
                onClick={() => setDecimals(d)}
                className={`w-5 h-5 rounded text-[10px] font-mono font-bold transition-colors ${
                  decimals === d
                    ? 'bg-sky-500 text-white'
                    : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {stats.is_selection && (
          <div className="px-2 py-1 bg-sky-50 border border-sky-200 rounded text-[11px] text-sky-700 flex items-center justify-between">
            <span className="font-medium">
              📌 {t('plugin_analysis.selection_scope', 'Selection Scope')}
            </span>
            <span className="font-mono text-[10px]">
              {t('plugin_analysis.selection_counts', '{atoms} atoms, {bonds} bonds', {
                atoms: selAtoms,
                bonds: selBonds,
              })}
            </span>
          </div>
        )}

        {report ? (
          <div className="space-y-2.5">
            <div className="bg-slate-50 border border-slate-200 rounded-md p-2.5 shadow-2xs">
              <div className="text-slate-500 text-[10px] font-medium mb-0.5">
                {t('analysis.formula', 'Formula')}
              </div>
              <div className="text-xl font-bold tracking-tight text-slate-900 font-mono mb-2">
                {formatFormula(report.formula || stats.subscript_formula || '—')}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200">
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                    {t('analysis.mw', 'Mol Weight')}
                  </div>
                  <div className="text-xs font-bold text-slate-800 font-mono">
                    {report.molecular_weight > 0
                      ? report.molecular_weight.toFixed(decimals)
                      : stats.molecular_weight > 0
                      ? stats.molecular_weight.toFixed(decimals)
                      : '—'}{' '}
                    <span className="text-[9px] text-slate-500 font-normal">g/mol</span>
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                    {t('analysis.exact_mass', 'Exact Mass')}
                  </div>
                  <div className="text-xs font-bold text-slate-800 font-mono">
                    {report.exact_mass > 0 ? report.exact_mass.toFixed(decimals + 1) : '—'}{' '}
                    <span className="text-[9px] text-slate-500 font-normal">Da</span>
                  </div>
                </div>
              </div>
            </div>

            {report.elemental_analysis && report.elemental_analysis.length > 0 && (
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <PieChart className="w-3 h-3 text-emerald-600" />
                  <span>{t('plugin_analysis.elem_composition', 'Elemental Composition (%)')}</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-md p-2 space-y-1.5 shadow-2xs">
                  {report.elemental_analysis.map(([elem, pct]: [string, number]) => (
                    <div key={elem}>
                      <div className="flex justify-between text-[11px] mb-0.5">
                        <span className="font-bold text-slate-800 font-mono">{elem}</span>
                        <span className="text-slate-600 font-mono">{pct.toFixed(2)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-500 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                {report.valence_warnings.length > 0 ? (
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                ) : (
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                )}
                <span>{t('plugin_analysis.valence_checks', 'Valence Checks')}</span>
              </div>

              {report.valence_warnings.length === 0 ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-md p-1.5 text-emerald-800 flex items-center gap-1.5 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                  <span>{t('plugin_analysis.valence_ok', 'All atomic valences valid')}</span>
                </div>
              ) : (
                <div className="space-y-1">
                  {report.valence_warnings.map(([atomId, msg]: [number, string], i: number) => (
                    <div
                      key={i}
                      className="bg-amber-50 border border-amber-200 rounded-md p-1.5 text-amber-900 text-[11px] flex items-center justify-between cursor-pointer hover:bg-amber-100 transition-colors"
                      onClick={() => {
                        store.setSelection([atomId], []);
                      }}
                      title={t('plugin_analysis.highlight_atom', 'Click to highlight atom')}
                    >
                      <span className="truncate pr-1">{msg}</span>
                      <span className="text-[9px] text-amber-700 font-mono font-bold shrink-0">
                        #{atomId}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="py-6 text-center text-slate-400 text-xs">
            {hasAtoms
              ? t('plugin_analysis.calculating', 'Calculating molecular properties...')
              : t('plugin_analysis.empty_canvas', 'No molecular structure on canvas')}
          </div>
        )}

        <div className="flex gap-1.5 mt-1">
          <button
            onClick={handlePasteToCanvas}
            className="flex-1 flex items-center justify-center gap-1 py-1 rounded border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-medium transition-colors"
          >
            📋 {t('analysis.paste_to_canvas', 'Paste to Canvas')}
          </button>
          <button
            onClick={() => void structureAnalysisStore.refreshAnalysis()}
            className="flex items-center justify-center gap-1 px-2.5 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs transition-colors"
            title={t('common.refresh', 'Refresh')}
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t('common.refresh', 'Refresh')}</span>
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
