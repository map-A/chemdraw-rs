import React, { useState, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { dispatchWasmPluginCommand } from '@/plugin/wasmDispatcher';
import { Ruler, Compass, Layers, Hash } from 'lucide-react';

export interface CadGeometryMetrics {
  bbox: [number, number, number, number];
  width: number;
  height: number;
  center_of_mass: [number, number];
  centroid: [number, number];
  radius_of_gyration: f32 | number;
  principal_angle_deg: f32 | number;
  avg_bond_length: f32 | number;
  total_atoms: number;
  total_bonds: number;
}

type f32 = number;

export const InfoWindow: React.FC = () => {
  const store = useDocumentStore();
  const [metrics, setMetrics] = useState<CadGeometryMetrics | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchInfo = async () => {
      if (store.molecule.atoms.length === 0) {
        setMetrics(null);
        return;
      }
      setLoading(true);
      try {
        const res = await dispatchWasmPluginCommand('chemdraw.plugin.view', {
          command_id: 'view.geometry_info',
          active_molecule_json: JSON.stringify(store.molecule),
        });
        if (active && res.success && res.clipboard_text) {
          const parsed = JSON.parse(res.clipboard_text);
          setMetrics(parsed);
        }
      } catch (err) {
        console.warn('Geometry info Wasm error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchInfo();
    return () => {
      active = false;
    };
  }, [store.molecule]);

  return (
    <DockableToolbarFrame toolbarId="info_window_plugin" title="几何测量与坐标 (Info Window)">
      <div className="flex flex-col gap-2 p-2 w-72 text-xs select-none">
        {/* Header summary */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 px-0.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <Ruler className="w-3.5 h-3.5 text-sky-500" />
            <span>CAD 精确物理度量</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">DPI: 96 (1pt=1.33px)</span>
        </div>

        {/* Geometry Metrics Cards */}
        {metrics ? (
          <div className="grid grid-cols-2 gap-1.5">
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">包围盒宽度</span>
              <span className="font-mono font-bold text-slate-700 text-sm">
                {metrics.width.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">包围盒高度</span>
              <span className="font-mono font-bold text-slate-700 text-sm">
                {metrics.height.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">质心坐标 [X, Y]</span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                [{metrics.center_of_mass[0].toFixed(0)}, {metrics.center_of_mass[1].toFixed(0)}]
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">主惯性轴角</span>
              <span className="font-mono font-semibold text-sky-600 text-[11px]">
                {metrics.principal_angle_deg.toFixed(1)}°
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">平均键长</span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                {metrics.avg_bond_length.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">图元规模</span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                {metrics.total_atoms} 原 / {metrics.total_bonds} 键
              </span>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 text-xs">
            画布中暂无选中分子
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
