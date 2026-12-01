import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docApplyStylePatch } from '@/api';
import {
  Palette,
  X,
  Check,
  Pipette,
  Sparkles,
  Plus,
  Trash2,
  BookmarkPlus,
} from 'lucide-react';
import { ELEMENT_CPK_HEX } from '@/constants/cadConstants';
import { colorByElement } from '@/plugin/structureActions';

type ApplyTargetScope = 'all' | 'atoms' | 'bonds' | 'shapes';

const STANDARD_PALETTE = [
  { key: 'plugin_color.std_black', fallback: 'Standard Black', hex: '#0f172a' },
  { key: 'plugin_color.std_slate', fallback: 'Slate Gray', hex: '#64748b' },
  { key: 'plugin_color.std_red', fallback: 'Oxygen Red', hex: '#dc2626' },
  { key: 'plugin_color.std_blue', fallback: 'Nitrogen Blue', hex: '#2563eb' },
  { key: 'plugin_color.std_green', fallback: 'Halogen Green', hex: '#16a34a' },
  { key: 'plugin_color.std_orange', fallback: 'Phosphorus Orange', hex: '#ea580c' },
  { key: 'plugin_color.std_amber', fallback: 'Sulfur Amber', hex: '#d97706' },
  { key: 'plugin_color.std_maroon', fallback: 'Bromine Maroon', hex: '#991b1b' },
  { key: 'plugin_color.std_purple', fallback: 'Iodine Purple', hex: '#9333ea' },
  { key: 'plugin_color.std_gold', fallback: 'Boron Gold', hex: '#f59e0b' },
  { key: 'plugin_color.std_sky', fallback: 'Cyan Sky', hex: '#0284c7' },
  { key: 'plugin_color.std_teal', fallback: 'Teal', hex: '#0d9488' },
  { key: 'plugin_color.std_violet', fallback: 'Violet', hex: '#7c3aed' },
  { key: 'plugin_color.std_rose', fallback: 'Rose', hex: '#e11d48' },
  { key: 'plugin_color.std_indigo', fallback: 'Indigo', hex: '#4f46e5' },
  { key: 'plugin_color.std_iron', fallback: 'Iron Gold', hex: '#b45309' },
];

const JOURNAL_PALETTES = [
  { key: 'plugin_color.j_acs', fallback: 'ACS Classic Navy', hex: '#1e3a8a' },
  { key: 'plugin_color.j_nature', fallback: 'Nature Crimson', hex: '#991b1b' },
  { key: 'plugin_color.j_wiley', fallback: 'Wiley Royal Blue', hex: '#1d4ed8' },
  { key: 'plugin_color.j_rsc', fallback: 'RSC Forest Green', hex: '#166534' },
  { key: 'plugin_color.j_science', fallback: 'Science Coral', hex: '#ea580c' },
  { key: 'plugin_color.j_cell', fallback: 'Cell Deep Teal', hex: '#115e59' },
  { key: 'plugin_color.j_angew', fallback: 'Angewandte Purple', hex: '#6b21a8' },
  { key: 'plugin_color.j_mono', fallback: 'Monochrome Dark', hex: '#18181b' },
];

const SOFT_HIGHLIGHT_PALETTE = [
  { key: 'plugin_color.hl_yellow', fallback: 'Soft Yellow', hex: '#fef08a' },
  { key: 'plugin_color.hl_rose', fallback: 'Soft Rose', hex: '#fecaca' },
  { key: 'plugin_color.hl_green', fallback: 'Soft Green', hex: '#bbf7d0' },
  { key: 'plugin_color.hl_sky', fallback: 'Soft Sky', hex: '#bfdbfe' },
  { key: 'plugin_color.hl_purple', fallback: 'Soft Purple', hex: '#e9d5ff' },
  { key: 'plugin_color.hl_orange', fallback: 'Soft Orange', hex: '#fed7aa' },
  { key: 'plugin_color.hl_cyan', fallback: 'Soft Cyan', hex: '#cffafe' },
  { key: 'plugin_color.hl_amber', fallback: 'Soft Amber', hex: '#fef3c7' },
];

const CPK_ELEMENT_LIST = [
  { symbol: 'H', hex: ELEMENT_CPK_HEX['H'] || '#71717a' },
  { symbol: 'C', hex: ELEMENT_CPK_HEX['C'] || '#0f172a' },
  { symbol: 'N', hex: ELEMENT_CPK_HEX['N'] || '#2563eb' },
  { symbol: 'O', hex: ELEMENT_CPK_HEX['O'] || '#dc2626' },
  { symbol: 'F', hex: ELEMENT_CPK_HEX['F'] || '#16a34a' },
  { symbol: 'Cl', hex: ELEMENT_CPK_HEX['Cl'] || '#16a34a' },
  { symbol: 'Br', hex: ELEMENT_CPK_HEX['Br'] || '#991b1b' },
  { symbol: 'I', hex: ELEMENT_CPK_HEX['I'] || '#7c3aed' },
  { symbol: 'P', hex: ELEMENT_CPK_HEX['P'] || '#ea580c' },
  { symbol: 'S', hex: ELEMENT_CPK_HEX['S'] || '#ca8a04' },
  { symbol: 'B', hex: ELEMENT_CPK_HEX['B'] || '#f59e0b' },
  { symbol: 'Si', hex: ELEMENT_CPK_HEX['Si'] || '#d97706' },
  { symbol: 'Fe', hex: ELEMENT_CPK_HEX['Fe'] || '#ea580c' },
  { symbol: 'Cu', hex: ELEMENT_CPK_HEX['Cu'] || '#c2410c' },
  { symbol: 'Zn', hex: ELEMENT_CPK_HEX['Zn'] || '#64748b' },
  { symbol: 'Na', hex: ELEMENT_CPK_HEX['Na'] || '#9333ea' },
];

const CUSTOM_COLORS_STORAGE_KEY = 'chemdraw_custom_color_swatches';
const DEFAULT_CUSTOM_SWATCHES = ['#38bdf8', '#fb7185', '#a3e635', '#c084fc', '#f43f5e', '#14b8a6'];

export const ColorManagerModal: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [selectedColor, setSelectedColor] = useState(store.currentColor);
  const [customHex, setCustomHex] = useState(store.currentColor);
  const [activeTab, setActiveTab] = useState<'standard' | 'cpk' | 'journal' | 'highlights' | 'custom'>('standard');
  const [applyTarget, setApplyTarget] = useState<ApplyTargetScope>('all');

  const [customSwatches, setCustomSwatches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_COLORS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : DEFAULT_CUSTOM_SWATCHES;
    } catch {
      return DEFAULT_CUSTOM_SWATCHES;
    }
  });

  const saveCustomSwatches = (newSwatches: string[]) => {
    setCustomSwatches(newSwatches);
    try {
      localStorage.setItem(CUSTOM_COLORS_STORAGE_KEY, JSON.stringify(newSwatches));
    } catch (e) {
      console.error('Failed to save custom colors', e);
    }
  };

  useEffect(() => {
    const handleOpen = () => {
      setSelectedColor(store.currentColor);
      setCustomHex(store.currentColor);
      store.setColorManagerOpen(true);
    };
    window.addEventListener('chemdraw-open-color-manager', handleOpen);
    return () => window.removeEventListener('chemdraw-open-color-manager', handleOpen);
  }, [store]);

  if (!store.isColorManagerOpen) return null;

  const doc = store.activeDoc;
  const selAtomIds = doc?.selectedAtomIds || new Set<number>();
  const selBondIds = doc?.selectedBondIds || new Set<number>();
  const selShapeIds = doc?.selectedShapeIds || new Set<number>();
  const selTextIds = doc?.selectedTextIds || new Set<number>();

  const hasSelection =
    selAtomIds.size > 0 || selBondIds.size > 0 || selShapeIds.size > 0 || selTextIds.size > 0;

  const handleApplyColor = async (colorToApply: string = selectedColor) => {
    const targetColor = colorToApply.trim();
    if (!targetColor) return;

    store.setCurrentColor(targetColor);

    if (!hasSelection || !doc) {
      notificationService.info(
        t('plugin_color.default_color_set', 'Default drawing color set to {color}', {
          color: targetColor,
        })
      );
    } else {
      const state = await docApplyStylePatch(doc.id, {
        atomIds: applyTarget === 'all' || applyTarget === 'atoms' ? Array.from(selAtomIds) : [],
        bondIds: applyTarget === 'all' || applyTarget === 'bonds' ? Array.from(selBondIds) : [],
        shapeIds: applyTarget === 'all' || applyTarget === 'shapes' ? Array.from(selShapeIds) : [],
        textIds: applyTarget === 'all' ? Array.from(selTextIds) : [],
        color: targetColor,
        fillColor: activeTab === 'highlights' ? targetColor : null,
      });
      if (state) {
        await store.syncBackendState(doc.id, state);
      }
      notificationService.success(
        t('plugin_color.applied_to_selection', 'Applied color {color} to selection', {
          color: targetColor,
        })
      );
    }

    store.setColorManagerOpen(false);
  };

  const handleColorByElementAll = () => {
    void colorByElement();
    store.setColorManagerOpen(false);
  };

  const handleSaveToSwatches = () => {
    if (!customSwatches.map((s) => s.toLowerCase()).includes(selectedColor.toLowerCase())) {
      const next = [selectedColor, ...customSwatches].slice(0, 18);
      saveCustomSwatches(next);
      notificationService.success(
        t('plugin_color.saved_swatch', 'Saved {color} to custom swatches', {
          color: selectedColor,
        })
      );
    }
  };

  const handleDeleteSwatch = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = customSwatches.filter((_, i) => i !== idx);
    saveCustomSwatches(next);
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-sky-100 text-sky-700 rounded-lg">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                {t('plugin_color.title', 'Color Palette Manager')}
              </h2>
              <p className="text-[11px] text-slate-500">
                {t(
                  'plugin_color.subtitle',
                  'Configure CPK element colors, journal palettes, ring fills, and selection colors'
                )}
              </p>
            </div>
          </div>
          <button
            onClick={() => store.setColorManagerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div
              className="w-12 h-12 rounded-lg border-2 border-white shadow-md shrink-0 flex items-center justify-center transition-transform hover:scale-105"
              style={{ backgroundColor: selectedColor }}
            >
              <Pipette className="w-4 h-4 text-white/90 drop-shadow" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase">
                  {t('plugin_color.selected_color', 'Selected Color')}
                </span>
                <button
                  onClick={handleSaveToSwatches}
                  className="flex items-center gap-1 text-[10px] text-sky-600 hover:text-sky-700 font-medium"
                >
                  <BookmarkPlus className="w-3 h-3" />
                  <span>{t('plugin_color.save_swatch_btn', 'Pin Swatch')}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  value={customHex}
                  onChange={(e) => {
                    setCustomHex(e.target.value);
                    if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                      setSelectedColor(e.target.value);
                    }
                  }}
                  placeholder="#000000"
                  className="w-24 px-2 py-1 text-xs font-mono font-semibold bg-white border border-slate-200 rounded focus:outline-none focus:border-sky-500"
                />
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => {
                    setSelectedColor(e.target.value);
                    setCustomHex(e.target.value);
                  }}
                  className="w-8 h-7 p-0.5 border border-slate-200 rounded cursor-pointer bg-white"
                />
                <button
                  onClick={() => {
                    setSelectedColor('#0f172a');
                    setCustomHex('#0f172a');
                  }}
                  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] rounded font-medium transition-colors"
                >
                  {t('plugin_color.reset_black', 'Reset Black')}
                </button>
              </div>
            </div>

            {hasSelection && (
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-medium shrink-0">
                  {t(
                    'plugin_color.selection_summary',
                    '{atoms}A · {bonds}B · {shapes}S',
                    {
                      atoms: selAtomIds.size,
                      bonds: selBondIds.size,
                      shapes: selShapeIds.size,
                    }
                  )}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <label>{t('plugin_color.scope_label', 'Scope:')}</label>
                  <select
                    value={applyTarget}
                    onChange={(e) => setApplyTarget(e.target.value as ApplyTargetScope)}
                    className="bg-white border border-slate-200 rounded px-1 py-0.5 text-[10px]"
                  >
                    <option value="all">{t('plugin_color.scope_all', 'All Selected')}</option>
                    <option value="atoms">{t('plugin_color.scope_atoms', 'Atoms Only')}</option>
                    <option value="bonds">{t('plugin_color.scope_bonds', 'Bonds Only')}</option>
                    <option value="shapes">{t('plugin_color.scope_shapes', 'Shapes Only')}</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 border-b border-slate-200 pb-1 text-xs">
            <button
              onClick={() => setActiveTab('standard')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'standard'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin_color.tab_standard', 'Standard')}
            </button>
            <button
              onClick={() => setActiveTab('cpk')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'cpk'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin_color.tab_cpk', 'CPK Elements')}
            </button>
            <button
              onClick={() => setActiveTab('journal')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'journal'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin_color.tab_journal', 'Journals')}
            </button>
            <button
              onClick={() => setActiveTab('highlights')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'highlights'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin_color.tab_highlights', 'Highlights')}
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                activeTab === 'custom'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t('plugin_color.tab_custom', 'Custom')} ({customSwatches.length})
            </button>
          </div>

          <div className="min-h-[190px]">
            {activeTab === 'standard' && (
              <div className="grid grid-cols-4 gap-2">
                {STANDARD_PALETTE.map((item) => {
                  const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                  return (
                    <button
                      key={`${item.key}-${item.hex}`}
                      onClick={() => {
                        setSelectedColor(item.hex);
                        setCustomHex(item.hex);
                      }}
                      className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                          style={{ backgroundColor: item.hex }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <span className="text-[10px] font-medium text-slate-700 truncate">
                        {t(item.key, item.fallback)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {activeTab === 'cpk' && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] text-slate-500">
                    {t('plugin_color.cpk_desc', 'IUPAC / CPK standard element coloring')}
                  </span>
                  <button
                    onClick={handleColorByElementAll}
                    className="flex items-center gap-1 px-2 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] rounded font-medium shadow-xs transition-colors"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{t('menu.structure.color_by_element', 'Color by Element')}</span>
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {CPK_ELEMENT_LIST.map((item) => {
                    const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                    return (
                      <button
                        key={item.symbol}
                        onClick={() => {
                          setSelectedColor(item.hex);
                          setCustomHex(item.hex);
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-xs text-slate-800">
                            {item.symbol}
                          </span>
                          <div
                            className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                            style={{ backgroundColor: item.hex }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 truncate">
                          {item.hex}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'journal' && (
              <div className="grid grid-cols-4 gap-2">
                {JOURNAL_PALETTES.map((item) => {
                  const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        setSelectedColor(item.hex);
                        setCustomHex(item.hex);
                      }}
                      className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                          style={{ backgroundColor: item.hex }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <span className="text-[10px] font-medium text-slate-700 truncate">
                        {t(item.key, item.fallback)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {activeTab === 'highlights' && (
              <div className="space-y-2">
                <div className="text-[11px] text-slate-500">
                  {t(
                    'plugin_color.highlights_desc',
                    'Soft pastel tones for ring fills and functional group highlights'
                  )}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {SOFT_HIGHLIGHT_PALETTE.map((item) => {
                    const isSelected = selectedColor.toLowerCase() === item.hex.toLowerCase();
                    return (
                      <button
                        key={item.key}
                        onClick={() => {
                          setSelectedColor(item.hex);
                          setCustomHex(item.hex);
                        }}
                        className={`p-2 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className="w-5 h-5 rounded-md border border-slate-300 shadow-2xs"
                            style={{ backgroundColor: item.hex }}
                          />
                          {isSelected && <Check className="w-3.5 h-3.5 text-sky-600" />}
                        </div>
                        <span className="text-[10px] font-medium text-slate-700 truncate">
                          {t(item.key, item.fallback)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'custom' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {t('plugin_color.custom_desc', 'Saved custom color swatches')}
                  </span>
                  <button
                    onClick={handleSaveToSwatches}
                    className="flex items-center gap-1 px-2 py-0.5 bg-sky-600 hover:bg-sky-700 text-white text-[10px] rounded font-medium shadow-xs"
                  >
                    <Plus className="w-3 h-3" />
                    <span>
                      {t('plugin_color.add_current', 'Add Current')} ({selectedColor})
                    </span>
                  </button>
                </div>

                {customSwatches.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs">
                    {t('plugin_color.empty_swatches', 'No custom swatches saved yet.')}
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2">
                    {customSwatches.map((hex, idx) => {
                      const isSelected = selectedColor.toLowerCase() === hex.toLowerCase();
                      return (
                        <div
                          key={`${hex}-${idx}`}
                          onClick={() => {
                            setSelectedColor(hex);
                            setCustomHex(hex);
                          }}
                          className={`group relative p-2 rounded-lg border text-left flex flex-col gap-1.5 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-400/30'
                              : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div
                              className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                              style={{ backgroundColor: hex }}
                            />
                            <button
                              onClick={(e) => handleDeleteSwatch(idx, e)}
                              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-rose-100 text-rose-600 rounded transition-opacity"
                              title={t('common.delete', 'Delete')}
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-600 truncate">
                            {hex}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-500">
            {hasSelection
              ? t('plugin_color.footer_has_sel', 'Applies color to selected elements')
              : t('plugin_color.footer_no_sel', 'Sets default foreground drawing color')}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => store.setColorManagerOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {t('common.cancel', 'Cancel')}
            </button>
            <button
              onClick={() => void handleApplyColor()}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              {hasSelection
                ? t('plugin_color.apply_selection_btn', 'Apply to Selection')
                : t('plugin_color.set_default_btn', 'Set Default Color')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
