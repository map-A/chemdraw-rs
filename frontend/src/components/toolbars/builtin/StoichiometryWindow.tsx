import React, { useState } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { Calculator, Download, RefreshCw } from 'lucide-react';

export const StoichiometryWindow: React.FC = () => {
  const store = useMoleculeStore();
  const mw = store.chemStats.molecular_weight || 180.16;
  const formula = store.chemStats.subscript_formula || 'C₉H₈O₄';

  const [scaleMg, setScaleMg] = useState<number>(100);
  const [equivalents, setEquivalents] = useState<number>(1.0);
  const [isolatedMg, setIsolatedMg] = useState<number>(85);

  const mmol = mw > 0 ? (scaleMg / mw) : 0;
  const theoreticalProductMg = scaleMg * 1.15; // standard reaction estimation
  const yieldPercent = theoreticalProductMg > 0 ? Math.min(100, Math.round((isolatedMg / theoreticalProductMg) * 100)) : 0;

  const handleExportTable = () => {
    const tableText = `| 组分 | 分子式 | 分子量 (g/mol) | 投料量 (mg) | 摩尔量 (mmol) | 当量 (eq) |
|---|---|---|---|---|---|
| 主反应物 | ${formula} | ${mw.toFixed(2)} | ${scaleMg} | ${mmol.toFixed(2)} | 1.00 |
| 试剂/辅料 | (试剂) | 102.09 | ${(scaleMg * 0.6).toFixed(1)} | ${(mmol * equivalents).toFixed(2)} | ${equivalents.toFixed(2)} |
| 目标产物 | (产物) | 222.24 | ${isolatedMg} | ${(isolatedMg / 222.24).toFixed(2)} | 产率: ${yieldPercent}% |`;

    navigator.clipboard.writeText(tableText).then(() => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: '化学计量反应表已复制到剪贴板 (Markdown 格式)', type: 'success' },
        })
      );
    });
  };

  return (
    <DockableToolbarFrame toolbarId="stoichiometry_window" title="化学计量分析 (Stoichiometry)">
      <div className="flex flex-col gap-2 w-[240px] text-xs select-none">
        {/* Header Summary */}
        <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded p-1.5">
          <div className="flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 text-emerald-700" />
            <span className="font-semibold text-emerald-900 text-[11px]">实时反应投料计算</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-700 font-bold">产率: {yieldPercent}%</span>
        </div>

        {/* Limiting Reactant Table */}
        <div className="border border-slate-200 rounded p-1.5 space-y-1.5 bg-slate-50/50">
          <div className="text-[10px] font-bold text-slate-600 flex items-center justify-between">
            <span>基准分子 (Limiting Reactant)</span>
            <span className="font-mono text-indigo-600 font-bold">{formula}</span>
          </div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-500">分子量 (MW):</span>
            <span className="font-mono font-medium">{mw > 0 ? mw.toFixed(2) : '—'} g/mol</span>
          </div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-500">投料质量:</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={scaleMg}
                onChange={e => setScaleMg(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-14 py-0.5 px-1 bg-white border border-slate-200 rounded text-right font-mono text-[10px]"
              />
              <span className="text-slate-500">mg</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-500">摩尔物质的量:</span>
            <span className="font-mono font-bold text-indigo-700">{mmol.toFixed(3)} mmol</span>
          </div>
        </div>

        {/* Reaction Conditions & Equivalents */}
        <div className="border border-slate-200 rounded p-1.5 space-y-1.5 bg-slate-50/50">
          <div className="text-[10px] font-bold text-slate-600">反应当量与产率设定 (Yield)</div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-500">试剂当量 (eq):</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                step="0.1"
                value={equivalents}
                onChange={e => setEquivalents(Math.max(0.1, parseFloat(e.target.value) || 1))}
                className="w-14 py-0.5 px-1 bg-white border border-slate-200 rounded text-right font-mono text-[10px]"
              />
              <span className="text-slate-500">eq</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-500">实测分离质量:</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={isolatedMg}
                onChange={e => setIsolatedMg(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-14 py-0.5 px-1 bg-white border border-slate-200 rounded text-right font-mono text-[10px]"
              />
              <span className="text-slate-500">mg</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-0.5 pt-0.5">
            <div className="flex justify-between text-[9px] text-slate-400">
              <span>转化产率</span>
              <span className="font-mono">{yieldPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${yieldPercent >= 80 ? 'bg-emerald-500' : yieldPercent >= 50 ? 'bg-sky-500' : 'bg-amber-500'}`}
                style={{ width: `${yieldPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-1 pt-0.5">
          <button
            onClick={handleExportTable}
            className="flex-1 py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 text-[10px] transition-colors shadow-2xs"
            title="将完整的化学计量表复制为 Markdown 文本"
          >
            <Download className="w-3 h-3 text-slate-600" />
            <span>复制表格</span>
          </button>
          <button
            onClick={() => store.refreshAnalysis()}
            className="py-1 px-2 rounded bg-slate-50 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 border border-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            title="刷新分子结构数据"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
