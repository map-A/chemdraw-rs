import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';

export const ChemicalPropertiesWindow: React.FC = () => {
  const store = useMoleculeStore();
  const doc = store.activeDoc;
  const report = doc?.report;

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
        <div className="flex flex-col gap-0.5">
          <span className="text-slate-500">元素百分比分析 (Anal.):</span>
          <span className="font-mono text-[11px] text-slate-700">
            {report?.elemental_analysis?.length
              ? report.elemental_analysis.map(([el, pct]) => `${el}: ${pct.toFixed(1)}%`).join('; ')
              : '—'}
          </span>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
