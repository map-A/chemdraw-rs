import React, { useState } from 'react';
import { Sparkles, Terminal, Play } from 'lucide-react';
import { useTranslation } from '@/i18n';

export interface TemplatePanelProps {
  onRunAction?: (param: string) => void;
}

export const TemplatePanel: React.FC<TemplatePanelProps> = ({ onRunAction }) => {
  const { t } = useTranslation();
  const [inputVal, setInputVal] = useState(() => t('plugin.template_demo.sample_param', 'Sample parameter'));
  const [logs, setLogs] = useState<string[]>(() => [
    t('plugin.template_demo.mounted_log', 'Template Feature Panel Mounted'),
  ]);

  const handleExecute = () => {
    const msg = `[${new Date().toLocaleTimeString()}] ${t('plugin.template_demo.triggered_log', 'Triggered action: {val}', { val: inputVal })}`;
    setLogs((prev) => [msg, ...prev]);
    onRunAction?.(inputVal);
  };

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>{t('plugin.template_demo.title', 'Feature Panel')}</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-slate-500 text-[11px]">
          {t('plugin.template_demo.desc', 'Dynamically mounted from the plugin ui/ directory without host hardcoding.')}
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded text-xs focus:outline-hidden focus:border-sky-500"
            placeholder={t('plugin.template_demo.placeholder', 'Enter parameter...')}
          />
          <button
            onClick={handleExecute}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded font-medium flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>{t('plugin.template_demo.run', 'Run')}</span>
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 mb-1">
            <Terminal className="w-3 h-3" />
            <span>{t('plugin.template_demo.logs', 'Execution Logs')}</span>
          </div>
          <div className="bg-slate-900 text-slate-200 font-mono text-[10px] p-2.5 rounded-lg h-36 overflow-y-auto space-y-1">
            {logs.map((log, idx) => (
              <div key={idx} className="leading-relaxed">
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePanel;
