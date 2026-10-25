import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';

interface TLCSpot {
  id: number;
  rf: number;
  color: string;
  label: string;
}

export const ChromatographyToolbar: React.FC = () => {
  const [spots, setSpots] = useState<TLCSpot[]>([
    { id: 1, rf: 0.35, color: '#ef4444', label: '样品 A' },
    { id: 2, rf: 0.68, color: '#3b82f6', label: '样品 B' },
  ]);
  const [selectedColor, setSelectedColor] = useState('#10b981');

  const handlePlateClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    // Top is solvent front (1.0), bottom is baseline (0.0)
    const rawRf = 1 - y / rect.height;
    const clampedRf = Math.max(0.05, Math.min(0.95, parseFloat(rawRf.toFixed(2))));

    const newSpot: TLCSpot = {
      id: Date.now(),
      rf: clampedRf,
      color: selectedColor,
      label: `斑点 #${spots.length + 1}`,
    };
    setSpots(prev => [...prev, newSpot]);
  };

  const removeSpot = (id: number) => {
    setSpots(prev => prev.filter(s => s.id !== id));
  };

  return (
    <DockableToolbarFrame toolbarId="chromatography" title="薄层色谱 TLC (Chromatography)" defaultWidth={210} minWidth={180}>
      <div className="flex flex-col gap-2 w-full min-w-[180px] select-none text-xs p-0.5">
        <div className="text-[10px] text-slate-400">
          点击色谱板添加斑点并自动计算 Rf 迁移率:
        </div>

        {/* Interactive TLC Plate Canvas */}
        <div
          onClick={handlePlateClick}
          className="relative h-32 w-full bg-gradient-to-t from-slate-100 to-amber-50/40 border-2 border-slate-300 rounded cursor-crosshair overflow-hidden shadow-inner"
          title="点击板面添加样品斑点"
        >
          {/* Solvent Front Top Line */}
          <div className="absolute top-2 left-0 right-0 border-t border-dashed border-sky-400 flex justify-end px-1">
            <span className="text-[9px] text-sky-500 font-mono">溶剂前沿 (Rf=1.0)</span>
          </div>

          {/* Baseline Bottom Line */}
          <div className="absolute bottom-2 left-0 right-0 border-t border-slate-400 flex justify-end px-1">
            <span className="text-[9px] text-slate-500 font-mono">点样基线 (Rf=0.0)</span>
          </div>

          {/* Plotted Spots */}
          {spots.map(s => {
            const bottomPct = s.rf * 100;
            return (
              <div
                key={s.id}
                onClick={e => {
                  e.stopPropagation();
                  removeSpot(s.id);
                }}
                style={{
                  bottom: `calc(${bottomPct}% - 6px)`,
                  left: '48%',
                  backgroundColor: s.color,
                }}
                className="absolute w-3.5 h-3.5 rounded-full border border-white shadow-xs cursor-pointer hover:scale-125 transition-transform"
                title={`${s.label}: Rf = ${s.rf.toFixed(2)} (点击删除)`}
              />
            );
          })}
        </div>

        {/* Spot Palette & Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-slate-500">斑点颜色:</span>
            {['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'].map(c => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                style={{ backgroundColor: c }}
                className={`w-3.5 h-3.5 rounded-full border ${
                  selectedColor === c ? 'ring-2 ring-sky-500 scale-110' : 'border-transparent'
                }`}
              />
            ))}
          </div>

          {spots.length > 0 && (
            <button
              onClick={() => setSpots([])}
              className="text-[10px] text-rose-500 hover:underline"
            >
              清空
            </button>
          )}
        </div>

        {/* Rf Values List */}
        <div className="flex flex-col gap-1 max-h-20 overflow-y-auto border-t border-slate-100 pt-1">
          {spots.map(s => (
            <div key={s.id} className="flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-slate-700">{s.label}</span>
              </div>
              <span className="font-mono font-bold text-slate-800">Rf = {s.rf.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
