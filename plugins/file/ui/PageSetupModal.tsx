import React, { useState, useEffect } from 'react';
import { X, Printer, Layout } from 'lucide-react';

export const PageSetupModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [paperSize, setPaperSize] = useState<'letter' | 'a4' | 'acs' | 'rsc'>('acs');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [margins, setMargins] = useState<'standard' | 'narrow' | 'wide'>('standard');
  const [scale, setScale] = useState<number>(100);
  const [printGrid, setPrintGrid] = useState<boolean>(false);
  const [printTitle, setPrintTitle] = useState<boolean>(true);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('chemdraw-open-page-setup', handleOpen);
    return () => window.removeEventListener('chemdraw-open-page-setup', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleApplyAndPrint = () => {
    setIsOpen(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-lg overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Layout className="w-4 h-4 text-sky-600" />
            <span>页面排版与打印设置 (Page Setup)</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 text-xs text-slate-700">
          {/* Paper Size */}
          <div>
            <label className="block font-semibold text-slate-800 mb-1.5">纸张幅面与标准规范 (Paper Size):</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'acs', label: 'ACS 1996 投稿标准', desc: '8.25 × 11 in (20.96 × 27.94 cm)' },
                { id: 'a4', label: 'ISO A4 标准纸张', desc: '210 × 297 mm (国际通用)' },
                { id: 'letter', label: 'US Letter 标准纸张', desc: '8.5 × 11 in (北美标准)' },
                { id: 'rsc', label: 'RSC 英国皇家化学会', desc: 'A4 规范单/双栏排版' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setPaperSize(item.id as any)}
                  className={`p-2.5 rounded-lg border text-left transition-all ${
                    paperSize === item.id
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

          {/* Orientation & Margins */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-800 mb-1.5">纸张方向 (Orientation):</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setOrientation('portrait')}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-medium transition-all ${
                    orientation === 'portrait'
                      ? 'border-sky-500 bg-sky-50/60 text-sky-800 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  纵向 (Portrait)
                </button>
                <button
                  onClick={() => setOrientation('landscape')}
                  className={`flex-1 py-1.5 px-3 rounded-lg border text-center font-medium transition-all ${
                    orientation === 'landscape'
                      ? 'border-sky-500 bg-sky-50/60 text-sky-800 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  横向 (Landscape)
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1.5">页边距 (Margins):</label>
              <select
                value={margins}
                onChange={e => setMargins(e.target.value as any)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 focus:outline-sky-500"
              >
                <option value="standard">标准边距 (0.5 in / 1.27 cm)</option>
                <option value="narrow">紧凑边距 (0.25 in / 0.63 cm)</option>
                <option value="wide">宽版边距 (1.0 in / 2.54 cm)</option>
              </select>
            </div>
          </div>

          {/* Scale */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-semibold text-slate-800">排版缩放比例 (Scaling):</label>
              <span className="font-mono font-semibold text-sky-600">{scale}%</span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="50"
                max="150"
                step="5"
                value={scale}
                onChange={e => setScale(Number(e.target.value))}
                className="flex-1 accent-sky-600 cursor-pointer"
              />
              <div className="flex gap-1">
                {[80, 100, 120].map(s => (
                  <button
                    key={s}
                    onClick={() => setScale(s)}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                      scale === s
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

          {/* Toggles */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={printGrid}
                onChange={e => setPrintGrid(e.target.checked)}
                className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>打印参考网格点阵 (Include Reference Dots)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={printTitle}
                onChange={e => setPrintTitle(e.target.checked)}
                className="rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
              />
              <span>在页脚打印画稿名称与时间戳 (Include Title & Timestamp Footer)</span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            onClick={() => {
              setPaperSize('acs');
              setOrientation('portrait');
              setMargins('standard');
              setScale(100);
              setPrintGrid(false);
              setPrintTitle(true);
            }}
            className="text-[11px] text-slate-500 hover:text-slate-800 transition-colors"
          >
            恢复默认
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors text-xs"
            >
              取消
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium transition-colors text-xs"
            >
              应用
            </button>
            <button
              onClick={handleApplyAndPrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              应用并打印...
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
