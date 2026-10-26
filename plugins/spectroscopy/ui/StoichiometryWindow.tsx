import React, { useState, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { dispatchWasmPluginCommand } from '@/plugin/wasmDispatcher';
import { Calculator, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw } from 'lucide-react';

export interface StoichiometryReport {
  components: Array<{
    id?: number;
    formula: string;
    molecular_weight: number;
    amount_mmol?: number;
    mass_mg?: number;
    role?: string;
    mmol?: number;
    volume_ml?: number;
    density_g_ml?: number;
    moles_ratio?: number;
    equivalents?: number;
    is_limiting?: boolean;
  }>;
  limiting_reactant_id?: number | null;
  theoretical_yield_mg?: number;
  theoretical_yield_mmol?: number;
  isolated_yield_percent?: number;
  atom_economy_percent?: number;
  is_balanced?: boolean;
  reaction_equation_str?: string;
}

export const StoichiometryWindow: React.FC = () => {
  const store = useDocumentStore();
  const [report, setReport] = useState<StoichiometryReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [limitingScale, setLimitingScale] = useState<number>(100.0);
  const [isolatedMg, setIsolatedMg] = useState<number>(85.0);

  useEffect(() => {
    let active = true;
    const compute = async () => {
      if (store.molecule.atoms.length === 0) {
        setReport(null);
        return;
      }
      setLoading(true);
      try {
        const res = await dispatchWasmPluginCommand('chemdraw.plugin.spectroscopy', {
          command_id: 'spec.stoichiometry',
          active_molecule_json: JSON.stringify(store.molecule),
          args: `${limitingScale},${isolatedMg}`,
        });
        if (active && res.success && res.clipboard_text) {
          const parsed = JSON.parse(res.clipboard_text);
          setReport(parsed);
        }
      } catch (err) {
        console.warn('Stoichiometry Wasm error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    compute();
    return () => {
      active = false;
    };
  }, [store.molecule, limitingScale, isolatedMg]);

  return (
    <DockableToolbarFrame toolbarId="stoichiometry_plugin" title="化学计量与产率计算 (Stoichiometry)">
      <div className="flex flex-col gap-2.5 p-2 w-80 text-xs select-none">
        {/* Header summary banner */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>反应摩尔计量表</span>
          </div>
          {report && (
            <div className="flex items-center gap-1 text-[11px]">
              {report.is_balanced ? (
                <span className="flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-medium">
                  <CheckCircle2 className="w-3 h-3" />
                  质量守恒
                </span>
              ) : (
                <span className="flex items-center gap-0.5 text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-medium">
                  <AlertTriangle className="w-3 h-3" />
                  未平衡配平
                </span>
              )}
            </div>
          )}
        </div>

        {/* Reaction Equation Box */}
        {report?.reaction_equation_str && (
          <div className="p-2 rounded-lg bg-slate-100/80 border border-slate-200 text-slate-700 font-mono text-[11px] overflow-x-auto whitespace-nowrap">
            {report.reaction_equation_str}
          </div>
        )}

        {/* Inputs row */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-50 rounded-lg border border-slate-200">
          <div>
            <label className="text-[10px] text-slate-500 font-medium block mb-0.5">限制投料 (mg):</label>
            <input
              type="number"
              value={limitingScale}
              onChange={e => setLimitingScale(parseFloat(e.target.value) || 0)}
              className="w-full bg-white px-2 py-1 text-xs border border-slate-200 rounded focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-500 font-medium block mb-0.5">实际分离产物 (mg):</label>
            <input
              type="number"
              value={isolatedMg}
              onChange={e => setIsolatedMg(parseFloat(e.target.value) || 0)}
              className="w-full bg-white px-2 py-1 text-xs border border-slate-200 rounded focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Components Table */}
        <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-lg bg-white">
          <table className="w-full text-[10px] text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 sticky top-0">
              <tr>
                <th className="p-1.5">组分</th>
                <th className="p-1.5">类型</th>
                <th className="p-1.5">MW</th>
                <th className="p-1.5">mmol</th>
                <th className="p-1.5">投料(mg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report?.components.map((c, i) => (
                <tr key={c.id ?? i} className="hover:bg-sky-50/50">
                  <td className="p-1.5 font-bold text-slate-700">{c.formula}</td>
                  <td className="p-1.5 text-slate-500">{c.role || (c.is_limiting ? '限制组分' : '反应物')}</td>
                  <td className="p-1.5 font-mono">{c.molecular_weight?.toFixed(1)}</td>
                  <td className="p-1.5 font-mono">{c.amount_mmol?.toFixed(2) || c.mmol?.toFixed(2)}</td>
                  <td className="p-1.5 font-mono">{c.mass_mg?.toFixed(1)}</td>
                </tr>
              ))}
              {(!report || report.components.length === 0) && (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-slate-400">
                    画布中尚无反应组分
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Results summary stats */}
        {report && (
          <div className="grid grid-cols-2 gap-1.5 text-[11px] pt-1 border-t border-slate-100">
            <div className="flex justify-between p-1.5 rounded bg-emerald-50/50 border border-emerald-100">
              <span className="text-slate-600">理论产率:</span>
              <span className="font-mono font-bold text-emerald-700">{report.theoretical_yield_mg?.toFixed(1) || 0} mg</span>
            </div>
            <div className="flex justify-between p-1.5 rounded bg-sky-50/50 border border-sky-100">
              <span className="text-slate-600">实际收率:</span>
              <span className="font-mono font-bold text-sky-700">{report.isolated_yield_percent?.toFixed(1) || 0}%</span>
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
