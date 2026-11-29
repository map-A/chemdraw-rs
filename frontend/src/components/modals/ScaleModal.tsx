import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { useDocumentStore } from '../../store';
import { notificationService } from '../../services/notificationService';
import { Maximize2, Check, X } from 'lucide-react';

export const ScaleModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'percent' | 'bond_length'>('percent');
  const [scalePercent, setScalePercent] = useState<number>(100);
  const [targetBondLength, setTargetBondLength] = useState<number>(38.4);

  useEffect(() => {
    const handleOpen = () => {
      setScalePercent(100);
      setTargetBondLength(store.activeDoc?.style?.bond_length || 38.4);
      setMode('percent');
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-scale-dialog', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-scale-dialog', handleOpen);
    };
  }, [store.activeDoc]);

  if (!isOpen) return null;

  const handleApply = () => {
    let factor = 1.0;
    if (mode === 'percent') {
      const p = Number(scalePercent) || 100;
      factor = Math.max(0.01, p / 100);
    } else {
      const currentLen = store.activeDoc?.style?.bond_length || 38.4;
      const targetLen = Number(targetBondLength) || currentLen;
      factor = targetLen / currentLen;
    }

    store.scaleSelected(factor);

    notificationService.success(
      t('dialog.scale_success', 'Scaled selected objects by {factor}x', {
        factor: factor.toFixed(2),
      }),
      { source: 'Object' }
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-96 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-slate-800 text-sm">
              {t('dialog.scale_title', 'Scale Objects')}
            </h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200/50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-600">
          {/* Mode Switch */}
          <div className="flex rounded-lg bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setMode('percent')}
              className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'percent'
                  ? 'bg-white shadow text-slate-800'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t('dialog.scale_by_percent', 'Percentage (%)')}
            </button>
            <button
              type="button"
              onClick={() => setMode('bond_length')}
              className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all ${
                mode === 'bond_length'
                  ? 'bg-white shadow text-slate-800'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t('dialog.scale_by_bond_len', 'Fixed Bond Length')}
            </button>
          </div>

          {mode === 'percent' ? (
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                {t('dialog.scale_percent_label', 'Scale Percentage (%):')}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="5"
                  value={scalePercent}
                  onChange={(e) => setScalePercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-slate-800 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApply();
                    if (e.key === 'Escape') setIsOpen(false);
                  }}
                />
                <span className="text-slate-400 font-medium">%</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-3">
                {[50, 75, 125, 150].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setScalePercent(p)}
                    className="py-1 rounded border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors"
                  >
                    {p}%
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                {t('dialog.scale_bond_len_label', 'Target Fixed Bond Length (px):')}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  value={targetBondLength}
                  onChange={(e) => setTargetBondLength(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-slate-800 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApply();
                    if (e.key === 'Escape') setIsOpen(false);
                  }}
                />
                <span className="text-slate-400 font-medium">px</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {[30.0, 38.4, 42.0].map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setTargetBondLength(len)}
                    className="py-1 rounded border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors"
                  >
                    {len.toFixed(1)} px
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium transition-colors"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-1.5 rounded-lg bg-sky-600 text-white hover:bg-sky-700 text-xs font-medium transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Check className="w-3.5 h-3.5" />
            {t('common.apply', 'Scale')}
          </button>
        </div>
      </div>
    </div>
  );
};
