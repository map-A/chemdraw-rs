import React, { useState, useEffect, useRef } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { docGenerate3D, type Molecule3D } from '@/api';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { RotateCcw, Box, RefreshCw } from 'lucide-react';

export const Chem3DHotLinkWindow: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [data3D, setData3D] = useState<Molecule3D | null>(null);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [rotX, setRotX] = useState<number>(0.35);
  const [rotY, setRotY] = useState<number>(0.55);
  const [zoom3D, setZoom3D] = useState<number>(1.0);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef<[number, number]>([0, 0]);

  const docId = store.activeDoc?.id || '';

  useEffect(() => {
    let active = true;
    const fetch3d = async () => {
      if (!docId || store.molecule.atoms.length === 0) {
        setData3D(null);
        return;
      }
      setLoading(true);
      try {
        const res = await docGenerate3D(docId);
        if (active) {
          setData3D(res);
        }
      } catch (err) {
        console.warn('3D generation error:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetch3d();
    return () => {
      active = false;
    };
  }, [docId, store.molecule]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    if (!data3D || data3D.atoms.length === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t('plugin_chem3d.empty', 'No 3D conformation data'), width / 2, height / 2);
      return;
    }

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    const projectedAtoms = data3D.atoms.map((a) => {
      const x = a.pos[0];
      const y = a.pos[1];
      const z = a.pos[2];

      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = 25 * zoom3D;
      const persDist = 400;
      const persFactor = persDist / (persDist + z2);

      const sx = width / 2 + x1 * scale * persFactor;
      const sy = height / 2 - y2 * scale * persFactor;
      const isHydrogen = a.element === 'H';
      const color = ELEMENT_CPK_HEX[a.element] || '#0284c7';
      const radiusPx = (isHydrogen ? 6 : 10) * zoom3D * persFactor;

      return {
        ...a,
        sx,
        sy,
        sz: z2,
        isHydrogen,
        color,
        radiusPx,
      };
    });

    const atomMap = new Map(projectedAtoms.map((a) => [a.id, a]));

    ctx.lineWidth = 3.5 * zoom3D;
    ctx.lineCap = 'round';
    for (const bond of data3D.bonds) {
      const a1 = atomMap.get(bond.source);
      const a2 = atomMap.get(bond.target);
      if (!a1 || !a2) continue;

      const grad = ctx.createLinearGradient(a1.sx, a1.sy, a2.sx, a2.sy);
      grad.addColorStop(0, a1.color || '#94a3b8');
      grad.addColorStop(1, a2.color || '#94a3b8');
      ctx.strokeStyle = grad;

      ctx.beginPath();
      ctx.moveTo(a1.sx, a1.sy);
      ctx.lineTo(a2.sx, a2.sy);
      ctx.stroke();
    }

    projectedAtoms.sort((a, b) => a.sz - b.sz);

    for (const a of projectedAtoms) {
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, Math.max(a.radiusPx, 2), 0, Math.PI * 2);

      const radGrad = ctx.createRadialGradient(
        a.sx - a.radiusPx * 0.35,
        a.sy - a.radiusPx * 0.35,
        a.radiusPx * 0.1,
        a.sx,
        a.sy,
        a.radiusPx
      );
      radGrad.addColorStop(0, '#ffffff');
      radGrad.addColorStop(0.3, a.color);
      radGrad.addColorStop(1, '#0f172a');

      ctx.fillStyle = radGrad;
      ctx.fill();

      if (!a.isHydrogen && a.radiusPx > 6) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.round(Math.max(a.radiusPx * 0.9, 9))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(a.element, a.sx, a.sy);
      }
    }
  }, [data3D, rotX, rotY, zoom3D, t]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = [e.clientX, e.clientY];
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const [lx, ly] = lastMousePosRef.current;
    const dx = e.clientX - lx;
    const dy = e.clientY - ly;
    lastMousePosRef.current = [e.clientX, e.clientY];

    setRotY((prev) => prev + dx * 0.015);
    setRotX((prev) => prev + dy * 0.015);
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom3D((prev) => Math.min(Math.max(prev - e.deltaY * 0.0015, 0.3), 3.0));
  };

  const resetView = () => {
    setRotX(0.35);
    setRotY(0.55);
    setZoom3D(1.0);
  };

  return (
    <DockableToolbarFrame
      toolbarId="chem3d_plugin"
      title={t('plugin_chem3d.title', 'Chem3D HotLink')}
    >
      <div className="flex flex-col gap-2 p-2 w-72 text-xs select-none">
        <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 px-0.5">
          <div className="flex items-center gap-1.5 font-semibold text-slate-700">
            <Box className="w-3.5 h-3.5 text-sky-500" />
            <span>{t('plugin_chem3d.subtitle', '3D Ball-and-Stick View')}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={resetView}
              className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
              title={t('plugin_chem3d.reset_view', 'Reset 3D View')}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div
          className="relative w-full h-56 bg-slate-900 rounded-lg overflow-hidden cursor-grab active:cursor-grabbing border border-slate-700 shadow-inner"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <canvas ref={canvasRef} width={280} height={224} className="w-full h-full block" />

          {loading && (
            <div className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/60 text-[10px] text-sky-300 backdrop-blur-xs">
              <RefreshCw className="w-2.5 h-2.5 animate-spin" />
              <span>{t('plugin_chem3d.computing', 'Computing...')}</span>
            </div>
          )}

          <div className="absolute bottom-1.5 left-2 text-[9px] text-slate-400 pointer-events-none select-none">
            {t('plugin_chem3d.hint', 'Drag to rotate • Scroll to zoom')}
          </div>
        </div>

        {data3D && (
          <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
            <span>
              {t('plugin_chem3d.atoms_count', 'Atoms: {count}', { count: data3D.atoms.length })}
            </span>
            <span>
              {t('plugin_chem3d.bonds_count', 'Bonds: {count}', { count: data3D.bonds.length })}
            </span>
            <span>3D-BGF</span>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
