import { useTranslation, t } from '../../i18n';
import React, { useState, useEffect } from 'react';
import { documentStore } from '../../store/documentStore';
import { Compass, X, Move, Ruler, RotateCw } from 'lucide-react';

export const InfoWindowModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 80, y: 120 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-info-window', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-info-window', handleOpen);
    };
  }, []);

  // Compute live geometric dimensions based on selected atoms or active molecule
  const doc = documentStore.activeDoc;
  const mol = doc?.molecule;
  const selAtomIds = doc?.selectedAtomIds || new Set();

  const metrics = React.useMemo(() => {
    if (!mol || mol.atoms.length === 0) {
      return {
        count: 0,
        widthPt: 0,
        heightPt: 0,
        centerX: 0,
        centerY: 0,
        angleDeg: 0,
        avgBondLengthAngstrom: 0,
      };
    }

    const atomsToMeasure = selAtomIds.size > 0
      ? mol.atoms.filter(a => selAtomIds.has(a.id))
      : mol.atoms;

    if (atomsToMeasure.length === 0) {
      return {
        count: 0,
        widthPt: 0,
        heightPt: 0,
        centerX: 0,
        centerY: 0,
        angleDeg: 0,
        avgBondLengthAngstrom: 0,
      };
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let sumX = 0, sumY = 0;

    for (const a of atomsToMeasure) {
      minX = Math.min(minX, a.pos[0]);
      maxX = Math.max(maxX, a.pos[0]);
      minY = Math.min(minY, a.pos[1]);
      maxY = Math.max(maxY, a.pos[1]);
      sumX += a.pos[0];
      sumY += a.pos[1];
    }

    const count = atomsToMeasure.length;
    const widthPt = maxX - minX;
    const heightPt = maxY - minY;
    const centerX = sumX / count;
    const centerY = sumY / count;

    // Angle calculation: if 2 atoms selected, measure vector angle
    let angleDeg = 0;
    let bondLen = 1.54; // default C-C single bond standard in Angstrom
    if (atomsToMeasure.length === 2) {
      const dx = atomsToMeasure[1].pos[0] - atomsToMeasure[0].pos[0];
      const dy = atomsToMeasure[1].pos[1] - atomsToMeasure[0].pos[1];
      const rad = Math.atan2(dy, dx);
      angleDeg = (rad * 180) / Math.PI;
      if (angleDeg < 0) angleDeg += 360;
      // Pixel to Angstrom heuristic (ChemDraw standard ~30-36px = 1.54 Å)
      const distPx = Math.sqrt(dx * dx + dy * dy);
      bondLen = (distPx / 35.0) * 1.54;
    } else if (mol.bonds.length > 0) {
      // Average bond length
      let totalDist = 0;
      let validBonds = 0;
      const atomMap = new Map(mol.atoms.map(a => [a.id, a]));
      for (const b of mol.bonds) {
        const a1 = atomMap.get(b.source);
        const a2 = atomMap.get(b.target);
        if (a1 && a2) {
          const dx = a2.pos[0] - a1.pos[0];
          const dy = a2.pos[1] - a1.pos[1];
          totalDist += Math.sqrt(dx * dx + dy * dy);
          validBonds++;
        }
      }
      if (validBonds > 0) {
        bondLen = ((totalDist / validBonds) / 35.0) * 1.54;
      }
    }

    return {
      count,
      widthPt: Math.round(widthPt * 10) / 10,
      heightPt: Math.round(heightPt * 10) / 10,
      centerX: Math.round(centerX * 10) / 10,
      centerY: Math.round(centerY * 10) / 10,
      angleDeg: Math.round(angleDeg * 10) / 10,
      avgBondLengthAngstrom: Math.round(bondLen * 100) / 100,
    };
  }, [mol, selAtomIds]);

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
            ? t('info_window.atoms_count', `Selection contains ${metrics.count} atoms`, { count: metrics.count })
            : t('info_window.empty', 'Canvas is currently empty')}
        </div>
      </div>
    </div>
  );
};
