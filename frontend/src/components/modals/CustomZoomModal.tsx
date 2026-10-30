import { useTranslation, t } from '../../i18n';
import React, { useState, useEffect } from 'react';
import { documentStore } from '../../store/documentStore';
import { ZoomIn, Check, X, Maximize2 } from 'lucide-react';

export const CustomZoomModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [zoomPercent, setZoomPercent] = useState<number>(100);

  useEffect(() => {
    const handleOpen = (e: any) => {
      const initial = e?.detail?.zoom ? Math.round(e.detail.zoom * 100) : Math.round(documentStore.zoom * 100);
      setZoomPercent(initial);
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-custom-zoom', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-custom-zoom', handleOpen);
    };
  }, []);

  if (!isOpen) return null;

  const presets = [12, 25, 50, 75, 100, 150, 200, 400, 600, 800];

  const handleApply = (percentToApply?: number) => {
    const val = percentToApply !== undefined ? percentToApply : zoomPercent;
    const clamped = Math.min(Math.max(val, 12), 800);
    const newZoom = clamped / 100.0;

    const doc = documentStore.activeDoc;
    if (doc) {
      documentStore.setPanZoom(doc.pan, newZoom, doc.id);
    } else {
      documentStore.zoom = newZoom;
    }

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: t('zoom.updated', `Viewport zoom set to ${clamped}%`, { zoom: clamped }),
          type: 'success',
        },
      })
    );
    setIsOpen(false);
  };

  const handleFitScreen = () => {
    documentStore.fitToScreen();
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: t('zoom.fitted', 'Fitted to current window'),
          type: 'info',
        },
      })
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="w-[360px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-slate-800 text-sm">{t('zoom.title', 'Custom Zoom / Magnification')}</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4 text-xs">
          <div>
            <label className="block text-slate-600 font-medium mb-1.5">
              {t('zoom.input_label', 'Enter zoom percentage (12% ~ 800%):')}
            </label>
            <div className="relative">
              <input
                type="number"
                min="12"
                max="800"
                step="1"
                value={zoomPercent}
                onChange={(e) => setZoomPercent(Number(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApply();
                  if (e.key === 'Escape') setIsOpen(false);
                }}
                className="w-full px-3 py-2 pr-8 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                autoFocus
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-bold">%</span>
            </div>
          </div>

          {/* Quick Presets */}
          <div>
            <div className="text-[11px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">
              {t('zoom.presets', 'Common Zoom Presets')}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {presets.map((p) => {
                const isActive = Math.round(zoomPercent) === p;
                return (
                  <button
                    key={p}
                    onClick={() => {
                      setZoomPercent(p);
                      handleApply(p);
                    }}
                    className={`py-1.5 rounded-md font-mono text-xs transition border text-center ${
                      isActive
                        ? 'bg-sky-500 text-white border-sky-600 font-bold shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {p}%
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleFitScreen}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg flex items-center justify-center gap-1.5 transition border border-slate-200"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
            <span>{t('zoom.fit_doc', 'Fit Document to Window')}</span>
          </button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => setIsOpen(false)}
            className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-md transition"
          >
            {t('action.cancel', 'Cancel')}
          </button>
          <button
            onClick={() => handleApply()}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-95 rounded-md shadow-xs transition"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{t('action.apply', 'Apply')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
