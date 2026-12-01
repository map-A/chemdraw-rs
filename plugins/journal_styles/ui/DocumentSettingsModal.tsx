import React, { useState, useEffect } from 'react';
import { X, Sliders, Check, RotateCcw, Palette, Type, Compass, Eye } from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { ChemicalStyle, JournalPreset } from '@/types/chem';
import {
  STATIONERY_OFFICIAL_PRESETS,
  getStationeryDisplayName,
  getStationeryDescription,
} from '@/types/chem';
import { useTranslation } from '@/i18n';

type SettingsTabId = 'geometry' | 'labels' | 'indicators' | 'colors';

export const DocumentSettingsModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<SettingsTabId>('geometry');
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
    const meta = STATIONERY_OFFICIAL_PRESETS.find(
      p =>
        p.id === preset ||
        (p.id === 'RSC2Col' && preset === 'RSC') ||
        (p.id === 'NatureResearch' && preset === 'Nature') ||
        (p.id === 'NewA4' && preset === 'A4') ||
        (p.id === 'NewSlide' && preset === 'Slide')
    );
    if (meta) {
      next.bond_length = meta.bondLengthPx;
      next.bond_stroke_width = Math.round(meta.lineWidthPt * 3.0 * 10) / 10;
      next.bold_width = Math.round(meta.boldWidthPt * 2.7 * 10) / 10;
      next.atom_font_size = parseFloat(meta.atomFont) || 10.0;
      next.atom_font_family = meta.atomFont.split(' ')[0] || 'Arial';
      next.caption_font_family = meta.captionFont.includes('Roman')
        ? 'Times New Roman'
        : meta.captionFont.split(' ')[0] || 'Arial';
      next.caption_font_size = parseFloat(meta.captionFont) || 10.0;
      next.show_terminal_carbons = meta.showTerminalCarbons;
      next.chain_angle_deg = 120.0;
      if (preset === 'DarkMode') {
        next.bg_color = '#1e293b';
        next.fg_color = '#f8fafc';
      } else {
        next.bg_color = '#ffffff';
        next.fg_color = '#0f172a';
      }
    }
    setForm(next);
  };

  const handleApply = () => {
    store.applyJournalPreset(form.preset, undefined, scaleCoordinates);
    store.setDocumentStyle(form);
    setIsOpen(false);
  };

  const tabs: { id: SettingsTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'geometry', label: t('plugin.doc_settings.tab_geometry', 'Drawing Geometry'), icon: Compass },
    { id: 'labels', label: t('plugin.doc_settings.tab_labels', 'Atom Labels'), icon: Type },
    { id: 'indicators', label: t('plugin.doc_settings.tab_indicators', 'Indicators'), icon: Eye },
    { id: 'colors', label: t('plugin.doc_settings.tab_colors', 'Presets & Colors'), icon: Palette },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-xl overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Sliders className="w-4 h-4 text-sky-600" />
            <span>{t('plugin.doc_settings.title', 'Document Drawing & Layout Settings')}</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
            title={t('action.close', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-slate-200 bg-slate-100/50 px-4 pt-1 gap-1 text-xs">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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

        <div className="p-5 max-h-[420px] overflow-y-auto text-xs text-slate-700 space-y-4">
          {activeTab === 'geometry' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.bond_length', 'Bond Length (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="20"
                    max="100"
                    value={form.bond_length}
                    onChange={e => setForm({ ...form, bond_length: parseFloat(e.target.value) || 42 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.bond_length_hint', 'ACS standard: 42 px (14.4 pt)')}
                  </p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.chain_angle', 'Chain Angle (°):')}
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="60"
                    max="180"
                    value={form.chain_angle_deg}
                    onChange={e => setForm({ ...form, chain_angle_deg: parseFloat(e.target.value) || 120 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.chain_angle_hint', 'sp³ standard: 120°')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.line_width', 'Line Width (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    max="5"
                    value={form.bond_stroke_width}
                    onChange={e => setForm({ ...form, bond_stroke_width: parseFloat(e.target.value) || 1.8 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.line_width_hint', 'ACS standard: 1.8 px (0.6 pt)')}
                  </p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.bold_width', 'Bold Width (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.2"
                    min="2"
                    max="12"
                    value={form.bold_width}
                    onChange={e => setForm({ ...form, bold_width: parseFloat(e.target.value) || 5.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.bold_width_hint', 'Wedged & bold bonds: 5.5 px (2.0 pt)')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.bond_spacing', 'Double Bond Spacing (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.2"
                    min="2"
                    max="12"
                    value={form.double_bond_spacing}
                    onChange={e => setForm({ ...form, double_bond_spacing: parseFloat(e.target.value) || 4.8 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.bond_spacing_hint', 'Parallel offset: 4.8 px (18% of length)')}
                  </p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.hash_spacing', 'Hash Spacing (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.2"
                    min="1.5"
                    max="8"
                    value={form.hash_spacing}
                    onChange={e => setForm({ ...form, hash_spacing: parseFloat(e.target.value) || 3.0 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.hash_spacing_hint', 'Stereo hash step: 3.0 px')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'labels' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.label_size', 'Atom Label Size (pt):')}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="6"
                    max="28"
                    value={form.atom_font_size}
                    onChange={e => setForm({ ...form, atom_font_size: parseFloat(e.target.value) || 11.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.label_size_hint', 'Standard Arial 10 pt (~11.5 render size)')}
                  </p>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.label_margin', 'Label Clearance Margin (px):')}
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="3"
                    max="20"
                    value={form.atom_label_margin}
                    onChange={e => setForm({ ...form, atom_label_margin: parseFloat(e.target.value) || 9.5 })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {t('plugin.doc_settings.label_margin_hint', 'Bond clipping clearance radius')}
                  </p>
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
                  <span className="font-medium text-slate-700">
                    {t('plugin.doc_settings.show_terminal_c', 'Show Terminal Carbons (e.g. -CH₃)')}
                  </span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  {t('plugin.doc_settings.show_terminal_c_desc', 'Displays terminal methyl groups explicitly as CH₃ for educational and presentation diagrams.')}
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
                  <span className="font-medium text-slate-700">
                    {t('plugin.doc_settings.show_stereo', 'Compute & Display CIP (R/S) and (E/Z) Stereochemistry')}
                  </span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  {t('plugin.doc_settings.show_stereo_desc', 'Evaluates Cahn-Ingold-Prelog priorities on chiral centers and renders stereochemical descriptors.')}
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
                  <span className="font-medium text-slate-700">
                    {t('plugin.doc_settings.show_atom_nums', 'Show Atom Numbers (1, 2, 3...)')}
                  </span>
                </label>
                <p className="text-[10px] text-slate-500 pl-6">
                  {t('plugin.doc_settings.show_atom_nums_desc', 'Renders topological indices next to each atom for ¹H-NMR / ¹³C-NMR assignment.')}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block font-medium text-slate-800">
                    {t('plugin.doc_settings.journal_presets_label', 'Official Journal Specifications (21 Presets):')}
                  </label>
                  <button
                    onClick={() => store.browseStationeryFile(false)}
                    className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded border border-slate-200 font-medium transition-colors"
                  >
                    {t('plugin.doc_settings.browse_stationery', 'Browse Style Sheet (.cds / .cdxml)...')}
                  </button>
                </div>
                <div className="max-h-56 overflow-y-auto grid grid-cols-3 gap-2 pr-1 border border-slate-100 rounded-lg p-1.5 bg-slate-50/40">
                  {STATIONERY_OFFICIAL_PRESETS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handlePresetSelect(p.id)}
                      className={`p-2 rounded-lg border text-left transition-all bg-white ${
                        form.preset === p.id
                          ? 'border-sky-500 bg-sky-50/80 text-sky-900 font-semibold ring-1 ring-sky-500/30'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium truncate">{getStationeryDisplayName(p)}</span>
                        <span className="text-[9px] px-1 py-0.2 bg-slate-100 text-slate-500 rounded">{p.category}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                        {getStationeryDescription(p)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={scaleCoordinates}
                  onChange={e => setScaleCoordinates(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                />
                <span>
                  {t('plugin.doc_settings.scale_coords', 'Scale existing coordinates proportionally to new bond length')}
                </span>
              </label>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.stroke_color', 'Stroke & Label Color:')}
                  </label>
                  <div className="flex items-center gap-2">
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
                  <label className="block font-medium text-slate-800 mb-1">
                    {t('plugin.doc_settings.bg_color', 'Canvas Background Color:')}
                  </label>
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

        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => handlePresetSelect('ACS1996')}
            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t('plugin.doc_settings.reset_acs', 'Reset to ACS 1996')}
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors text-xs"
            >
              {t('action.cancel', 'Cancel')}
            </button>
            <button
              onClick={handleApply}
              className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
            >
              <Check className="w-3.5 h-3.5" />
              {t('plugin.doc_settings.apply_doc', 'Apply to Document')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
