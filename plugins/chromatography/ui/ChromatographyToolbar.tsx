import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Plus, Trash2, Copy, Download, Layers, Check } from 'lucide-react';
import type { DrawingShape, TextAnnotation } from '@/types/chem';

interface TLCSpot {
  id: string;
  lane: number; // 0, 1, 2...
  rf: number; // 0.0 ~ 1.0
  color: string;
  label: string;
}

const STAIN_COLORS = [
  { name: '紫外荧光暗斑 (UV 254nm)', color: '#64748b' },
  { name: '高锰酸钾黄色 (KMnO₄)', color: '#f59e0b' },
  { name: '磷钼酸深绿 (PMA)', color: '#059669' },
  { name: '茚三酮紫红色 (Ninhydrin)', color: '#9333ea' },
  { name: '碘熏棕色 (I₂ Vapor)', color: '#b45309' },
  { name: '荧光增白亮蓝 (UV 365nm)', color: '#0284c7' },
];

export const ChromatographyToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [solventSystem, setSolventSystem] = useState('石油醚 : 乙酸乙酯 = 3:1');
  const [lanes, setLanes] = useState<string[]>(['原料 (SM)', '混样 (Co)', '产物 (Prod)']);
  const [spots, setSpots] = useState<TLCSpot[]>([
    { id: '1', lane: 0, rf: 0.32, color: '#64748b', label: '原料斑点' },
    { id: '2', lane: 1, rf: 0.32, color: '#64748b', label: '混样' },
    { id: '3', lane: 1, rf: 0.68, color: '#0284c7', label: '产物新点' },
    { id: '4', lane: 2, rf: 0.68, color: '#0284c7', label: '纯化目标物' },
  ]);
  const [activeLane, setActiveLane] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('#64748b');
  const [copied, setCopied] = useState<boolean>(false);

  const handleAddLane = () => {
    const nextIdx = lanes.length + 1;
    setLanes(prev => [...prev, `泳道 ${nextIdx}`]);
  };

  const handlePlateClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Detect which lane was clicked
    const laneWidth = rect.width / lanes.length;
    const clickedLane = Math.max(0, Math.min(lanes.length - 1, Math.floor(clickX / laneWidth)));

    // Top 10% is solvent front, bottom 10% is baseline
    const plateTop = rect.height * 0.1;
    const plateBottom = rect.height * 0.9;
    const availableH = plateBottom - plateTop;

    const rawRf = (plateBottom - clickY) / availableH;
    const clampedRf = Math.max(0.02, Math.min(0.98, Math.round(rawRf * 100) / 100));

    const newSpot: TLCSpot = {
      id: String(Date.now()),
      lane: clickedLane,
      rf: clampedRf,
      color: selectedColor,
      label: `斑点 (Rf=${clampedRf.toFixed(2)})`,
    };
    setSpots(prev => [...prev, newSpot]);
    setActiveLane(clickedLane);
  };

  const handleRemoveSpot = (id: string) => {
    setSpots(prev => prev.filter(s => s.id !== id));
  };

  // Convert TLC plate into real CAD Shapes and Text Annotations on the document canvas!
  const handlePasteToCanvas = () => {
    const doc = store.activeDoc;
    if (!doc) return;

    // Find good placement coordinate on canvas
    let baseX = 240;
    let baseY = 160;
    if (doc.molecule.atoms.length > 0) {
      const xs = doc.molecule.atoms.map(a => a.pos[0]);
      const ys = doc.molecule.atoms.map(a => a.pos[1]);
      baseX = Math.max(...xs) + 80;
      baseY = Math.min(...ys);
    }

    const plateW = Math.max(120, lanes.length * 45 + 30);
    const plateH = 200;
    const topY = baseY + 20;
    const bottomY = baseY + plateH - 20;

    // 1. Plate silica gel rectangle
    store.addDrawingShape({
      shape_type: 'rectangle',
      start_pos: [baseX, baseY],
      end_pos: [baseX + plateW, baseY + plateH],
      fill_color: '#f8fafc',
      stroke_color: '#94a3b8',
      line_width: 1.5,
    });

    // 2. Solvent front line (Rf = 1.0)
    store.addDrawingShape({
      shape_type: 'line',
      start_pos: [baseX + 6, topY],
      end_pos: [baseX + plateW - 6, topY],
      stroke_color: '#38bdf8',
      line_width: 1.0,
      line_style: 'dashed',
    });

    // 3. Baseline line (Rf = 0.0)
    store.addDrawingShape({
      shape_type: 'line',
      start_pos: [baseX + 6, bottomY],
      end_pos: [baseX + plateW - 6, bottomY],
      stroke_color: '#64748b',
      line_width: 1.0,
      line_style: 'dashed',
    });

    // 4. Texts: Solvent System header, solvent front, baseline
    store.addTextAnnotation({
      text: `TLC: ${solventSystem}`,
      pos: [baseX + 6, baseY - 18],
      fontSize: 11,
      color: '#334155',
      bold: true,
    });
    store.addTextAnnotation({
      text: 'Solvent Front (Rf=1.0)',
      pos: [baseX + plateW + 4, topY - 6],
      fontSize: 9,
      color: '#0284c7',
    });
    store.addTextAnnotation({
      text: 'Origin (Rf=0.0)',
      pos: [baseX + plateW + 4, bottomY - 6],
      fontSize: 9,
      color: '#64748b',
    });

    // 5. Lanes and Spots
    const laneStep = (plateW - 20) / lanes.length;
    lanes.forEach((laneName, laneIdx) => {
      const laneCenterX = baseX + 10 + laneIdx * laneStep + laneStep / 2;

      // Lane title at bottom
      store.addTextAnnotation({
        text: laneName,
        pos: [laneCenterX, bottomY + 6],
        alignment: 'center',
        fontSize: 9,
        color: '#475569',
      });

      // Spots in this lane
      const laneSpots = spots.filter(s => s.lane === laneIdx);
      laneSpots.forEach(s => {
        const spotCenterY = bottomY - s.rf * (bottomY - topY);
        store.addDrawingShape({
          shape_type: 'oval',
          start_pos: [laneCenterX - 7, spotCenterY - 6],
          end_pos: [laneCenterX + 7, spotCenterY + 6],
          fill_color: s.color,
          stroke_color: '#1e293b',
          line_width: 1.0,
        });
      });
    });

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已将包含 ${lanes.length} 条泳道、${spots.length} 个斑点的 TLC 色谱板置入画布`,
          type: 'success',
        },
      })
    );
  };

  const handleCopyReport = async () => {
    const lines = [
      `=== TLC 薄层色谱分析报告 ===`,
      `展开剂体系: ${solventSystem}`,
      `总泳道数: ${lanes.length}`,
      `泳道配置: ${lanes.join(' | ')}`,
      `斑点记录明细:`,
    ];
    lanes.forEach((lane, idx) => {
      const laneSpots = spots.filter(s => s.lane === idx);
      lines.push(`  [${lane}]: ${laneSpots.map(s => `Rf=${s.rf.toFixed(2)} (${s.color})`).join(', ') || '无明显斑点'}`);
    });
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <DockableToolbarFrame toolbarId="chromatography" title="薄层色谱 TLC (Chromatography)" defaultWidth={240} minWidth={200}>
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        {/* Solvent system config */}
        <div className="space-y-0.5">
          <label className="text-[10px] text-slate-500 font-semibold">展开剂溶剂体系 (Solvent System):</label>
          <input
            type="text"
            value={solventSystem}
            onChange={e => setSolventSystem(e.target.value)}
            className="w-full py-0.5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-400"
          />
        </div>

        {/* Spot color picker */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500">显色指示:</span>
          <div className="flex items-center gap-1">
            {STAIN_COLORS.map(c => (
              <button
                key={c.name}
                onClick={() => setSelectedColor(c.color)}
                style={{ backgroundColor: c.color }}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColor === c.color ? 'ring-2 ring-sky-500 scale-125' : 'border-slate-300'
                }`}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Interactive TLC Plate Canvas */}
        <div
          onClick={handlePlateClick}
          className="relative h-36 w-full bg-slate-50/90 border border-slate-300 rounded-lg cursor-crosshair overflow-hidden shadow-inner"
          title="点击板面直接在对应泳道添加样品斑点"
        >
          {/* Top solvent front */}
          <div className="absolute top-[10%] left-0 right-0 border-t border-dashed border-sky-400 flex justify-end px-1.5 pointer-events-none">
            <span className="text-[9px] text-sky-600 font-mono">前沿 Rf=1.0</span>
          </div>

          {/* Bottom baseline */}
          <div className="absolute bottom-[10%] left-0 right-0 border-t border-dashed border-slate-400 flex justify-end px-1.5 pointer-events-none">
            <span className="text-[9px] text-slate-500 font-mono">点样基线</span>
          </div>

          {/* Lane Divider Guides */}
          <div className="absolute inset-0 flex pointer-events-none">
            {lanes.map((l, i) => (
              <div
                key={i}
                className="flex-1 border-r border-slate-200/50 flex flex-col justify-end pb-0.5 items-center text-[9px] text-slate-400 truncate px-0.5 font-medium"
              >
                {l.split(' (')[0]}
              </div>
            ))}
          </div>

          {/* Plotted Spots */}
          {spots.map(s => {
            const laneStep = 100 / lanes.length;
            const leftPct = s.lane * laneStep + laneStep / 2;
            const bottomPct = 10 + s.rf * 80;

            return (
              <div
                key={s.id}
                onClick={e => {
                  e.stopPropagation();
                  handleRemoveSpot(s.id);
                }}
                style={{
                  left: `calc(${leftPct}% - 6px)`,
                  bottom: `calc(${bottomPct}% - 6px)`,
                  backgroundColor: s.color,
                }}
                className="absolute w-3 h-3 rounded-full border border-white shadow-xs cursor-pointer hover:scale-125 transition-transform"
                title={`${lanes[s.lane] || '泳道'}: Rf = ${s.rf.toFixed(2)} (点击删除)`}
              />
            );
          })}
        </div>

        {/* Actions: Add Lane, Clear, Paste to Canvas */}
        <div className="grid grid-cols-2 gap-1 pt-0.5">
          <button
            onClick={handleAddLane}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <Plus className="w-3 h-3 text-sky-600" />
            <span>添加泳道 ({lanes.length})</span>
          </button>
          <button
            onClick={handleCopyReport}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center justify-center gap-1 transition-colors"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-500" />}
            <span>{copied ? '已复制报告' : '复制分析报告'}</span>
          </button>
        </div>

        <button
          onClick={handlePasteToCanvas}
          className="w-full py-1.5 px-2 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
          title="将整张 TLC 色谱板及其点位测量值作为矢量图元插入当前画卷"
        >
          <Layers className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>置入画卷 (Paste TLC to Canvas)</span>
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
