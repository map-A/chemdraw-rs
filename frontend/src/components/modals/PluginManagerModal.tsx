import { useTranslation, t } from '../../i18n';
import React, { useState, useEffect, useRef } from 'react';
import { useToolboxStore } from '@/store/toolboxStore';
import {
  pluginRegistry,
  MARKETPLACE_PLUGINS,
  type MarketplacePluginItem,
} from '@/plugin/pluginRegistry';
import { unpackPluginFile, type UnpackedPlugin } from '@/plugin/zipPluginReader';
import { generateSamplePeptidePluginZip, isTauri, syncMenuChecked } from '@/api';
import {
  Puzzle,
  Upload,
  Download,
  X,
  Package,
  Sparkles,
  Search,
  Check,
  Trash2,
  Layers,
  Terminal,
  Activity,
  Boxes,
  Dna,
  GitFork,
  BookMarked,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Bot,
} from 'lucide-react';

export const PluginManagerModal: React.FC = () => {
  const { t } = useTranslation();
  const toolbox = useToolboxStore();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'marketplace' | 'installed' | 'import'>('marketplace');
  const [marketplaceFilter, setMarketplaceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [, setPluginVersion] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Listen for open modal event
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-plugin-manager', handleOpen);
    return () => window.removeEventListener('chemdraw-open-plugin-manager', handleOpen);
  }, []);

  // Subscribe to reactive registry updates
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      setPluginVersion((v) => v + 1);
    });
  }, []);

  const handleInstallFromMarketplace = async (item: MarketplacePluginItem) => {
    try {
      await pluginRegistry.installPlugin(item.manifest);
      const slot = item.manifest.slot || item.manifest.slotConfig?.slot || item.slotType;

      if (slot === 'sidebar' && item.manifest.slotConfig?.id) {
        toolbox.setSidebarVisible(true);
        toolbox.setActiveActivityTab(item.manifest.slotConfig.id);
      } else if (slot === 'bottom-panel') {
        const panelTarget = item.id.includes('chemscript') ? 'chemscript' : 'dft';
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: panelTarget }));
      } else if (slot === 'inspector') {
        window.dispatchEvent(new CustomEvent('chemdraw-focus-panel', { detail: 'inspector' }));
      }

      const displayName = t(`plugin_meta.${item.id}.name`, item.name);
      setStatusMessage({
        text: t('plugin.installed_success', 'Plugin [{name}] installed!', { name: displayName }),
        type: 'success',
      });
    } catch (err: unknown) {
      setStatusMessage({
        text: t('plugin.install_failed', 'Failed to install plugin: {err}', { err: String(err) }),
        type: 'error',
      });
    }
  };

  const handleUninstall = (pluginId: string, pluginName: string) => {
    try {
      pluginRegistry.uninstallPlugin(pluginId);
      const displayName = t(`plugin_meta.${pluginId}.name`, pluginName);
      setStatusMessage({
        text: t('plugin.uninstalled_success', 'Plugin [{name}] uninstalled.', { name: displayName }),
        type: 'success',
      });
    } catch (err: unknown) {
      setStatusMessage({
        text: t('plugin.uninstall_failed', 'Failed to uninstall plugin: {err}', { err: String(err) }),
        type: 'error',
      });
    }
  };

  const handleInstallUnpacked = async (unpacked: UnpackedPlugin) => {
    try {
      const manifest = unpacked.manifest;
      await pluginRegistry.installPlugin(manifest);

      const slot = manifest.slot || manifest.slotConfig?.slot || (manifest.toolbar ? 'floating-toolbar' : 'extension');
      const targetTab = manifest.slotConfig?.id;
      if (slot === 'sidebar' && targetTab) {
        toolbox.setSidebarVisible(true);
        toolbox.setActiveActivityTab(targetTab);
      } else if (manifest.toolbar) {
        toolbox.toggleToolbar(manifest.toolbar.id);
      }
      setStatusMessage({
        text: t('plugin.imported_success', 'Plugin package [{name}] imported and installed!', {
          name: manifest.name,
        }),
        type: 'success',
      });
      setActiveTab('installed');
    } catch (err: unknown) {
      setStatusMessage({
        text: t('plugin.install_failed', 'Failed to install plugin: {err}', { err: String(err) }),
        type: 'error',
      });
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const unpacked = await unpackPluginFile(file);
      if (unpacked) await handleInstallUnpacked(unpacked);
    } catch (err: unknown) {
      setStatusMessage({ text: String(err), type: 'error' });
    }
  };

  const handleNativeImport = async () => {
    try {
      const unpacked = await unpackPluginFile();
      if (unpacked) await handleInstallUnpacked(unpacked);
    } catch (err: unknown) {
      setStatusMessage({ text: String(err), type: 'error' });
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    try {
      const unpacked = await unpackPluginFile(file);
      if (unpacked) await handleInstallUnpacked(unpacked);
    } catch (err: unknown) {
      setStatusMessage({ text: String(err), type: 'error' });
    }
  };

  const handleDownloadSampleZip = async () => {
    try {
      const bytes = await generateSamplePeptidePluginZip();
      const blob = new Blob([new Uint8Array(bytes)], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'polymorph_monomers_plugin.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setStatusMessage({
        text: t('plugin.sample_pkg_generated', 'Generated sample plugin zip package!'),
        type: 'success',
      });
    } catch (err: unknown) {
      setStatusMessage({
        text: t('plugin.sample_pkg_failed', 'Failed to generate sample package: {err}', {
          err: String(err),
        }),
        type: 'error',
      });
    }
  };

  const getSlotDisplayName = (slotType?: string) => {
    switch (slotType) {
      case 'sidebar':
        return t('plugin.slot_sidebar', 'Primary SideBar Slot');
      case 'bottom-panel':
        return t('plugin.slot_panel', 'Bottom Panel Slot');
      case 'inspector':
      return t('plugin.slot_inspector', 'Inspector Slot');
      case 'floating-toolbar':
      default:
      return t('plugin.slot_toolbar', 'Floating Toolbar Slot');
    }
  };

  const getSlotBadgeStyle = (slotType?: string) => {
    switch (slotType) {
      case 'sidebar':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'bottom-panel':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'inspector':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'floating-toolbar':
      default:
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  const renderPluginIcon = (item: MarketplacePluginItem) => {
    switch (item.iconName) {
      case 'GitFork':
        return <GitFork className="w-5 h-5 text-indigo-600" />;
      case 'BookMarked':
        return <BookMarked className="w-5 h-5 text-amber-600" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-emerald-600" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-sky-600" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-rose-600" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-sky-600" />;
      case 'Boxes':
        return <Boxes className="w-5 h-5 text-purple-600" />;
      case 'Dna':
        return <Dna className="w-5 h-5 text-teal-600" />;
      default:
        return <Package className="w-5 h-5 text-slate-600" />;
    }
  };

  if (!isOpen) return null;

  const installedUserPlugins = pluginRegistry.getInstalledUserPlugins();
  const installedCount = installedUserPlugins.length;
  const sidebarCount = MARKETPLACE_PLUGINS.filter((item) => item.slotType === 'sidebar').length;
  const bottomPanelCount = MARKETPLACE_PLUGINS.filter((item) => item.slotType === 'bottom-panel').length;
  const inspectorCount = MARKETPLACE_PLUGINS.filter((item) => item.slotType === 'inspector').length;
  const toolbarCount = MARKETPLACE_PLUGINS.filter((item) => item.slotType === 'floating-toolbar').length;

  const filteredMarketplace = MARKETPLACE_PLUGINS.filter((item) => {
    if (marketplaceFilter === 'sidebar' && item.slotType !== 'sidebar') return false;
    if (marketplaceFilter === 'bottom-panel' && item.slotType !== 'bottom-panel') return false;
    if (marketplaceFilter === 'inspector' && item.slotType !== 'inspector') return false;
    if (marketplaceFilter === 'toolbar' && item.slotType !== 'floating-toolbar') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs select-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[780px] max-h-[88vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center shadow-xs">
              <Puzzle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <span>{t('plugin.title', 'Plugin Center & Extensions')}</span>
                <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-2 py-0.5 rounded-full border border-sky-200">
                {t('plugin.slot_arch', 'Modular Slot Architecture')}
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {t('plugin.slot_arch_desc', 'Supports mounting extensions across SideBar, Bottom Panel, Inspector and Toolbars')}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-2.5 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'marketplace'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t('plugin.marketplace', 'Marketplace')}
            </button>
            <button
              onClick={() => setActiveTab('installed')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'installed'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              {t('plugin.installed', 'Installed')} ({installedCount})
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'import'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              {t('plugin.import_zip', 'Import Local (.zip)')}
            </button>
          </div>

          {activeTab !== 'import' && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
              <input
                type="text"
            placeholder={t("plugin.search_placeholder", "Search plugins...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1 text-xs bg-slate-100 rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500 w-44"
              />
            </div>
          )}
        </div>

        {/* Feedback message banner */}
        {statusMessage && (
          <div
            className={`mx-6 mt-3 px-3.5 py-2 rounded-lg text-xs font-medium flex items-center justify-between ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            <span>{statusMessage.text}</span>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-slate-400 hover:text-slate-600 text-sm leading-none ml-2"
            >
              ×
            </button>
          </div>
        )}

        {/* Body content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'marketplace' && (
            <div className="flex flex-col gap-3">
              {/* Slot Category Filter Pills */}
              <div className="flex items-center gap-1.5 pb-1 overflow-x-auto text-xs">
                <span className="text-slate-400 text-[11px] shrink-0 mr-1 flex items-center gap-1">
                  <SlidersHorizontal className="w-3 h-3" />
          <span className="text-slate-400 font-medium shrink-0">{t('plugin.slot_category', 'Category:')}</span>
                </span>
                <button
                  onClick={() => setMarketplaceFilter('all')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    marketplaceFilter === 'all'
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
            {t('plugin.cat_all', 'All')} ({MARKETPLACE_PLUGINS.length})
                </button>
                <button
                  onClick={() => setMarketplaceFilter('sidebar')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    marketplaceFilter === 'sidebar'
                      ? 'bg-purple-600 text-white'
                      : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                  }`}
                >
            📌 {t('plugin.cat_sidebar', 'SideBar')} ({sidebarCount})
                </button>
                <button
                  onClick={() => setMarketplaceFilter('bottom-panel')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    marketplaceFilter === 'bottom-panel'
                      ? 'bg-amber-600 text-white'
                      : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                  }`}
                >
            🖥️ {t('plugin.cat_panel', 'Bottom Panel')} ({bottomPanelCount})
                </button>
                <button
                  onClick={() => setMarketplaceFilter('inspector')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    marketplaceFilter === 'inspector'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
            📊 {t('plugin.cat_inspector', 'Inspector')} ({inspectorCount})
                </button>
                <button
                  onClick={() => setMarketplaceFilter('toolbar')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    marketplaceFilter === 'toolbar'
                      ? 'bg-sky-600 text-white'
                      : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                  }`}
                >
            🛠️ {t('plugin.cat_toolbar', 'Toolbars')} ({toolbarCount})
                </button>
              </div>

              {/* Plugin Cards List */}
              <div className="grid grid-cols-1 gap-2.5">
                {filteredMarketplace.map((item) => {
                  const isInstalled = pluginRegistry.isPluginInstalled(item.id);
                  const toolbarId = item.manifest.toolbar?.id;
                  const isToolbarVisible = toolbarId && toolbox.toolbars[toolbarId] ? toolbox.toolbars[toolbarId].visible : false;

                  return (
                    <div
                      key={item.id}
                      className={`border rounded-xl p-3.5 transition-all bg-white flex items-start justify-between gap-4 ${
                        isInstalled
                          ? 'border-sky-200 bg-sky-50/20 shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      {/* Left: Icon & Info */}
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                          {renderPluginIcon(item)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-xs text-slate-800">
                              {t(`plugin_meta.${item.id}.name`, item.name)}
                            </h4>
                            <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-1.5 py-0.2 rounded border border-slate-200">
                              v{item.version}
                            </span>
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-medium border ${getSlotBadgeStyle(
                                item.slotType
                              )}`}
                            >
                              {getSlotDisplayName(item.slotType)}
                            </span>
                            <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed line-clamp-2">
                            {t(`plugin_meta.${item.id}.desc`, item.description)}
                          </p>
                          <div className="text-[10px] text-slate-400 mt-1.5 font-mono flex items-center gap-2">
                            <span>📦 {t('plugin.official_pkg', 'Official Package:')} plugins/{item.zipFileName}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex items-center gap-2 shrink-0 self-center">
                        {isInstalled ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200 flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              {t('plugin.installed', 'Installed')}
                            </span>

                            {/* Toolbar toggle action */}
                            {toolbarId && (
                              <button
                                onClick={() => {
                                  toolbox.toggleToolbar(toolbarId);
                                  syncMenuChecked(`toggle_toolbar_${toolbarId}`, !isToolbarVisible);
                                }}
                                className={`px-2 py-1 text-xs font-semibold rounded-md border transition-all flex items-center gap-1 ${
                                  isToolbarVisible
                                    ? 'bg-sky-50 text-sky-700 border-sky-300'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                        title={isToolbarVisible ? t('plugin.hide_toolbar', 'Hide toolbar') : t('plugin.show_toolbar', 'Show toolbar')}
                              >
                                {isToolbarVisible ? (
                                  <>
                                    <EyeOff className="w-3 h-3" />
                            <span>{t('action.hide', 'Hide')}</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-3 h-3" />
                            <span>{t('action.show', 'Show')}</span>
                                  </>
                                )}
                              </button>
                            )}

                            {/* Sidebar view open action */}
                            {item.slotType === 'sidebar' && item.manifest.slotConfig?.id && (
                              <button
                                onClick={() => {
                                  toolbox.setSidebarVisible(true);
                                  toolbox.setActiveActivityTab(item.manifest.slotConfig!.id);
                                  setIsOpen(false);
                                }}
                                className="px-2 py-1 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              >
                                {t('plugin.view_sidebar', 'View SideBar')}
                              </button>
                            )}

                            {/* Uninstall button */}
                            <button
                              onClick={() => handleUninstall(item.id, item.name)}
                              className="px-2 py-1 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-md transition-colors flex items-center gap-1"
                        title={t('plugin.uninstall_this', 'Uninstall this plugin')}
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>{t('plugin.uninstall', 'Uninstall')}</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleInstallFromMarketplace(item)}
                            className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95"
                          >
                            <Download className="w-3.5 h-3.5" />
                          {t('plugin.install_btn', 'Install')}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'installed' && (
            <div className="flex flex-col gap-2.5">
              {installedUserPlugins.length === 0 ? (
                <div className="py-14 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                    <Package className="w-6 h-6" />
                  </div>
                  <h4 className="text-xs font-semibold text-slate-700">{t('plugin.no_installed', 'No external plugins installed')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-md">{t('plugin.minimal_desc', 'All slot extensions are optional modules. You can install them anytime from the Marketplace.')}</p>
                  <button
                    onClick={() => setActiveTab('marketplace')}
                    className="mt-4 px-3.5 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {t('plugin.browse_market', 'Browse Marketplace')}
                  </button>
                </div>
              ) : (
                installedUserPlugins
                  .filter((p) => {
                    if (!searchQuery.trim()) return true;
                    const q = searchQuery.toLowerCase();
                    return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
                  })
                  .map((plugin) => {
                    const slot = plugin.slot || plugin.slotConfig?.slot || (plugin.toolbar ? 'floating-toolbar' : 'sidebar');
                    const toolbarId = plugin.toolbar?.id;
                    const hasToolbar = toolbarId && toolbox.toolbars[toolbarId];
                    const isToolbarVisible = hasToolbar ? toolbox.toolbars[toolbarId].visible : false;

                    return (
                      <div
                        key={plugin.id}
                        className="border border-slate-200/90 rounded-xl p-3.5 hover:shadow-xs transition-shadow bg-white flex items-start justify-between gap-3"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-xs text-slate-800">
                              {t(`plugin_meta.${plugin.id}.name`, plugin.name)}
                            </h4>
                            <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-1.5 py-0.2 rounded border border-slate-200">
                              v{plugin.version}
                            </span>
                            <span className={`text-[9px] px-1.5 py-0.2 rounded font-medium border ${getSlotBadgeStyle(slot)}`}>
                              {getSlotDisplayName(slot)}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                            {t(`plugin_meta.${plugin.id}.desc`, plugin.description || '')}
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          {slot === 'sidebar' && plugin.slotConfig?.id && (
                            <button
                              onClick={() => {
                                toolbox.setSidebarVisible(true);
                                toolbox.setActiveActivityTab(plugin.slotConfig!.id);
                                setIsOpen(false);
                              }}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg border bg-sky-50 text-sky-700 border-sky-300 hover:bg-sky-100 transition-all"
                            >
                              {t('plugin.open_sidebar', 'Open SideBar')}
                            </button>
                          )}
                          {plugin.id === 'chemdraw.plugin.ai_copilot' && (
                            <button
                              onClick={() => {
                                window.dispatchEvent(new CustomEvent('chemdraw-open-ai-copilot-settings'));
                              }}
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 transition-all flex items-center gap-1"
                        title={t("plugin.ai_settings", "Open AI Model & API Key Settings")}
                            >
                              <SlidersHorizontal className="w-3 h-3 text-slate-500" />
                          <span>{t('plugin.model_settings', 'Model Settings')}</span>
                            </button>
                          )}
                          {hasToolbar && (
                            <button
                              onClick={() => {
                                toolbox.toggleToolbar(toolbarId);
                                syncMenuChecked(`toggle_toolbar_${toolbarId}`, !isToolbarVisible);
                              }}
                              className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all ${
                                isToolbarVisible
                                  ? 'bg-sky-50 text-sky-700 border-sky-300'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                          {isToolbarVisible ? t('plugin.toolbar_active', 'Active on Canvas') : t('plugin.open_toolbar', 'Open Toolbar')}
                            </button>
                          )}

                          <button
                            onClick={() => handleUninstall(plugin.id, plugin.name)}
                            className="px-2.5 py-1 text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>{t('plugin.uninstall', 'Uninstall')}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          )}

          {activeTab === 'import' && (
            <div className="flex flex-col gap-4">
              {/* Drag and Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingOver(true);
                }}
                onDragLeave={() => setIsDraggingOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
                  isDraggingOver
                    ? 'border-sky-500 bg-sky-50/70'
                    : 'border-slate-300 hover:border-sky-400 bg-slate-50/50'
                }`}
                onClick={() => {
                  if (isTauri) {
                    handleNativeImport();
                  } else {
                    fileInputRef.current?.click();
                  }
                }}
              >
                <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mb-3">
                  <Package className="w-6 h-6" />
                </div>
                <div className="text-xs font-semibold text-slate-700">{t('plugin.dropzone_text', 'Click to choose or drag .zip / .cdxpkg plugin package here')}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{t('plugin.dropzone_sub', 'Package must include plugin.json manifest declaring supported slots')}</div>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".zip,.cdxpkg"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              {/* Sample Package Generator */}
              <div className="bg-sky-50/60 border border-sky-200/80 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-xs text-sky-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    <span>{t('plugin.sample_peptide_title', 'Polypeptide & Monomer Sample Package')}</span>
                  </h4>
                  <p className="text-[11px] text-sky-700/80 mt-0.5 leading-relaxed">
                    {t('plugin.sample_peptide_desc', 'Includes 20 natural amino acids, D-enantiomers and non-natural monomers')}
                  </p>
                </div>
                <button
                  onClick={handleDownloadSampleZip}
                  className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                      {t('plugin.download_zip_btn', 'Generate & Download .zip Package')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-400">
            <span>{t('plugin.slots_footer', 'Modular Slots: SideBar • Bottom Panel • Inspector • Floating Toolbars')}</span>
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            {t('action.done', 'Done')}
          </button>
        </div>
      </div>
    </div>
  );
};