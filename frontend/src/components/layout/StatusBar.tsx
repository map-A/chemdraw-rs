import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '../../store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { useTranslation } from '../../i18n';
import { useNotificationStore } from '../../store/notificationStore';
import { AlertCircle, Check, Bell } from 'lucide-react';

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

  const notifStore = useNotificationStore();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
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
            {t('status.selected_count', 'Selected: {count}', { count: selectedCount })}
          </div>
        )}
        <div
          className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer transition-colors"
          onClick={() => store.resetToSelectTool()}
          title={
            store.activeTool === 'template' && store.activeTemplate
              ? `${t('tool.template_active', 'Stamp Mode')}: ${store.activeTemplate.name}`
              : store.activeTool === 'marquee' || store.activeTool === 'lasso'
              ? t('tool.default_selection', 'Select Mode')
              : `${t('tool.active', 'Active Tool')}: ${store.activeTool}`
          }
        >
          {t('status.tool_prefix', 'Tool')}:{' '}
          {store.activeTool === 'template' && store.activeTemplate
            ? `${t('status.template_prefix', 'Template')}: ${store.activeTemplate.name.split(' (')[0]}`
            : store.activeTool === 'marquee'
            ? t('tool.marquee', 'Marquee')
            : store.activeTool === 'lasso'
            ? t('tool.lasso', 'Lasso')
            : `${store.activeTool.replace('_', ' ')}`}
        </div>
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          {t('status.zoom_prefix', 'Zoom')}: {(store.zoom * 100).toFixed(0)}%
        </div>
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          UTF-8
        </div>
        {store.activeDoc?.capability === 'MoleculeOnly' ? (
          <div
            onClick={() => {
              store.promoteActiveDocToCad().catch((e) => {
                console.warn('Failed to promote to CAD:', e);
              });
            }}
            className="bg-amber-500/30 text-amber-200 hover:bg-amber-500/50 px-1.5 py-0.5 rounded cursor-pointer flex items-center gap-1 border border-amber-400/40"
            title={t('status.promote_cad_hint', 'Molecule-only topology mode; click to promote to full CAD canvas')}
          >
            <span>{t('status.topology_mode', 'Topology')}</span>
            <span className="text-[9px] underline">{t('status.promote_cad', 'To CAD')}</span>
          </div>
        ) : store.activeDoc?.capability === 'ReactionOnly' ? (
          <div className="bg-purple-500/30 text-purple-200 px-1.5 py-0.5 rounded cursor-default border border-purple-400/40">
            {t('status.reaction_only', 'Reaction Only')}
          </div>
        ) : (
          <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-default text-sky-200">
            {t('status.cad_full', 'CAD Full')}
          </div>
        )}
        <div className="hover:bg-sky-800/80 px-1.5 py-0.5 rounded cursor-pointer">
          {store.activeDoc?.format === 'markdown'
            ? 'Markdown'
            : store.activeDoc?.format === 'cdxml'
            ? 'ChemDraw CDXML'
            : store.activeDoc?.format === 'mol' || store.activeDoc?.format === 'mol_v2000'
            ? 'Molfile V2000'
            : store.activeDoc?.format === 'mol_v3000'
            ? 'Molfile V3000'
            : store.activeDoc?.format === 'smiles'
            ? 'SMILES'
            : store.activeDoc?.format === 'cdx'
            ? 'ChemDraw CDX'
            : store.activeDoc?.format === 'json'
            ? 'Chemical JSON'
            : (store.activeDoc?.format || 'CDXML').toUpperCase()}
        </div>

        {/* VS Code Style Notification Bell Icon with Badge */}
        <div
          data-role="notification-bell"
          onClick={() => notifStore.toggleCenter()}
          className="relative flex items-center justify-center p-1 hover:bg-sky-800/80 rounded cursor-pointer transition-colors"
          title={
            notifStore.unreadCount > 0
              ? t('notifications.unread_title', 'Notifications ({count} unread)', {
                  count: notifStore.unreadCount,
                })
              : t('notifications.title', 'Notifications')
          }
        >
          <Bell className="w-3.5 h-3.5 text-sky-200 hover:text-white transition-colors" />
          {notifStore.unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] flex items-center justify-center bg-rose-500 text-white text-[9px] font-bold rounded-full px-0.5 shadow-xs animate-in zoom-in-50">
              {notifStore.unreadCount > 99 ? '99+' : notifStore.unreadCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
