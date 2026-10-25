import React from 'react';

export interface WgpuStatusBadgeProps {
  isWebGpuActive: boolean;
}

export const WgpuStatusBadge: React.FC<WgpuStatusBadgeProps> = ({ isWebGpuActive }) => {
  return (
    <div className="absolute bottom-2 right-2 flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/80 backdrop-blur text-[10px] text-white/90 rounded-full font-mono shadow pointer-events-none select-none z-10">
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isWebGpuActive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
        }`}
      />
      <span>{isWebGpuActive ? 'WGPU 24 (gfx-rs)' : '2D Fallback'}</span>
    </div>
  );
};
