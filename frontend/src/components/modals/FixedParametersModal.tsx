import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { useDocumentStore } from '../../store';
import { notificationService } from '../../services/notificationService';
import { Sliders, Check, X, Ruler, Compass } from 'lucide-react';

export const FixedParametersModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [fixedLengthMultiplier, setFixedLengthMultiplier] = useState<number>(1.0);
  const [lengthEnabled, setLengthEnabled] = useState<boolean>(true);
  const [fixedAngle, setFixedAngle] = useState<number>(30.0);
  const [angleEnabled, setAngleEnabled] = useState<boolean>(true);

  useEffect(() => {
    const handleOpen = () => {
      const curLen = store.fixed_length;
      if (curLen > 0) {
        setFixedLengthMultiplier(curLen);
        setLengthEnabled(true);
      } else {
        setFixedLengthMultiplier(1.0);
        setLengthEnabled(false);
      }

      const curAng = store.fixed_angle;
      if (curAng > 0) {
        setFixedAngle(curAng);
        setAngleEnabled(true);
      } else {
        setFixedAngle(30.0);
        setAngleEnabled(false);
      }

      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-fixed-parameters-dialog', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-fixed-parameters-dialog', handleOpen);
    };
  }, [store.fixed_length, store.fixed_angle]);

  if (!isOpen) return null;

  const handleApply = () => {
    store.setFixedLength(lengthEnabled ? Math.max(0.01, fixedLengthMultiplier) : -1);
    store.setFixedAngle(angleEnabled ? Math.min(360, Math.max(0, fixedAngle)) : -1);

    notificationService.success(
      t('dialog.fixed_params_applied', 'Fixed Constraints parameters updated'),
      { source: 'Object' }
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[420px] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-slate-800 text-sm">
              {t('dialog.fixed_params_title', 'Fixed Constraints Settings')}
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
        <div className="p-5 space-y-5 text-xs text-slate-600">
          {/* Fixed Length */}
          <div className="space-y-2 border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-slate-600" />
                <span className="font-semibold text-slate-800">
                  {t('dialog.fixed_length_heading', 'Fixed Bond Length (Multiplier)')}
                </span>
              </div>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={lengthEnabled}
                  onChange={(e) => setLengthEnabled(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500"
                />
                <span className="text-[11px] font-medium text-slate-600">
                  {lengthEnabled ? t('common.enabled', 'Active') : t('common.disabled_off', 'OFF')}
                </span>
              </label>
            </div>

            {lengthEnabled && (
              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0.05"
                    max="10"
                    value={fixedLengthMultiplier}
                    onChange={(e) => setFixedLengthMultiplier(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-slate-500 font-medium">x</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] text-slate-400">{t('common.presets', 'Presets:')}</span>
                  {[0.1, 0.5, 1.0, 1.5, 2.0].map((mul) => (
                    <button
                      key={mul}
                      type="button"
                      onClick={() => setFixedLengthMultiplier(mul)}
                      className={`px-2 py-0.5 rounded border text-[11px] transition-colors ${
                        Math.abs(fixedLengthMultiplier - mul) < 0.001
                          ? 'bg-sky-50 border-sky-300 text-sky-700 font-medium'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {mul.toFixed(1)}x
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Fixed Angle */}
          <div className="space-y-2 border border-slate-200 rounded-lg p-3.5 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-slate-600" />
                <span className="font-semibold text-slate-800">
                  {t('dialog.fixed_angle_heading', 'Fixed Angle Snapping (0° ~ 360°)')}
                </span>
              </div>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={angleEnabled}
                  onChange={(e) => setAngleEnabled(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500"
                />
                <span className="text-[11px] font-medium text-slate-600">
                  {angleEnabled ? t('common.enabled', 'Active') : t('common.disabled_off', 'OFF')}
                </span>
              </label>
            </div>

            {angleEnabled && (
              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="1"
                    min="0"
                    max="360"
                    value={fixedAngle}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 0;
                      setFixedAngle(Math.min(360, Math.max(0, val)));
                    }}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="text-slate-500 font-medium">°</span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] text-slate-400">{t('common.presets', 'Presets:')}</span>
                  {[15, 30, 45, 60, 90, 120].map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setFixedAngle(deg)}
                      className={`px-2 py-0.5 rounded border text-[11px] transition-colors ${
                        fixedAngle === deg
                          ? 'bg-sky-50 border-sky-300 text-sky-700 font-medium'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>
            )}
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
            {t('common.apply', 'Save')}
          </button>
        </div>
      </div>
    </div>
  );
};
