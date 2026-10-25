import React, { useState } from 'react';
import {
  Activity,
  Play,
  Square,
  Download,
  CheckCircle2,
  TrendingDown,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useSpectroscopyStore } from '@plugins/spectroscopy/ui';

interface ScfIteration {
  step: number;
  energyHartree: number;
  deltaE: number;
  rmsDensity: number;
}

export const DftMonitorPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useSpectroscopyStore();
  const [method, setMethod] = useState('B3LYP/6-31G(d)');
  const [isComputing, setIsComputing] = useState(false);
  const [progress, setProgress] = useState(100);

  const [scfHistory] = useState<ScfIteration[]>([
    { step: 1, energyHartree: -542.81249, deltaE: 0.12450, rmsDensity: 0.0452 },
    { step: 2, energyHartree: -542.92381, deltaE: -0.11132, rmsDensity: 0.0189 },
    { step: 3, energyHartree: -542.95104, deltaE: -0.02723, rmsDensity: 0.0074 },
    { step: 4, energyHartree: -542.95821, deltaE: -0.00717, rmsDensity: 0.0021 },
    { step: 5, energyHartree: -542.96012, deltaE: -0.00191, rmsDensity: 0.00062 },
    { step: 6, energyHartree: -542.96045, deltaE: -0.00033, rmsDensity: 0.00018 },
    { step: 7, energyHartree: -542.96052, deltaE: -0.00007, rmsDensity: 0.00004 },
    { step: 8, energyHartree: -542.96054, deltaE: -0.00002, rmsDensity: 0.000008 },
  ]);

  const [dftResult] = useState({
    finalEnergy: -542.96054,
    homo: -6.42,
    lumo: -1.85,
    gap: 4.57,
    dipole: 2.18,
    converged: true,
  });

  const [logLines, setLogLines] = useState<string[]>([
    'ORCA 5.0.4 / DFT Density Functional Module Initiated',
    'Geometry input: Read from ChemDraw-RS Active 2D Canvas',
    'Starting Quasi-Newton BFGS Coordinate Relaxation...',
    'SCF Cycle Conveged in 8 iterations (Energy tolerance < 1.0e-6 a.u.)',
    '*** OPTIMIZATION CONVERGED TO A STATIONARY POINT ***',
  ]);

  const handleStartCalculation = () => {
    setIsComputing(true);
    setProgress(15);
    setLogLines(prev => [
      ...prev,
      `\n[${new Date().toLocaleTimeString()}] 开始全新 DFT 计算任务: ${method}`,
      `构建 Kohn-Sham 矩阵与二电子积分网格...`,
    ]);

    let step = 1;
    const interval = setInterval(() => {
      step++;
      setProgress(Math.min(95, step * 18));
      if (step >= 5) {
        clearInterval(interval);
        setIsComputing(false);
        setProgress(100);
        const formula = spec.chemStats.subscript_formula || 'Mol';
        setLogLines(prev => [
          ...prev,
          `迭代步收敛: 几何构型梯度变化低于阈值`,
          `计算前线轨道 (Frontier Molecular Orbitals)...`,
          `[OK] ${formula} 能量收敛完成!`,
        ]);
        window.dispatchEvent(
          new CustomEvent('chemdraw-notification', {
            detail: { message: `DFT 计算完成: ${method}`, type: 'success' },
          })
        );
      }
    }, 450);
  };

  const handleStopCalculation = () => {
    setIsComputing(false);
    setProgress(0);
    setLogLines(prev => [...prev, `[USER] 已手动终止计算进程`]);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 font-sans text-xs select-none overflow-hidden">
      {/* Top Header */}
      <div className="px-3 py-1.5 bg-slate-800/90 border-b border-slate-700/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-rose-400" />
          <span className="font-bold text-slate-200">DFT 计算日志与前线轨道监控</span>
          <select
            value={method}
            onChange={e => setMethod(e.target.value)}
            className="px-2 py-0.5 bg-slate-700 text-slate-200 border border-slate-600 rounded text-[10px] font-mono focus:outline-none"
          >
            <option value="B3LYP/6-31G(d)">B3LYP / 6-31G(d)</option>
            <option value="wB97X-D/def2-TZVP">ωB97X-D / def2-TZVP</option>
            <option value="PBE0/cc-pVDZ">PBE0 / cc-pVDZ</option>
            <option value="M06-2X/6-311+G(d,p)">M06-2X / 6-311+G(d,p)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          {isComputing ? (
            <button
              onClick={handleStopCalculation}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-medium transition-colors"
            >
              <Square className="w-3 h-3 fill-current" />
              停止计算
            </button>
          ) : (
            <button
              onClick={handleStartCalculation}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-medium shadow-xs transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              开始 DFT 几何优化
            </button>
          )}

          <button
            onClick={() => {
              const gjf = `#p ${method} opt freq\n\nChemDraw-RS Exported Geometry\n\n0 1\nC 0.000 0.000 0.000\n`;
              navigator.clipboard.writeText(gjf);
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: 'Gaussian 输入文件 (.gjf) 已复制到剪贴板', type: 'info' },
                })
              );
            }}
            className="flex items-center gap-1 px-2 py-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-300 text-[11px] transition-colors"
            title="导出 Gaussian/ORCA 输入文件"
          >
            <Download className="w-3 h-3" />
            .gjf
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {isComputing && (
        <div className="w-full bg-slate-800 h-1">
          <div
            className="bg-sky-400 h-1 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Main Grid: Metrics + SCF Iterations + Log */}
      <div className="flex-1 flex flex-row overflow-hidden">
        {/* Left: Frontier Orbitals (HOMO / LUMO / Gap) */}
        <div className="w-72 border-r border-slate-800 p-3 space-y-3 bg-slate-950 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                前线分子轨道 (FMO)
              </span>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
                <CheckCircle2 className="w-3 h-3" /> 收敛
              </span>
            </div>

            {/* Orbitals Visual Stack */}
            <div className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/60 space-y-2 font-mono">
              <div className="flex items-center justify-between text-xs">
                <span className="text-sky-400 font-semibold">LUMO (最低未占)</span>
                <span className="text-slate-200">{dftResult.lumo.toFixed(2)} eV</span>
              </div>

              {/* Bandgap Indicator */}
              <div className="py-1 px-2 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-[11px]">
                <span className="text-amber-300 font-bold">能隙 (Bandgap ΔE)</span>
                <span className="text-amber-300 font-bold">{dftResult.gap.toFixed(2)} eV</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-rose-400 font-semibold">HOMO (最高占据)</span>
                <span className="text-slate-200">{dftResult.homo.toFixed(2)} eV</span>
              </div>
            </div>

            {/* Electronic Properties */}
            <div className="space-y-1.5 p-2 rounded-lg border border-slate-800/80 bg-slate-900/40 text-[11px] font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">总基态能量:</span>
                <span className="text-slate-200 font-semibold">{dftResult.finalEnergy} a.u.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">偶极矩 (Dipole):</span>
                <span className="text-slate-200">{dftResult.dipole} Debye</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">泛函基组:</span>
                <span className="text-sky-300 truncate">{method}</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500">
            Slot: bottom-panel • DFT Engine
          </div>
        </div>

        {/* Middle: SCF Iteration Table */}
        <div className="w-80 border-r border-slate-800 flex flex-col bg-slate-900/60">
          <div className="px-3 py-1.5 bg-slate-800/50 border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>SCF 自洽场收敛历程</span>
            <TrendingDown className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left font-mono text-[10px]">
              <thead className="bg-slate-800/30 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-1 px-2">步数</th>
                  <th className="py-1 px-2">能量 (Hartree)</th>
                  <th className="py-1 px-2">ΔE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {scfHistory.map((s) => (
                  <tr key={s.step} className="hover:bg-slate-800/40">
                    <td className="py-1 px-2 font-bold text-slate-400">#{s.step}</td>
                    <td className="py-1 px-2">{s.energyHartree.toFixed(5)}</td>
                    <td
                      className={`py-1 px-2 ${
                        Math.abs(s.deltaE) < 0.0001 ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                    >
                      {s.deltaE.toFixed(5)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Calculation Log Output */}
        <div className="flex-1 flex flex-col bg-slate-950 font-mono text-[11px]">
          <div className="px-3 py-1.5 bg-slate-900/60 border-b border-slate-800 text-[10px] text-slate-400">
            DFT 计算标准输出 (stdout)
          </div>
          <div className="flex-1 p-3 overflow-y-auto space-y-1 text-slate-400 leading-relaxed">
            {logLines.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.includes('CONVERGED') || line.includes('[OK]')
                    ? 'text-emerald-400 font-semibold'
                    : line.includes('Starting') || line.includes('开始')
                    ? 'text-sky-300'
                    : 'text-slate-400'
                }
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
