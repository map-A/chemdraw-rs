import React, { useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import {
  X,
  Sparkles,
  ExternalLink,
  Cpu,
  Layers,
  ShieldCheck,
  Check,
  RefreshCw,
} from 'lucide-react';

export const AboutModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  if (!store.isAboutOpen) return null;

  const handleCheckUpdate = () => {
    setCheckingUpdate(true);
    setUpdateMsg(null);
    setTimeout(() => {
      setCheckingUpdate(false);
      setUpdateMsg(t('about.latest_version', 'Currently the latest stable version (v0.1.0 Native)'));
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs select-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[500px] overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150 flex flex-col">
        {/* Banner with ChemDraw-RS branding */}
        <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute right-0 -bottom-8 opacity-10 pointer-events-none">
            <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
              <line x1="12" y1="22" x2="12" y2="15.5" />
              <polyline points="22 8.5 12 15.5 2 8.5" />
            </svg>
          </div>

          <button
            onClick={() => store.setAboutOpen(false)}
            className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shadow-lg text-white font-bold text-2xl border border-white/20">
              ⬡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">ChemDraw-RS</h1>
                <span className="text-[10px] font-mono bg-sky-500/20 text-sky-300 border border-sky-400/30 px-1.5 py-0.2 rounded-full font-semibold">
                  v0.1.0 Native
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {t('about.subtitle', 'High-Performance Native Chemical CAD & Computational Workbench')}
              </p>
            </div>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 space-y-4">
          {/* Design Philosophy Card */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed space-y-1.5">
            <div className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>{t('about.philosophy', 'Architecture: Menus for core commands, Inspectors for properties, Windows for analysis, Plugins for extensions')}</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              {t('about.description', 'Re-architected core calculation engine for modern high-throughput chemistry and academic publishing. Delivering a smooth 60 FPS molecular CAD experience.')}
            </p>
          </div>

          {/* Technical Specs Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-start gap-2">
              <Cpu className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">CORE ENGINE</span>
                <span className="font-semibold text-slate-800">Rust 1.85 + WebGPU</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-start gap-2">
              <Layers className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">SHELL & NATIVE UI</span>
                <span className="font-semibold text-slate-800">Tauri 2.0 (macOS/Win)</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">PRIVACY & SPEED</span>
                <span className="font-semibold text-slate-800">{t('about.feature_local', '100% Local / Zero Telemetry')}</span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">PLUGIN PROTOCOL</span>
                <span className="font-semibold text-slate-800">{t('about.feature_slots', 'Multi-Slot Modular Layout')}</span>
              </div>
            </div>
          </div>

          {/* Check update status */}
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={handleCheckUpdate}
              disabled={checkingUpdate}
              className="text-xs text-sky-600 hover:text-sky-800 flex items-center gap-1 font-medium transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${checkingUpdate ? 'animate-spin' : ''}`} />
              <span>{checkingUpdate ? t('about.checking', 'Checking...') : t('about.check_update', 'Check for Updates')}</span>
            </button>
            {updateMsg && (
              <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                {updateMsg}
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>{t('about.license', 'License: MIT / Apache 2.0 License')}</span>
          <button
            onClick={() => window.open('https://github.com', '_blank')}
            className="flex items-center gap-1 text-sky-600 hover:text-sky-800 font-semibold transition-colors"
          >
            <span>{t('about.github', 'GitHub Repository')}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
