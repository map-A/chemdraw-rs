import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docStampTlcPlate, type TlcSpotInputDto } from '@/api';
import { Plus, Copy, Layers, Check, Trash2, X } from 'lucide-react';

interface TLCSpot {
  id: string;
  lane: number;
  rf: number;
  color: string;
}

const STAIN_COLORS = [
  { key: 'plugin_tlc.stain_uv254', fallback: 'UV 254 nm', color: '#64748b' },
  { key: 'plugin_tlc.stain_uv365', fallback: 'UV 365 nm Blue', color: '#0284c7' },
  { key: 'plugin_tlc.stain_kmno4', fallback: 'KMnO4 Yellow', color: '#f59e0b' },
  { key: 'plugin_tlc.stain_pma', fallback: 'PMA Green', color: '#059669' },
  { key: 'plugin_tlc.stain_ninhydrin', fallback: 'Ninhydrin Purple', color: '#9333ea' },
  { key: 'plugin_tlc.stain_iodine', fallback: 'I2 Vapor Brown', color: '#b45309' },
  { key: 'plugin_tlc.stain_anisaldehyde', fallback: 'p-Anisaldehyde Pink', color: '#db2777' },
];

export const ChromatographyToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [solventSystem, setSolventSystem] = useState('PE : EtOAc = 3:1');
  const [lanes, setLanes] = useState<string[]>(['SM', 'Co', 'Prod']);
  const [spots, setSpots] = useState<TLCSpot[]>([
    { id: '1', lane: 0, rf: 0.32, color: '#64748b' },
    { id: '2', lane: 1, rf: 0.32, color: '#64748b' },
    { id: '3', lane: 1, rf: 0.68, color: '#0284c7' },
    { id: '4', lane: 2, rf: 0.68, color: '#0284c7' },
  ]);
  const [selectedColor, setSelectedColor] = useState<string>('#64748b');
  const [copied, setCopied] = useState<boolean>(false);

  const handleAddLane = () => {
    if (lanes.length >= 8) return;
    setLanes((prev) => [...prev, `L${prev.length + 1}`]);
  };

  const handleRenameLane = (idx: number, val: string) => {
    setLanes((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleDeleteLane = (idx: number) => {
    if (lanes.length <= 1) return;
    setLanes((prev) => prev.filter((_, i) => i !== idx));
    setSpots((prev) =>
      prev
        .filter((s) => s.lane !== idx)
        .map((s) => (s.lane > idx ? { ...s, lane: s.lane - 1 } : s))
    );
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
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      lane: clickedLane,
      rf: clampedRf,
      color: selectedColor,
    };
    setSpots((prev) => [...prev, newSpot]);
  };

  const handleUpdateSpotRf = (id: string, nextRf: number) => {
    if (Number.isNaN(nextRf)) return;
    const clamped = Math.max(0.0, Math.min(1.0, Math.round(nextRf * 100) / 100));
    setSpots((prev) => prev.map((s) => (s.id === id ? { ...s, rf: clamped } : s)));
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
      label: lanes[s.lane] || `L${s.lane + 1}`,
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
    const laneParts = lanes.map((lane, idx) => {
      const laneSpots = spots
        .filter((s) => s.lane === idx)
        .sort((a, b) => a.rf - b.rf)
        .map((s) => `Rf = ${s.rf.toFixed(2)}`);
      return `${lane}: ${laneSpots.join(', ') || t('plugin_tlc.no_spot', 'No spot')}`;
    });
    const summary = `TLC (${solventSystem}) — ${laneParts.join('; ')}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard permission failure
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="chromatography"
      title={t('plugin_tlc.title', 'TLC Chromatography')}
      defaultWidth={264}
      minWidth={210}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        {/* Solvent Eluent System */}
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

        {/* Stain Color Picker */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500">
            {t('plugin_tlc.stain_label', 'Stain:')}
          </span>
          <div className="flex items-center gap-1.5">
            {STAIN_COLORS.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedColor(c.color)}
                style={{ backgroundColor: c.color }}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  selectedColor === c.color ? 'ring-2 ring-sky-500 scale-125 border-white' : 'border-slate-300'
                }`}
                title={t(c.key, c.fallback)}
              />
            ))}
          </div>
        </div>

        {/* Interactive Silica Plate */}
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
                className="flex-1 border-r border-slate-200/60 flex flex-col justify-end pb-0.5 items-center text-[9px] text-slate-500 truncate px-0.5 font-medium"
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

        {/* Inline Lane Labels Editor */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span className="font-semibold">{t('plugin_tlc.lanes_label', 'Lanes')}</span>
            <button
              type="button"
              onClick={handleAddLane}
              className="text-sky-600 hover:text-sky-800 font-semibold flex items-center gap-0.5 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>{t('plugin_tlc.add_lane', 'Add Lane')}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-1">
            {lanes.map((lane, idx) => (
              <div
                key={idx}
                className="flex items-center bg-slate-50 border border-slate-200 rounded px-1 py-0.5 gap-0.5"
              >
                <input
                  type="text"
                  value={lane}
                  onChange={(e) => handleRenameLane(idx, e.target.value)}
                  className="w-10 bg-transparent text-[10px] font-mono text-slate-700 focus:outline-none"
                />
                {lanes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteLane(idx)}
                    className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    title={t('common.delete', 'Delete')}
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Precision Spot Rf List */}
        {spots.length > 0 && (
          <div className="border border-slate-200 rounded-md p-1 bg-slate-50/60 space-y-1">
            <div className="flex items-center justify-between text-[9.5px] text-slate-500 px-0.5">
              <span>
                {t('plugin_tlc.spots_count', 'Spots ({count})', { count: spots.length })}
              </span>
              <button
                type="button"
                onClick={() => setSpots([])}
                className="text-slate-400 hover:text-rose-600 flex items-center gap-0.5 cursor-pointer"
              >
                <Trash2 className="w-2.5 h-2.5" />
                <span>{t('common.clear', 'Clear')}</span>
              </button>
            </div>
            <div className="max-h-20 overflow-y-auto space-y-0.5">
              {spots.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between bg-white px-1.5 py-0.5 rounded border border-slate-200/80 text-[10px]"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="font-mono font-semibold text-slate-700 truncate">
                      {lanes[s.lane] || `L${s.lane + 1}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] text-slate-400 font-mono">Rf</span>
                    <input
                      type="number"
                      min="0"
                      max="1"
                      step="0.01"
                      value={s.rf}
                      onChange={(e) => handleUpdateSpotRf(s.id, parseFloat(e.target.value))}
                      className="w-12 py-0 px-1 border border-slate-200 rounded font-mono text-[10px] text-right"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSpot(s.id)}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-1 pt-0.5">
          <button
            type="button"
            onClick={() => void handleCopyReport()}
            className="py-1.5 px-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10.5px] font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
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

          <button
            type="button"
            onClick={() => void handlePasteToCanvas()}
            className="py-1.5 px-2 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-[10.5px] flex items-center justify-center gap-1 shadow-2xs transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('plugin_tlc.paste_canvas_short', 'Stamp TLC')}</span>
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
