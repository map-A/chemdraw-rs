import { useTranslation } from '../../i18n';
import React, { useState, useEffect } from 'react';
import { documentStore } from '../../store/documentStore';
import { docCalculateGeometry } from '../../api/modules/domainCalculations';
import { Compass, X } from 'lucide-react';

export const InfoWindowModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 80, y: 120 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [metrics, setMetrics] = useState({
    count: 0,
    widthPt: 0,
    heightPt: 0,
    centerX: 0,
    centerY: 0,
    angleDeg: 0,
    avgBondLengthAngstrom: 0,
  });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-info-window', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-info-window', handleOpen);
    };
  }, []);

  const doc = documentStore.activeDoc;
  const selAtomIds = doc ? Array.from(doc.selectedAtomIds) : [];

  useEffect(() => {
    if (!isOpen || !doc) return;
    let active = true;
    docCalculateGeometry(doc.id, selAtomIds)
      .then((res) => {
        if (!active || !res) return;
        const m = res.metrics;
        const ang = res.pair_angle_deg ?? m.principal_angle_deg;
        const bondA = res.pair_distance_angstrom ?? ((m.avg_bond_length / 42.0) * 1.54);
        setMetrics({
          count: selAtomIds.length > 0 ? selAtomIds.length : m.total_atoms,
          widthPt: Math.round(m.width * 10) / 10,
          heightPt: Math.round(m.height * 10) / 10,
          centerX: Math.round(m.centroid[0] * 10) / 10,
          centerY: Math.round(m.centroid[1] * 10) / 10,
          angleDeg: Math.round(ang * 10) / 10,
          avgBondLengthAngstrom: Math.round(bondA * 100) / 100,
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, doc?.id, doc?.molecule, selAtomIds.join(',')]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: Math.max(10, e.clientX - dragOffset.x),
        y: Math.max(10, e.clientY - dragOffset.y),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  if (!isOpen) return null;

  return (
    <div
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      className="fixed z-50 w-64 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 select-none overflow-hidden animate-in fade-in duration-150"
    >
      {/* Titlebar draggable */}
      <div
        onMouseDown={handleMouseDown}
        className="flex items-center justify-between px-3 py-2 bg-slate-100/90 border-b border-slate-200 cursor-move"
      >
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
          <Compass className="w-3.5 h-3.5 text-sky-600" />
          <span>{t('info_window.title', 'Geometric Info Window')}</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-slate-600 p-0.5 rounded transition"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Live Measurement Body */}
      <div className="p-3 space-y-2 text-xs font-mono">
        <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.center_x', 'Center X:')}</div>
            <div className="font-bold text-slate-800">{metrics.centerX} pt</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.center_y', 'Center Y:')}</div>
            <div className="font-bold text-slate-800">{metrics.centerY} pt</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.width', 'Width (W):')}</div>
            <div className="font-bold text-slate-800">{metrics.widthPt} pt</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.height', 'Height (H):')}</div>
            <div className="font-bold text-slate-800">{metrics.heightPt} pt</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-lg border border-slate-200">
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.angle', 'Angle:')}</div>
            <div className="font-bold text-slate-800">{metrics.angleDeg}°</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase">{t('info_window.length', 'Length:')}</div>
            <div className="font-bold text-slate-800">{metrics.avgBondLengthAngstrom} Å</div>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 text-center pt-0.5">
          {metrics.count > 0
            ? t('info_window.atoms_count', 'Selection contains {count} atoms', { count: metrics.count })
            : t('info_window.empty', 'Canvas is currently empty')}
        </div>
      </div>
    </div>
  );
};
