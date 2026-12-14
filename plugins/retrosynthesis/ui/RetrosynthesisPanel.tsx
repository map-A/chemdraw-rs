import React, { useState, useEffect } from 'react';
import { GitFork, Copy, Sparkles, Check } from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { stampSmiles } from '@/plugin/pluginSdk';
import {
  docAnalyzeRetrosynthesis,
  type RetroRouteNodeDto,
  type RetroDisconnectDto,
  type RetroPrecursorDto,
} from '@/api';

export const RetrosynthesisPanel: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [route, setRoute] = useState<RetroRouteNodeDto | null>(null);
  const [copied, setCopied] = useState(false);

  const doc = store.activeDoc;
  const docId = doc?.id || '';
  const selectedAtoms = doc ? Array.from(doc.selectedAtomIds) : [];
  const selKey = selectedAtoms.join(',');
  const atomCount = selectedAtoms.length > 0 ? selectedAtoms.length : doc?.molecule.atoms.length || 0;

  useEffect(() => {
    let active = true;
    if (!docId) {
      setRoute(null);
      return;
    }
    void docAnalyzeRetrosynthesis(docId, selectedAtoms)
      .then((res) => {
        if (active) setRoute(res);
      })
      .catch((err) => {
        console.warn('docAnalyzeRetrosynthesis failed:', err);
      });
    return () => {
      active = false;
    };
  }, [docId, doc?.molecule, selKey]);

  const handleStampPrecursor = async (prec: RetroPrecursorDto) => {
    if (prec.smiles) {
      await stampSmiles(prec.smiles, undefined, prec.name);
    }
  };

  const handleCopyReport = async () => {
    if (!route) return;
    const lines = [
      `=== ${t('plugin_retro.report_header', 'Retrosynthesis Route Report')} ===`,
      `${t('plugin_retro.target_formula', 'Target Formula')}: ${route.target_formula || '—'} (MW: ${route.molecular_weight.toFixed(2)})`,
    ];
    route.disconnections.forEach((disc: RetroDisconnectDto, idx: number) => {
      lines.push(
        `[${idx + 1}] ${disc.reaction_name} | ${disc.conditions} | ${t('plugin_retro.yield_label', 'Yield')}: ${disc.estimated_yield}`
      );
      disc.precursors.forEach((p: RetroPrecursorDto) => {
        lines.push(`    -> ${p.name} (${p.role}): ${p.smiles}`);
      });
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white select-none text-xs overflow-hidden">
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <GitFork className="w-4 h-4 text-sky-600 rotate-180" />
          <span className="font-bold text-slate-800">
            {t('plugin_retro.title', 'Retrosynthesis Analysis')}
          </span>
          <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono">
            {atomCount > 0
              ? t('plugin_retro.scaffold_atoms', 'Scaffold: {count} atoms', { count: atomCount })
              : t('plugin_retro.empty_canvas', 'Empty Canvas')}
          </span>
        </div>

        <button
          onClick={handleCopyReport}
          disabled={!route || route.disconnections.length === 0}
          className="px-2.5 py-1 bg-white hover:bg-slate-100 disabled:opacity-40 border border-slate-200 rounded text-slate-700 flex items-center gap-1 font-medium transition-colors shadow-2xs text-[11px]"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span>
            {copied
              ? t('plugin_retro.copied', 'Route Copied')
              : t('plugin_retro.copy_route', 'Copy Route')}
          </span>
        </button>
      </div>

      <div className="flex-1 p-3 overflow-y-auto bg-slate-50/50 space-y-2.5">
        <div className="p-2 bg-sky-50 border border-sky-200 rounded-lg text-sky-900 text-[11px] flex items-center justify-between">
          <span>
            {t(
              'plugin_retro.banner_desc',
              'Functional group disconnections and synthon precursors analyzed by backend engine:'
            )}
          </span>
          <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
        </div>

        {!route || route.disconnections.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            {t('plugin_retro.no_structure', 'Draw or select a target molecule to analyze retrosynthetic routes.')}
          </div>
        ) : (
          route.disconnections.map((disc, idx) => (
            <div
              key={`${disc.reaction_name}-${idx}`}
              className="p-2.5 rounded-lg bg-white border border-slate-200 shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-800 text-[11px] truncate">
                    {disc.reaction_name}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono truncate">
                    {disc.conditions}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-mono text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200">
                    {Math.round(disc.confidence * 100)}%
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    {disc.estimated_yield}
                  </span>
                </div>
              </div>

              <div className="pl-3 border-l-2 border-sky-200 space-y-1.5">
                {disc.precursors.map((prec, pIdx) => (
                  <div
                    key={`${prec.smiles}-${pIdx}`}
                    className="flex items-center justify-between gap-2 bg-slate-50 px-2 py-1.5 rounded border border-slate-200/80"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-slate-700 truncate">
                        {prec.name}{' '}
                        <span className="text-[10px] text-slate-400">({prec.role})</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 truncate">
                        {prec.smiles}
                      </div>
                    </div>
                    <button
                      onClick={() => handleStampPrecursor(prec)}
                      className="px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 text-sky-700 font-medium text-[10px] border border-sky-200 transition-colors shrink-0"
                      title={t('plugin_retro.insert_precursor_hint', 'Insert precursor structure onto canvas')}
                    >
                      {t('plugin_retro.insert_btn', 'Insert')} ↗
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
