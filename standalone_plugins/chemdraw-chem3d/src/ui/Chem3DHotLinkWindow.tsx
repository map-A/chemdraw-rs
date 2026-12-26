import React, { useState, useEffect, useRef } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { docGenerate3D, type Molecule3D } from '@/api';
import {
  docMeasure3DGeometry,
  type Geometry3DMeasurementDto,
} from '@/api/modules/domainCalculations';
import { add3DPropertyAnnotation } from '@/plugin/structureActions';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { notificationService } from '@/services/notificationService';
import { RotateCcw, Box, RefreshCw, Play, Pause, Copy, Download, Compass } from 'lucide-react';

type RenderStyle3D = 'ball_stick' | 'wireframe' | 'spacefill';

const VDW_RADII_ANGSTROM: Record<string, number> = {
  H: 1.1,
  B: 1.92,
  C: 1.7,
  N: 1.55,
  O: 1.52,
  F: 1.47,
  P: 1.8,
  S: 1.8,
  Cl: 1.75,
  Br: 1.85,
  I: 1.98,
};

export const Chem3DHotLinkWindow: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [data3D, setData3D] = useState<Molecule3D | null>(null);
  const [loading, setLoading] = useState(false);
  const [renderStyle, setRenderStyle] = useState<RenderStyle3D>('ball_stick');
  const [showHydrogens, setShowHydrogens] = useState(true);
  const [autoSpin, setAutoSpin] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [rotX, setRotX] = useState<number>(0.35);
  const [rotY, setRotY] = useState<number>(0.55);
  const [zoom3D, setZoom3D] = useState<number>(1.0);
  const [prop3DType, setProp3DType] = useState<
    'distance' | 'angle' | 'dihedral' | 'centroid' | 'line' | 'plane'
  >('distance');
  const [measured3D, setMeasured3D] = useState<Geometry3DMeasurementDto | null>(null);
  const [measureErr, setMeasureErr] = useState<string | null>(null);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef<[number, number]>([0, 0]);

  const docId = store.activeDoc?.id || '';
  const selectedAtomIds = Array.from(store.selectedAtomIds);

  useEffect(() => {
    if (!docId || store.molecule.atoms.length === 0) {
      setMeasured3D(null);
      setMeasureErr(null);
      return;
    }
    let alive = true;
    void docMeasure3DGeometry(docId, selectedAtomIds, prop3DType)
      .then((res) => {
        if (!alive) return;
        setMeasured3D(res);
        setMeasureErr(null);
      })
      .catch((err) => {
        if (!alive) return;
        setMeasured3D(null);
        setMeasureErr(String(err));
      });
    return () => {
      alive = false;
    };
  }, [docId, store.molecule, selectedAtomIds.join(','), prop3DType]);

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
    if (!autoSpin) return;
    let rafId = 0;
    const step = () => {
      if (!isDraggingRef.current) {
        setRotY((prev) => prev + 0.014);
      }
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoSpin]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const visibleAtoms = (data3D?.atoms || []).filter((a) => showHydrogens || a.element !== 'H');

    if (!data3D || visibleAtoms.length === 0) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t('plugin_chem3d.empty', 'No 3D conformation data'), width / 2, height / 2);
      return;
    }

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    const projectedAtoms = visibleAtoms.map((a) => {
      const [x, y, z] = a.pos;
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
      const color = ELEMENT_CPK_HEX[a.element] || '#38bdf8';
      const baseRadius =
        renderStyle === 'spacefill'
          ? (VDW_RADII_ANGSTROM[a.element] ?? (isHydrogen ? 1.1 : 1.7)) * 13.5
          : renderStyle === 'wireframe'
            ? isHydrogen
              ? 2.2
              : 3.2
            : isHydrogen
              ? 6
              : 10;
      const radiusPx = baseRadius * zoom3D * persFactor;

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

    if (renderStyle !== 'spacefill') {
      ctx.lineWidth = (renderStyle === 'wireframe' ? 1.8 : 3.5) * zoom3D;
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
    }

    projectedAtoms.sort((a, b) => a.sz - b.sz);

    for (const a of projectedAtoms) {
      if (renderStyle === 'wireframe') {
        ctx.beginPath();
        ctx.arc(a.sx, a.sy, Math.max(a.radiusPx, 1.5), 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.fill();
        continue;
      }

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
        ctx.font = `bold ${Math.round(Math.max(Math.min(a.radiusPx * 0.75, 13), 9))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(a.element, a.sx, a.sy);
      }
    }
  }, [data3D, rotX, rotY, zoom3D, renderStyle, showHydrogens, t]);

  const buildXyzString = (): string | null => {
    if (!data3D || data3D.atoms.length === 0) return null;
    const lines = [
      String(data3D.atoms.length),
      `ChemDraw-RS 3D Conformation (${store.activeDoc?.fileName || 'Molecule'})`,
      ...data3D.atoms.map(
        (a) =>
          `${a.element.padEnd(3, ' ')} ${a.pos[0].toFixed(4).padStart(10, ' ')} ${a.pos[1]
            .toFixed(4)
            .padStart(10, ' ')} ${a.pos[2].toFixed(4).padStart(10, ' ')}`
      ),
    ];
    return lines.join('\n');
  };

  const handleCopyXyz = async () => {
    const xyz = buildXyzString();
    if (!xyz) return;
    try {
      await navigator.clipboard.writeText(xyz);
      notificationService.success(
        t('plugin_chem3d.xyz_copied', 'Copied 3D .xyz coordinates to clipboard')
      );
    } catch {
      // ignore
    }
  };

  const handleDownloadXyz = () => {
    const xyz = buildXyzString();
    if (!xyz) return;
    const blob = new Blob([xyz], { type: 'chemical/x-xyz;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(store.activeDoc?.fileName || 'conformer').replace(/[^a-zA-Z0-9_-]/g, '_')}.xyz`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
      toolbarId="chem3d_window"
      title={t('plugin_chem3d.title', 'Chem3D HotLink')}
      defaultWidth={296}
      minWidth={240}
    >
      <div className="flex flex-col gap-2 p-1.5 w-full text-xs select-none">
        {/* Top Controls: Render Mode + Auto-Spin + H Toggle + Reset */}
        <div className="flex items-center justify-between gap-1 border-b border-slate-200 pb-1.5">
          <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-md border border-slate-200 text-[10px]">
            {(
              [
                { id: 'ball_stick', label: t('plugin_chem3d.mode_ball', 'Ball') },
                { id: 'wireframe', label: t('plugin_chem3d.mode_wire', 'Wire') },
                { id: 'spacefill', label: t('plugin_chem3d.mode_cpk', 'CPK') },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setRenderStyle(m.id)}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  renderStyle === m.id
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowHydrogens((v) => !v)}
              className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                showHydrogens
                  ? 'bg-sky-50 text-sky-700 border-sky-300'
                  : 'bg-white text-slate-400 border-slate-200'
              }`}
              title={t('plugin_chem3d.toggle_h_tip', 'Show / Hide Hydrogen Atoms')}
            >
              H
            </button>
            <button
              type="button"
              onClick={() => setAutoSpin((v) => !v)}
              className={`p-1 rounded border transition-colors cursor-pointer ${
                autoSpin
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
              }`}
              title={t('plugin_chem3d.autospin_tip', 'Toggle 3D Turntable Spin')}
            >
              {autoSpin ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </button>
            <button
              type="button"
              onClick={resetView}
              className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title={t('plugin_chem3d.reset_view', 'Reset 3D View')}
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 3D Interactive Viewport */}
        <div
          className="relative w-full h-56 bg-slate-900 rounded-lg overflow-hidden cursor-grab active:cursor-grabbing border border-slate-700 shadow-inner"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <canvas ref={canvasRef} width={284} height={224} className="w-full h-full block" />

          <div className="absolute top-2 left-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/50 text-[9.5px] text-slate-300 pointer-events-none">
            <Box className="w-2.5 h-2.5 text-sky-400" />
            <span>3D</span>
          </div>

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

        {/* RDKit 3D Geometric & Pharmacophore Measurement Suite */}
        <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-slate-700 flex items-center gap-1">
              <Compass className="w-3 h-3 text-sky-600" />
              <span>{t('plugin_chem3d.geom_props_title', '3D Geometric Properties')}</span>
            </span>
            <span className="font-mono text-[9.5px] text-slate-400">
              {selectedAtomIds.length > 0
                ? `${selectedAtomIds.length} sel.`
                : t('plugin_chem3d.all_atoms', 'All')}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 text-[9.5px]">
            {(
              [
                { id: 'distance', label: t('struct.3d_constraint.distance', 'Distance') },
                { id: 'angle', label: t('struct.3d_constraint.angle', 'Angle') },
                { id: 'dihedral', label: t('struct.3d_constraint.dihedral', 'Dihedral') },
                { id: 'centroid', label: t('struct.3d_constraint.centroid', 'Centroid') },
                { id: 'line', label: t('struct.3d_constraint.line', 'Line Axis') },
                { id: 'plane', label: t('struct.3d_constraint.plane', 'Plane') },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProp3DType(p.id)}
                className={`py-0.5 px-1 rounded border truncate font-medium cursor-pointer ${
                  prop3DType === p.id
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <div className="flex-1 py-1 px-2 rounded bg-white border border-slate-200 font-mono text-[10px] truncate text-slate-800">
              {measured3D
                ? measured3D.formatted_label
                : measureErr || t('plugin_chem3d.select_atoms_hint', 'Select atoms on canvas')}
            </div>
            <button
              type="button"
              disabled={!measured3D}
              onClick={() => add3DPropertyAnnotation(prop3DType)}
              className="px-2 py-1 rounded bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white font-semibold text-[10px] shrink-0 cursor-pointer"
              title={t('plugin_chem3d.stamp_tip', 'Stamp 3D measurement annotation onto 2D canvas')}
            >
              {t('plugin_chem3d.stamp_btn', '+Annotate')}
            </button>
          </div>
        </div>

        {/* Footer Metrics & XYZ Export */}
        {data3D && data3D.atoms.length > 0 && (
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
            <div className="flex items-center gap-2 font-mono">
              <span>
                {t('plugin_chem3d.atoms_count', 'Atoms: {count}', { count: data3D.atoms.length })}
              </span>
              <span>
                {t('plugin_chem3d.bonds_count', 'Bonds: {count}', { count: data3D.bonds.length })}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => void handleCopyXyz()}
                className="px-1.5 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-medium flex items-center gap-1 cursor-pointer"
                title={t('plugin_chem3d.copy_xyz_tip', 'Copy 3D coordinates (.xyz)')}
              >
                <Copy className="w-2.5 h-2.5" />
                <span>XYZ</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadXyz}
                className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer"
                title={t('plugin_chem3d.download_xyz_tip', 'Download .xyz file')}
              >
                <Download className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
