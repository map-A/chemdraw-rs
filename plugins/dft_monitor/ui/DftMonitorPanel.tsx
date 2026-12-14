import React, { useState, useEffect } from 'react';
import { Activity, Download, Copy, Check, FileCode2 } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import { docGenerateDftDeck } from '@/api/modules/domainCalculations';

export const DftMonitorPanel: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();

  const [engine, setEngine] = useState<'orca' | 'gaussian' | 'xyz'>('orca');
  const [method, setMethod] = useState('B3LYP');
  const [basisSet, setBasisSet] = useState('def2-SVP');
  const [task, setTask] = useState<'opt_freq' | 'sp' | 'tddft'>('opt_freq');
  const [charge] = useState(0);
  const [multiplicity] = useState(1);
  const [copied, setCopied] = useState(false);
  const [cartesianDeck, setCartesianDeck] = useState('');

  const activeDoc = store.activeDoc;
  const activeAtoms = activeDoc?.molecule.atoms || [];
  const selectedAtoms = activeDoc ? Array.from(activeDoc.selectedAtomIds) : [];
  const selKey = selectedAtoms.join(',');

  useEffect(() => {
    if (!activeDoc || activeAtoms.length === 0) {
      setCartesianDeck(`# ${t('plugin.dft.empty_comment', 'No molecule on canvas. Draw a structure first.')}`);
      return;
    }
    let active = true;
    const taskName = task === 'opt_freq' ? 'Opt+Freq' : task === 'tddft' ? 'TDDFT' : 'SP';
    docGenerateDftDeck(activeDoc.id, engine, method, basisSet, taskName, charge, multiplicity, selectedAtoms)
      .then((deck) => {
        if (active) setCartesianDeck(deck);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeDoc?.id, activeDoc?.molecule, engine, method, basisSet, task, charge, multiplicity, t, activeAtoms.length, selKey]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cartesianDeck);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    const ext = engine === 'orca' ? 'inp' : engine === 'gaussian' ? 'gjf' : 'xyz';
    const blob = new Blob([cartesianDeck], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dft_input_${engine}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white select-none text-xs overflow-hidden">
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">{t('plugin.dft.title', 'DFT Quantum Input Deck')}</span>
          <span className="text-[10px] bg-sky-100 text-sky-700 font-mono px-1.5 py-0.5 rounded">
            {t('plugin.dft.atoms_badge', 'Atoms: {count}', { count: activeAtoms.length })}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 flex items-center gap-1 text-[11px] font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? t('common.copied', 'Copied') : t('plugin.dft.copy_deck', 'Copy Deck')}</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-2.5 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded flex items-center gap-1 text-[11px] font-semibold transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('plugin.dft.download_btn', 'Download Input')}</span>
          </button>
        </div>
      </div>

      <div className="p-2.5 grid grid-cols-4 gap-2 border-b border-slate-100 bg-slate-50/50 shrink-0">
        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.dft.engine_label', 'Engine:')}
          </label>
          <select
            value={engine}
            onChange={(e) => setEngine(e.target.value as 'orca' | 'gaussian' | 'xyz')}
            className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-400"
          >
            <option value="orca">ORCA 5/6 (*.inp)</option>
            <option value="gaussian">Gaussian 16 (*.gjf)</option>
            <option value="xyz">Cartesian XYZ (*.xyz)</option>
          </select>
        </div>

        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.dft.functional_label', 'Functional:')}
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-400"
          >
            <option value="B3LYP">{t('plugin.dft.func_b3lyp', 'B3LYP (Hybrid)')}</option>
            <option value="PBE0">{t('plugin.dft.func_pbe0', 'PBE0 (Hybrid GGA)')}</option>
            <option value="wB97X-D3">{t('plugin.dft.func_wb97xd3', 'wB97X-D3 (Range-Separated)')}</option>
            <option value="M06-2X">{t('plugin.dft.func_m062x', 'M06-2X (Main-Group)')}</option>
            <option value="BP86">{t('plugin.dft.func_bp86', 'BP86 (Pure GGA)')}</option>
          </select>
        </div>

        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.dft.basis_label', 'Basis Set:')}
          </label>
          <select
            value={basisSet}
            onChange={(e) => setBasisSet(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-400"
          >
            <option value="def2-SVP">{t('plugin.dft.basis_svp', 'def2-SVP (Balanced)')}</option>
            <option value="def2-TZVP">{t('plugin.dft.basis_tzvp', 'def2-TZVP (Triple-Zeta)')}</option>
            <option value="6-31G(d)">{t('plugin.dft.basis_631g', '6-31G(d) (Double-Zeta)')}</option>
            <option value="6-311+G(d,p)">{t('plugin.dft.basis_6311g', '6-311+G(d,p) (Diffuse)')}</option>
          </select>
        </div>

        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.dft.task_label', 'Task:')}
          </label>
          <select
            value={task}
            onChange={(e) => setTask(e.target.value as 'opt_freq' | 'sp' | 'tddft')}
            className="w-full bg-white border border-slate-200 rounded px-1.5 py-1 text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-400"
          >
            <option value="opt_freq">{t('plugin.dft.task_opt_freq', 'Geometry Opt + Freq')}</option>
            <option value="sp">{t('plugin.dft.task_sp', 'Single Point Energy')}</option>
            <option value="tddft">{t('plugin.dft.task_tddft', 'TD-DFT Excited States')}</option>
          </select>
        </div>
      </div>

      <div className="flex-1 p-2 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1 px-1">
          <div className="flex items-center gap-1">
            <FileCode2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold">{t('plugin.dft.preview_label', 'Input Deck Preview:')}</span>
          </div>
          <span className="font-mono text-slate-400">{t('plugin.dft.units_label', 'Units: Ångström (Å)')}</span>
        </div>
        <textarea
          readOnly
          value={cartesianDeck}
          className="flex-1 w-full bg-slate-900 text-slate-100 font-mono text-[11px] p-3 rounded-lg border border-slate-800 resize-none focus:outline-none shadow-inner leading-relaxed overflow-y-auto"
        />
      </div>
    </div>
  );
};
