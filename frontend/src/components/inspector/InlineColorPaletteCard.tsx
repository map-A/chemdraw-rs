import React, { useEffect, useRef, useState } from 'react';
import { BookmarkPlus, Check, Palette, Sparkles, Trash2 } from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { notificationService } from '../../services/notificationService';
import { docApplyStylePatch } from '../../api';
import { ELEMENT_CPK_HEX } from '../../constants/cadConstants';
import { colorByElement } from '../../plugin/structureActions';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

type PaletteCategory = 'standard' | 'cpk' | 'journal' | 'highlights' | 'custom';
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

export interface InlineColorPaletteCardProps {
  compact?: boolean;
}

export const InlineColorPaletteCard: React.FC<InlineColorPaletteCardProps> = ({
  compact = false,
}) => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<PaletteCategory>('standard');
  const [customHex, setCustomHex] = useState(store.currentColor);
  const [applyTarget, setApplyTarget] = useState<ApplyTargetScope>('all');
  const [highlighted, setHighlighted] = useState(false);

  const [customSwatches, setCustomSwatches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_COLORS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : DEFAULT_CUSTOM_SWATCHES;
    } catch {
      return DEFAULT_CUSTOM_SWATCHES;
    }
  });

  useEffect(() => {
    setCustomHex(store.currentColor);
  }, [store.currentColor]);

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (detail?.target === 'color') {
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setHighlighted(true);
        setTimeout(() => setHighlighted(false), 1200);
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
  }, []);

  const doc = store.activeDoc;
  const selAtomIds = doc?.selectedAtomIds ?? new Set<number>();
  const selBondIds = doc?.selectedBondIds ?? new Set<number>();
  const selShapeIds = doc?.selectedShapeIds ?? new Set<number>();
  const selTextIds = doc?.selectedTextIds ?? new Set<number>();
  const hasSelection =
    selAtomIds.size > 0 || selBondIds.size > 0 || selShapeIds.size > 0 || selTextIds.size > 0;

  const saveCustomSwatches = (nextSwatches: string[]) => {
    setCustomSwatches(nextSwatches);
    try {
      localStorage.setItem(CUSTOM_COLORS_STORAGE_KEY, JSON.stringify(nextSwatches));
    } catch {
      // ignore storage write failure
    }
  };

  const applyColorChoice = async (hex: string) => {
    const targetColor = hex.trim();
    if (!targetColor) return;
    setCustomHex(targetColor);
    store.setCurrentColor(targetColor);

    if (hasSelection && doc) {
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
    }
  };

  const handlePinCurrentColor = () => {
    const current = store.currentColor;
    if (!customSwatches.some((s) => s.toLowerCase() === current.toLowerCase())) {
      const next = [current, ...customSwatches].slice(0, 16);
      saveCustomSwatches(next);
      setActiveTab('custom');
      notificationService.success(
        t('plugin_color.saved_swatch', 'Saved {color} to custom swatches', { color: current })
      );
    }
  };

  const handleRemoveCustomSwatch = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    saveCustomSwatches(customSwatches.filter((_, i) => i !== idx));
  };

  return (
    <div
      ref={cardRef}
      data-testid="inspector-color-palette-card"
      className={`p-2.5 rounded-lg border space-y-2 transition-colors ${
        highlighted
          ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-300'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="font-bold text-slate-800 flex items-center gap-1">
          <Palette className="w-3.5 h-3.5 text-sky-600" />
          <span>{t('inspector.color_palette_title', 'Color Palette & Themes')}</span>
        </span>

        <button
          type="button"
          onClick={() => void colorByElement()}
          className="px-1.5 py-0.5 rounded bg-white hover:bg-emerald-50 border border-slate-200 text-emerald-700 font-semibold text-[10px] flex items-center gap-1"
          title={t('plugin_color.cpk_auto_btn', 'Auto-Color All Atoms by CPK')}
        >
          <Sparkles className="w-2.5 h-2.5" />
          <span>{t('inspector.cpk_auto_short', 'CPK Auto')}</span>
        </button>
      </div>

      {/* Active Color Swatch + Hex Input + Scope Selector */}
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={store.currentColor}
          onChange={(e) => void applyColorChoice(e.target.value)}
          className="w-7 h-7 rounded border border-slate-200 p-0.5 bg-white cursor-pointer shrink-0"
          title={t('plugin_color.selected_color', 'Selected Color')}
        />
        <input
          type="text"
          value={customHex}
          onChange={(e) => {
            setCustomHex(e.target.value);
            if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
              void applyColorChoice(e.target.value);
            }
          }}
          placeholder="#0f172a"
          className="w-20 px-1.5 py-1 text-[10px] font-mono font-semibold bg-white border border-slate-200 rounded focus:outline-none focus:border-sky-400"
        />
        {hasSelection ? (
          <select
            value={applyTarget}
            onChange={(e) => setApplyTarget(e.target.value as ApplyTargetScope)}
            className="flex-1 min-w-0 py-1 px-1 bg-white border border-slate-200 rounded text-[10px]"
            title={t('plugin_color.scope_label', 'Scope:')}
          >
            <option value="all">{t('plugin_color.scope_all', 'All Selected')}</option>
            <option value="atoms">{t('plugin_color.scope_atoms', 'Atoms Only')}</option>
            <option value="bonds">{t('plugin_color.scope_bonds', 'Bonds Only')}</option>
            <option value="shapes">{t('plugin_color.scope_shapes', 'Shapes Only')}</option>
          </select>
        ) : (
          <button
            type="button"
            onClick={() => void applyColorChoice('#0f172a')}
            className="px-1.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-[10px] text-slate-600"
          >
            {t('plugin_color.reset_black', 'Reset Black')}
          </button>
        )}
        <button
          type="button"
          onClick={handlePinCurrentColor}
          className="p-1 rounded bg-white hover:bg-sky-50 border border-slate-200 text-sky-700 shrink-0"
          title={t('plugin_color.save_swatch_btn', 'Pin Swatch')}
        >
          <BookmarkPlus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Category Switcher Tabs */}
      <div className="grid grid-cols-5 gap-0.5 bg-slate-200/70 p-0.5 rounded-md text-[9px] font-semibold">
        {(
          [
            { id: 'standard', label: t('inspector.pal_std', 'Std') },
            { id: 'cpk', label: t('inspector.pal_cpk', 'CPK') },
            { id: 'journal', label: t('inspector.pal_journal', 'Journal') },
            { id: 'highlights', label: t('inspector.pal_fill', 'Fill') },
            { id: 'custom', label: t('inspector.pal_saved', 'Saved') },
          ] as const
        ).map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveTab(cat.id)}
            className={`py-0.5 rounded transition-colors truncate ${
              activeTab === cat.id
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Swatch Grid */}
      {activeTab === 'standard' && (
        <div className="grid grid-cols-8 gap-1">
          {STANDARD_PALETTE.map((item) => {
            const isSelected = store.currentColor.toLowerCase() === item.hex.toLowerCase();
            return (
              <button
                key={item.hex}
                type="button"
                onClick={() => void applyColorChoice(item.hex)}
                style={{ backgroundColor: item.hex }}
                title={t(item.key, item.fallback)}
                className={`h-5 rounded border flex items-center justify-center transition-transform hover:scale-105 ${
                  isSelected ? 'ring-2 ring-sky-500 border-white' : 'border-slate-300/70'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-white drop-shadow" />}
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'cpk' && (
        <div className="grid grid-cols-8 gap-1">
          {CPK_ELEMENT_LIST.map((el) => {
            const isSelected = store.currentColor.toLowerCase() === el.hex.toLowerCase();
            return (
              <button
                key={el.symbol}
                type="button"
                onClick={() => void applyColorChoice(el.hex)}
                style={{ backgroundColor: el.hex }}
                title={`${el.symbol} (${el.hex})`}
                className={`h-5 rounded border text-[9px] font-mono font-bold text-white flex items-center justify-center transition-transform hover:scale-105 ${
                  isSelected ? 'ring-2 ring-sky-500 border-white' : 'border-slate-300/60'
                }`}
              >
                {el.symbol}
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'journal' && (
        <div className={`grid ${compact ? 'grid-cols-4' : 'grid-cols-2'} gap-1`}>
          {JOURNAL_PALETTES.map((jp) => {
            const isSelected = store.currentColor.toLowerCase() === jp.hex.toLowerCase();
            return (
              <button
                key={jp.key}
                type="button"
                onClick={() => void applyColorChoice(jp.hex)}
                className={`px-1.5 py-1 rounded border bg-white hover:bg-slate-50 flex items-center gap-1.5 text-left ${
                  isSelected ? 'border-sky-500 ring-1 ring-sky-300' : 'border-slate-200'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-xs shrink-0 border border-slate-300/60"
                  style={{ backgroundColor: jp.hex }}
                />
                <span className="text-[10px] text-slate-700 truncate">
                  {t(jp.key, jp.fallback)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'highlights' && (
        <div className="grid grid-cols-8 gap-1">
          {SOFT_HIGHLIGHT_PALETTE.map((hl) => {
            const isSelected = store.currentColor.toLowerCase() === hl.hex.toLowerCase();
            return (
              <button
                key={hl.hex}
                type="button"
                onClick={() => void applyColorChoice(hl.hex)}
                style={{ backgroundColor: hl.hex }}
                title={t(hl.key, hl.fallback)}
                className={`h-5 rounded border flex items-center justify-center transition-transform hover:scale-105 ${
                  isSelected ? 'ring-2 ring-sky-500 border-slate-700' : 'border-slate-300'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-slate-800" />}
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'custom' && (
        <div className="grid grid-cols-6 gap-1">
          {customSwatches.map((hex, idx) => {
            const isSelected = store.currentColor.toLowerCase() === hex.toLowerCase();
            return (
              <div key={`${hex}-${idx}`} className="relative group">
                <button
                  type="button"
                  onClick={() => void applyColorChoice(hex)}
                  style={{ backgroundColor: hex }}
                  title={hex}
                  className={`w-full h-5 rounded border flex items-center justify-center ${
                    isSelected ? 'ring-2 ring-sky-500 border-white' : 'border-slate-300'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-white drop-shadow" />}
                </button>
                <button
                  type="button"
                  onClick={(e) => handleRemoveCustomSwatch(idx, e)}
                  className="hidden group-hover:flex absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-slate-800 text-white items-center justify-center"
                  title={t('action.delete', 'Delete')}
                >
                  <Trash2 className="w-2 h-2" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
