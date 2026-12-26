import React, { useState } from 'react';
import { useSpectroscopyStore } from '../common/spectroscopyStore';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import {
  clearSpectrumAssignment,
  makeSpectrumAssignment,
} from '@/plugin/structureActions';
import type { NmrPeak } from '../common/types';
import { Activity, Eraser, Tag } from 'lucide-react';

export const NmrPanel: React.FC = () => {
  const spec = useSpectroscopyStore();
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [nucleus, setNucleus] = useState<'1H' | '13C'>('1H');

  const spectrum = nucleus === '1H' ? spec.nmr1H : spec.nmr13C;

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700">
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-sky-600" />
          <span>{t('plugin_nmr.title', 'NMR Spectroscopy')}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => makeSpectrumAssignment(nucleus)}
            className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10.5px] flex items-center gap-1"
            title={t(
              'plugin_nmr.assign_peaks_tip',
              'Bind predicted NMR shift labels onto matching structure atoms'
            )}
          >
            <Tag className="w-3 h-3" />
            <span>{t('plugin_nmr.assign_peaks_btn', 'Assign Peaks')}</span>
          </button>
          <button
            type="button"
            onClick={() => clearSpectrumAssignment()}
            className="px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 font-medium text-[10.5px] flex items-center gap-1"
            title={t('plugin_nmr.clear_peaks_tip', 'Clear NMR shift labels from atoms')}
          >
            <Eraser className="w-3 h-3" />
            <span>{t('plugin_nmr.clear_peaks_btn', 'Clear')}</span>
          </button>

          <div className="flex bg-slate-100 p-0.5 rounded border border-slate-200">
            <button
              className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                nucleus === '1H'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              onClick={() => setNucleus('1H')}
            >
              1H NMR
            </button>
            <button
              className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                nucleus === '13C'
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              onClick={() => setNucleus('13C')}
            >
              13C NMR
            </button>
          </div>
        </div>
      </div>

      {spectrum ? (
        <div className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 shadow-xs">
            <div className="flex justify-between items-center text-[11px] text-slate-500 mb-2 font-medium">
              <span>{t('plugin_nmr.simulated_shift', 'Simulated Shift (ppm)')}</span>
              <span className="font-mono text-[10px] text-slate-600">
                {spectrum.frequency_mhz} MHz
              </span>
            </div>

            <div className="h-32 w-full bg-white rounded border border-slate-200 relative flex items-end px-4 pb-4 overflow-hidden">
              <div className="absolute left-0 right-0 bottom-4 h-[1px] bg-slate-400" />

              {spectrum.peaks.map((peak: NmrPeak, idx: number) => {
                const maxPpm = nucleus === '1H' ? 14 : 220;
                const leftPct = ((maxPpm - peak.shift_ppm) / maxPpm) * 90 + 5;
                const heightPct = Math.min(Math.max((peak.intensity / 6) * 75, 20), 85);

                return (
                  <div
                    key={idx}
                    className="absolute group flex flex-col items-center"
                    style={{ left: `${leftPct}%`, bottom: '16px' }}
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full mb-1 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap shadow-lg border border-slate-700 pointer-events-none z-10 font-mono">
                      {peak.shift_ppm.toFixed(2)} ppm ({peak.assignment})
                    </div>
                    <div
                      className="w-[2px] bg-sky-600 group-hover:bg-sky-400 transition-colors"
                      style={{ height: `${heightPct}px` }}
                    />
                  </div>
                );
              })}

              <div className="absolute bottom-0 left-4 right-4 flex justify-between text-[9px] text-slate-500 font-mono">
                <span>{nucleus === '1H' ? '14 ppm' : '220 ppm'}</span>
                <span>{nucleus === '1H' ? '7 ppm' : '110 ppm'}</span>
                <span>0 ppm (TMS)</span>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              {t('plugin_nmr.peak_assignments', 'Peak Assignments')} ({spectrum.peaks.length})
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-[10px] text-slate-500 font-bold uppercase">
                    <th className="py-1.5 px-2.5">{t('plugin_nmr.col_shift', 'Shift')}</th>
                    <th className="py-1.5 px-2">{t('plugin_nmr.col_split', 'Split')}</th>
                    <th className="py-1.5 px-2.5">
                      {t('plugin_nmr.col_assignment', 'Assignment')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono text-slate-700">
                  {spectrum.peaks.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-4 text-center text-slate-400 font-sans">
                        {t('plugin_nmr.empty_peaks', 'No NMR active nuclei in structure')}
                      </td>
                    </tr>
                  ) : (
                    spectrum.peaks.map((p: NmrPeak, i: number) => (
                      <tr
                        key={i}
                        onClick={() => {
                          if (p.atom_ids && p.atom_ids.length > 0) {
                            store.setSelection(p.atom_ids, [], [], [], [], []);
                          }
                        }}
                        className="hover:bg-sky-50 transition-colors cursor-pointer"
                      >
                        <td className="py-1.5 px-2.5 font-bold text-sky-700">
                          {p.shift_ppm.toFixed(2)}
                        </td>
                        <td className="py-1.5 px-2 text-slate-500">{p.splitting}</td>
                        <td className="py-1.5 px-2.5 text-slate-800 font-sans">{p.assignment}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-slate-400 py-8 text-center">
          {t('plugin_nmr.calculating', 'Calculating spectrum...')}
        </div>
      )}
    </div>
  );
};
