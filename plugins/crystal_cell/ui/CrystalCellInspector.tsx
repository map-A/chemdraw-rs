import React, { useState, useEffect } from 'react';
import { Boxes, Download } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import { crystalCalculateCell } from '@/api/modules/domainCalculations';

export const CrystalCellInspector: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();

  const [spaceGroup, setSpaceGroup] = useState('P2₁/c (#14)');
  const [cellA, setCellA] = useState('9.842');
  const [cellB, setCellB] = useState('7.615');
  const [cellC, setCellC] = useState('14.230');
  const [cellAlpha, setCellAlpha] = useState('90.0');
  const [cellBeta, setCellBeta] = useState('102.45');
  const [cellGamma, setCellGamma] = useState('90.0');
  const [zValue] = useState('4');
  const [metrics, setMetrics] = useState({
    volume: 1039.8,
    density: 1.15,
    cifContent: '',
  });

  const docId = store.activeDoc?.id;
  const selectedAtoms = store.activeDoc ? Array.from(store.activeDoc.selectedAtomIds) : [];
  const selKey = selectedAtoms.join(',');

  useEffect(() => {
    if (!docId) return;
    let active = true;
    crystalCalculateCell(
      docId,
      spaceGroup,
      parseFloat(cellA) || 10,
      parseFloat(cellB) || 10,
      parseFloat(cellC) || 10,
      parseFloat(cellAlpha) || 90,
      parseFloat(cellBeta) || 90,
      parseFloat(cellGamma) || 90,
      parseInt(zValue, 10) || 4,
      selectedAtoms
    )
      .then((res) => {
        if (active && res) {
          setMetrics({
            volume: res.volume_a3,
            density: res.density_g_cm3,
            cifContent: res.cif_content,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [docId, store.molecule, spaceGroup, cellA, cellB, cellC, cellAlpha, cellBeta, cellGamma, zValue, selKey]);

  const handleExportCIF = () => {
    if (!metrics.cifContent) return;
    const blob = new Blob([metrics.cifContent], { type: 'chemical/x-cif;charset=utf-8' });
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
          <span>{t('plugin.crystal.title', 'Crystal Unit Cell & Space Group')}</span>
        </div>
        <button
          onClick={handleExportCIF}
          className="px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center gap-1 shadow-2xs"
          title={t('plugin.crystal.export_cif_tooltip', 'Export Crystallographic Information File (*.cif)')}
        >
          <Download className="w-3 h-3 text-indigo-600" />
          <span>{t('plugin.crystal.export_cif', 'Export CIF')}</span>
        </button>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.crystal.space_group', 'Space Group:')}
          </label>
          <select
            value={spaceGroup}
            onChange={(e) => setSpaceGroup(e.target.value)}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-slate-800 focus:border-indigo-500 focus:outline-none"
          >
            <option value="P2₁/c (#14)">{t('plugin.crystal.sg_14', 'P2₁/c (#14, Monoclinic)')}</option>
            <option value="P-1 (#2)">{t('plugin.crystal.sg_2', 'P-1 (#2, Triclinic)')}</option>
            <option value="C2/c (#15)">{t('plugin.crystal.sg_15', 'C2/c (#15, Monoclinic)')}</option>
            <option value="P2₁2₁2₁ (#19)">{t('plugin.crystal.sg_19', 'P2₁2₁2₁ (#19, Orthorhombic)')}</option>
            <option value="Pbca (#61)">{t('plugin.crystal.sg_61', 'Pbca (#61, Centrosymmetric)')}</option>
            <option value="P4₁2₁2 (#92)">{t('plugin.crystal.sg_92', 'P4₁2₁2 (#92, Tetragonal)')}</option>
            <option value="R-3c (#167)">{t('plugin.crystal.sg_167', 'R-3c (#167, Trigonal/Hexagonal)')}</option>
            <option value="Fm-3m (#225)">{t('plugin.crystal.sg_225', 'Fm-3m (#225, Face-Centered Cubic)')}</option>
          </select>
        </div>

        <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
          <div>
            <span className="text-slate-500">a (Å):</span>
            <input
              type="text"
              value={cellA}
              onChange={(e) => setCellA(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">b (Å):</span>
            <input
              type="text"
              value={cellB}
              onChange={(e) => setCellB(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">c (Å):</span>
            <input
              type="text"
              value={cellC}
              onChange={(e) => setCellC(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">α (°):</span>
            <input
              type="text"
              value={cellAlpha}
              onChange={(e) => setCellAlpha(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">β (°):</span>
            <input
              type="text"
              value={cellBeta}
              onChange={(e) => setCellBeta(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
          <div>
            <span className="text-slate-500">γ (°):</span>
            <input
              type="text"
              value={cellGamma}
              onChange={(e) => setCellGamma(e.target.value)}
              className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:border-indigo-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="p-2 bg-indigo-50/70 border border-indigo-200 rounded grid grid-cols-2 gap-2 text-indigo-950 font-mono text-[10px]">
          <div>
            <div className="text-slate-500">{t('plugin.crystal.volume', 'Cell Volume V:')}</div>
            <div className="font-bold text-xs">{metrics.volume.toFixed(2)} Å³</div>
          </div>
          <div>
            <div className="text-slate-500">{t('plugin.crystal.density', 'Density ρ (Z={z}):', { z: zValue })}</div>
            <div className="font-bold text-xs">{metrics.density.toFixed(3)} g/cm³</div>
          </div>
        </div>
      </div>
    </div>
  );
};
