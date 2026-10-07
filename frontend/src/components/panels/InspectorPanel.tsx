import React from 'react';
import { useMoleculeStore } from '../../store/moleculeStore';
import { Atom as AtomIcon, PieChart, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const InspectorPanel: React.FC = () => {
  const store = useMoleculeStore();
  const report = store.report;

  // Format chemical formula with nice subscript numbers
  const formatFormula = (formula: string) => {
    return formula.split(/(\d+)/).map((part, i) => {
      if (/^\d+$/.test(part)) {
        return <sub key={i} className="text-[11px] bottom-[-2px]">{part}</sub>;
      }
      return part;
    });
  };

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700">
      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <AtomIcon className="w-3.5 h-3.5 text-sky-600" />
        <span>Chemical Structure Analysis</span>
      </div>

      {report ? (
        <div className="space-y-3.5">
          {/* Formula & Molecular Weight Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 shadow-xs">
            <div className="text-slate-500 text-[11px] font-medium mb-1">Molecular Formula (分子式)</div>
            <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono mb-3">
              {formatFormula(report.formula || 'Empty')}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mol Weight</div>
                <div className="text-sm font-bold text-slate-800 font-mono">
                  {report.molecular_weight.toFixed(3)}{' '}
                  <span className="text-[10px] text-slate-500 font-normal">g/mol</span>
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Exact Mass</div>
                <div className="text-sm font-bold text-slate-800 font-mono">
                  {report.exact_mass.toFixed(4)}{' '}
                  <span className="text-[10px] text-slate-500 font-normal">Da</span>
                </div>
              </div>
            </div>
          </div>

          {/* Elemental Analysis Breakdown */}
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <PieChart className="w-3.5 h-3.5 text-emerald-600" />
              <span>Elemental Composition (%)</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2.5 shadow-xs">
              {report.elemental_analysis.map(([elem, pct]) => (
                <div key={elem}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-bold text-slate-800 font-mono">{elem}</span>
                    <span className="text-slate-600 font-mono">{pct.toFixed(2)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Valence & Sanity Warnings */}
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              {report.valence_warnings.length > 0 ? (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              )}
              <span>Valence Checks (化合价校验)</span>
            </div>

            {report.valence_warnings.length === 0 ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span className="font-medium">All chemical valences valid</span>
              </div>
            ) : (
              <div className="space-y-1.5">
                {report.valence_warnings.map(([atomId, msg], i) => (
                  <div
                    key={i}
                    className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-amber-900 text-xs flex items-center justify-between cursor-pointer hover:bg-amber-100 transition-colors"
                    onClick={() => {
                      store.setSelection([atomId], []);
                    }}
                  >
                    <span>{msg}</span>
                    <span className="text-[10px] text-amber-700 font-mono font-bold">Atom #{atomId}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-slate-400 py-8 text-center">Analyzing molecule...</div>
      )}
    </div>
  );
};
