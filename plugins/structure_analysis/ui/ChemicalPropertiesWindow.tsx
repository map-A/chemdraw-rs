import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useStructureAnalysisStore, structureAnalysisStore } from './structureAnalysisStore';

export const ChemicalPropertiesWindow: React.FC = () => {
  const docStore = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const report = spec.report;

  return (
    <DockableToolbarFrame toolbarId="properties_window" title="理化属性 (Properties)" defaultWidth={224} minWidth={180}>
      <div className="flex flex-col gap-1.5 w-full min-w-[180px] p-1 text-xs">
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">分子式 (Formula):</span>
          <span className="font-mono font-semibold text-slate-800">{report?.formula || '—'}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">精确质量 (Exact Mass):</span>
          <span className="font-mono text-slate-700">
            {report?.exact_mass ? `${report.exact_mass.toFixed(4)} Da` : '—'}
          </span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-1">
          <span className="text-slate-500">平均分子量 (MW):</span>
          <span className="font-mono text-slate-700">
            {report?.molecular_weight ? `${report.molecular_weight.toFixed(3)}` : '—'}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-1">
          <span className="text-slate-500">元素百分比分析 (Anal.):</span>
          <span className="font-mono text-[11px] text-slate-700">
            {report?.elemental_analysis?.length
              ? report.elemental_analysis.map(([el, pct]: [string, number]) => `${el}: ${pct.toFixed(1)}%`).join('; ')
              : '—'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1.5 mt-1">
          <button
            onClick={() => {
              if (!report) return;
              const analStr = report.elemental_analysis?.length
                ? report.elemental_analysis.map(([el, pct]: [string, number]) => `${el}: ${pct.toFixed(1)}%`).join('; ')
                : '';
              const textLines = [
                `Formula: ${report.formula || '—'}`,
                `Exact Mass: ${report.exact_mass ? report.exact_mass.toFixed(4) : '—'}`,
                `MW: ${report.molecular_weight ? report.molecular_weight.toFixed(3) : '—'}`,
                analStr ? `Anal.: ${analStr}` : '',
              ].filter(Boolean).join('\n');

              docStore.addTextAnnotation({
                text: textLines,
                pos: [250, 250],
              });
            }}
            className="flex-1 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-center transition"
          >
            置入画稿 (Paste)
          </button>
          <button
            onClick={() => structureAnalysisStore.refreshAnalysis()}
            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition"
            title="重新计算"
          >
            ↻
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
