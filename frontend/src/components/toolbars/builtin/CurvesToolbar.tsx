import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import type { ChemTool, CurveSettings } from '../../../types/chem';
import { ChemIcon } from '../../ui/ChemIcon';
import { Spline, PenTool } from 'lucide-react';

export const CurvesToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const settings = store.currentCurveSettings;

  const curveTools: { id: ChemTool; label: string; icon?: React.ReactNode }[] = [
    { id: 'arrow_curved', label: '顺时针弧线 (双电子转移机理箭头)' },
    { id: 'arrow_curved_half', label: '半头弧线 (自由基单电子转移鱼钩箭头)' },
    { id: 'curve_spline', label: '贝塞尔平滑样条曲线 (Spline)', icon: <Spline className="w-4 h-4" /> },
    { id: 'curve_freehand', label: '自由手绘线条 (Freehand)', icon: <PenTool className="w-4 h-4" /> },
  ];

  const strokeStyles: { id: CurveSettings['strokeStyle']; label: string; symbol: string }[] = [
    { id: 'plain', label: '实线 (Plain)', symbol: '──' },
    { id: 'dashed', label: '虚线 (Dashed)', symbol: '╌╌' },
    { id: 'bold', label: '加粗实线 (Bold)', symbol: '━━' },
    { id: 'doubled', label: '双线 (Doubled)', symbol: '══' },
  ];

  const arrowHeads: { id: 'none' | 'full' | 'half_left' | 'half_right'; label: string; symbol: string }[] = [
    { id: 'none', label: '无箭头 (None)', symbol: '─' },
    { id: 'full', label: '双电子全箭头 (Full Arrow)', symbol: '➔' },
    { id: 'half_left', label: '左向单鱼钩 (Half Left)', symbol: '↼' },
    { id: 'half_right', label: '右向单鱼钩 (Half Right)', symbol: '⇁' },
  ];

  const fillStyles: { id: CurveSettings['fillStyle']; label: string }[] = [
    { id: 'plain', label: '常规轮廓 (Plain)' },
    { id: 'closed', label: '闭合 (Closed)' },
    { id: 'filled', label: '实心 (Filled)' },
    { id: 'shaded', label: '阴影网点 (Shaded)' },
    { id: 'faded', label: '渐隐淡化 (Faded)' },
  ];

  const handleUpdate = (part: Partial<CurveSettings>) => {
    store.setCurveSettings(part);
  };

  return (
    <DockableToolbarFrame toolbarId="curves" title="自由曲线与机理箭头 (Curves)" defaultWidth={224} minWidth={190}>
      <div className="flex flex-col gap-2 w-full min-w-[190px] select-none text-xs">
        {/* 1. Curve Drawing Tool Selector */}
        <div>
          <div className="text-[10px] text-slate-400 mb-1">曲线与弧线绘制工具:</div>
          <div className="grid grid-cols-4 gap-1">
            {curveTools.map(c => (
              <button
                key={c.id}
                onClick={() => store.setActiveTool(c.id)}
                className={`h-8 rounded border flex flex-col items-center justify-center transition-all ${
                  store.activeTool === c.id
                    ? 'bg-sky-500 text-white border-sky-600 shadow-2xs font-bold'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
                title={c.label}
              >
                {c.icon ? c.icon : <ChemIcon name={c.id} size={15} />}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Line Stroke Style (Plain, Dashed, Bold, Doubled) */}
        <div className="border-t border-slate-100 pt-1.5">
          <div className="text-[10px] text-slate-400 mb-1">线型样式 (Stroke Style):</div>
          <div className="grid grid-cols-4 gap-1">
            {strokeStyles.map(s => (
              <button
                key={s.id}
                onClick={() => handleUpdate({ strokeStyle: s.id })}
                className={`py-1 rounded border text-[11px] font-mono flex items-center justify-center transition-colors ${
                  settings.strokeStyle === s.id
                    ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold ring-1 ring-sky-300'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                }`}
                title={s.label}
              >
                {s.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Reaction Mechanism Arrowheads: Start & End */}
        <div className="border-t border-slate-100 pt-1.5 space-y-1.5">
          <div className="text-[10px] text-slate-400">反应机理箭头端点 (Arrowheads):</div>

          {/* Start Arrowhead */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 w-12">起点端:</span>
            <div className="flex gap-1 flex-1">
              {arrowHeads.map(h => (
                <button
                  key={h.id}
                  onClick={() => handleUpdate({ arrowheadStart: h.id })}
                  className={`flex-1 py-0.5 rounded border text-[11px] transition-colors ${
                    settings.arrowheadStart === h.id
                      ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                      : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                  title={`起点: ${h.label}`}
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>

          {/* End Arrowhead */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 w-12">终点端:</span>
            <div className="flex gap-1 flex-1">
              {arrowHeads.map(h => (
                <button
                  key={h.id}
                  onClick={() => handleUpdate({ arrowheadEnd: h.id })}
                  className={`flex-1 py-0.5 rounded border text-[11px] transition-colors ${
                    settings.arrowheadEnd === h.id
                      ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                      : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                  title={`终点: ${h.label}`}
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Fill & Shading (Closed, Filled, Shaded, Faded) */}
        <div className="border-t border-slate-100 pt-1.5">
          <div className="text-[10px] text-slate-400 mb-1">填充与闭合效果 (Fill & Shading):</div>
          <div className="grid grid-cols-3 gap-1 text-[10px]">
            {fillStyles.map(f => (
              <button
                key={f.id}
                onClick={() => handleUpdate({ fillStyle: f.id })}
                className={`py-0.5 px-1 rounded border transition-colors truncate ${
                  settings.fillStyle === f.id
                    ? 'bg-sky-50 text-sky-700 border-sky-300 font-semibold ring-1 ring-sky-300'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                }`}
                title={f.label}
              >
                {f.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
