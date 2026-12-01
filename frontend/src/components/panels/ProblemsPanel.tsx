import React from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export const ProblemsPanel: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const warnings = spec.report?.valence_warnings ?? [];

  return (
    <div className="w-full h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
        <span className="font-bold text-slate-600 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-sky-600" />
          {t('problems.title', 'Chemical Diagnostics & Problems')}
        </span>
        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">
          {t('problems.issue_count', '{count} issues', { count: warnings.length })}
        </span>
      </div>

      {warnings.length === 0 ? (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <div>
            <div className="font-semibold">{t('problems.passed', 'No Valence Errors')}</div>
            <div className="text-[11px] text-emerald-700">{t('problems.passed_desc', 'All atom valences and formal charges comply with chemical rules.')}</div>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          {warnings.map(([atomId, msg]: [number, string], i: number) => (
            <div
              key={i}
              className="flex items-start gap-2 text-amber-900 bg-amber-50/80 border border-amber-200 p-2 rounded cursor-pointer hover:bg-amber-100 transition-colors"
              onClick={() => store.setSelection([atomId], [])}
              title={t('problems.locate_atom', 'Click to locate abnormal atom')}
            >
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-semibold font-mono text-[11px] flex items-center justify-between">
                  <span>{t('problems.atom_warning', 'Atom #{atomId} Warning', { atomId })}</span>
                  <span className="text-[10px] text-amber-600 bg-amber-100 px-1 py-0.2 rounded font-sans">{t('problems.click_locate', 'Locate')}</span>
                </div>
                <div className="text-[11px] text-amber-800 mt-0.5">{msg}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
