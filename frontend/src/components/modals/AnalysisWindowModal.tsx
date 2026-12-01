import { useTranslation } from '../../i18n';
import React, { useState, useEffect } from 'react';
import { documentStore } from '../../store/documentStore';
import { notificationService } from '../../services/notificationService';
import { docCalculateProperties } from '../../api/modules/documentSession';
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
  const [analysis, setAnalysis] = useState({
    formula: 'N/A',
    mw: '0.00',
    exactMass: '0.0000',
    mzPos: '0.0000',
    mzNeg: '0.0000',
    ea: '',
  });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-analysis-window', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-analysis-window', handleOpen);
    };
  }, []);

  const doc = documentStore.activeDoc;

  useEffect(() => {
    if (!isOpen || !doc) return;
    let active = true;
    docCalculateProperties(doc.id)
      .then((res) => {
        if (!active || !res) return;
        setAnalysis({
          formula: res.formula || 'N/A',
          mw: res.molecular_weight.toFixed(2),
          exactMass: res.exact_mass.toFixed(4),
          mzPos: res.mz_positive.toFixed(4),
          mzNeg: res.mz_negative.toFixed(4),
          ea: res.elemental_analysis
            .map((item) => `${item.element}: ${item.percentage.toFixed(2)}%`)
            .join('; '),
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, doc?.id, doc?.molecule]);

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
    notificationService.success(
      t('analysis.copied', 'Analysis data copied to clipboard'),
      { source: 'Analysis' }
    );
  };

  const handlePasteToCanvas = () => {
    const text = getSelectedText();
    documentStore.addTextAnnotation({
      text,
      pos: [200, 350],
      fontSize: 10,
      fontFamily: 'Arial',
      alignment: 'left',
    });

    notificationService.success(
      t('analysis.pasted', 'Analysis text pasted directly onto canvas'),
      { source: 'Analysis' }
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
