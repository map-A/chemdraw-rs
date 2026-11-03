import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { Type, X, Check, BookOpen, Search, Sliders } from 'lucide-react';
import type { FontSettings } from '@/types/chem';
import { CHEMDRAW_STANDARD_FONTS, CHEMDRAW_FONT_SIZES } from '@/types/fontPresets';

const JOURNAL_PRESETS: { name: string; label: string; font: Partial<FontSettings> }[] = [
  { name: 'acs', label: 'ACS 1996 (10 pt Arial)', font: { family: 'Arial', size: 10, bold: false, italic: false } },
  { name: 'rsc', label: 'RSC Standard (9 pt Times)', font: { family: 'Times New Roman', size: 9, bold: false, italic: false } },
  { name: 'wiley', label: 'Wiley (10 pt Helvetica)', font: { family: 'Helvetica', size: 10, bold: false, italic: false } },
  { name: 'nature', label: 'Nature (8 pt Arial)', font: { family: 'Arial', size: 8, bold: false, italic: false } },
  { name: 'symbol', label: 'Greek / Symbols (Symbol)', font: { family: 'Symbol', size: 10, bold: false, italic: false } },
];

export const FontManagerModal: React.FC = () => {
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

  // Filtered standard & system fonts
  const filteredStandards = CHEMDRAW_STANDARD_FONTS.filter(
    f => f.family.toLowerCase().includes(searchQuery.toLowerCase()) || f.label.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredSystemFonts = (store.systemFonts || []).filter(
    name => name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
              <Type className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">ChemDraw 字体与排版管理器 (Font Manager)</h2>
              <p className="text-[11px] text-slate-500">配置化学原子符号、期刊文本规范与宿主系统字库</p>
            </div>
          </div>
          <button
            onClick={() => store.setFontManagerOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Journal Presets Quick Apply */}
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>Publisher Journal Specifications (期刊排版规范预设)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {JOURNAL_PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => setFont(prev => ({ ...prev, ...preset.font }))}
                  className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 text-left transition-all group"
                >
                  <div className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {preset.label}
                  </div>
                  <div className="text-[10px] text-slate-400">符合学术规范</div>
                </button>
              ))}
            </div>
          </div>

          {/* Font Family Selection with System Font Discovery */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                <button
                  onClick={() => setActiveTab('standard')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    activeTab === 'standard' ? 'bg-white shadow-2xs text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ChemDraw 标准期刊字体 ({filteredStandards.length})
                </button>
                <button
                  onClick={() => setActiveTab('system')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                    activeTab === 'system' ? 'bg-white shadow-2xs text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  系统完整字库 (All System Fonts: {store.systemFonts.length || '加载中'})
                </button>
              </div>

              {/* Search font */}
              <div className="relative w-44">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                <input
                  type="text"
                  placeholder="搜索字体..."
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
                          {item.label}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                    </button>
                  );
                })
              ) : (
                filteredSystemFonts.length > 0 ? (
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
                    {store.systemFonts.length === 0 ? '正在检测本地系统字体库...' : '无匹配字体'}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Size & Weight & Alignment Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1.5">
                字号大小 (Font Size): <span className="text-indigo-600">{font.size} pt</span>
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
              <label className="text-[11px] font-bold text-slate-600 block mb-1.5">样式变体 (Style Modifiers)</label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, bold: !prev.bold }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs font-bold transition-colors ${
                    font.bold ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  B (粗体)
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, italic: !prev.italic }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs italic font-serif transition-colors ${
                    font.italic ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  I (斜体)
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, subscript: !prev.subscript, superscript: false }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs transition-colors ${
                    font.subscript ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title="Subscript (下标)"
                >
                  X₂
                </button>
                <button
                  type="button"
                  onClick={() => setFont(prev => ({ ...prev, superscript: !prev.superscript, subscript: false }))}
                  className={`flex-1 py-1 px-2 rounded border text-xs transition-colors ${
                    font.superscript ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                  title="Superscript (上标)"
                >
                  X²
                </button>
              </div>
            </div>
          </div>

          {/* Live Preview Card */}
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1.5">Live Chemistry Rendering (排版实时预览)</div>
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

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-500">
            {hasSelection ? '已选择元素/文本，点击立即应用新字体样式' : '未选择图元，将设为当前默认字体'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => store.setFontManagerOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel (取消)
            </button>
            <button
              onClick={handleApply}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors shadow-xs"
            >
              Apply Font (应用字体)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
