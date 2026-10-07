import React, { useState, useEffect } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { calculateStoichiometry, type StoichiometryReport } from '../../../api/chemApi';
import { Calculator, Download, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';

export const StoichiometryWindow: React.FC = () => {
  const store = useMoleculeStore();
  const [scaleMg, setScaleMg] = useState<number>(100);
  const [isolatedMg, setIsolatedMg] = useState<number>(85);
  const [report, setReport] = useState<StoichiometryReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const fetchStoichiometry = async () => {
      setLoading(true);
      try {
        const res = await calculateStoichiometry(store.molecule, scaleMg, isolatedMg);
        if (active) setReport(res);
      } catch (err) {
        console.error('Failed to calculate stoichiometry:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchStoichiometry();
    return () => {
      active = false;
    };
  }, [store.molecule, scaleMg, isolatedMg, store.revision]);

  const handleExportTable = () => {
    if (!report || report.components.length === 0) return;
    let tableText = `### 化学计量反应表 (Reaction Stoichiometry Table)\n\n`;
    tableText += `**反应方程式**: ${report.reaction_equation_str}\n\n`;
    tableText += `| 角色 | 分子式 | 分子量 (g/mol) | 投料量 (mg) | 摩尔量 (mmol) | 当量 (eq) |\n`;
    tableText += `|---|---|---|---|---|---|\n`;

    for (const c of report.components) {
      const roleName = c.role === 'reactant' ? '主反应物' : c.role === 'product' ? '目标产物' : '试剂/辅料';
      tableText += `| ${roleName} | ${c.formula} | ${c.molecular_weight.toFixed(2)} | ${c.mass_mg.toFixed(1)} | ${c.mmol.toFixed(3)} | ${c.equivalents.toFixed(2)} |\n`;
    }

    tableText += `\n- **理论产率**: ${report.theoretical_yield_mg.toFixed(1)} mg (${report.theoretical_yield_mmol.toFixed(3)} mmol)\n`;
    tableText += `- **实测产率**: ${report.isolated_yield_percent.toFixed(1)}%\n`;
    tableText += `- **原子经济性 (Atom Economy)**: ${report.atom_economy_percent.toFixed(1)}%\n`;

    navigator.clipboard.writeText(tableText).then(() => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: '化学计量反应表已复制到剪贴板 (Markdown 格式)', type: 'success' },
        })
      );
    });
  };

  const yieldPercent = report ? Math.round(report.isolated_yield_percent) : 0;
  const atomEconomy = report ? Math.round(report.atom_economy_percent) : 0;

  return (
    <DockableToolbarFrame toolbarId="stoichiometry_window" title="化学计量分析 (Stoichiometry)" defaultWidth={260} minWidth={220}>
      <div className="flex flex-col gap-2 w-full min-w-[220px] text-xs select-none">
        {/* Header Summary */}
        <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded p-1.5">
          <div className="flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 text-emerald-700" />
            <span className="font-semibold text-emerald-900 text-[11px]">Rust 实时反应计量</span>
          </div>
          <div className="flex items-center gap-1">
            {report?.is_balanced ? (
              <span className="flex items-center gap-0.5 text-[9px] text-emerald-700 bg-emerald-100 px-1 py-0.2 rounded font-medium">
                <CheckCircle2 className="w-2.5 h-2.5" /> 已配平
              </span>
            ) : (
              <span className="flex items-center gap-0.5 text-[9px] text-amber-700 bg-amber-100 px-1 py-0.2 rounded font-medium">
                <AlertCircle className="w-2.5 h-2.5" /> 待配平
              </span>
            )}
          </div>
        </div>

        {/* Reaction Equation */}
        {report && (
          <div className="bg-slate-50 border border-slate-200 rounded p-1.5 text-[10px]">
            <div className="text-slate-400 font-medium mb-0.5">识别方程式:</div>
            <div className="font-mono text-slate-800 font-semibold truncate" title={report.reaction_equation_str}>
              {report.reaction_equation_str}
            </div>
          </div>
        )}

        {/* Limiting Reactant & Target Scale */}
        <div className="border border-slate-200 rounded p-1.5 space-y-1.5 bg-white">
          <div className="text-[10px] font-bold text-slate-600 flex items-center justify-between">
            <span>基准投料质量 (Reactant Scale)</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={scaleMg}
                onChange={e => setScaleMg(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-14 py-0.5 px-1 bg-slate-50 border border-slate-200 rounded text-right font-mono text-[10px]"
              />
              <span className="text-slate-500 text-[10px]">mg</span>
            </div>
          </div>

          <div className="text-[10px] font-bold text-slate-600 flex items-center justify-between">
            <span>分离产物质量 (Isolated Product)</span>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={isolatedMg}
                onChange={e => setIsolatedMg(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-14 py-0.5 px-1 bg-slate-50 border border-slate-200 rounded text-right font-mono text-[10px]"
              />
              <span className="text-slate-500 text-[10px]">mg</span>
            </div>
          </div>
        </div>

        {/* Components Table */}
        {report && report.components.length > 0 && (
          <div className="border border-slate-200 rounded p-1.5 space-y-1 bg-slate-50/50 max-h-36 overflow-y-auto">
            <div className="text-[9px] font-bold text-slate-500 flex justify-between border-b border-slate-200 pb-0.5">
              <span>组分</span>
              <span>式量</span>
              <span>摩尔量</span>
              <span>当量</span>
            </div>
            {report.components.map(c => (
              <div key={c.id} className="flex justify-between items-center text-[10px] font-mono">
                <span className={`font-semibold ${c.role === 'reactant' ? 'text-blue-700' : c.role === 'product' ? 'text-emerald-700' : 'text-slate-600'}`}>
                  {c.formula}
                </span>
                <span className="text-slate-500 text-[9px]">{c.molecular_weight.toFixed(1)}</span>
                <span className="text-slate-700 text-[9px]">{c.mmol.toFixed(2)}m</span>
                <span className="text-slate-600 font-medium text-[9px]">{c.equivalents.toFixed(2)}eq</span>
              </div>
            ))}
          </div>
        )}

        {/* Theoretical Yield & Atom Economy Metrics */}
        {report && (
          <div className="bg-slate-50 border border-slate-200 rounded p-1.5 space-y-1 text-[10px]">
            <div className="flex justify-between">
              <span className="text-slate-500">理论产率:</span>
              <span className="font-mono font-medium text-slate-800">
                {report.theoretical_yield_mg.toFixed(1)} mg ({report.theoretical_yield_mmol.toFixed(3)} mmol)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">实测产率 (Yield):</span>
              <span className={`font-mono font-bold ${yieldPercent >= 80 ? 'text-emerald-600' : yieldPercent >= 50 ? 'text-sky-600' : 'text-amber-600'}`}>
                {yieldPercent}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">原子经济性 (AE):</span>
              <span className="font-mono font-bold text-indigo-600">{atomEconomy}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full transition-all ${yieldPercent >= 80 ? 'bg-emerald-500' : yieldPercent >= 50 ? 'bg-sky-500' : 'bg-amber-500'}`}
                style={{ width: `${Math.min(100, yieldPercent)}%` }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-1 pt-0.5">
          <button
            onClick={handleExportTable}
            className="flex-1 py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 text-[10px] transition-colors shadow-2xs"
            title="将完整的化学计量表复制为 Markdown 文本"
          >
            <Download className="w-3 h-3 text-slate-600" />
            <span>导出 Markdown 表格</span>
          </button>
          <button
            onClick={() => store.refreshAnalysis()}
            disabled={loading}
            className="py-1 px-2 rounded bg-slate-50 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-700 border border-slate-200 text-slate-600 flex items-center justify-center transition-colors disabled:opacity-50"
            title="刷新分子结构数据"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
