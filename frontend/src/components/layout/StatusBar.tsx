import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '../../store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { useTranslation } from '../../i18n';
import { AlertCircle, Check } from 'lucide-react';

interface StatusBarProps {
  onToggleDrawer: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ onToggleDrawer }) => {
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const { t } = useTranslation();
  const warnings = spec.report?.valence_warnings ?? [];
  const selectedCount = store.selectedAtomIds.size + store.selectedBondIds.size;
  const stats = spec.chemStats;
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: any = null;
    const handleSaved = (e: Event) => {
      const custom = e as CustomEvent<{ fileName?: string }>;
      const name = custom.detail?.fileName || t('app.name', 'Document');
      setSavedMessage(`${t('action.save', 'Saved')}: ${name}`);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setSavedMessage(null), 3000);
    };
    window.addEventListener('chemdraw-file-saved', handleSaved);
    return () => {
      window.removeEventListener('chemdraw-file-saved', handleSaved);
      if (timer) clearTimeout(timer);
    };
  }, [t]);

  return (
    <div className="h-6 bg-sky-700 text-zinc-100 flex items-center justify-between px-3 select-none text-[11px] font-sans font-medium z-20">
      {/* Left side */}
      <div className="flex items-center gap-2.5">
        {/* Problems status */}
        <button
          className="flex items-center gap-1 hover:bg-sky-800/80 px-1.5 py-0.5 rounded transition-colors"
          onClick={onToggleDrawer}
          title={t("status.valence_warning", "Valence & Chemistry Diagnostics")}
        >
          {warnings.length > 0 ? (
            <>
              <AlertCircle className="w-3 h-3 text-amber-300" />
              <span>{warnings.length}</span>
            </>
          ) : (
            <>
              <Check className="w-3 h-3" />
              <span>0</span>
            </>
          )}
        </button>

        {/* Dynamic Formula & Molecular Weight Display (without literal words) */}
        <div className="flex items-center gap-2 px-2 py-0.5 rounded bg-sky-800/60 border border-sky-600/40 font-mono text-[11px] text-sky-100 shadow-2xs">
          {store.activeDoc && stats.subscript_formula ? (
            <>
              <strong className="text-white font-semibold tracking-wide">
                {stats.subscript_formula}
              </strong>
              <span className="text-sky-300/50">•</span>
              <span className="text-sky-100 font-medium">
                {stats.formatted_mw}
              </span>
            </>
          ) : store.activeDoc ? (
            <span className="text-sky-200/80">0.00 g/mol</span>
          ) : (
            <span className="text-sky-300/70 text-[10px]">--</span>
          )}
          {stats.is_selection && (
            <span className="text-[10px] bg-sky-600/80 text-white px-1 rounded font-sans">
              {t('action.selection', 'Selection')}
            </span>
          )}
        </div>

        {savedMessage && (
          <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.2 rounded font-sans shadow-xs animate-in fade-in">
            ✓ {savedMessage}
          </span>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 font-mono text-[10px]">
        {selectedCount > 0 && (
          <div className="text-sky-200">
            Selected: {selectedCount}
          </div>
        )}
        <div
          className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer transition-colors"
          onClick={() => store.resetToSelectTool()}
          title={
            store.activeTool === 'template' && store.activeTemplate
              ? `${t('tool.template_active', 'Stamp Mode')}：${store.activeTemplate.name}`
              : store.activeTool === 'marquee' || store.activeTool === 'lasso'
              ? t('tool.default_selection', 'Select Mode')
              : `${t('tool.active', 'Active Tool')}：${store.activeTool}`
          }
        >
          Tool:{' '}
          {store.activeTool === 'template' && store.activeTemplate
            ? `Template: ${store.activeTemplate.name.split(' (')[0]}`
            : store.activeTool === 'marquee'
            ? 'Marquee'
            : store.activeTool === 'lasso'
            ? 'Lasso'
            : `${store.activeTool.replace('_', ' ')}`}
        </div>
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          Zoom: {(store.zoom * 100).toFixed(0)}%
        </div>
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          UTF-8
        </div>
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          ChemDraw CDXML
        </div>
      </div>
    </div>
  );
};
