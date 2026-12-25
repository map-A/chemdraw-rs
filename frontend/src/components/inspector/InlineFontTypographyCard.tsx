import React, { useEffect, useRef, useState } from 'react';
import {
  Bold as BoldIcon,
  Check,
  Italic as ItalicIcon,
  Minus,
  Plus,
  Search,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Type,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import type { FontSettings } from '../../types/chem';
import {
  CHEMDRAW_FONT_SIZES,
  CHEMDRAW_STANDARD_FONTS,
  getFontPresetLabel,
} from '../../types/fontPresets';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

const PUBLISHER_FONT_SPECS: {
  id: string;
  label: string;
  font: Partial<FontSettings>;
}[] = [
  { id: 'acs', label: 'ACS 10pt Arial', font: { family: 'Arial', size: 10, bold: false, italic: false } },
  {
    id: 'rsc',
    label: 'RSC 9pt Times',
    font: { family: 'Times New Roman', size: 9, bold: false, italic: false },
  },
  { id: 'nature', label: 'Nature 8pt Arial', font: { family: 'Arial', size: 8, bold: false, italic: false } },
  {
    id: 'wiley',
    label: 'Wiley 10pt Helv',
    font: { family: 'Helvetica', size: 10, bold: false, italic: false },
  },
];

export interface InlineFontTypographyCardProps {
  showPreview?: boolean;
}

export const InlineFontTypographyCard: React.FC<InlineFontTypographyCardProps> = ({
  showPreview = true,
}) => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);

  const [sourceTab, setSourceTab] = useState<'standard' | 'system'>('standard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFontList, setShowFontList] = useState(false);
  const [highlighted, setHighlighted] = useState(false);

  const font = store.currentFont;

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (detail?.target === 'font') {
        setShowFontList(true);
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setHighlighted(true);
        setTimeout(() => setHighlighted(false), 1200);
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
  }, []);

  const queryLower = searchQuery.trim().toLowerCase();
  const filteredStandards = CHEMDRAW_STANDARD_FONTS.filter((f) => {
    if (!queryLower) return true;
    return (
      f.family.toLowerCase().includes(queryLower) ||
      f.label.toLowerCase().includes(queryLower) ||
      getFontPresetLabel(f).toLowerCase().includes(queryLower)
    );
  });
  const filteredSystemFonts = (store.systemFonts || []).filter((name) =>
    queryLower ? name.toLowerCase().includes(queryLower) : true
  );

  return (
    <div
      ref={cardRef}
      data-testid="inspector-font-typography-card"
      data-typography-control="true"
      className={`p-2.5 rounded-lg border space-y-2 transition-colors ${
        highlighted
          ? 'bg-indigo-50/90 border-indigo-400 ring-1 ring-indigo-300'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-bold text-slate-800 flex items-center gap-1">
          <Type className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t('inspector.font_typography_title', 'Typography & Fonts')}</span>
        </span>
        <button
          type="button"
          onClick={() => setShowFontList((v) => !v)}
          className="text-[10px] text-indigo-700 hover:underline font-medium"
        >
          {showFontList
            ? t('inspector.hide_system_fonts', 'Collapse Library')
            : t('inspector.browse_system_fonts', 'System Fonts ({count})', {
                count: store.systemFonts.length || CHEMDRAW_STANDARD_FONTS.length,
              })}
        </button>
      </div>

      {/* Quick Publisher Typography Presets */}
      <div className="grid grid-cols-2 gap-1">
        {PUBLISHER_FONT_SPECS.map((spec) => {
          const isActive =
            font.family === spec.font.family &&
            font.size === spec.font.size &&
            Boolean(font.bold) === Boolean(spec.font.bold) &&
            Boolean(font.italic) === Boolean(spec.font.italic);
          return (
            <button
              key={spec.id}
              type="button"
              onClick={() => store.setCurrentFont(spec.font)}
              className={`px-2 py-1 rounded border text-[10px] font-medium text-left truncate transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
              }`}
            >
              {spec.label}
            </button>
          );
        })}
      </div>

      {/* Primary Font Family Dropdown + Size Stepper */}
      <div className="flex items-center gap-1">
        <select
          value={font.family}
          onChange={(e) => store.setCurrentFont({ family: e.target.value })}
          className="flex-1 min-w-0 py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px]"
        >
          {CHEMDRAW_STANDARD_FONTS.map((f) => (
            <option key={f.family} value={f.family}>
              {getFontPresetLabel(f)}
            </option>
          ))}
          {!CHEMDRAW_STANDARD_FONTS.some(
            (f) => f.family.toLowerCase() === font.family.toLowerCase()
          ) && <option value={font.family}>{font.family}</option>}
        </select>

        <button
          type="button"
          onClick={() => store.adjustFontSize(-1)}
          className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 shrink-0"
          title={t('inspector.font_smaller', 'Decrease Font Size')}
        >
          <Minus className="w-3 h-3" />
        </button>
        <select
          value={font.size}
          onChange={(e) => store.setCurrentFont({ size: Number(e.target.value) || 10 })}
          className="w-16 py-1 px-1 bg-white border border-slate-200 rounded font-mono text-[10px] shrink-0"
        >
          {CHEMDRAW_FONT_SIZES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.value} pt
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => store.adjustFontSize(1)}
          className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 shrink-0"
          title={t('inspector.font_larger', 'Increase Font Size')}
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Expandable Standard / System Font Search Browser */}
      {showFontList && (
        <div className="p-2 rounded-md bg-white border border-slate-200 space-y-1.5">
          <div className="flex items-center gap-1">
            <div className="grid grid-cols-2 gap-0.5 bg-slate-100 p-0.5 rounded border border-slate-200 text-[9px] font-semibold shrink-0">
              <button
                type="button"
                onClick={() => setSourceTab('standard')}
                className={`px-1.5 py-0.5 rounded ${
                  sourceTab === 'standard'
                    ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                    : 'text-slate-600'
                }`}
              >
                {t('inspector.fonts_standard_short', 'Standard')}
              </button>
              <button
                type="button"
                onClick={() => setSourceTab('system')}
                className={`px-1.5 py-0.5 rounded ${
                  sourceTab === 'system'
                    ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                    : 'text-slate-600'
                }`}
              >
                {t('inspector.fonts_system_short', 'System')}
              </button>
            </div>
            <div className="relative flex-1 min-w-0">
              <Search className="w-3 h-3 text-slate-400 absolute left-1.5 top-1.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('plugin.font_mgr.search_placeholder', 'Search fonts...')}
                className="w-full pl-5 pr-1.5 py-0.5 text-[10px] border border-slate-200 rounded focus:outline-none focus:border-indigo-400"
              />
            </div>
          </div>

          <div className="max-h-32 overflow-y-auto space-y-0.5">
            {sourceTab === 'standard' ? (
              filteredStandards.map((item) => {
                const isSelected = font.family.toLowerCase() === item.family.toLowerCase();
                return (
                  <button
                    key={item.family}
                    type="button"
                    onClick={() => store.setCurrentFont({ family: item.family })}
                    className={`w-full px-2 py-1 rounded text-left flex items-center justify-between text-[11px] ${
                      isSelected
                        ? 'bg-indigo-50 text-indigo-800 font-bold'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="truncate" style={{ fontFamily: item.family }}>
                      {getFontPresetLabel(item)}
                    </span>
                    {isSelected && <Check className="w-3 h-3 text-indigo-600 shrink-0" />}
                  </button>
                );
              })
            ) : filteredSystemFonts.length > 0 ? (
              filteredSystemFonts.map((name) => {
                const isSelected = font.family.toLowerCase() === name.toLowerCase();
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => store.setCurrentFont({ family: name })}
                    className={`w-full px-2 py-1 rounded text-left flex items-center justify-between text-[11px] ${
                      isSelected
                        ? 'bg-indigo-50 text-indigo-800 font-bold'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="truncate" style={{ fontFamily: name }}>
                      {name}
                    </span>
                    {isSelected && <Check className="w-3 h-3 text-indigo-600 shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="py-3 text-center text-[10px] text-slate-400">
                {store.systemFonts.length === 0
                  ? t('plugin.font_mgr.detecting_system', 'Detecting system font library...')
                  : t('plugin.font_mgr.no_match', 'No matching fonts')}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Style Modifiers: Bold, Italic, Underline, Subscript, Superscript */}
      <div className="grid grid-cols-5 gap-1">
        <button
          type="button"
          onClick={() => store.setCurrentFont({ bold: !font.bold })}
          className={`py-1 rounded border flex items-center justify-center ${
            font.bold ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200'
          }`}
          title={t('plugin.style.bold', 'Bold (⌘B)')}
        >
          <BoldIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => store.setCurrentFont({ italic: !font.italic })}
          className={`py-1 rounded border flex items-center justify-center ${
            font.italic
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white border-slate-200'
          }`}
          title={t('plugin.style.italic', 'Italic (⌘I)')}
        >
          <ItalicIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => store.setCurrentFont({ underline: !font.underline })}
          className={`py-1 rounded border flex items-center justify-center ${
            font.underline
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white border-slate-200'
          }`}
          title={t('inspector.font_underline', 'Underline')}
        >
          <UnderlineIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() =>
            store.setCurrentFont({ subscript: !font.subscript, superscript: false })
          }
          className={`py-1 rounded border flex items-center justify-center ${
            font.subscript
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white border-slate-200'
          }`}
          title={t('plugin.style.subscript', 'Subscript (X₂)')}
        >
          <SubscriptIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() =>
            store.setCurrentFont({ superscript: !font.superscript, subscript: false })
          }
          className={`py-1 rounded border flex items-center justify-center ${
            font.superscript
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white border-slate-200'
          }`}
          title={t('plugin.style.superscript', 'Superscript (X²)')}
        >
          <SuperscriptIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Compact Live Formula Rendering Preview */}
      {showPreview && (
        <div className="px-2.5 py-1.5 rounded bg-slate-900 text-emerald-400 border border-slate-800 flex items-center justify-between gap-2">
          <span
            className="truncate select-text"
            style={{
              fontFamily: font.family,
              fontSize: `${Math.min(Math.max(font.size, 9), 16)}px`,
              fontWeight: font.bold ? 'bold' : 'normal',
              fontStyle: font.italic ? 'italic' : 'normal',
              textDecoration: font.underline ? 'underline' : 'none',
            }}
          >
            CH₃CH₂OH • ΔH° = -285.8 kJ/mol
          </span>
          <span className="text-[9px] font-mono text-slate-400 shrink-0">
            {font.family} {font.size}pt
          </span>
        </div>
      )}
    </div>
  );
};
