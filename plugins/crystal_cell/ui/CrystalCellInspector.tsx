import React, { useState, useMemo } from 'react';
import { Boxes, Download, Copy, Check, Calculator } from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';

export const CrystalCellInspector: React.FC = () => {
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();

  const [spaceGroup, setSpaceGroup] = useState('P2₁/c (#14)');
  const [cellA, setCellA] = useState('9.842');
  const [cellB, setCellB] = useState('7.615');
  const [cellC, setCellC] = useState('14.230');
  const [cellAlpha, setCellAlpha] = useState('90.0');
  const [cellBeta, setCellBeta] = useState('102.45');
  const [cellGamma, setCellGamma] = useState('90.0');
  const [zValue, setZValue] = useState('4');
  const [copied, setCopied] = useState(false);

  // Exact unit cell volume calculation (in Å³)
  const { volume, density } = useMemo(() => {
    const a = parseFloat(cellA) || 10;
    const b = parseFloat(cellB) || 10;
    const c = parseFloat(cellC) || 10;
    const alphaRad = ((parseFloat(cellAlpha) || 90) * Math.PI) / 180;
    const betaRad = ((parseFloat(cellBeta) || 90) * Math.PI) / 180;
    const gammaRad = ((parseFloat(cellGamma) || 90) * Math.PI) / 180;
    const z = parseInt(zValue, 10) || 4;
    const mw = spec.chemStats.molecular_weight || 200;

    const term =
      1 -
      Math.pow(Math.cos(alphaRad), 2) -
      Math.pow(Math.cos(betaRad), 2) -
      Math.pow(Math.cos(gammaRad), 2) +
      2 * Math.cos(alphaRad) * Math.cos(betaRad) * Math.cos(gammaRad);

    const v = a * b * c * Math.sqrt(Math.max(0, term));

    // Density rho = (Z * MW) / (Na * V * 1e-24)
    // Na = 6.02214076e23
    const rho = v > 0 ? (z * mw * 1.660539) / v : 0;

    return { volume: v, density: rho };
  }, [cellA, cellB, cellC, cellAlpha, cellBeta, cellGamma, zValue, spec.chemStats]);

  const handleExportCIF = () => {
    const cifContent = [
      `data_chemdraw_crystal`,
      `_audit_creation_method            'ChemDraw-RS Crystal Engine'`,
      `_symmetry_space_group_name_H-M   '${spaceGroup}'`,
      `_cell_length_a                   ${cellA}`,
      `_cell_length_b                   ${cellB}`,
      `_cell_length_c                   ${cellC}`,
      `_cell_angle_alpha                ${cellAlpha}`,
      `_cell_angle_beta                 ${cellBeta}`,
      `_cell_angle_gamma                ${cellGamma}`,
      `_cell_volume                     ${volume.toFixed(2)}`,
      `_cell_formula_units_Z            ${zValue}`,
      `_exptl_crystal_density_diffrn    ${density.toFixed(3)}`,
      `_chemical_formula_sum            '${spec.chemStats.subscript_formula || 'Unknown'}'`,
      `_chemical_formula_weight         ${(spec.chemStats.molecular_weight || 0).toFixed(2)}`,
    ].join('\n');

    const blob = new Blob([cifContent], { type: 'chemical/x-cif;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crystal_unit_cell_${cellA}x${cellB}.cif`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-2 border border-slate-200 rounded-lg p-2.5 bg-slate-50/70 select-none text-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
          <Boxes className="w-4 h-4 text-indigo-600" />
          <span>晶体学单胞与空间群 (Crystal Cell)</span>
        </div>
        <button
          onClick={handleExportCIF}
          className="px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center gap-1 shadow-2xs"
          title="导出标准 Crystallographic Information File (*.cif)"
        >
          <Download className="w-3 h-3 text-indigo-600" />
          <span>导出 CIF</span>
        </button>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">空间群 (Space Group):</label>
          <select
            value={spaceGroup}
            onChange={e => setSpaceGroup(e.target.value)}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-slate-800 focus:border-indigo-500 focus:outline-none"
          >
            <option value="P2₁/c (#14)">P2₁/c (#14, 单斜晶系)</option>
            <option value="P-1 (#2)">P-1 (#2, 三斜晶系)</option>
            <option value="C2/c (#15)">C2/c (#15, 单斜晶系)</option>
            <option value="P2₁2₁2₁ (#19)">P2₁2₁2₁ (#19, 正交手性)</option>
            <option value="Pbca (#61)">Pbca (#61, 正交中心对称)</option>
            <option value="P4₁2₁2 (#92)">P4₁2₁2 (#92, 四方晶系)</option>
            <option value="R-3c (#167)">R-3c (#167, 三方/六方)</option>
            <option value="Fm-3m (#225)">Fm-3m (#225, 面心立方)</option>
          </select>
        </div>

        <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
          <div>
            <span className="text-slate-500">a (Å):</span>
            <input
              type="text"
              value={cellA}
              onChange={e => setCellA(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">b (Å):</span>
            <input
              type="text"
              value={cellB}
              onChange={e => setCellB(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">c (Å):</span>
            <input
              type="text"
              value={cellC}
              onChange={e => setCellC(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">α (°):</span>
            <input
              type="text"
              value={cellAlpha}
              onChange={e => setCellAlpha(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">β (°):</span>
            <input
              type="text"
              value={cellBeta}
              onChange={e => setCellBeta(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">γ (°):</span>
            <input
              type="text"
              value={cellGamma}
              onChange={e => setCellGamma(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Calculated Volume & Density Real-time Feedback */}
        <div className="p-2 bg-indigo-50/70 border border-indigo-200 rounded grid grid-cols-2 gap-2 text-indigo-950 font-mono text-[10px]">
          <div>
            <div className="text-slate-500">单胞体积 V:</div>
            <div className="font-bold text-xs">{volume.toFixed(2)} Å³</div>
          </div>
          <div>
            <div className="text-slate-500">计算密度 ρ (Z={zValue}):</div>
            <div className="font-bold text-xs">{density.toFixed(3)} g/cm³</div>
          </div>
        </div>
      </div>
    </div>
  );
};
