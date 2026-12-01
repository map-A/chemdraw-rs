import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docStampTlcPlate, type TlcSpotInputDto } from '@/api';
import { Plus, Copy, Layers, Check } from 'lucide-react';

interface TLCSpot {
  id: string;
  lane: number;
  rf: number;
  color: string;
  label: string;
}

const STAIN_COLORS = [
  { key: 'plugin_tlc.stain_uv254', fallback: 'UV 254 nm', color: '#64748b' },
  { key: 'plugin_tlc.stain_kmno4', fallback: 'KMnO₄ Yellow', color: '#f59e0b' },
  { key: 'plugin_tlc.stain_pma', fallback: 'PMA Green', color: '#059669' },
  { key: 'plugin_tlc.stain_ninhydrin', fallback: 'Ninhydrin Purple', color: '#9333ea' },
  { key: 'plugin_tlc.stain_iodine', fallback: 'I₂ Vapor Brown', color: '#b45309' },
  { key: 'plugin_tlc.stain_uv365', fallback: 'UV 365 nm Blue', color: '#0284c7' },
];

export const ChromatographyToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [solventSystem, setSolventSystem] = useState('PE : EtOAc = 3:1');
  const [lanes, setLanes] = useState<string[]>(['SM', 'Co', 'Prod']);
  const [spots, setSpots] = useState<TLCSpot[]>([
    { id: '1', lane: 0, rf: 0.32, color: '#64748b', label: 'SM' },
    { id: '2', lane: 1, rf: 0.32, color: '#64748b', label: 'Co-SM' },
    { id: '3', lane: 1, rf: 0.68, color: '#0284c7', label: 'Co-Prod' },
    { id: '4', lane: 2, rf: 0.68, color: '#0284c7', label: 'Prod' },
  ]);
  const [selectedColor, setSelectedColor] = useState<string>('#64748b');
  const [copied, setCopied] = useState<boolean>(false);

  const handleAddLane = () => {
    const nextIdx = lanes.length + 1;
    setLanes((prev) => [...prev, `L${nextIdx}`]);
  };

  const handlePlateClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const laneWidth = rect.width / lanes.length;
    const clickedLane = Math.max(0, Math.min(lanes.length - 1, Math.floor(clickX / laneWidth)));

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
      label: `Rf=${clampedRf.toFixed(2)}`,
    };
    setSpots((prev) => [...prev, newSpot]);
  };

  const handleRemoveSpot = (id: string) => {
    setSpots((prev) => prev.filter((s) => s.id !== id));
  };

  const handlePasteToCanvas = async () => {
    const doc = store.activeDoc;
    if (!doc) return;

    const spotInputs: TlcSpotInputDto[] = spots.map((s) => ({
      lane_index: s.lane,
      rf: s.rf,
      color: s.color,
      label: lanes[s.lane] || s.label,
    }));

    const state = await docStampTlcPlate(doc.id, lanes.length, spotInputs, solventSystem, true);
    if (state) {
      await store.syncBackendState(doc.id, state);
      notificationService.success(
        t('plugin_tlc.inserted_msg', 'Inserted TLC plate ({lanes} lanes, {spots} spots)', {
          lanes: lanes.length,
          spots: spots.length,
        })
      );
    }
  };

  const handleCopyReport = async () => {
    const lines = [
      `=== ${t('plugin_tlc.report_header', 'TLC Analysis Report')} ===`,
      `${t('plugin_tlc.solvent_label', 'Solvent System:')}: ${solventSystem}`,
      `${t('plugin_tlc.lanes_label', 'Lanes')}: ${lanes.join(' | ')}`,
    ];
    lanes.forEach((lane, idx) => {
      const laneSpots = spots.filter((s) => s.lane === idx);
      lines.push(
        `  [${lane}]: ${
          laneSpots.map((s) => `Rf=${s.rf.toFixed(2)}`).join(', ') ||
          t('plugin_tlc.no_spot', 'No spot')
        }`
      );
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="chromatography"
      title={t('plugin_tlc.title', 'TLC Chromatography')}
      defaultWidth={240}
      minWidth={200}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        <div className="space-y-0.5">
          <label className="text-[10px] text-slate-500 font-semibold">
            {t('plugin_tlc.solvent_label', 'Solvent System:')}
          </label>
          <input
            type="text"
            value={solventSystem}
            onChange={(e) => setSolventSystem(e.target.value)}
            className="w-full py-0.5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-400"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500">
            {t('plugin_tlc.stain_label', 'Stain:')}
          </span>
          <div className="flex items-center gap-1">
            {STAIN_COLORS.map((c) => (
              <button
                key={c.key}
                onClick={() => setSelectedColor(c.color)}
                style={{ backgroundColor: c.color }}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColor === c.color ? 'ring-2 ring-sky-500 scale-125' : 'border-slate-300'
                }`}
                title={t(c.key, c.fallback)}
              />
            ))}
          </div>
        </div>

        <div
          onClick={handlePlateClick}
          className="relative h-36 w-full bg-slate-50/90 border border-slate-300 rounded-lg cursor-crosshair overflow-hidden shadow-inner"
          title={t('plugin_tlc.plate_click_hint', 'Click plate to add spot; click spot to delete')}
        >
          <div className="absolute top-[10%] left-0 right-0 border-t border-dashed border-sky-400 flex justify-end px-1.5 pointer-events-none">
            <span className="text-[9px] text-sky-600 font-mono">Rf=1.0</span>
          </div>

          <div className="absolute bottom-[10%] left-0 right-0 border-t border-dashed border-slate-400 flex justify-end px-1.5 pointer-events-none">
            <span className="text-[9px] text-slate-500 font-mono">
              {t('plugin_tlc.baseline', 'Origin')}
            </span>
          </div>

          <div className="absolute inset-0 flex pointer-events-none">
            {lanes.map((l, i) => (
              <div
                key={i}
                className="flex-1 border-r border-slate-200/50 flex flex-col justify-end pb-0.5 items-center text-[9px] text-slate-400 truncate px-0.5 font-medium"
              >
                {l}
              </div>
            ))}
          </div>

          {spots.map((s) => {
            const laneStep = 100 / lanes.length;
            const leftPct = s.lane * laneStep + laneStep / 2;
            const bottomPct = 10 + s.rf * 80;

            return (
              <div
                key={s.id}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveSpot(s.id);
                }}
                style={{
                  left: `calc(${leftPct}% - 6px)`,
                  bottom: `calc(${bottomPct}% - 6px)`,
                  backgroundColor: s.color,
                }}
                className="absolute w-3 h-3 rounded-full border border-white shadow-xs cursor-pointer hover:scale-125 transition-transform"
                title={`${lanes[s.lane] || ''}: Rf = ${s.rf.toFixed(2)}`}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-1 pt-0.5">
          <button
            onClick={handleAddLane}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <Plus className="w-3 h-3 text-sky-600" />
            <span>
              {t('plugin_tlc.add_lane', 'Add Lane')} ({lanes.length})
            </span>
          </button>
          <button
            onClick={handleCopyReport}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-medium flex items-center justify-center gap-1 transition-colors"
          >
            {copied ? (
              <Check className="w-3 h-3 text-emerald-600" />
            ) : (
              <Copy className="w-3 h-3 text-slate-500" />
            )}
            <span>
              {copied
                ? t('common.copied', 'Copied')
                : t('plugin_tlc.copy_report', 'Copy Report')}
            </span>
          </button>
        </div>

        <button
          onClick={handlePasteToCanvas}
          className="w-full py-1.5 px-2 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
        >
          <Layers className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>{t('plugin_tlc.paste_canvas', 'Paste TLC to Canvas')}</span>
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
