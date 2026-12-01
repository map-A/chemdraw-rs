import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/i18n';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { docCalculateGeometry, type CadGeometryMetricsDto } from '@/api/modules/domainCalculations';
import { Ruler } from 'lucide-react';

export type CadGeometryMetrics = CadGeometryMetricsDto;

export const InfoWindow: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [metrics, setMetrics] = useState<CadGeometryMetricsDto | null>(null);

  const docId = store.activeDoc?.id;
  const selAtomIds = store.activeDoc ? Array.from(store.activeDoc.selectedAtomIds) : [];

  useEffect(() => {
    let active = true;
    if (!docId || store.molecule.atoms.length === 0) {
      setMetrics(null);
      return;
    }
    docCalculateGeometry(docId, selAtomIds)
      .then((res) => {
        if (active && res) {
          setMetrics(res.metrics);
        }
      })
      .catch((err) => {
        console.warn('Geometry info IPC error:', err);
      });
    return () => {
      active = false;
    };
  }, [docId, store.molecule, selAtomIds.join(',')]);

  return (
    <DockableToolbarFrame
      toolbarId="info_window_plugin"
      title={t('info_window.title', 'Geometric Info Window')}
    >
      <div className="flex flex-col gap-2 p-2 w-72 text-xs select-none">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1 px-0.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-700">
            <Ruler className="w-3.5 h-3.5 text-sky-500" />
            <span>{t('plugin.geo.header', 'CAD Physical Metrics')}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">DPI: 96 (1pt=1.33px)</span>
        </div>

        {metrics ? (
          <div className="grid grid-cols-2 gap-1.5">
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.bbox_width', 'BBox Width')}
              </span>
              <span className="font-mono font-bold text-slate-700 text-sm">
                {metrics.width.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.bbox_height', 'BBox Height')}
              </span>
              <span className="font-mono font-bold text-slate-700 text-sm">
                {metrics.height.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.com', 'Center of Mass [X, Y]')}
              </span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                [{metrics.center_of_mass[0].toFixed(0)}, {metrics.center_of_mass[1].toFixed(0)}]
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.principal_axis', 'Principal Axis')}
              </span>
              <span className="font-mono font-semibold text-sky-600 text-[11px]">
                {metrics.principal_angle_deg.toFixed(1)}°
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.avg_bond_len', 'Avg Bond Length')}
              </span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                {metrics.avg_bond_length.toFixed(1)}{' '}
                <span className="text-[10px] font-normal text-slate-400">px</span>
              </span>
            </div>

            <div className="p-2 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 block mb-0.5">
                {t('plugin.geo.entity_scale', 'Entity Count')}
              </span>
              <span className="font-mono font-semibold text-slate-700 text-[11px]">
                {t('plugin.geo.atoms_bonds_count', '{atoms} A / {bonds} B', {
                  atoms: metrics.total_atoms,
                  bonds: metrics.total_bonds,
                })}
              </span>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-slate-400 text-xs">
            {t('plugin.geo.empty', 'No molecule on canvas')}
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
