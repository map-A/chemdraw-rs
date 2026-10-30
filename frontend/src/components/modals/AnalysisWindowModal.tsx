import { useTranslation, t } from '../../i18n';
import React, { useState, useEffect, useMemo } from 'react';
import { documentStore } from '../../store/documentStore';
import { computeFallbackChemStats } from '@plugins/structure_analysis/ui';
import { FlaskConical, FileDown, X, Copy, Check } from 'lucide-react';

export const AnalysisWindowModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [includeFormula, setIncludeFormula] = useState(true);
  const [includeMW, setIncludeMW] = useState(true);
  const [includeExactMass, setIncludeExactMass] = useState(true);
  const [includeMz, setIncludeMz] = useState(true);
  const [includeEA, setIncludeEA] = useState(true);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-analysis-window', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-analysis-window', handleOpen);
    };
  }, []);

  const doc = documentStore.activeDoc;
  const mol = doc?.molecule || { atoms: [], bonds: [] };

  // Real-time calculation derived from current molecule
  const analysis = useMemo(() => {
    const stats = computeFallbackChemStats(mol);
    const formula = stats.raw_formula;
    const mw = stats.molecular_weight;

    // High precision monoisotopic mass estimation
    const masses: Record<string, number> = {
      H: 1.007825, C: 12.000000, N: 14.003074, O: 15.994915,
      F: 18.998403, P: 30.973762, S: 31.972071, Cl: 34.968853,
      Br: 78.918338, I: 126.904473
    };

    let exactMass = 0.0;
    const weights: Record<string, number> = {
      H: 1.008, C: 12.011, N: 14.007, O: 15.999,
      F: 18.998, P: 30.974, S: 32.065, Cl: 35.453,
      Br: 79.904, I: 126.904
    };

    const eaItems: { elem: string; pct: number }[] = [];
    for (const [sym, count] of stats.element_counts) {
      exactMass += count * (masses[sym] || 12.0);
      if (mw > 0) {
        const w = weights[sym] || 12.011;
        const pct = ((count * w) / mw) * 100.0;
        eaItems.push({ elem: sym, pct });
      }
    }

    const mzPos = exactMass > 0 ? exactMass + 1.0073 : 0.0;
    const mzNeg = exactMass > 0 ? exactMass - 1.0073 : 0.0;

    return {
      formula: formula !== '—' ? formula : 'N/A',
      mw: mw.toFixed(2),
      exactMass: exactMass > 0 ? exactMass.toFixed(4) : '0.0000',
      mzPos: mzPos > 0 ? mzPos.toFixed(4) : '0.0000',
      mzNeg: mzNeg > 0 ? mzNeg.toFixed(4) : '0.0000',
      ea: eaItems.map(item => `${item.elem}: ${item.pct.toFixed(2)}%`).join('; '),
    };
  }, [mol]);

  if (!isOpen) return null;

  // Generate formatted text based on selected checkboxes
  const getSelectedText = () => {
    const lines: string[] = [];
    if (includeFormula) lines.push(`Formula: ${analysis.formula}`);
    if (includeMW) lines.push(`MW: ${analysis.mw} g/mol`);
    if (includeExactMass) lines.push(`Exact Mass: ${analysis.exactMass}`);
    if (includeMz) lines.push(`m/z: ${analysis.mzPos} ([M+H]⁺)`);
    if (includeEA) lines.push(`EA: ${analysis.ea}`);
    return lines.join('\n');
  };

  const handleCopyToClipboard = async () => {
    const text = getSelectedText();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: t('analysis.copied', 'Analysis data copied to clipboard'), type: 'success' },
      })
    );
  };

  const handlePasteToCanvas = () => {
    const text = getSelectedText();
    let posY = 350;
    let posX = 200;
    if (mol.atoms.length > 0) {
      const maxY = Math.max(...mol.atoms.map(a => a.pos[1]));
      const avgX = mol.atoms.reduce((sum, a) => sum + a.pos[0], 0) / mol.atoms.length;
      posY = maxY + 40;
      posX = Math.max(50, avgX - 60);
    }

    documentStore.addTextAnnotation({
      text,
      pos: [posX, posY],
      fontSize: 10,
      fontFamily: 'Arial',
      alignment: 'left',
    });

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: t('analysis.pasted', 'Analysis text pasted directly onto canvas'), type: 'success' },
      })
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="w-[420px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-emerald-600" />
            <h3 className="font-semibold text-slate-800 text-sm">{t('analysis.title', 'Chemical Analysis Window')}</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3.5 text-xs">
          <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 font-mono space-y-2">
            <label className="flex items-center justify-between cursor-pointer hover:bg-slate-100/60 p-1 rounded transition">
              <span className="text-slate-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeFormula}
                  onChange={(e) => setIncludeFormula(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>{t('analysis.formula', 'Formula:')}</span>
              </span>
              <span className="font-bold text-slate-900">{analysis.formula}</span>
            </label>

            <label className="flex items-center justify-between cursor-pointer hover:bg-slate-100/60 p-1 rounded transition">
              <span className="text-slate-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeMW}
                  onChange={(e) => setIncludeMW(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>{t('analysis.mol_weight', 'Mol Weight:')}</span>
              </span>
              <span className="font-bold text-slate-900">{analysis.mw} <span className="text-[10px] text-slate-400 font-normal">g/mol</span></span>
            </label>

            <label className="flex items-center justify-between cursor-pointer hover:bg-slate-100/60 p-1 rounded transition">
              <span className="text-slate-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeExactMass}
                  onChange={(e) => setIncludeExactMass(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>{t('analysis.exact_mass', 'Exact Mass:')}</span>
              </span>
              <span className="font-bold text-slate-900">{analysis.exactMass}</span>
            </label>

            <label className="flex items-center justify-between cursor-pointer hover:bg-slate-100/60 p-1 rounded transition">
              <span className="text-slate-600 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeMz}
                  onChange={(e) => setIncludeMz(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>{t('analysis.mz', 'm/z [M+H]⁺:')}</span>
              </span>
              <span className="font-bold text-slate-900">{analysis.mzPos}</span>
            </label>

            <div className="pt-1.5 border-t border-slate-200">
              <label className="flex items-start gap-2 cursor-pointer hover:bg-slate-100/60 p-1 rounded transition">
                <input
                  type="checkbox"
                  checked={includeEA}
                  onChange={(e) => setIncludeEA(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 mt-0.5"
                />
                <div className="flex-1">
                  <div className="text-slate-600 mb-0.5">{t('analysis.ea', 'Elemental Analysis:')}</div>
                  <div className="text-[11px] font-semibold text-slate-800 break-words">{analysis.ea || t('analysis.none', 'None')}</div>
                </div>
              </label>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 italic">
            {t('analysis.hint', '* Tip: Check properties and click Paste to insert analysis text box under structure.')}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <button
            onClick={handleCopyToClipboard}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition shadow-2xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? t('action.copied', 'Copied') : t('analysis.copy_btn', 'Copy Data')}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800 rounded-md transition"
            >
              {t('action.close', 'Close')}
            </button>
            <button
              onClick={handlePasteToCanvas}
              className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-md shadow-xs transition"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{t('analysis.paste_btn', 'Paste to Document')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
