import React, { useEffect, useState } from 'react';
import { Activity, Check, Copy, Eraser, FileText, Tag } from 'lucide-react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import {
  docPredictNmr,
  type NmrPeakDto,
  type NmrSpectrumResultDto,
} from '@/api/modules/domainCalculations';
import {
  clearSpectrumAssignment,
  makeSpectrumAssignment,
} from '@/plugin/structureActions';
import { notificationService } from '@/services/notificationService';

const FREQ_OPTIONS = [300, 400, 500, 600] as const;
const SOLVENT_OPTIONS = ['CDCl3', 'DMSO-d6', 'CD3OD', 'D2O'] as const;

export const NmrSpectroscopyToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();

  const [nucleus, setNucleus] = useState<'1H' | '13C'>('1H');
  const [freqMhz, setFreqMhz] = useState<number>(400);
  const [solvent, setSolvent] = useState<string>('CDCl3');
  const [spectrum, setSpectrum] = useState<NmrSpectrumResultDto | null>(null);
  const [copiedAcs, setCopiedAcs] = useState(false);

  const docId = store.activeDoc?.id || '';
  const selectedAtomIds = Array.from(store.selectedAtomIds);
  const selKey = selectedAtomIds.join(',');

  useEffect(() => {
    if (!docId || store.molecule.atoms.length === 0) {
      setSpectrum(null);
      return;
    }
    let alive = true;
    void docPredictNmr(
      docId,
      nucleus,
      selectedAtomIds.length > 0 ? selectedAtomIds : undefined,
      freqMhz,
      solvent
    ).then((res) => {
      if (alive) {
        setSpectrum(res);
      }
    });
    return () => {
      alive = false;
    };
  }, [docId, store.molecule, selKey, nucleus, freqMhz, solvent]);

  const handleCopyAcs = async () => {
    const text = spectrum?.acs_report_text?.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAcs(true);
      setTimeout(() => setCopiedAcs(false), 1600);
      notificationService.success(
        t('plugin_nmr.acs_copied', 'Copied ACS/JOC formatted NMR report to clipboard'),
        { source: 'Spectroscopy' }
      );
    } catch {
      // ignore clipboard write error
    }
  };

  const handleStampAcsCaption = async () => {
    const text = spectrum?.acs_report_text?.trim();
    const doc = store.activeDoc;
    if (!text || !doc) return;
    const atoms =
      selectedAtomIds.length > 0
        ? doc.molecule.atoms.filter((a) => doc.selectedAtomIds.has(a.id))
        : doc.molecule.atoms;
    let cx = 240;
    let maxY = 220;
    if (atoms.length > 0) {
      const xs = atoms.map((a) => a.pos[0]);
      const ys = atoms.map((a) => a.pos[1]);
      cx = Math.round((Math.min(...xs) + Math.max(...xs)) * 0.5);
      maxY = Math.round(Math.max(...ys) + 34);
    }
    await store.upsertTextBox(
      {
        pos: [cx, maxY],
        text,
        alignment: 'center',
        fontSize: 9.5,
      },
      doc.id
    );
    notificationService.success(
      t('plugin_nmr.acs_stamped', 'Stamped ACS NMR caption below structure'),
      { source: 'Spectroscopy' }
    );
  };

  const handleSelectPeakAtoms = (peak: NmrPeakDto) => {
    if (peak.atom_ids && peak.atom_ids.length > 0) {
      store.setSelection(peak.atom_ids, [], [], [], [], []);
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="nmr_spectroscopy"
      title={t('toolbar_title.nmr_spectroscopy', 'NMR Spectroscopy Workbench')}
      defaultWidth={352}
      minWidth={280}
    >
      <div className="flex flex-col gap-2 p-1.5 w-full text-xs select-none text-slate-700">
        {/* Top Bar: Nucleus + Frequency + Solvent */}
        <div className="flex items-center justify-between gap-1 flex-wrap bg-slate-50 border border-slate-200 rounded-lg p-1.5">
          <div className="flex bg-white p-0.5 rounded border border-slate-200 font-mono text-[10.5px]">
            {(['1H', '13C'] as const).map((nuc) => (
              <button
                key={nuc}
                type="button"
                onClick={() => setNucleus(nuc)}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  nucleus === nuc
                    ? 'bg-sky-600 text-white font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {nuc} NMR
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 text-[10px]">
            <select
              value={freqMhz}
              onChange={(e) => setFreqMhz(Number(e.target.value) || 400)}
              className="py-0.5 px-1 bg-white border border-slate-200 rounded font-mono"
              title={t('plugin_nmr.field_freq_tip', 'Spectrometer Proton Field Frequency (MHz)')}
            >
              {FREQ_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f} MHz
                </option>
              ))}
            </select>
            <select
              value={solvent}
              onChange={(e) => setSolvent(e.target.value)}
              className="py-0.5 px-1 bg-white border border-slate-200 rounded font-mono"
              title={t('plugin_nmr.solvent_tip', 'Deuterated NMR Solvent')}
            >
              {SOLVENT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Simulated SVG Spectrum Canvas */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 p-2 space-y-1">
          <div className="flex items-center justify-between text-[9.5px] text-slate-300 font-mono">
            <span className="flex items-center gap-1 font-sans font-semibold text-sky-300">
              <Activity className="w-3 h-3" />
              <span>{t('plugin_nmr.simulated_shift', 'Simulated Shift (ppm)')}</span>
            </span>
            <span>
              {spectrum ? `${spectrum.frequency_mhz} MHz • ${solvent}` : `${freqMhz} MHz`}
            </span>
          </div>

          <div className="h-24 w-full relative overflow-hidden">
            <svg viewBox="0 0 280 76" className="w-full h-full">
              <line x1="10" y1="62" x2="270" y2="62" stroke="#475569" strokeWidth="1" />
              {(spectrum?.peaks || []).map((pk, idx) => {
                const maxPpm = nucleus === '13C' ? 220 : 13;
                const x = 266 - (Math.min(maxPpm, Math.max(0, pk.shift_ppm)) / maxPpm) * 252;
                const h = Math.min(50, Math.max(12, pk.intensity * 1.1));
                return (
                  <g
                    key={idx}
                    onClick={() => handleSelectPeakAtoms(pk)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={x}
                      y1={62}
                      x2={x}
                      y2={62 - h}
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                    />
                  </g>
                );
              })}
            </svg>
            <div className="absolute bottom-0 left-2 right-2 flex justify-between text-[8.5px] font-mono text-slate-400">
              <span>{nucleus === '13C' ? '220 ppm' : '13 ppm'}</span>
              <span>{nucleus === '13C' ? '110 ppm' : '6.5 ppm'}</span>
              <span>0 ppm (TMS)</span>
            </div>
          </div>
        </div>

        {/* Peak Assignment Actions */}
        <div className="flex items-center justify-between gap-1">
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            {t('plugin_nmr.peak_assignments', 'Peak Assignments')} ({spectrum?.peaks.length ?? 0})
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => makeSpectrumAssignment(nucleus)}
              className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center gap-1 cursor-pointer"
              title={t(
                'plugin_nmr.assign_peaks_tip',
                'Bind predicted NMR shift labels onto matching structure atoms'
              )}
            >
              <Tag className="w-2.5 h-2.5" />
              <span>{t('plugin_nmr.assign_peaks_btn', 'Assign Peaks')}</span>
            </button>
            <button
              type="button"
              onClick={() => clearSpectrumAssignment()}
              className="px-1.5 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 font-medium text-[10px] flex items-center gap-1 cursor-pointer"
              title={t('plugin_nmr.clear_peaks_tip', 'Clear NMR shift labels from atoms')}
            >
              <Eraser className="w-2.5 h-2.5" />
              <span>{t('plugin_nmr.clear_peaks_btn', 'Clear')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Multiplet Table */}
        <div className="max-h-36 overflow-y-auto border border-slate-200 rounded-lg bg-slate-50/70 divide-y divide-slate-200/80">
          {!spectrum || spectrum.peaks.length === 0 ? (
            <div className="py-4 text-center text-[10.5px] text-slate-400">
              {t('plugin_nmr.empty_peaks', 'Draw or select a molecule to simulate NMR shifts')}
            </div>
          ) : (
            spectrum.peaks.map((pk, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectPeakAtoms(pk)}
                className="w-full text-left px-2 py-1 bg-white hover:bg-sky-50 flex items-center justify-between gap-1.5 text-[10px] cursor-pointer"
              >
                <span className="font-mono font-bold text-sky-700 shrink-0">
                  d {pk.shift_ppm.toFixed(2)} ({pk.splitting})
                </span>
                <span className="text-slate-600 truncate">{pk.assignment}</span>
              </button>
            ))
          )}
        </div>

        {/* ACS / JOC Experimental NMR Report Block */}
        {spectrum?.acs_report_text && (
          <div className="p-2 rounded-lg bg-sky-50/70 border border-sky-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-sky-900 flex items-center gap-1">
                <FileText className="w-3 h-3 text-sky-600" />
                <span>{t('plugin_nmr.acs_report_header', 'ACS / JOC Experimental Report')}</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => void handleCopyAcs()}
                  className="px-1.5 py-0.5 rounded bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 font-semibold text-[9.5px] flex items-center gap-0.5 cursor-pointer"
                >
                  {copiedAcs ? (
                    <Check className="w-2.5 h-2.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-2.5 h-2.5" />
                  )}
                  <span>{t('action.copy', 'Copy')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleStampAcsCaption()}
                  className="px-1.5 py-0.5 rounded bg-sky-600 hover:bg-sky-700 text-white font-semibold text-[9.5px] cursor-pointer"
                >
                  {t('inspector.stamp_short', 'Stamp')}
                </button>
              </div>
            </div>
            <div className="p-1.5 rounded bg-white border border-sky-100 font-mono text-[9.5px] text-slate-700 leading-relaxed select-text">
              {spectrum.acs_report_text}
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
