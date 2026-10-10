import React, { useState, useEffect, useRef } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { generate3dCoordinates, type Molecule3D } from '../../../api/chemApi';
import { RotateCcw, Box, RefreshCw } from 'lucide-react';

export const Chem3DHotLinkWindow: React.FC = () => {
  const store = useMoleculeStore();
  const [data3D, setData3D] = useState<Molecule3D | null>(null);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 3D rotation angles and zoom
  const [rotX, setRotX] = useState<number>(0.35);
  const [rotY, setRotY] = useState<number>(0.55);
  const [zoom3D, setZoom3D] = useState<number>(1.0);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef<[number, number]>([0, 0]);

  // Fetch real 3D coordinates from Rust
  useEffect(() => {
    let active = true;
    const fetch3d = async () => {
      if (store.molecule.atoms.length === 0) {
        setData3D(null);
        return;
      }
      setLoading(true);
      try {
        const res = await generate3dCoordinates(store.molecule);
        if (active) setData3D(res);
      } catch (err) {
        console.error('Failed to generate 3D coordinates:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetch3d();
    return () => {
      active = false;
    };
  }, [store.molecule, store.revision]);

  // Live 3D Canvas Rendering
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
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('画布暂无分子结构', width / 2, height / 2);
      return;
    }

    // 3D Rotation matrices
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    const projectedAtoms = data3D.atoms.map(a => {
      let [x, y, z] = a.pos;
      // Rotate around Y
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      // Rotate around X
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      // Perspective projection
      const cameraDist = 8.0;
      const persFactor = cameraDist / (cameraDist + z2);
      const scale = 28.0 * zoom3D * persFactor;
      const sx = width / 2 + x1 * scale;
      const sy = height / 2 - y2 * scale; // inverted Y for screen

      return {
        ...a,
        sx,
        sy,
        sz: z2,
        persFactor,
        radiusPx: Math.max(3, (a.is_hydrogen ? 4.5 : 8.5) * persFactor * zoom3D),
      };
    });

    // Sort atoms and bonds by depth (Z-buffer painter's algorithm)
    projectedAtoms.sort((a, b) => a.sz - b.sz);

    // Map atom id to projected atom
    const projMap = new Map<number, (typeof projectedAtoms)[0]>();
    for (const pa of projectedAtoms) {
      projMap.set(pa.id, pa);
    }

    // 1. Draw Bonds as shaded 3D cylinders
    for (const b of data3D.bonds) {
      const a1 = projMap.get(b.source);
      const a2 = projMap.get(b.target);
      if (!a1 || !a2) continue;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a1.sx, a1.sy);
      ctx.lineTo(a2.sx, a2.sy);

      const bondWidth = Math.max(1.5, 3.2 * ((a1.persFactor + a2.persFactor) / 2) * zoom3D);
      ctx.lineWidth = bondWidth;

      // Gradient between atom colors
      const grad = ctx.createLinearGradient(a1.sx, a1.sy, a2.sx, a2.sy);
      grad.addColorStop(0, a1.color);
      grad.addColorStop(1, a2.color);
      ctx.strokeStyle = grad;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    // 2. Draw Atoms as 3D shaded spheres
    for (const a of projectedAtoms) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, a.radiusPx, 0, Math.PI * 2);

      // Radial sphere shading gradient
      const highlightX = a.sx - a.radiusPx * 0.35;
      const highlightY = a.sy - a.radiusPx * 0.35;
      const sphereGrad = ctx.createRadialGradient(
        highlightX,
        highlightY,
        a.radiusPx * 0.1,
        a.sx,
        a.sy,
        a.radiusPx
      );
      sphereGrad.addColorStop(0, '#ffffff');
      sphereGrad.addColorStop(0.3, a.color);
      sphereGrad.addColorStop(1, '#0f172a');

      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Atom label for heavy atoms
      if (!a.is_hydrogen && a.radiusPx > 7) {
        ctx.fillStyle = a.color === '#f1f5f9' ? '#0f172a' : '#ffffff';
        ctx.font = `bold ${Math.round(a.radiusPx * 0.9)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(a.element, a.sx, a.sy);
      }
      ctx.restore();
    }
  }, [data3D, rotX, rotY, zoom3D]);

  // Mouse Orbit controls
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = [e.clientX, e.clientY];
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const [lastX, lastY] = lastMousePosRef.current;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastMousePosRef.current = [e.clientX, e.clientY];

    setRotY(y => y + dx * 0.015);
    setRotX(x => Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, x + dy * 0.015)));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setZoom3D(z => Math.max(0.4, Math.min(3.0, z - e.deltaY * 0.0015)));
  };

  return (
    <DockableToolbarFrame toolbarId="chem3d_window" title="Chem3D 实时联动 (HotLink)" defaultWidth={240} minWidth={200}>
      <div className="flex flex-col gap-1.5 w-full min-w-[200px] text-xs select-none">
        {/* Interactive 3D Canvas Box */}
        <div className="relative w-full h-[180px] bg-slate-950 rounded-lg overflow-hidden border border-slate-800 shadow-inner group">
          <canvas
            ref={canvasRef}
            width={240}
            height={180}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            title="鼠标左键拖拽旋转 3D 分子视角，滚轮缩放"
          />

          {/* Overlay info badges */}
          <div className="absolute top-1.5 left-2 pointer-events-none flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded bg-sky-950/80 border border-sky-700/50 text-[10px] text-sky-300 font-mono font-bold">
              {data3D?.formula || '3D Model'}
            </span>
            {loading && <RefreshCw className="w-3 h-3 text-sky-400 animate-spin" />}
          </div>

          <div className="absolute bottom-1.5 left-2 pointer-events-none text-[9px] text-slate-400">
            {data3D ? `${data3D.atoms.length} 原子 (含氢) · 半径: ${data3D.radius.toFixed(1)}Å` : '等待置入分子'}
          </div>

          {/* Quick reset button */}
          <button
            onClick={() => {
              setRotX(0.35);
              setRotY(0.55);
              setZoom3D(1.0);
            }}
            className="absolute top-1.5 right-1.5 p-1 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            title="重置 3D 视角"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-1 text-[10px] text-slate-500">
          <div className="flex items-center gap-1">
            <Box className="w-3 h-3 text-indigo-500" />
            <span>Rust VSEPR 力场优化</span>
          </div>
          <span className="font-mono text-slate-600">MW: {data3D?.mw.toFixed(2) ?? '—'}</span>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
