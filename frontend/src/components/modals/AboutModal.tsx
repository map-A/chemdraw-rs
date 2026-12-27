import React, { useEffect, useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { pyGetRuntimeInfo, type PythonRuntimeInfo } from '@/api/modules/pythonRuntime';
import {
  Check,
  Copy,
  Cpu,
  FlaskConical,
  Layers,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';

export const AboutModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [runtime, setRuntime] = useState<PythonRuntimeInfo | null>(null);
  const [copiedDiag, setCopiedDiag] = useState(false);

  useEffect(() => {
    if (!store.isAboutOpen) return;
    let alive = true;
    void pyGetRuntimeInfo()
      .then((info) => {
        if (alive) setRuntime(info);
      })
      .catch(() => {
        if (alive) setRuntime(null);
      });
    return () => {
      alive = false;
    };
  }, [store.isAboutOpen]);

  if (!store.isAboutOpen) return null;

  const rdkitPkg = (runtime?.packages || []).find((p) =>
    p.toLowerCase().startsWith('rdkit==')
  );
  const rdkitVersion = rdkitPkg ? rdkitPkg.split('==')[1] : null;
  const hostPlatform =
    typeof navigator !== 'undefined' ? navigator.platform || 'Desktop Native' : 'Desktop Native';

  const handleCopyDiagnostics = async () => {
    const lines = [
      'ChemDraw-RS System Diagnostics',
      'Version: 0.0.1 (XCDX Schema v3.0.0)',
      `Platform: ${hostPlatform}`,
      'Architecture: Rust Authoritative CommandCenter + Tauri 2 + Canvas/WebGPU',
      `Python Runtime: ${runtime?.python_version || 'Not detected'}`,
      `Python Path: ${runtime?.python_path || 'N/A'}`,
      `RDKit Engine: ${rdkitVersion ? `RDKit ${rdkitVersion}` : 'Built-in Rust Fallback'}`,
      `Jupyter Kernel: ${runtime?.ipykernel_available ? 'Available' : 'Not installed'}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedDiag(true);
      setTimeout(() => setCopiedDiag(false), 1800);
    } catch {
      // ignore clipboard write error
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs select-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[510px] overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150 flex flex-col">
        {/* Header Banner */}
        <div className="relative px-6 pt-6 pb-5 bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 text-white overflow-hidden">
          <div className="absolute right-0 -bottom-8 opacity-10 pointer-events-none">
            <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
              <line x1="12" y1="22" x2="12" y2="15.5" />
              <polyline points="22 8.5 12 15.5 2 8.5" />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => store.setAboutOpen(false)}
            className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shadow-lg text-white font-bold text-2xl border border-white/20">
              C6
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">ChemDraw-RS</h1>
                <span className="text-[10px] font-mono bg-sky-500/20 text-sky-300 border border-sky-400/30 px-1.5 py-0.2 rounded-full font-semibold">
                  v0.0.1 • XCDX v3.0
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {t('about.subtitle', 'High-Performance Native Chemical CAD & Computational Workbench')}
              </p>
            </div>
          </div>
        </div>

        {/* Live Runtime & Architecture Specs */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-start gap-2">
              <Cpu className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 font-mono block">
                  {t('about.spec_core', 'AUTHORITATIVE KERNEL')}
                </span>
                <span className="font-semibold text-slate-800 block truncate">
                  Rust CommandCenter + XcdxDiff
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-start gap-2">
              <FlaskConical className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 font-mono block">
                  {t('about.spec_rdkit', 'CHEMINFORMATICS ENGINE')}
                </span>
                <span className="font-semibold text-slate-800 block truncate">
                  {rdkitVersion ? `RDKit ${rdkitVersion}` : t('about.rdkit_native', 'Native Rust Topology')}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-start gap-2">
              <Terminal className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 font-mono block">
                  {t('about.spec_python', 'EMBEDDED PYTHON')}
                </span>
                <span className="font-semibold text-slate-800 block truncate">
                  {runtime?.python_version || t('about.loading_runtime', 'Detecting...')}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 flex items-start gap-2">
              <Layers className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="text-[10px] text-slate-400 font-mono block">
                  {t('about.spec_host', 'HOST PLATFORM')}
                </span>
                <span className="font-semibold text-slate-800 block truncate">
                  Tauri 2.0 ({hostPlatform})
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-600 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">
                {t('about.feature_local', '100% Local Offline Execution / Zero Telemetry')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyDiagnostics()}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-sky-700 font-semibold text-[11px] flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              {copiedDiag ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedDiag
                  ? t('about.copied_diag', 'Copied')
                  : t('about.copy_diag_btn', 'Copy System Info')}
              </span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>{t('about.license', 'License: MIT / Apache-2.0')}</span>
          <span className="font-mono text-[10px]">
            {runtime?.chemdraw_sdk_version
              ? `chemdraw-py SDK v${runtime.chemdraw_sdk_version}`
              : 'XCDX Native Engine'}
          </span>
        </div>
      </div>
    </div>
  );
};
