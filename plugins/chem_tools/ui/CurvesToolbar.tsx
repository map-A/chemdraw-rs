import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import type { ChemTool, CurveSettings } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { Spline, PenTool } from 'lucide-react';
import { useTranslation } from '@/i18n';

export const CurvesToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const settings = store.currentCurveSettings;

  const curveTools: { id: ChemTool; label: string; icon?: React.ReactNode }[] = [
    { id: 'arrow_curved', label: t('plugin.curves.curved_two', 'Curved Arc (Two-Electron Mechanism Arrow)') },
    { id: 'arrow_curved_half', label: t('plugin.curves.curved_half', 'Half-Head Arc (Single-Electron Fishhook Arrow)') },
    { id: 'curve_spline', label: t('plugin.curves.spline', 'Bezier Smooth Spline'), icon: <Spline className="w-4 h-4" /> },
    { id: 'curve_freehand', label: t('plugin.curves.freehand', 'Freehand Curve'), icon: <PenTool className="w-4 h-4" /> },
  ];

  const strokeStyles: { id: CurveSettings['strokeStyle']; label: string; symbol: string }[] = [
    { id: 'plain', label: t('plugin.curves.stroke_plain', 'Plain'), symbol: '──' },
    { id: 'dashed', label: t('plugin.curves.stroke_dashed', 'Dashed'), symbol: '╌╌' },
    { id: 'bold', label: t('plugin.curves.stroke_bold', 'Bold'), symbol: '━━' },
    { id: 'doubled', label: t('plugin.curves.stroke_doubled', 'Doubled'), symbol: '══' },
  ];

  const arrowHeads: { id: 'none' | 'full' | 'half_left' | 'half_right'; label: string; symbol: string }[] = [
    { id: 'none', label: t('plugin.curves.head_none', 'None'), symbol: '─' },
    { id: 'full', label: t('plugin.curves.head_full', 'Full Arrow'), symbol: '➔' },
    { id: 'half_left', label: t('plugin.curves.head_half_left', 'Half Left'), symbol: '↼' },
    { id: 'half_right', label: t('plugin.curves.head_half_right', 'Half Right'), symbol: '⇁' },
  ];

  const fillStyles: { id: CurveSettings['fillStyle']; label: string; short: string }[] = [
    { id: 'plain', label: t('plugin.curves.fill_plain_desc', 'Plain Outline'), short: t('plugin.curves.fill_plain', 'Plain') },
    { id: 'closed', label: t('plugin.curves.fill_closed_desc', 'Closed Loop'), short: t('plugin.curves.fill_closed', 'Closed') },
    { id: 'filled', label: t('plugin.curves.fill_filled_desc', 'Solid Fill'), short: t('plugin.curves.fill_filled', 'Filled') },
    { id: 'shaded', label: t('plugin.curves.fill_shaded_desc', 'Shaded Pattern'), short: t('plugin.curves.fill_shaded', 'Shaded') },
    { id: 'faded', label: t('plugin.curves.fill_faded_desc', 'Gradient Fade'), short: t('plugin.curves.fill_faded', 'Faded') },
  ];

  const handleUpdate = (part: Partial<CurveSettings>) => {
    store.setCurveSettings(part);
  };

  return (
    <DockableToolbarFrame
      toolbarId="curves"
      title={t('toolbar_title.curves', 'Curves')}
      defaultWidth={224}
      minWidth={36}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs">
        <div>
          <div className="text-[10px] text-slate-400 mb-1">
            {t('plugin.curves.section_tools', 'Curve & Arc Tools:')}
          </div>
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

        <div className="border-t border-slate-100 pt-1.5">
          <div className="text-[10px] text-slate-400 mb-1">
            {t('plugin.curves.section_stroke', 'Stroke Style:')}
          </div>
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

        <div className="border-t border-slate-100 pt-1.5 space-y-1.5">
          <div className="text-[10px] text-slate-400">
            {t('plugin.curves.section_arrowheads', 'Mechanism Arrowheads:')}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 w-12">
              {t('plugin.curves.start_end', 'Start:')}
            </span>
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
                  title={t('plugin.curves.start_tip', 'Start: {label}', { label: h.label })}
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 w-12">
              {t('plugin.curves.end_end', 'End:')}
            </span>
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
                  title={t('plugin.curves.end_tip', 'End: {label}', { label: h.label })}
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-1.5">
          <div className="text-[10px] text-slate-400 mb-1">
            {t('plugin.curves.section_fill', 'Fill & Shading:')}
          </div>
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
                {f.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
