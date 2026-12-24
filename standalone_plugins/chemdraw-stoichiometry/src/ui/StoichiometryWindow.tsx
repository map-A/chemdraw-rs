import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from '@/i18n';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import {
  docCalculateStoichiometry,
  type StoichiometryReportDto,
} from '@/api/modules/domainCalculations';
import { notificationService } from '@/services/notificationService';
import { Calculator, CheckCircle2, AlertTriangle, Copy, FileText } from 'lucide-react';

export type StoichiometryReport = StoichiometryReportDto;

export const StoichiometryWindow: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [report, setReport] = useState<StoichiometryReportDto | null>(null);
  const [limitingScale, setLimitingScale] = useState<number>(100.0);
  const [isolatedMg, setIsolatedMg] = useState<number>(85.0);

  const docId = store.activeDoc?.id;

  useEffect(() => {
    let active = true;
    if (!docId || store.molecule.atoms.length === 0) {
      setReport(null);
      return;
    }
    docCalculateStoichiometry(docId, limitingScale, isolatedMg)
      .then((res) => {
        if (active) setReport(res);
      })
      .catch((err) => {
        console.warn('Stoichiometry IPC error:', err);
      });
    return () => {
      active = false;
    };
  }, [docId, store.molecule, limitingScale, isolatedMg]);

  const baseMmol = useMemo(() => {
    if (!report || report.components.length === 0) return 1;
    const limiting =
      report.components.find((c) => c.is_limiting) ||
      report.components.find((c) => c.role !== 'product') ||
      report.components[0];
    return limiting && limiting.mmol > 0 ? limiting.mmol : 1;
  }, [report]);

  const translateRole = (role?: string, isLimiting?: boolean) => {
    if (role === 'product') return t('plugin.stoich.role_product', 'Product');
    if (role === 'reagent') return t('plugin.stoich.role_reagent', 'Reagent');
    if (isLimiting) return t('plugin.stoich.role_limiting', 'Limiting');
    return t('plugin.stoich.role_reactant', 'Reactant');
  };

  const handleCopyCsv = async () => {
    if (!report || report.components.length === 0) return;
    const rows = [
      'Species,Role,MW (g/mol),Equiv,mmol,Mass (mg)',
      ...report.components.map((c) => {
        const eq = (c.mmol / baseMmol).toFixed(2);
        return `${c.formula},${translateRole(c.role, c.is_limiting)},${c.molecular_weight.toFixed(2)},${eq},${c.mmol.toFixed(3)},${c.mass_mg.toFixed(1)}`;
      }),
      `Theoretical Yield (mg),${report.theoretical_yield_mg.toFixed(1)}`,
      `Isolated Yield (%),${report.isolated_yield_percent.toFixed(1)}%`,
    ];
    try {
      await navigator.clipboard.writeText(rows.join('\n'));
      notificationService.success(
        t('plugin.stoich.csv_copied', 'Copied stoichiometry CSV table to clipboard')
      );
    } catch {
      // ignore
    }
  };

  const handlePasteTableToCanvas = () => {
    if (!report || report.components.length === 0) return;
    const lines = [
      report.reaction_equation_str || 'Reaction Stoichiometry',
      '----------------------------------------------------',
      ...report.components.map((c) => {
        const eq = `${(c.mmol / baseMmol).toFixed(2)} eq`;
        return `${c.formula.padEnd(10, ' ')} | ${translateRole(c.role, c.is_limiting).padEnd(8, ' ')} | MW ${c.molecular_weight.toFixed(1)} | ${eq} | ${c.mmol.toFixed(2)} mmol | ${c.mass_mg.toFixed(1)} mg`;
      }),
      '----------------------------------------------------',
      `Theoretical: ${report.theoretical_yield_mg.toFixed(1)} mg   |   Isolated: ${isolatedMg.toFixed(1)} mg (${report.isolated_yield_percent.toFixed(1)}%)`,
    ];
    store.addTextAnnotation({
      text: lines.join('\n'),
      pos: [180, 360],
      fontSize: 10,
      fontFamily: 'Courier New',
      alignment: 'left',
    });
    notificationService.success(
      t('plugin.stoich.pasted_canvas', 'Pasted reaction stoichiometry table onto canvas')
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="stoichiometry_window"
      title={t('plugin.stoich.title', 'Stoichiometry & Yield')}
      defaultWidth={340}
      minWidth={260}
    >
      <div className="flex flex-col gap-2.5 p-1.5 w-full text-xs select-none">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>{t('plugin.stoich.table_header', 'Reaction Molar Stoichiometry')}</span>
          </div>
          {report && (
            <div className="flex items-center gap-1 text-[11px]">
              {report.is_balanced ? (
                <span className="flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-medium">
                  <CheckCircle2 className="w-3 h-3" />
                  {t('plugin.stoich.balanced', 'Balanced')}
                </span>
              ) : (
                <span className="flex items-center gap-0.5 text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-medium">
                  <AlertTriangle className="w-3 h-3" />
                  {t('plugin.stoich.unbalanced', 'Unbalanced')}
                </span>
              )}
            </div>
          )}
        </div>

        {report?.reaction_equation_str && (
          <div className="p-2 rounded-lg bg-slate-100/80 border border-slate-200 text-slate-700 font-mono text-[11px] overflow-x-auto whitespace-nowrap">
            {report.reaction_equation_str}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-50 rounded-lg border border-slate-200">
          <div>
            <label className="text-[10px] text-slate-500 font-medium block mb-0.5">
              {t('plugin.stoich.limiting_mg', 'Limiting Feed (mg):')}
            </label>
            <input
              type="number"
              value={limitingScale}
              onChange={(e) => setLimitingScale(parseFloat(e.target.value) || 0)}
              className="w-full bg-white px-2 py-1 text-xs border border-slate-200 rounded focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 font-medium block mb-0.5">
              {t('plugin.stoich.isolated_mg', 'Isolated Product (mg):')}
            </label>
            <input
              type="number"
              value={isolatedMg}
              onChange={(e) => setIsolatedMg(parseFloat(e.target.value) || 0)}
              className="w-full bg-white px-2 py-1 text-xs border border-slate-200 rounded focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-[10px] text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 sticky top-0">
              <tr>
                <th className="p-1.5">{t('plugin.stoich.col_component', 'Species')}</th>
                <th className="p-1.5">{t('plugin.stoich.col_role', 'Role')}</th>
                <th className="p-1.5">MW</th>
                <th className="p-1.5">{t('plugin.stoich.col_equiv', 'Eq.')}</th>
                <th className="p-1.5">mmol</th>
                <th className="p-1.5">{t('plugin.stoich.col_mass', 'mg')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report?.components.map((c, i) => (
                <tr key={c.id ?? i} className="hover:bg-sky-50/50">
                  <td className="p-1.5 font-bold text-slate-700">{c.formula}</td>
                  <td className="p-1.5 text-slate-500">{translateRole(c.role, c.is_limiting)}</td>
                  <td className="p-1.5 font-mono">{c.molecular_weight.toFixed(1)}</td>
                  <td className="p-1.5 font-mono text-sky-700 font-semibold">
                    {(c.mmol / baseMmol).toFixed(2)}
                  </td>
                  <td className="p-1.5 font-mono">{c.mmol.toFixed(2)}</td>
                  <td className="p-1.5 font-mono">{c.mass_mg.toFixed(1)}</td>
                </tr>
              ))}
              {(!report || report.components.length === 0) && (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-slate-400">
                    {t('plugin.stoich.empty', 'No reaction components on canvas')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {report && (
          <>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] pt-1 border-t border-slate-100">
              <div className="flex justify-between p-1.5 rounded bg-emerald-50/50 border border-emerald-100">
                <span className="text-slate-600">
                  {t('plugin.stoich.theoretical_yield', 'Theoretical:')}
                </span>
                <span className="font-mono font-bold text-emerald-700">
                  {report.theoretical_yield_mg.toFixed(1)} mg
                </span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-sky-50/50 border border-sky-100">
                <span className="text-slate-600">
                  {t('plugin.stoich.isolated_yield', 'Isolated Yield:')}
                </span>
                <span className="font-mono font-bold text-sky-700">
                  {report.isolated_yield_percent.toFixed(1)}%
                </span>
              </div>
            </div>

            {report.components.length > 0 && (
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => void handleCopyCsv()}
                  className="py-1.5 px-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[10.5px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <Copy className="w-3 h-3 text-slate-500" />
                  <span>{t('plugin.stoich.copy_csv_btn', 'Copy CSV')}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePasteTableToCanvas}
                  className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10.5px] flex items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <FileText className="w-3 h-3" />
                  <span>{t('plugin.stoich.paste_canvas_btn', 'Stamp Table')}</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
