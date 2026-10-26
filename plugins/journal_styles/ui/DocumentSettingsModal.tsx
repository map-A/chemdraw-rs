import React, { useState, useEffect } from 'react';
import { X, Sliders, Check, RotateCcw, Palette, Type, Compass, Eye } from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { ChemicalStyle, JournalPreset } from '@/types/chem';

export const DocumentSettingsModal: React.FC = () => {
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'geometry' | 'labels' | 'indicators' | 'colors'>('geometry');
  const [scaleCoordinates, setScaleCoordinates] = useState(true);

  const [form, setForm] = useState<ChemicalStyle>(() => ({ ...store.currentStyle }));

  useEffect(() => {
    const handleOpen = () => {
      setForm({ ...store.currentStyle });
      setIsOpen(true);
    };
    window.addEventListener('chemdraw-open-document-settings', handleOpen);
    return () => window.removeEventListener('chemdraw-open-document-settings', handleOpen);
  }, [store.currentStyle]);

  if (!isOpen) return null;

  const handlePresetSelect = (preset: JournalPreset) => {
    const next = { ...form, preset };
    if (preset === 'ACS1996') {
      next.bond_length = 42.0;
      next.bond_stroke_width = 1.8;
      next.bold_width = 5.5;
      next.atom_font_size = 11.5;
      next.double_bond_spacing = 4.8;
      next.hash_spacing = 3.0;
      next.atom_label_margin = 9.5;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'RSC') {
      next.bond_length = 50.0;
      next.bond_stroke_width = 1.8;
      next.bold_width = 5.5;
      next.atom_font_size = 10.0;
      next.double_bond_spacing = 5.2;
      next.hash_spacing = 3.2;
      next.atom_label_margin = 8.5;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'Wiley') {
      next.bond_length = 48.0;
      next.bond_stroke_width = 1.8;
      next.bold_width = 5.5;
      next.atom_font_size = 11.0;
      next.double_bond_spacing = 5.0;
      next.hash_spacing = 3.0;
      next.atom_label_margin = 9.0;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'Nature') {
      next.bond_length = 44.0;
      next.bond_stroke_width = 1.6;
      next.bold_width = 5.0;
      next.atom_font_size = 9.5;
      next.double_bond_spacing = 4.5;
      next.hash_spacing = 2.8;
      next.atom_label_margin = 8.0;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'Slide') {
      next.bond_length = 56.0;
      next.bond_stroke_width = 2.8;
      next.bold_width = 7.5;
      next.atom_font_size = 14.0;
      next.double_bond_spacing = 6.5;
      next.hash_spacing = 4.0;
      next.atom_label_margin = 12.0;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'ScienceOfSynthesis') {
      next.bond_length = 48.0;
      next.bond_stroke_width = 1.5;
      next.bold_width = 4.8;
      next.atom_font_size = 9.5;
      next.double_bond_spacing = 4.8;
      next.hash_spacing = 2.8;
      next.atom_label_margin = 8.5;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'SynthesisSynlett') {
      next.bond_length = 45.0;
      next.bond_stroke_width = 1.6;
      next.bold_width = 5.0;
      next.atom_font_size = 9.5;
      next.double_bond_spacing = 4.6;
      next.hash_spacing = 2.8;
      next.atom_label_margin = 8.0;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'A4') {
      next.bond_length = 42.0;
      next.bond_stroke_width = 1.8;
      next.bold_width = 5.5;
      next.atom_font_size = 11.5;
      next.double_bond_spacing = 4.8;
      next.hash_spacing = 3.0;
      next.atom_label_margin = 9.5;
      next.chain_angle_deg = 120.0;
      next.bg_color = '#ffffff';
      next.fg_color = '#0f172a';
    } else if (preset === 'ShowTerminalCarbons') {
      next.bond_length = 42.0;
      next.show_terminal_carbons = true;
    } else if (preset === 'DarkMode') {
      next.bg_color = '#1e293b';
      next.fg_color = '#f8fafc';
    }
    setForm(next);
  };

  const handleApply = () => {
    store.applyJournalPreset(form.preset, undefined, scaleCoordinates);
    store.setDocumentStyle(form);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-xl overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Sliders className="w-4 h-4 text-sky-600" />
            <span>文档绘图与排版设置 (Document Settings)</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-100/50 px-4 pt-1 gap-1 text-xs">
          {[
            { id: 'geometry', label: '几何规则 (Drawing)', icon: Compass },
            { id: 'labels', label: '文字与标签 (Labels)', icon: Type },
            { id: 'indicators', label: '立体与序号 (Indicators)', icon: Eye },
            { id: 'colors', label: '期刊与色彩 (Presets & Colors)', icon: Palette },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 border-b-2 font-medium transition-all ${
                  activeTab === tab.id
                    ? 'border-sky-600 text-sky-700 bg-white rounded-t-md shadow-2xs font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-5 max-h-[420px] overflow-y-auto text-xs text-slate-700 space-y-4">
          {activeTab === 'geometry' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">标准键长 (Bond Length, px):</label>
                  <input
                    type="number"
                    step="0.5"
                    min="20"
                    max="100"
                    value={form.bond_length}
                    onChange={e => setForm({ ...form, bond_length: parseFloat(e.target.value) || 42 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">ACS标准: 42px (14.4 pt)</p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">链状拐角 (Chain Angle, °):</label>
                  <input
                    type="number"
                    step="1"
                    min="60"
                    max="180"
                    value={form.chain_angle_deg}
                    onChange={e => setForm({ ...form, chain_angle_deg: parseFloat(e.target.value) || 120 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">sp³ 标准为 120°</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">普通线宽 (Line Width, px):</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    max="5"
                    value={form.bond_stroke_width}
                    onChange={e => setForm({ ...form, bond_stroke_width: parseFloat(e.target.value) || 1.8 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">ACS标准: 1.8px (0.6 pt)</p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">粗键宽度 (Bold Width, px):</label>
                  <input
                    type="number"
                    step="0.2"
                    min="2"
                    max="12"
                    value={form.bold_width}
                    onChange={e => setForm({ ...form, bold_width: parseFloat(e.target.value) || 5.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">楔形键与粗单键: 5.5px (2.0 pt)</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">双键间距 (Bond Spacing, px):</label>
                  <input
                    type="number"
                    step="0.2"
                    min="2"
                    max="12"
                    value={form.double_bond_spacing}
                    onChange={e => setForm({ ...form, double_bond_spacing: parseFloat(e.target.value) || 4.8 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">双键平行偏移量: 4.8px (18% 键长)</p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">虚键节距 (Hash Spacing, px):</label>
                  <input
                    type="number"
                    step="0.2"
                    min="1.5"
                    max="8"
                    value={form.hash_spacing}
                    onChange={e => setForm({ ...form, hash_spacing: parseFloat(e.target.value) || 3.0 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">立体虚线横杠间隔: 3.0px</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'labels' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">原子标签字号 (Label Size, pt):</label>
                  <input
                    type="number"
                    step="0.5"
                    min="6"
                    max="28"
                    value={form.atom_font_size}
                    onChange={e => setForm({ ...form, atom_font_size: parseFloat(e.target.value) || 11.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">标准 Arial 10 pt (~11.5 渲染字号)</p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">文字周围安全遮挡 (Margin, px):</label>
                  <input
                    type="number"
                    step="0.5"
                    min="3"
                    max="20"
                    value={form.atom_label_margin}
                    onChange={e => setForm({ ...form, atom_label_margin: parseFloat(e.target.value) || 9.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">化学键裁切避让宽度</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.show_terminal_carbons}
                    onChange={e => setForm({ ...form, show_terminal_carbons: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                  />
                  <span className="font-medium text-slate-700">显式显示末端碳原子标签 (Show Terminal Carbons, e.g. -CH₃)</span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  勾选后，链条末端的甲基将直接显示为文本 &ldquo;CH₃&rdquo;，教学与演示模式常用。
                </p>
              </div>
            </div>
          )}

          {activeTab === 'indicators' && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.show_stereochemistry}
                    onChange={e => setForm({ ...form, show_stereochemistry: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                  />
                  <span className="font-medium text-slate-700">计算并标注 CIP (R/S) 与双键 (E/Z) 立体构型</span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  对包含楔形键的手性碳自动进行 Cahn-Ingold-Prelog 规则判定并在原子旁渲染立体描述符。
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.show_atom_numbers}
                    onChange={e => setForm({ ...form, show_atom_numbers: e.target.checked })}
                    className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                  />
                  <span className="font-medium text-slate-700">显示原子拓扑序列号 (Show Atom Numbers, 1, 2, 3...)</span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  在每个原子右上角微标渲染序号，方便配合 ¹H-NMR / ¹³C-NMR 归属与谱图对照。
                </p>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="space-y-4">
              <div>
                <label className="block font-medium text-slate-800 mb-1.5">期刊官方排版规范快速套用:</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'ACS1996' as JournalPreset, label: 'ACS 1996 (JACS)', desc: '14.4pt (42px) 键长, 0.6pt 线宽' },
                    { id: 'Nature' as JournalPreset, label: 'Nature Portfolio', desc: '15pt (44px) 键长, 紧凑排版' },
                    { id: 'RSC' as JournalPreset, label: 'RSC Journals', desc: '18pt (50px) 键长, 英国皇家学会' },
                    { id: 'Wiley' as JournalPreset, label: 'Wiley Angewandte', desc: '17pt (48px) 键长, 欧化规范' },
                    { id: 'ScienceOfSynthesis' as JournalPreset, label: 'Science of Synthesis', desc: 'Thieme 有机大典规范' },
                    { id: 'SynthesisSynlett' as JournalPreset, label: 'SYNTHESIS / SYNLETT', desc: '16pt (45px) 键长规范' },
                    { id: 'Slide' as JournalPreset, label: 'Presentation Slide', desc: '粗线条、大字体投影专用' },
                    { id: 'DarkMode' as JournalPreset, label: 'Dark Mode 深色', desc: '暗色高对比度排版' },
                    { id: 'A4' as JournalPreset, label: 'New A4 Document', desc: '国际标准 A4 画卷规范' },
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => handlePresetSelect(p.id)}
                      className={`p-2 rounded-lg border text-left transition-all ${
                        form.preset === p.id
                          ? 'border-sky-500 bg-sky-50/70 text-sky-900 font-semibold ring-1 ring-sky-500/30'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs">{p.label}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{p.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">笔画与文字颜色 (Stroke Color):</label>
                  <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={scaleCoordinates}
                onChange={e => setScaleCoordinates(e.target.checked)}
                className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>按新键长等比例缩放当前分子坐标</span>
            </label>
                    <input
                      type="color"
                      value={form.fg_color}
                      onChange={e => setForm({ ...form, fg_color: e.target.value })}
                      className="w-8 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.fg_color}
                      onChange={e => setForm({ ...form, fg_color: e.target.value })}
                      className="flex-1 px-2 py-1 rounded border border-slate-200 font-mono text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-slate-800 mb-1">画布背景颜色 (Canvas Background):</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.bg_color}
                      onChange={e => setForm({ ...form, bg_color: e.target.value })}
                      className="w-8 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.bg_color}
                      onChange={e => setForm({ ...form, bg_color: e.target.value })}
                      className="flex-1 px-2 py-1 rounded border border-slate-200 font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => handlePresetSelect('ACS1996')}
            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重置为 ACS 1996 标准
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors text-xs"
            >
              取消
            </button>
            <button
              onClick={handleApply}
              className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
            >
              <Check className="w-3.5 h-3.5" />
              应用到当前文档
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
