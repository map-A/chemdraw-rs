import React, { useState } from 'react';
import { Terminal, Trash2, Copy, Check } from 'lucide-react';
import { useTranslation } from '../../i18n';

export const OutputPanel: React.FC = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    '[ChemDraw System] Workbench initialized successfully.',
    '[ChemDraw Engine] Loaded layout model aligned with GPUI BSP Tree.',
    '[ChemDraw Ready] Ready for drawing and analysis.',
  ]);

  const handleClear = () => {
    setLogs([]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(logs.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 text-slate-200 font-mono text-xs select-text overflow-hidden">
      {/* Mini toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-950/60 border-b border-slate-800 text-[11px] text-slate-400 select-none">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-sky-400" />
          <span>{t('output.channel', 'Channel: ChemDraw System')}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 hover:text-slate-100 transition-colors"
            title={t('common.copy', 'Copy')}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={handleClear}
            className="flex items-center gap-1 hover:text-rose-400 transition-colors"
            title={t('common.clear', 'Clear Output')}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Log lines container */}
      <div className="flex-1 overflow-auto p-3 space-y-1">
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">{t('output.empty', 'No output logs.')}</div>
        ) : (
          logs.map((line, idx) => (
            <div key={idx} className="leading-relaxed">
              <span className="text-slate-500 mr-2">{idx + 1}</span>
              <span>{line}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
