import React, { useState, useEffect } from 'react';
import { X, Printer, Layout, Check, Grid } from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { PageSetupConfig, PaperSize } from '@/types/chem';
import { useTranslation } from '@/i18n';

export const PageSetupModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState<PageSetupConfig>(() => ({ ...store.currentPageSetup }));

  useEffect(() => {
    const handleOpen = () => {
      setForm({ ...store.currentPageSetup });
      setIsOpen(true);
    };
    window.addEventListener('chemdraw-open-page-setup', handleOpen);
    return () => window.removeEventListener('chemdraw-open-page-setup', handleOpen);
  }, [store.currentPageSetup]);

  if (!isOpen) return null;

  const handleApply = () => {
    store.setPageSetup(form);
    setIsOpen(false);
  };

  const handleApplyAndPrint = () => {
    store.setPageSetup(form);
    setIsOpen(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const paperSizes: { id: PaperSize; label: string; desc: string }[] = [
    {
      id: 'A4',
      label: t('plugin.page_setup.paper_a4', 'ISO A4 Standard'),
      desc: t('plugin.page_setup.paper_a4_desc', '210 × 297 mm (International)'),
    },
    {
      id: 'Letter',
      label: t('plugin.page_setup.paper_letter', 'US Letter Standard'),
      desc: t('plugin.page_setup.paper_letter_desc', '8.5 × 11 in (North America)'),
    },
    {
      id: 'A3',
      label: t('plugin.page_setup.paper_a3', 'ISO A3 Large Format'),
      desc: t('plugin.page_setup.paper_a3_desc', '297 × 420 mm (Poster / Chart)'),
    },
    {
      id: 'B5',
      label: t('plugin.page_setup.paper_b5', 'JIS B5 Monograph'),
      desc: t('plugin.page_setup.paper_b5_desc', '182 × 257 mm'),
    },
  ];

  const totalTiles = (form.tiles_across || 1) * (form.tiles_down || 1);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-lg overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Layout className="w-4 h-4 text-sky-600" />
            <span>{t('plugin.page_setup.title', 'Page Layout & Print Setup')}</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
            title={t('action.close', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs text-slate-700 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block font-semibold text-slate-800 mb-1.5">
              {t('plugin.page_setup.paper_size', 'Paper Size:')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {paperSizes.map(item => (
                <button
                  key={typeof item.id === 'string' ? item.id : 'Custom'}
                  onClick={() => setForm({ ...form, paper_size: item.id })}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    form.paper_size === item.id
                      ? 'border-sky-500 bg-sky-50/60 text-sky-900 shadow-2xs ring-1 ring-sky-500/30'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-semibold">{item.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-800 mb-1.5">
                {t('plugin.page_setup.orientation', 'Orientation:')}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setForm({ ...form, orientation: 'Portrait' })}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-medium transition-all ${
                    form.orientation === 'Portrait'
                      ? 'border-sky-500 bg-sky-50/60 text-sky-800 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t('plugin.page_setup.portrait', 'Portrait')}
                </button>
                <button
                  onClick={() => setForm({ ...form, orientation: 'Landscape' })}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-medium transition-all ${
                    form.orientation === 'Landscape'
                      ? 'border-sky-500 bg-sky-50/60 text-sky-800 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t('plugin.page_setup.landscape', 'Landscape')}
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1.5">
                {t('plugin.page_setup.margins', 'Margins (mm):')}
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400">{t('plugin.page_setup.margin_top', 'T')}</span>
                  <input
                    type="number"
                    value={form.margins?.top_mm ?? 20}
                    onChange={e =>
                      setForm({
                        ...form,
                        margins: { ...form.margins, top_mm: parseFloat(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-transparent text-xs text-slate-700 outline-hidden"
                  />
                </div>
                <div className="flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400">{t('plugin.page_setup.margin_bottom', 'B')}</span>
                  <input
                    type="number"
                    value={form.margins?.bottom_mm ?? 20}
                    onChange={e =>
                      setForm({
                        ...form,
                        margins: { ...form.margins, bottom_mm: parseFloat(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-transparent text-xs text-slate-700 outline-hidden"
                  />
                </div>
                <div className="flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400">{t('plugin.page_setup.margin_left', 'L')}</span>
                  <input
                    type="number"
                    value={form.margins?.left_mm ?? 20}
                    onChange={e =>
                      setForm({
                        ...form,
                        margins: { ...form.margins, left_mm: parseFloat(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-transparent text-xs text-slate-700 outline-hidden"
                  />
                </div>
                <div className="flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 bg-slate-50/50">
                  <span className="text-[10px] text-slate-400">{t('plugin.page_setup.margin_right', 'R')}</span>
                  <input
                    type="number"
                    value={form.margins?.right_mm ?? 20}
                    onChange={e =>
                      setForm({
                        ...form,
                        margins: { ...form.margins, right_mm: parseFloat(e.target.value) || 0 },
                      })
                    }
                    className="w-full bg-transparent text-xs text-slate-700 outline-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-semibold text-slate-800">
                {t('plugin.page_setup.scaling', 'Print Scaling:')}
              </label>
              <span className="font-mono font-semibold text-sky-600">{form.scale_percent}%</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="50"
                max="150"
                step="5"
                value={form.scale_percent}
                onChange={e => setForm({ ...form, scale_percent: Number(e.target.value) })}
                className="flex-1 accent-sky-600 cursor-pointer"
              />
              <div className="flex gap-1">
                {[80, 100, 120].map(s => (
                  <button
                    key={s}
                    onClick={() => setForm({ ...form, scale_percent: s })}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                      form.scale_percent === s
                        ? 'bg-sky-100 border-sky-300 text-sky-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    {s}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50/80 rounded-lg border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-semibold text-slate-800 text-xs">
                <Grid className="w-3.5 h-3.5 text-sky-600" />
                <span>{t('plugin.page_setup.poster_tiling', 'Poster Tiling:')}</span>
              </div>
              <span className="text-[10px] text-slate-500">
                {t('plugin.page_setup.total_tiles', '{count} pages total', { count: totalTiles })}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-600">{t('plugin.page_setup.across', 'Pages Across:')}</span>
                <select
                  value={form.tiles_across || 1}
                  onChange={e => setForm({ ...form, tiles_across: parseInt(e.target.value, 10) || 1, show_page_boundary: true })}
                  className="px-2 py-1 border border-slate-200 rounded text-xs bg-white"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-600">{t('plugin.page_setup.down', 'Pages Down:')}</span>
                <select
                  value={form.tiles_down || 1}
                  onChange={e => setForm({ ...form, tiles_down: parseInt(e.target.value, 10) || 1, show_page_boundary: true })}
                  className="px-2 py-1 border border-slate-200 rounded text-xs bg-white"
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.show_page_boundary}
                onChange={e => setForm({ ...form, show_page_boundary: e.target.checked })}
                className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>{t('plugin.page_setup.show_boundary', 'Show Page Boundary & Crop Marks on Canvas')}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.print_document_title}
                onChange={e => setForm({ ...form, print_document_title: e.target.checked })}
                className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>{t('plugin.page_setup.print_footer', 'Include Document Title & Timestamp Footer')}</span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() =>
              setForm({
                paper_size: 'A4',
                orientation: 'Portrait',
                margins: { top_mm: 20.0, bottom_mm: 20.0, left_mm: 20.0, right_mm: 20.0 },
                scale_percent: 100.0,
                show_page_boundary: false,
                show_tile_grid: false,
                tiles_across: 1,
                tiles_down: 1,
                print_document_title: true,
              })
            }
            className="text-[11px] text-slate-500 hover:text-slate-800 transition-colors"
          >
            {t('plugin.page_setup.reset_defaults', 'Use Defaults')}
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
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium transition-colors text-xs"
            >
              <Check className="w-3.5 h-3.5" />
              {t('action.apply', 'Apply')}
            </button>
            <button
              onClick={handleApplyAndPrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              {t('plugin.page_setup.apply_print', 'Apply & Print...')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
