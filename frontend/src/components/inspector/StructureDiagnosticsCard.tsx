import React, { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, RefreshCw, Sparkles } from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import {
  docDiagnoseStructure,
  type StructureDiagnosticDto,
  type StructureValidationReportDto,
} from '../../api/modules/domainCalculations';

export interface StructureDiagnosticsCardProps {
  scopeAtomIds?: number[];
  autoExpand?: boolean;
}

export const StructureDiagnosticsCard: React.FC<StructureDiagnosticsCardProps> = ({
  scopeAtomIds,
  autoExpand = false,
}) => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [report, setReport] = useState<StructureValidationReportDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(autoExpand);

  const docId = store.activeDoc?.id || '';
  const scopeKey = (scopeAtomIds || []).join(',');

  useEffect(() => {
    if (autoExpand) {
      setExpanded(true);
    }
  }, [autoExpand]);

  const runCheck = useCallback(async () => {
    if (!docId || store.molecule.atoms.length === 0) {
      setReport(null);
      return;
    }
    setLoading(true);
    try {
      const res = await docDiagnoseStructure(
        docId,
        scopeAtomIds && scopeAtomIds.length > 0 ? scopeAtomIds : undefined
      );
      setReport(res);
      if (res && res.diagnostics.some((d) => d.severity === 'error')) {
        setExpanded(true);
      }
    } finally {
      setLoading(false);
    }
  }, [docId, scopeKey, store.molecule]);

  useEffect(() => {
    void runCheck();
  }, [runCheck]);

  const handleSelectDiagnostic = (d: StructureDiagnosticDto) => {
    const aIds = d.atom_id != null ? [d.atom_id] : [];
    const bIds = d.bond_id != null ? [d.bond_id] : [];
    if (aIds.length > 0 || bIds.length > 0) {
      store.setSelection(aIds, bIds, [], [], [], []);
    }
  };

  if (store.molecule.atoms.length === 0) {
    return null;
  }

  const issueCount = report?.diagnostics.length ?? 0;
  const errorCount = (report?.diagnostics || []).filter((d) => d.severity === 'error').length;

  return (
    <div
      className={`p-2.5 rounded-lg border space-y-2 text-xs ${
        errorCount > 0
          ? 'bg-rose-50/70 border-rose-200'
          : issueCount > 0
            ? 'bg-amber-50/60 border-amber-200'
            : 'bg-emerald-50/60 border-emerald-200'
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1.5 font-bold text-left truncate"
        >
          {errorCount > 0 ? (
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
          ) : issueCount > 0 ? (
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          )}
          <span className="text-slate-800 truncate">
            {t('inspector.struct_check_title', 'Structure Diagnostics')}
          </span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold ${
              errorCount > 0
                ? 'bg-rose-600 text-white'
                : issueCount > 0
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-600 text-white'
            }`}
          >
            {issueCount === 0
              ? t('inspector.diag_ok', 'Valid')
              : t('inspector.diag_count', '{count} Issue(s)', { count: issueCount })}
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => void runCheck()}
            title={t('inspector.recheck_tip', 'Re-run RDKit structure validation (Shift+Cmd+K)')}
            className="p-1 rounded bg-white/80 hover:bg-white border border-slate-200 text-slate-600"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {issueCount > 0 && (
            <button
              type="button"
              onClick={() => void store.cleanUpStructure()}
              className="px-1.5 py-0.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center gap-0.5"
            >
              <Sparkles className="w-2.5 h-2.5" />
              <span>{t('inspector.fix_2d_btn', 'Clean 2D')}</span>
            </button>
          )}
        </div>
      </div>

      {expanded && report && (
        <div className="space-y-1 max-h-44 overflow-y-auto pt-0.5">
          {report.diagnostics.length === 0 ? (
            <div className="text-[10px] text-emerald-800 bg-white/80 px-2 py-1.5 rounded border border-emerald-200">
              {t(
                'inspector.diag_all_clear',
                'RDKit valence, aromaticity, and 2D steric checks passed ({formula}).',
                { formula: report.subscript_formula }
              )}
            </div>
          ) : (
            report.diagnostics.map((d, idx) => (
              <button
                key={`${d.code}_${d.atom_id ?? 'x'}_${d.bond_id ?? 'y'}_${idx}`}
                type="button"
                onClick={() => handleSelectDiagnostic(d)}
                className="w-full text-left p-1.5 rounded bg-white hover:bg-slate-50 border border-slate-200 space-y-0.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-1 text-[10px]">
                  <span
                    className={`font-bold flex items-center gap-1 ${
                      d.severity === 'error'
                        ? 'text-rose-700'
                        : d.severity === 'warning'
                          ? 'text-amber-700'
                          : 'text-sky-700'
                    }`}
                  >
                    {d.severity === 'info' ? (
                      <Info className="w-3 h-3 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                    )}
                    <span>{d.code}</span>
                  </span>
                  {(d.atom_id != null || d.bond_id != null) && (
                    <span className="font-mono text-[9px] text-slate-500">
                      {d.atom_id != null ? `#${d.atom_id}` : `Bond #${d.bond_id}`}
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-800 leading-snug">{d.message}</div>
                {d.suggestion && (
                  <div className="text-[9px] text-slate-500 leading-snug">{d.suggestion}</div>
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
