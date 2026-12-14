import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { Type, X, Check, BookOpen, Search } from 'lucide-react';
import type { FontSettings } from '@/types/chem';
import { CHEMDRAW_STANDARD_FONTS, CHEMDRAW_FONT_SIZES, getFontPresetLabel } from '@/types/fontPresets';
import { useTranslation } from '@/i18n';

const JOURNAL_PRESETS: { name: string; label: string; font: Partial<FontSettings> }[] = [
  { name: 'acs', label: 'ACS 1996 (10 pt Arial)', font: { family: 'Arial', size: 10, bold: false, italic: false } },
  { name: 'rsc', label: 'RSC Standard (9 pt Times)', font: { family: 'Times New Roman', size: 9, bold: false, italic: false } },
  { name: 'wiley', label: 'Wiley (10 pt Helvetica)', font: { family: 'Helvetica', size: 10, bold: false, italic: false } },
  { name: 'nature', label: 'Nature (8 pt Arial)', font: { family: 'Arial', size: 8, bold: false, italic: false } },
  { name: 'symbol', label: 'Greek / Symbols (Symbol)', font: { family: 'Symbol', size: 10, bold: false, italic: false } },
];

export const FontManagerModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [font, setFont] = useState<FontSettings>({ ...store.currentFont });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'standard' | 'system'>('standard');

  useEffect(() => {
    const handleOpen = () => {
      setFont({ ...store.currentFont });
      store.setFontManagerOpen(true);
    };
    window.addEventListener('chemdraw-open-font-manager', handleOpen);
    return () => window.removeEventListener('chemdraw-open-font-manager', handleOpen);
  }, [store]);

  if (!store.isFontManagerOpen) return null;

  const handleApply = () => {
    store.setCurrentFont(font);
    store.setFontManagerOpen(false);
  };

  const hasSelection = store.selectedAtomIds.size > 0 || store.selectedTextIds.size > 0;

  const filteredStandards = CHEMDRAW_STANDARD_FONTS.filter(f => {
    const q = searchQuery.toLowerCase();
    return (
      f.family.toLowerCase().includes(q) ||
      f.label.toLowerCase().includes(q) ||
      getFontPresetLabel(f).toLowerCase().includes(q)
    );
  });
  const filteredSystemFonts = (store.systemFonts || []).filter(
    name => name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
              <Type className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                {t('plugin.font_mgr.title', 'Font & Typography Manager')}
              </h2>
              <p className="text-[11px] text-slate-500">
                {t('plugin.font_mgr.subtitle', 'Configure atom labels, journal typography specifications, and system fonts')}
              </p>
            </div>
          </div>
          <button
            onClick={() => store.setFontManagerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title={t('action.close', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>{t('plugin.font_mgr.journal_specs', 'Publisher Journal Specifications')}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {JOURNAL_PRESETS.map(preset => {
                const isActive =
                  font.family === preset.font.family &&
                  font.size === preset.font.size &&
                  Boolean(font.bold) === Boolean(preset.font.bold) &&
                  Boolean(font.italic) === Boolean(preset.font.italic);
                return (
                <button
                  key={preset.name}
                  onClick={() => setFont(prev => ({ ...prev, ...preset.font }))}
                  className={`p-2 rounded-lg border text-left transition-all group ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-300'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {preset.label}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {t('plugin.font_mgr.journal_compliant', 'Publication compliant')}
                  </div>
                </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                <button
                  onClick={() => setActiveTab('standard')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    activeTab === 'standard' ? 'bg-white shadow-2xs text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('plugin.font_mgr.tab_standard', 'Standard Fonts ({count})', {
                    count: filteredStandards.length,
                  })}
                </button>
                <button
                  onClick={() => setActiveTab('system')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    activeTab === 'system' ? 'bg-white shadow-2xs text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('plugin.font_mgr.tab_system', 'System Fonts ({count})', {
                    count: store.systemFonts.length || '...',
                  })}
                </button>
              </div>

              <div className="relative w-44">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                <input
                  type="text"
                  placeholder={t('plugin.font_mgr.search_placeholder', 'Search fonts...')}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-7 pr-2 py-1 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-400 bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 border border-slate-100 rounded-lg p-1 bg-slate-50/50">
              {activeTab === 'standard' ? (
                filteredStandards.map(item => {
                  const isSelected = font.family.toLowerCase() === item.family.toLowerCase();
                  return (
                    <button
                      key={item.family}
                      onClick={() => setFont(prev => ({ ...prev, family: item.family }))}
                      className={`w-full p-2 rounded-lg border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-400'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-800" style={{ fontFamily: item.family }}>
                          {getFontPresetLabel(item)}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })
              ) : filteredSystemFonts.length > 0 ? (
                filteredSystemFonts.map(name => {
                  const isSelected = font.family.toLowerCase() === name.toLowerCase();
                  return (
                    <button
                      key={name}
                      onClick={() => setFont(prev => ({ ...prev, family: name }))}
                      className={`w-full px-2.5 py-1.5 rounded-md border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50/70 font-bold'
                          : 'border-transparent hover:border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="text-xs truncate" style={{ fontFamily: name }}>{name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-6 text-xs text-slate-400">
                  {store.systemFonts.length === 0
                    ? t('plugin.font_mgr.detecting_system', 'Detecting system font library...')
                    : t('plugin.font_mgr.no_match', 'No matching fonts')}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1.5">
                {t('plugin.font_mgr.font_size', 'Font Size')}: <span className="text-indigo-600">{font.size} pt</span>
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={font.size}
                  onChange={e => setFont(prev => ({ ...prev, size: Number(e.target.value) }))}
                  className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded font-semibold bg-white focus:outline-none"
                >
                  {CHEMDRAW_FONT_SIZES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1.5">
                {t('plugin.font_mgr.style_modifiers', 'Style Modifiers')}
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, bold: !prev.bold }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs font-bold transition-colors ${
                    font.bold ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title={t('plugin.style.bold', 'Bold (⌘B)')}
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, italic: !prev.italic }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs italic font-serif transition-colors ${
                    font.italic ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title={t('plugin.style.italic', 'Italic (⌘I)')}
                >
                  I
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, subscript: !prev.subscript, superscript: false }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs transition-colors ${
                    font.subscript ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title={t('plugin.style.subscript', 'Subscript (X₂)')}
                >
                  X₂
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, superscript: !prev.superscript, subscript: false }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs transition-colors ${
                    font.superscript ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title={t('plugin.style.superscript', 'Superscript (X²)')}
                >
                  X²
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">
              {t('plugin.font_mgr.live_preview', 'Live Chemistry Rendering Preview')}
            </div>
            <div className="p-4 bg-slate-900 text-white rounded-lg border border-slate-800 flex flex-col items-center justify-center gap-1.5 shadow-inner min-h-[72px]">
              <div
                style={{
                  fontFamily: font.family,
                  fontSize: `${Math.min(font.size * 1.5, 36)}px`,
                  fontWeight: font.bold ? 'bold' : 'normal',
                  fontStyle: font.italic ? 'italic' : 'normal',
                }}
                className="text-emerald-400 tracking-wide select-text"
              >
                CH₃-CH₂-OH &nbsp; (Ethanol) &nbsp; ΔH = -285.8 kJ/mol
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                {font.family} • {font.size}pt • {font.bold ? 'Bold' : 'Regular'} {font.italic ? '• Italic' : ''}
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-500">
            {hasSelection
              ? t('plugin.font_mgr.selection_hint', 'Selected entities will receive the updated font immediately')
              : t('plugin.font_mgr.default_hint', 'No selection; will update active default font')}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => store.setFontManagerOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {t('action.cancel', 'Cancel')}
            </button>
            <button
              onClick={handleApply}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              {t('plugin.font_mgr.apply_btn', 'Apply Font')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
