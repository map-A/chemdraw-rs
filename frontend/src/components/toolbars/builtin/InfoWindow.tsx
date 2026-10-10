import React, { useState, useEffect } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { computeCadGeometry, type CadGeometryMetrics } from '../../../api/chemApi';
import { Compass, RefreshCw } from 'lucide-react';

export const InfoWindow: React.FC = () => {
  const store = useMoleculeStore();
  const doc = store.activeDoc;
  const [metrics, setMetrics] = useState<CadGeometryMetrics | null>(null);
  const [loading, setLoading] = useState(false);

  const selAtoms = Array.from(doc?.selectedAtomIds || []);

  useEffect(() => {
    let active = true;
    const fetchMetrics = async () => {
      if (!doc || doc.molecule.atoms.length === 0) {
        setMetrics(null);
        return;
      }
      setLoading(true);
      try {
        const res = await computeCadGeometry(doc.molecule, selAtoms.length > 0 ? selAtoms : undefined);
        if (active) setMetrics(res);
      } catch (err) {
        console.error('Failed to compute CAD geometry metrics:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchMetrics();
    return () => {
      active = false;
    };
  }, [doc?.molecule, doc?.selectedAtomIds, store.revision]);

  return (
    <DockableToolbarFrame toolbarId="info_window" title="CAD 几何尺寸分析 (Info)" defaultWidth={210} minWidth={180}>
      <div className="flex flex-col gap-1.5 w-full min-w-[180px] p-1 text-xs select-none">
        {/* Header Indicator */}
        <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded px-1.5 py-1">
          <div className="flex items-center gap-1 text-[10px] text-slate-700 font-semibold">
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            <span>{selAtoms.length > 0 ? `选区图元 (${selAtoms.length} 原子)` : '全画布几何'}</span>
          </div>
          {loading && <RefreshCw className="w-2.5 h-2.5 text-slate-400 animate-spin" />}
        </div>

        {/* Viewport Info */}
        <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
          <span className="text-slate-500">视口缩放 (Zoom):</span>
          <span className="font-mono font-medium text-slate-800">{Math.round(store.zoom * 100)}%</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
          <span className="text-slate-500">视口平移 (Pan):</span>
          <span className="font-mono text-slate-600">[{Math.round(store.pan[0])}, {Math.round(store.pan[1])}]</span>
        </div>

        {/* CAD Dimension Metrics from Rust */}
        {metrics && (
          <>
            <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
              <span className="text-slate-500">包围盒跨度 (W×H):</span>
              <span className="font-mono font-bold text-slate-800">
                {Math.round(metrics.width)} × {Math.round(metrics.height)} px
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
              <span className="text-slate-500">加权质心 (CoM):</span>
              <span className="font-mono text-indigo-700">
                ({Math.round(metrics.center_of_mass[0])}, {Math.round(metrics.center_of_mass[1])})
              </span>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
              <span className="text-slate-500">回转半径 (Rg):</span>
              <span className="font-mono text-slate-700">{metrics.radius_of_gyration.toFixed(1)} px</span>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-0.5 text-[10px]">
              <span className="text-slate-500">主惯性轴夹角:</span>
              <span className="font-mono text-slate-700">{metrics.principal_angle_deg.toFixed(1)}°</span>
            </div>

            <div className="flex justify-between text-[10px]">
              <span className="text-slate-500">平均键长 (Avg):</span>
              <span className={`font-mono font-semibold ${Math.abs(metrics.avg_bond_length - 40) > 4 ? 'text-amber-600' : 'text-emerald-700'}`}>
                {metrics.avg_bond_length.toFixed(1)} px
              </span>
            </div>
          </>
        )}

        {!metrics && (
          <div className="py-2 text-center text-slate-400 text-[10px]">
            请在画布上绘制分子或框选图元
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
