import React, { useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import {
  X,
  Settings,
  Sliders,
  Cpu,
  FlaskConical,
  Type,
  Keyboard,
  Check,
  RotateCcw,
  Search,
  Globe,
} from 'lucide-react';

type SettingsTab = 'general' | 'rendering' | 'chemistry' | 'typography' | 'shortcuts';
type StartupMode = 'blank' | 'benzene' | 'last';
type GridStyle = 'dots' | 'grid' | 'none';
type CanvasBg = 'white' | 'warm' | 'slate';
type ImplicitHydrogenMode = 'hetero' | 'all' | 'off';

export const SettingsModal: React.FC = () => {
  const store = useDocumentStore();
  const { locale, setLocale, availableLocales, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [searchQuery, setSearchQuery] = useState('');

  // Preference states (with sensible defaults)
  const [theme, setTheme] = useState<'light' | 'cad-slate' | 'system'>('cad-slate');
  const [autoSaveInterval, setAutoSaveInterval] = useState('60');
  const [startupMode, setStartupMode] = useState<StartupMode>('benzene');

  // Rendering
  const [wgpuAcceleration, setWgpuAcceleration] = useState(true);
  const [msaaQuality, setMsaaQuality] = useState('4x');
  const [gridStyle, setGridStyle] = useState<GridStyle>('dots');
  const [snapAngle, setSnapAngle] = useState('15');
  const [canvasBg, setCanvasBg] = useState<CanvasBg>('white');

  // Chemistry Defaults
  const [standardBondLength, setStandardBondLength] = useState('38.4');
  const [bondSpacingRatio, setBondSpacingRatio] = useState('18');
  const [valenceChecking, setValenceChecking] = useState(true);
  const [implicitHydrogens, setImplicitHydrogens] = useState<ImplicitHydrogenMode>('hetero');

  // Typography
  const [defaultFontFamily, setDefaultFontFamily] = useState(store.currentFont.family);
  const [defaultFontSize, setDefaultFontSize] = useState(String(store.currentFont.size));
  const [autoFormulaFormat, setAutoFormulaFormat] = useState(true);
  const [journalPreset, setJournalPreset] = useState<'acs' | 'rsc' | 'wiley' | 'nature'>('acs');

  if (!store.isSettingsOpen) return null;

  const handleApplyJournal = (preset: 'acs' | 'rsc' | 'wiley' | 'nature') => {
    setJournalPreset(preset);
    if (preset === 'acs') {
      setDefaultFontFamily('Arial');
      setDefaultFontSize('10');
      setStandardBondLength('36');
      store.setCurrentFont({ family: 'Arial', size: 10 });
    } else if (preset === 'rsc') {
      setDefaultFontFamily('Times New Roman');
      setDefaultFontSize('9');
      setStandardBondLength('38');
      store.setCurrentFont({ family: 'Times New Roman', size: 9 });
    } else if (preset === 'wiley') {
      setDefaultFontFamily('Helvetica');
      setDefaultFontSize('10');
      setStandardBondLength('35');
      store.setCurrentFont({ family: 'Helvetica', size: 10 });
    } else if (preset === 'nature') {
      setDefaultFontFamily('Arial');
      setDefaultFontSize('8');
      setStandardBondLength('32');
      store.setCurrentFont({ family: 'Arial', size: 8 });
    }
  };

  const handleResetDefaults = () => {
    setTheme('cad-slate');
    setAutoSaveInterval('60');
    setStartupMode('benzene');
    setWgpuAcceleration(true);
    setMsaaQuality('4x');
    setGridStyle('dots');
    setSnapAngle('15');
    setCanvasBg('white');
    setStandardBondLength('38.4');
    setBondSpacingRatio('18');
    setValenceChecking(true);
    setImplicitHydrogens('hetero');
    setDefaultFontFamily('Arial');
    setDefaultFontSize('14');
    setAutoFormulaFormat(true);
    setJournalPreset('acs');
    store.setCurrentFont({ family: 'Arial', size: 14 });
  };

  const SHORTCUTS = [
    { key: '⌘ + ,', desc: t('settings.hk_preferences', 'Open Preferences / Settings'), cat: t('settings.hk_cat_general', 'General') },
    { key: '⌘ + Z', desc: t('settings.hk_undo', 'Undo last drawing action'), cat: t('settings.hk_cat_general', 'General') },
    { key: '⇧ + ⌘ + Z', desc: t('settings.hk_redo', 'Redo last action'), cat: t('settings.hk_cat_general', 'General') },
    { key: '⌘ + K', desc: t('settings.hk_cleanup', 'Clean Up Structure (Force-directed 2D)'), cat: t('settings.hk_cat_chem', 'CAD Chemistry') },
    { key: '⌘ + A', desc: t('settings.hk_select_all', 'Select All atoms and bonds on canvas'), cat: t('settings.hk_cat_selection', 'Selection') },
    { key: '⌘ + C / ⌘ + V', desc: t('settings.hk_copy_paste', 'Copy / Paste selection as CDXML vector'), cat: t('settings.hk_cat_clipboard', 'Clipboard') },
    { key: '⌘ + X', desc: t('settings.hk_cut', 'Cut selection'), cat: t('settings.hk_cat_clipboard', 'Clipboard') },
    { key: 'Delete / Backspace', desc: t('settings.hk_delete', 'Delete selected atoms or bonds'), cat: t('settings.hk_cat_chem', 'CAD Chemistry') },
    { key: 'Middle Click / Alt + Drag', desc: t('settings.hk_pan', 'Pan Infinite Canvas'), cat: t('settings.hk_cat_canvas', 'Canvas') },
    { key: 'Scroll Wheel / Pinch', desc: t('settings.hk_zoom', 'Smooth Continuous Zoom Canvas'), cat: t('settings.hk_cat_canvas', 'Canvas') },
    { key: '1 / 2 / 3', desc: t('settings.hk_bonds', 'Switch Single / Double / Triple bond tool'), cat: t('settings.hk_cat_tools', 'Tools') },
    { key: 'W / H', desc: t('settings.hk_stereo_bonds', 'Switch Wedge / Hash bond tool'), cat: t('settings.hk_cat_tools', 'Tools') },
    { key: 'T', desc: t('settings.hk_text', 'Text / Atom Label tool'), cat: t('settings.hk_cat_tools', 'Tools') },
    { key: 'E', desc: t('settings.hk_eraser', 'Eraser tool'), cat: t('settings.hk_cat_tools', 'Tools') },
    { key: 'B / C / P', desc: t('settings.hk_rings', 'Stamp Benzene / Cyclohexane / Cyclopentane'), cat: t('settings.hk_cat_templates', 'Templates') },
    { key: 'A', desc: t('settings.hk_arrow', 'Reaction Arrow tool'), cat: t('settings.hk_cat_tools', 'Tools') },
    { key: 'B (Bracket)', desc: t('settings.hk_bracket', 'Bracket tool (Polymer / Complex)'), cat: t('settings.hk_cat_tools', 'Tools') },
  ];

  const filteredShortcuts = SHORTCUTS.filter(
    s =>
      s.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.cat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[780px] max-w-[94vw] h-[580px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2 text-slate-800">
            <div className="p-1.5 rounded-lg bg-sky-50 text-sky-600 border border-sky-200/60">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">{t('settings.title', 'Preferences & System Settings')}</h2>
              <p className="text-[11px] text-slate-500">{t('settings.subtitle', 'ChemDraw-RS CAD workspace, WGPU engine and journal parameters')}</p>
            </div>
          </div>
          <button
            onClick={() => store.setSettingsOpen(false)}
            className="p-1.5 rounded-md hover:bg-slate-200/70 text-slate-400 hover:text-slate-700 transition-colors"
            title={t('action.close', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: Left Categories + Right Settings Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Bar */}
          <div className="w-48 bg-slate-50 border-r border-slate-200/80 flex flex-col p-2 gap-1 shrink-0">
            <button
              onClick={() => setActiveTab('general')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'general'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Sliders className="w-4 h-4 text-slate-500" />
              <span>{t('settings.tab_general', 'General')}</span>
            </button>
            <button
              onClick={() => setActiveTab('rendering')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'rendering'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Cpu className="w-4 h-4 text-slate-500" />
              <span>{t('settings.tab_rendering', 'Rendering')}</span>
            </button>
            <button
              onClick={() => setActiveTab('chemistry')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'chemistry'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="w-4 h-4 text-slate-500" />
              <span>{t('settings.tab_chemistry', 'Chemistry')}</span>
            </button>
            <button
              onClick={() => setActiveTab('typography')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'typography'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Type className="w-4 h-4 text-slate-500" />
              <span>{t('settings.tab_typography', 'Typography')}</span>
            </button>
            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'shortcuts'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Keyboard className="w-4 h-4 text-slate-500" />
              <span>{t('settings.tab_shortcuts', 'Shortcuts')}</span>
            </button>

            <div className="mt-auto pt-2 border-t border-slate-200">
              <button
                onClick={handleResetDefaults}
                className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors"
                title={t('settings.restore_defaults', 'Restore Factory Defaults')}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('settings.restore_defaults', 'Restore Factory Defaults')}</span>
              </button>
            </div>
          </div>

          {/* Right Tab Content Panels */}
          <div className="flex-1 p-5 overflow-y-auto bg-white text-xs text-slate-700 space-y-5">
            {/* 1. General Tab */}
            {activeTab === 'general' && (
              <div className="space-y-4">
                {/* Language Switcher */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-600" />
                    <span>{t('settings.language', 'Display Language')}</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    {t('settings.language_desc', 'Choose display language. Changes take effect in real-time.')}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {availableLocales.map((loc) => (
                      <button
                        key={loc.locale}
                        onClick={() => setLocale(loc.locale)}
                        className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all cursor-pointer ${
                          locale === loc.locale
                            ? 'border-sky-500 bg-sky-50/60 text-sky-900 ring-1 ring-sky-500 font-semibold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{loc.locale === 'zh-CN' ? '🇨🇳' : '🇺🇸'}</span>
                          <span className="text-xs">{loc.name}</span>
                        </div>
                        {locale === loc.locale && <Check className="w-4 h-4 text-sky-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.appearance_title', 'Workspace Theme & Appearance')}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    {t('settings.appearance_desc', 'Customize workbench texture and panel color schemes')}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setTheme('cad-slate')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'cad-slate'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">{t('settings.theme_slate', 'CAD Slate (Recommended)')}</span>
                      <span className="text-[10px] text-slate-500">{t('settings.theme_slate_desc', 'Professional engineering CAD style')}</span>
                    </button>
                    <button
                      onClick={() => setTheme('light')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'light'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">{t('settings.theme_classic', 'Classic Light')}</span>
                      <span className="text-[10px] text-slate-500">{t('settings.theme_classic_desc', 'Classic ChemDraw white canvas')}</span>
                    </button>
                    <button
                      onClick={() => setTheme('system')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'system'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">{t('settings.theme_system', 'Follow System')}</span>
                      <span className="text-[10px] text-slate-500">{t('settings.theme_system_desc', 'Automatically match OS appearance')}</span>
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.startup_title', 'Startup Behavior & Autosave')}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.startup_open', 'Startup Document')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.startup_open_desc', 'Preloaded canvas on cold start')}</div>
                      </div>
                      <select
                        value={startupMode}
                        onChange={e => setStartupMode(e.target.value as StartupMode)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="benzene">{t('settings.startup_benzene', 'Standard Benzene')}</option>
                        <option value="blank">{t('settings.startup_blank', 'Blank Canvas')}</option>
                        <option value="last">{t('settings.startup_restore', 'Restore Last Session')}</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.autosave_interval', 'Autosave Interval')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.autosave_interval_desc', 'Draft auto-backup frequency')}</div>
                      </div>
                      <select
                        value={autoSaveInterval}
                        onChange={e => setAutoSaveInterval(e.target.value)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="30">{t('settings.every_30s', 'Every 30 seconds')}</option>
                        <option value="60">{t('settings.every_1m', 'Every 1 minute (Recommended)')}</option>
                        <option value="300">{t('settings.every_5m', 'Every 5 minutes')}</option>
                        <option value="0">{t('settings.autosave_off', 'Disable Autosave')}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Rendering Tab */}
            {activeTab === 'rendering' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.gpu_title', 'Graphics Acceleration Engine')}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    {t('settings.gpu_desc', 'Rust wgpu / Metal / Vulkan / DirectX 12 hardware pipeline')}
                  </p>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">{t('settings.gpu_enable', 'Enable Native WGPU Acceleration')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.gpu_enable_desc', 'Renders 50,000+ atoms at smooth 60+ FPS')}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={wgpuAcceleration}
                        onChange={e => setWgpuAcceleration(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.msaa', 'Multisample Anti-Aliasing (MSAA)')}</div>
                        <div className="text-[10px] text-slate-500">{t('settings.msaa_desc', 'Eliminate bond edge pixelation')}</div>
                      </div>
                      <select
                        value={msaaQuality}
                        onChange={e => setMsaaQuality(e.target.value)}
                        className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="none">{t('settings.msaa_off', 'Off')}</option>
                        <option value="4x">{t('settings.msaa_4x', '4x MSAA (Standard)')}</option>
                        <option value="8x">{t('settings.msaa_8x', '8x MSAA (Publication High-Res)')}</option>
                      </select>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.grid_title', 'CAD Reference Grid & Snapping')}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.grid_type', 'Reference Grid')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.grid_type_desc', 'Background grid pattern')}</div>
                      </div>
                      <select
                        value={gridStyle}
                        onChange={e => setGridStyle(e.target.value as GridStyle)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="dots">{t('settings.grid_dots', 'Dots Grid')}</option>
                        <option value="grid">{t('settings.grid_lines', 'CAD Grid Lines')}</option>
                        <option value="none">{t('settings.grid_none', 'No Grid')}</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.snap_angle', 'Angle Snapping Step')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.snap_angle_desc', 'Auto-snap angles while drawing bonds')}</div>
                      </div>
                      <select
                        value={snapAngle}
                        onChange={e => setSnapAngle(e.target.value)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="15">{t('settings.snap_15', '15° (30°/60°/120° snapping)')}</option>
                        <option value="30">{t('settings.snap_30', '30° (Classic ChemDraw standard)')}</option>
                        <option value="45">{t('settings.snap_45', '45° (Square symmetry)')}</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.canvas_paper', 'Canvas Paper Texture')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.canvas_paper_desc', 'Default canvas background color')}</div>
                      </div>
                      <select
                        value={canvasBg}
                        onChange={e => setCanvasBg(e.target.value as CanvasBg)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="white">{t('settings.paper_white', 'Pure White (#FFFFFF)')}</option>
                        <option value="warm">{t('settings.paper_warm', 'Warm Eye-Care Paper (#FAFAF9)')}</option>
                        <option value="slate">{t('settings.paper_slate', 'Engineering Slate (#F1F5F9)')}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Chemistry Tab */}
            {activeTab === 'chemistry' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.geom_title', 'Bond Geometry Defaults')}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.bond_length', 'Default Bond Length')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.bond_length_desc', 'Pixel length (38.4 px corresponds to ChemDraw 14.4 pt)')}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          step="0.5"
                          value={standardBondLength}
                          onChange={e => setStandardBondLength(e.target.value)}
                          className="w-20 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500 text-right"
                        />
                        <span className="text-slate-400">px</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.bond_spacing', 'Double/Triple Bond Spacing')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.bond_spacing_desc', 'Parallel lines distance ratio')}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          value={bondSpacingRatio}
                          onChange={e => setBondSpacingRatio(e.target.value)}
                          className="w-20 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500 text-right"
                        />
                        <span className="text-slate-400">%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.chem_title', 'Chemistry Validation & Diagnostics')}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">{t('settings.valence_check', 'Real-Time Valence Checking')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.valence_check_desc', 'Highlights abnormal valence or invalid formal charges')}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={valenceChecking}
                        onChange={e => setValenceChecking(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.implicit_h', 'Implicit Hydrogens Display')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.implicit_h_desc', 'Display logic for heteroatoms and carbons')}</div>
                      </div>
                      <select
                        value={implicitHydrogens}
                        onChange={e => setImplicitHydrogens(e.target.value as ImplicitHydrogenMode)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="hetero">{t('settings.implicit_hetero', 'Heteroatoms only (N, O, S, P)')}</option>
                        <option value="all">{t('settings.implicit_all', 'All atoms including terminal carbons')}</option>
                        <option value="off">{t('settings.implicit_off', 'Hidden')}</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Typography Tab */}
            {activeTab === 'typography' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.journal_title', 'Journal Publishing Specification Presets')}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    {t('settings.journal_desc', 'One-click switch to official publishing specifications')}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleApplyJournal('acs')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'acs'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>ACS Document 1996</span>
                        {journalPreset === 'acs' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {t('settings.preset_jacs', 'JACS/JOC: 10pt Arial, 36px length')}
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('rsc')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'rsc'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>RSC (Royal Society of Chemistry)</span>
                        {journalPreset === 'rsc' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {t('settings.preset_rsc', 'ChemComm: 9pt Times New Roman, 38px length')}
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('wiley')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'wiley'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>Wiley-VCH / Angewandte</span>
                        {journalPreset === 'wiley' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {t('settings.preset_angew', 'Angewandte: 10pt Helvetica, 35px length')}
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('nature')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'nature'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>Nature Chemistry / Science</span>
                        {journalPreset === 'nature' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {t('settings.preset_nature', 'Nature: 8pt Arial, 32px compact length')}
                      </div>
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-bold text-slate-800 tracking-wide mb-1">
                    {t('settings.font_title', 'Font Rendering & Chemical Text Recognition')}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.font_family', 'Default Atom Font Family')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.font_family_desc', 'Font family for atom labels and text')}</div>
                      </div>
                      <select
                        value={defaultFontFamily}
                        onChange={e => {
                          setDefaultFontFamily(e.target.value);
                          store.setCurrentFont({ family: e.target.value });
                        }}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="Arial">{t('settings.font_arial', 'Arial (Standard Sans-Serif)')}</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Times New Roman">{t('settings.font_times', 'Times New Roman (Serif)')}</option>
                        <option value="Inter">{t('settings.font_inter', 'Inter (Modern UI)')}</option>
                        <option value="Courier New">{t('settings.font_courier', 'Courier New (Monospace)')}</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">{t('settings.font_size', 'Default Font Size')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.font_size_desc', 'Atom label base font size (pt)')}</div>
                      </div>
                      <select
                        value={defaultFontSize}
                        onChange={e => {
                          setDefaultFontSize(e.target.value);
                          store.setCurrentFont({ size: Number(e.target.value) });
                        }}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="8">8 pt</option>
                        <option value="9">9 pt</option>
                        <option value="10">10 pt</option>
                        <option value="12">12 pt</option>
                        <option value="14">14 pt</option>
                        <option value="16">16 pt</option>
                        <option value="18">18 pt</option>
                      </select>
                    </div>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">{t('settings.auto_subscript', 'Smart Chemical Subscript Formatting')}</div>
                        <div className="text-[11px] text-slate-500">{t('settings.auto_subscript_desc', 'Converts H2O to H₂O, SO4^2- to SO₄²⁻ automatically')}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoFormulaFormat}
                        onChange={e => setAutoFormulaFormat(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Shortcuts Tab */}
            {activeTab === 'shortcuts' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 tracking-wide">
                      {t('settings.shortcuts_title', 'CAD Shortcuts Overview')}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {t('settings.shortcuts_desc', 'Accelerated keyboard hotkeys for rapid chemical drawing')}
                    </p>
                  </div>
                  {/* Search box */}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                    <input
                      type="text"
                      placeholder={t('settings.search_shortcuts', 'Search shortcuts...')}
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="pl-7 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-sky-500 w-44"
                    />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden max-h-[360px] overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                      <tr>
                        <th className="py-1.5 px-3">{t('settings.col_category', 'Category')}</th>
                        <th className="py-1.5 px-3">{t('settings.col_key', 'Key Combination')}</th>
                        <th className="py-1.5 px-3">{t('settings.col_description', 'Description')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      {filteredShortcuts.map((s, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-1.5 px-3 font-medium text-slate-500">{s.cat}</td>
                          <td className="py-1.5 px-3 font-mono font-semibold text-sky-700">
                            <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px]">
                              {s.key}
                            </span>
                          </td>
                          <td className="py-1.5 px-3 text-slate-700">{s.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-400">
            <span>{t('settings.footer_saved', 'Preferences automatically saved locally')}</span>
          </div>
          <button
            onClick={() => store.setSettingsOpen(false)}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            {t('action.done', 'Done')}
          </button>
        </div>
      </div>
    </div>
  );
};
