import React, { useState, useEffect } from 'react';
import { stampSmiles } from '@/plugin/pluginSdk';
import { useTranslation } from '@/i18n';
import { resolveChemicalName, type ResolvedChemicalDto } from '@/api';

const PRESET_NAMES = [
  'aspirin',
  'caffeine',
  'paracetamol',
  'ibuprofen',
  'benzene',
  'pyridine',
  'vanillin',
];

export const NameToStructureModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [matched, setMatched] = useState<ResolvedChemicalDto | null>(null);

  useEffect(() => {
    const handleOpen = (ev: Event) => {
      const detail = (ev as CustomEvent<{ prefillText?: string } | undefined>).detail;
      setInputText(detail?.prefillText ?? '');
      setMatched(null);
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-name-to-structure', handleOpen);
    return () => window.removeEventListener('chemdraw-open-name-to-structure', handleOpen);
  }, []);

  useEffect(() => {
    let active = true;
    const q = inputText.trim();
    if (!q) {
      setMatched(null);
      return;
    }

    const timer = setTimeout(() => {
      void resolveChemicalName(q)
        .then((res) => {
          if (active) setMatched(res);
        })
        .catch(() => {
          if (active) setMatched(null);
        });
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [inputText]);

  if (!isOpen) return null;

  const handleInsert = async () => {
    const smiles = matched?.smiles || inputText.trim();
    if (!smiles) return;

    await stampSmiles(smiles, [320, 260], matched?.matched_name || inputText.trim());
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[460px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">
              {t('plugin_n2s.title', 'Convert Name to Structure')}
            </span>
            <span className="text-[11px] font-mono text-slate-400">⇧⌘N</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1.5">
              {t('plugin_n2s.input_label', 'Enter chemical name (IUPAC / common name) or SMILES:')}
            </label>
            <input
              type="text"
              autoFocus
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void handleInsert();
              }}
              placeholder={t(
                'plugin_n2s.placeholder',
                'e.g., aspirin, caffeine, ibuprofen, benzene, or CCO'
              )}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 font-medium">
              {t('plugin_n2s.quick_presets', 'Quick Presets:')}
            </span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {PRESET_NAMES.map((name) => (
                <button
                  key={name}
                  onClick={() => setInputText(name)}
                  className="px-2 py-0.5 bg-slate-100 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200 border border-slate-200 rounded text-[11px] text-slate-600 transition-colors"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>{t('plugin_n2s.status_label', 'Parsed Status:')}</span>
              {matched ? (
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  ✓ {t('plugin_n2s.ready', 'Ready')}
                </span>
              ) : (
                <span className="text-slate-400">
                  {t('plugin_n2s.waiting', 'Waiting for input...')}
                </span>
              )}
            </div>
            {matched ? (
              <div className="space-y-1 pt-1">
                <div className="text-xs font-semibold text-slate-700">{matched.matched_name}</div>
                <div className="text-[11px] font-mono text-slate-600 break-all bg-white p-1.5 rounded border border-slate-200">
                  {matched.smiles}
                </div>
                {matched.formula && (
                  <div className="flex gap-4 text-[11px] text-slate-500 pt-0.5">
                    <span>
                      {t('plugin_n2s.formula', 'Formula')}:{' '}
                      <strong className="text-slate-700">{matched.formula}</strong>
                    </span>
                    <span>
                      {t('plugin_n2s.mw', 'MW')}:{' '}
                      <strong className="text-slate-700">
                        {matched.molecular_weight.toFixed(2)} g/mol
                      </strong>
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-[11px] text-slate-400 italic py-1">
                {t(
                  'plugin_n2s.hint',
                  'Supports standard pharmacopeia names, common reagents, and SMILES strings.'
                )}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button
            onClick={handleInsert}
            disabled={!inputText.trim()}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded font-medium shadow-sm transition-colors"
          >
            {t('plugin_n2s.insert', 'Insert to Canvas')}
          </button>
        </div>
      </div>
    </div>
  );
};
