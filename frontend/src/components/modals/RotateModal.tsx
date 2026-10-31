import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { useDocumentStore } from '../../store';
import { notificationService } from '../../services/notificationService';
import { RotateCw, Check, X, Compass } from 'lucide-react';

export const RotateModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [angleDeg, setAngleDeg] = useState<number>(90);
  const [direction, setDirection] = useState<'cw' | 'ccw'>('cw');

  useEffect(() => {
    const handleOpen = () => {
      setAngleDeg(90);
      setDirection('cw');
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-rotate-dialog', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-rotate-dialog', handleOpen);
    };
  }, []);

  if (!isOpen) return null;

  const handleApply = () => {
    const deg = Number(angleDeg) || 0;
    const rad = (deg * Math.PI) / 180;
    const finalRad = direction === 'cw' ? rad : -rad;
    store.rotateSelected(finalRad);

    notificationService.success(
      t('dialog.rotate_success', 'Rotated selected objects by {angle}°', {
        angle: `${direction === 'ccw' ? '-' : ''}${deg}`,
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
            <RotateCw className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-slate-800 text-sm">
              {t('dialog.rotate_title', 'Rotate Objects')}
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
          <div>
            <label className="block font-medium text-slate-700 mb-1">
              {t('dialog.rotate_angle', 'Angle (degrees):')}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="1"
                value={angleDeg}
                onChange={(e) => setAngleDeg(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-slate-800 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApply();
                  if (e.key === 'Escape') setIsOpen(false);
                }}
              />
              <span className="text-slate-400 font-medium">°</span>
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-700 mb-2">
              {t('dialog.rotate_direction', 'Direction:')}
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rotate_dir"
                  checked={direction === 'cw'}
                  onChange={() => setDirection('cw')}
                  className="text-sky-600 focus:ring-sky-500"
                />
                <span>{t('dialog.rotate_cw', 'Clockwise (CW)')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rotate_dir"
                  checked={direction === 'ccw'}
                  onChange={() => setDirection('ccw')}
                  className="text-sky-600 focus:ring-sky-500"
                />
                <span>{t('dialog.rotate_ccw', 'Counterclockwise (CCW)')}</span>
              </label>
            </div>
          </div>

          {/* Preset Buttons */}
          <div>
            <div className="text-[11px] text-slate-400 mb-1.5">
              {t('dialog.rotate_presets', 'Quick Angles:')}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[30, 45, 90, 180].map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setAngleDeg(deg)}
                  className={`py-1 rounded border text-xs font-medium transition-colors ${
                    angleDeg === deg
                      ? 'bg-sky-50 border-sky-300 text-sky-700'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>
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
            {t('common.apply', 'Rotate')}
          </button>
        </div>
      </div>
    </div>
  );
};
