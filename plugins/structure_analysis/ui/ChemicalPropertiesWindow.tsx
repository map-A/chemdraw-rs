import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { useStructureAnalysisStore, structureAnalysisStore } from './structureAnalysisStore';

export const ChemicalPropertiesWindow: React.FC = () => {
  const docStore = useDocumentStore();
  const { t } = useTranslation();
  const spec = useStructureAnalysisStore();
  const report = spec.report;

  return (
    <DockableToolbarFrame
      toolbarId="properties_window"
      title={t('chem_props.title', 'Chemical Properties')}
      defaultWidth={224}
      minWidth={180}
    >
      <div className="flex flex-col gap-1.5 w-full min-w-[180px] p-1 text-xs">
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">{t('analysis.formula', 'Formula')}:</span>
          <span className="font-mono font-semibold text-slate-800">{report?.formula || '—'}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">{t('analysis.exact_mass', 'Exact Mass')}:</span>
          <span className="font-mono text-slate-700">
            {report?.exact_mass ? `${report.exact_mass.toFixed(4)} Da` : '—'}
          </span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">{t('analysis.mw', 'Mol Weight')}:</span>
          <span className="font-mono text-slate-700">
            {report?.molecular_weight ? `${report.molecular_weight.toFixed(3)}` : '—'}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-1">
          <span className="text-slate-500">
            {t('analysis.elemental_analysis', 'Elemental Analysis')}:
          </span>
          <span className="font-mono text-[11px] text-slate-700">
            {report?.elemental_analysis?.length
              ? report.elemental_analysis
                  .map(([el, pct]: [string, number]) => `${el}: ${pct.toFixed(1)}%`)
                  .join('; ')
              : '—'}
          </span>
        </div>

        <div className="flex gap-1.5 mt-1">
          <button
            onClick={() => {
              if (!report) return;
              const analStr = report.elemental_analysis?.length
                ? report.elemental_analysis
                    .map(([el, pct]: [string, number]) => `${el}: ${pct.toFixed(1)}%`)
                    .join('; ')
                : '';
              const textLines = [
                `Formula: ${report.formula || '—'}`,
                `Exact Mass: ${report.exact_mass ? report.exact_mass.toFixed(4) : '—'}`,
                `MW: ${report.molecular_weight ? report.molecular_weight.toFixed(3) : '—'}`,
                analStr ? `Anal.: ${analStr}` : '',
              ]
                .filter(Boolean)
                .join('\n');

              docStore.addTextAnnotation({
                text: textLines,
                pos: [250, 250],
              });
            }}
            className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-center transition"
          >
            {t('analysis.paste_to_canvas', 'Paste to Canvas')}
          </button>
          <button
            onClick={() => void structureAnalysisStore.refreshAnalysis()}
            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition"
            title={t('common.refresh', 'Refresh')}
          >
            ↻
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
