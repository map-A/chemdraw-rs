import React, { useState, useRef, useEffect } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  PanelLeft,
  PanelRight,
  PanelBottom,
  LayoutGrid,
  Check,
  RotateCcw,
  Sparkles,
  Paintbrush,
  Activity,
  Maximize2,
  ArrowUp,
  ArrowDown,
  Puzzle,
  Columns2,
  Rows2,
  Square,
  Grid2x2,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useToolboxStore, type LayoutPreset } from '../../store/toolboxStore';
import { useWorkbenchLayout, workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { useTranslation } from '../../i18n';
import { Globe } from 'lucide-react';

export const TitleBar: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const layout = useWorkbenchLayout();
  const { locale, setLocale, t } = useTranslation();

  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const layoutMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (layoutMenuRef.current && !layoutMenuRef.current.contains(e.target as Node)) {
        setLayoutMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLayoutMenuOpen(false);
    };

    if (layoutMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [layoutMenuOpen]);

  const isLeft = toolbox.activityBarLocation === 'left';

  const presets = [
    {
      id: 'default' as LayoutPreset,
        name: t('layout.preset_default', 'Default Workbench'),
        desc: t('layout.preset_default_desc', 'Primary SideBar open with standard toolbars'),
      icon: Sparkles,
    },
    {
      id: 'drawing' as LayoutPreset,
        name: t('layout.preset_drawing', 'Drawing Priority'),
        desc: t('layout.preset_drawing_desc', 'Collapsed SideBar for maximal drawing canvas'),
      icon: Paintbrush,
    },
    {
      id: 'analysis' as LayoutPreset,
        name: t('layout.preset_analysis', 'Analysis & Spectroscopy'),
        desc: t('layout.preset_analysis_desc', 'Expand bottom spectrum and secondary inspector'),
      icon: Activity,
    },
    {
      id: 'zen' as LayoutPreset,
        name: t('layout.preset_zen', 'Zen Focus Mode'),
        desc: t('layout.preset_zen_desc', 'Hide all sidebars and toolbars for full canvas'),
      icon: Maximize2,
    },
  ];

  const handleStartDragging = (e: React.MouseEvent) => {
    // Only drag on primary left click
    if (e.button !== 0) return;

    // Do not initiate window drag if user clicked on interactive elements
    const target = e.target as HTMLElement | null;
    if (target && target.closest('button, input, select, textarea, [data-no-drag], [role="button"]')) {
      return;
    }

    try {
      if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
        getCurrentWindow().startDragging();
      }
    } catch (err) {
      console.error('Failed to start window dragging:', err);
    }
  };

  return (
    <header
      aria-label="Window TitleBar"
      className="h-10 bg-slate-100 border-b border-slate-200 flex items-center justify-between px-3 select-none text-xs text-slate-700 shadow-xs shrink-0 z-30"
      data-tauri-drag-region
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
      onMouseDown={handleStartDragging}
    >
      {/* Left side: Window Traffic Lights spacing + Golden Logo */}
      <div className="flex items-center gap-2" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        {/* macOS native traffic lights reserve area */}
        <div className="w-[72px] h-full shrink-0" />

        <div className="flex items-center p-0.5 rounded hover:bg-slate-200/50 transition-colors" title="ChemDraw-RS">
          <img src="/golden-logo.svg" alt="ChemDraw-RS" className="w-4 h-4 object-contain shrink-0" />
        </div>
      </div>

      {/* Middle: History Navigation (Back / Forward) + VS Code Command Center */}
      <div
        className="flex items-center gap-1.5 flex-1 max-w-xl mx-4 justify-center h-full"
        data-tauri-drag-region
      >
        {/* Navigation Arrows: Back & Forward for Document History */}
        <div className="flex items-center gap-0.5 shrink-0" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          <button
            onClick={() => store.navigateDocBack()}
            disabled={!store.canNavigateDocBack()}
            className={`p-1 rounded transition-colors ${
              store.canNavigateDocBack()
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 active:bg-slate-300/70 cursor-pointer'
                : 'text-slate-300 cursor-not-allowed opacity-40'
            }`}
          title={t('titlebar.back', 'Navigate Back (⌃-)')}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => store.navigateDocForward()}
            disabled={!store.canNavigateDocForward()}
            className={`p-1 rounded transition-colors ${
              store.canNavigateDocForward()
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 active:bg-slate-300/70 cursor-pointer'
                : 'text-slate-300 cursor-not-allowed opacity-40'
            }`}
          title={t('titlebar.forward', 'Navigate Forward (⌃⇧-)')}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* VS Code Command Center Search Widget */}
        <div
          onClick={() => {
            toolbox.setActiveActivityTab('search');
          }}
          style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
          className="flex-1 max-w-md h-7 px-2.5 bg-slate-200/60 hover:bg-slate-200/90 border border-slate-300/70 hover:border-slate-400/80 rounded-md flex items-center justify-between gap-2 text-xs text-slate-600 cursor-pointer transition-all shadow-2xs group"
          title={t('titlebar.search_title', 'Search documents, structures or commands (⌘P)')}
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1 truncate">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 shrink-0 transition-colors" />
            {store.currentFileName ? (
              <div className="flex items-center gap-1 min-w-0 truncate">
                <span className="font-medium text-slate-800 truncate">{store.currentFileName}</span>
                {store.activeDoc?.isDirty && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title={t('titlebar.unsaved', 'Unsaved Changes')} />
                )}
                <span className="text-slate-400 font-normal truncate hidden sm:inline ml-1">- {t('titlebar.search_hint', 'Search or type command')}</span>
              </div>
            ) : (
              <span className="text-slate-400 truncate">{t('titlebar.search_placeholder', 'Search documents, structures or commands...')}</span>
            )}
          </div>
          <kbd className="text-[10px] font-mono text-slate-400 group-hover:text-slate-600 bg-slate-100 px-1 py-0.2 rounded border border-slate-300/50 shrink-0 transition-colors">
            ⌘P
          </kbd>
        </div>
      </div>

      {/* Right side: VS Code Style Layout Controls */}
      <div
        className="flex items-center gap-2"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >

        {/* VS Code Top-Right Layout Control Buttons */}
        <div className="flex items-center gap-0.5">
          {/* Quick Language Toggle Button (🇨🇳 / 🇺🇸) */}
          <button
            onClick={() => setLocale(locale === 'zh-CN' ? 'en-US' : 'zh-CN')}
            className="px-2 py-0.5 rounded text-[11px] font-medium text-slate-500 hover:text-sky-700 hover:bg-slate-200/60 transition-colors flex items-center gap-1 cursor-pointer border border-transparent hover:border-slate-300/60"
          title={locale === 'zh-CN' ? 'Switch to English (US)' : 'Switch to Simplified Chinese'}
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold">{locale === 'zh-CN' ? 'ZH' : 'EN'}</span>
          </button>

          {/* 1. Toggle Primary Side Bar (⌘B) */}
          <button
            onClick={() => workbenchLayoutStore.togglePrimarySidebar()}
            className={`p-1.5 rounded transition-colors ${
              layout.primarySidebarVisible
                ? 'text-sky-600 bg-white shadow-2xs'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
            }`}
            title={t('menu.view.primary_sidebar', 'Toggle Primary Side Bar (⌘B)')}
          >
            {isLeft ? <PanelLeft className="w-4 h-4" /> : <PanelRight className="w-4 h-4" />}
          </button>

          {/* 2. Toggle Bottom Panel (⌘J) */}
          <button
            onClick={() => workbenchLayoutStore.toggleBottomPanel()}
            className={`p-1.5 rounded transition-colors ${
              layout.bottomPanelVisible
                ? 'text-sky-600 bg-white shadow-2xs'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
            }`}
            title={t('menu.view.bottom_panel', 'Toggle Bottom Panel (⌘J)')}
          >
            <PanelBottom className="w-4 h-4" />
          </button>

          {/* 3. Toggle Secondary Side Bar (⌥⌘B) */}
          <button
            onClick={() => workbenchLayoutStore.toggleSecondarySidebar()}
            className={`p-1.5 rounded transition-colors ${
              layout.secondarySidebarVisible
                ? 'text-sky-600 bg-white shadow-2xs'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
            }`}
            title={t('menu.view.secondary_sidebar', 'Toggle Secondary Side Bar (⌥⌘B)')}
          >
            {isLeft ? <PanelRight className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
          </button>

          {/* 4. Plugin Manager Modal Trigger (⇧⌘X) */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'))}
            className="p-1.5 rounded text-slate-400 hover:text-sky-600 hover:bg-slate-200/60 transition-colors"
          title={t('settings.plugins', 'Plugin Manager (⇧⌘X)')}
          >
            <Puzzle className="w-4 h-4" />
          </button>

          {/* 4. Customize Layout / Presets Dropdown */}
          <div className="relative" ref={layoutMenuRef}>
            <button
              onClick={() => setLayoutMenuOpen(!layoutMenuOpen)}
              className={`p-1.5 rounded transition-colors ${
                layoutMenuOpen
                  ? 'text-sky-600 bg-white shadow-2xs'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
              }`}
          title={t('titlebar.customize_layout', 'Customize Layout')}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            {/* Presets Dropdown Menu */}
            {layoutMenuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 z-50 text-xs text-slate-700 animate-in fade-in zoom-in-95 duration-100">
                {/* Editor Split & Grid Layout Quick Bar */}
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {t('layout.editor_layout_section', 'Editor Split & Grid')}
                </div>
                <div className="px-2.5 pb-1.5 space-y-1">
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.splitEditor('right');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 px-2 rounded border border-slate-200 hover:bg-sky-50 hover:border-sky-300 flex items-center justify-center gap-1 text-[11px] font-medium cursor-pointer"
                    >
                      <Columns2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('layout.split_right_short', 'Split Right')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.splitEditor('down');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 px-2 rounded border border-slate-200 hover:bg-sky-50 hover:border-sky-300 flex items-center justify-center gap-1 text-[11px] font-medium cursor-pointer"
                    >
                      <Rows2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>{t('layout.split_down_short', 'Split Down')}</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-1 text-[10px]">
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.applyEditorGridLayout('single');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 rounded border border-slate-200 hover:bg-slate-100 flex flex-col items-center gap-0.5 cursor-pointer"
                      title={t('menu.view.layout_single', 'Single Column Layout')}
                    >
                      <Square className="w-3 h-3 text-slate-500" />
                      <span>1×1</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.applyEditorGridLayout('two_columns');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 rounded border border-slate-200 hover:bg-slate-100 flex flex-col items-center gap-0.5 cursor-pointer"
                      title={t('menu.view.layout_two_columns', 'Two Columns')}
                    >
                      <Columns2 className="w-3 h-3 text-slate-500" />
                      <span>1×2</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.applyEditorGridLayout('two_rows');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 rounded border border-slate-200 hover:bg-slate-100 flex flex-col items-center gap-0.5 cursor-pointer"
                      title={t('menu.view.layout_two_rows', 'Two Rows')}
                    >
                      <Rows2 className="w-3 h-3 text-slate-500" />
                      <span>2×1</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        workbenchLayoutStore.applyEditorGridLayout('grid_2x2');
                        setLayoutMenuOpen(false);
                      }}
                      className="py-1 rounded border border-slate-200 hover:bg-slate-100 flex flex-col items-center gap-0.5 cursor-pointer"
                      title={t('menu.view.layout_grid_2x2', 'Grid (2×2)')}
                    >
                      <Grid2x2 className="w-3 h-3 text-slate-500" />
                      <span>2×2</span>
                    </button>
                  </div>
                </div>

                <div className="my-1 border-t border-slate-100" />

                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {t('titlebar.layout_presets', 'Layout Presets')}
                </div>

                {presets.map((preset) => {
                  const isCurrent = toolbox.layoutPreset === preset.id;
                  const Icon = preset.icon;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        workbenchLayoutStore.applyLayoutPreset(preset.id);
                        setLayoutMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <div>
                          <div className="font-medium text-slate-800">{preset.name}</div>
                          <div className="text-[10px] text-slate-400 leading-tight">
                            {preset.desc}
                          </div>
                        </div>
                      </div>
                      {isCurrent && <Check className="w-3.5 h-3.5 text-sky-600 font-bold shrink-0" />}
                    </button>
                  );
                })}

                <div className="my-1.5 border-t border-slate-100" />

                {/* Activity Bar Position Toggle (左、上、下、右) */}
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {t('titlebar.activity_bar_pos', 'Activity Bar Position')}
                </div>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('left');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
                  {t('titlebar.dock_left', 'Dock Left')}
                  </span>
                  {toolbox.activityBarPosition === 'left' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('top');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
                  {t('titlebar.dock_top', 'Dock Top')}
                  </span>
                  {toolbox.activityBarPosition === 'top' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('bottom');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
                  {t('titlebar.dock_bottom', 'Dock Bottom')}
                  </span>
                  {toolbox.activityBarPosition === 'bottom' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('right');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <PanelRight className="w-3.5 h-3.5 text-slate-500" />
                  {t('titlebar.dock_right', 'Dock Right')}
                  </span>
                  {toolbox.activityBarPosition === 'right' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>

                <div className="my-1.5 border-t border-slate-100" />

                {/* Toolbars & Floating Windows */}
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {t('titlebar.toolbars_windows', 'Toolbars & Windows')}
                </div>
                <div className="max-h-44 overflow-y-auto px-1 mb-1">
                  {Object.values(toolbox.toolbars).map((tb) => (
                    <button
                      key={tb.id}
                      onClick={() => toolbox.toggleToolbar(tb.id)}
                      className="w-full flex items-center justify-between px-2 py-1 rounded hover:bg-slate-100 text-left text-[11px] transition-colors"
                    >
                      <span className="truncate text-slate-700">{tb.title}</span>
                      {tb.visible && <Check className="w-3.5 h-3.5 text-sky-600 font-bold shrink-0 ml-1" />}
                    </button>
                  ))}
                </div>

                <div className="my-1.5 border-t border-slate-100" />

                {/* Reset Layout */}
                <button
                  onClick={() => {
                    workbenchLayoutStore.resetLayout();
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              {t('titlebar.reset_layout', 'Reset to Default Layout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};