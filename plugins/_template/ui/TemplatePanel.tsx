import React, { useState } from 'react';
import { Sparkles, Terminal, Play } from 'lucide-react';

export interface TemplatePanelProps {
  onRunAction?: (param: string) => void;
}

export const TemplatePanel: React.FC<TemplatePanelProps> = ({ onRunAction }) => {
  const [inputVal, setInputVal] = useState('示例参数');
  const [logs, setLogs] = useState<string[]>([
    '插件面板已挂载就绪 (Template Feature Mounted)',
  ]);

  const handleExecute = () => {
    const msg = `[${new Date().toLocaleTimeString()}] 触发模板功能: ${inputVal}`;
    setLogs((prev) => [msg, ...prev]);
    onRunAction?.(inputVal);
  };

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700">
      <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>新特性专属面板 (Feature Panel)</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-slate-500 text-[11px]">
          本组件位于当前插件目录的 <code className="bg-slate-100 px-1 py-0.5 rounded text-sky-700">ui/</code> 文件夹下，由宿主动态发现挂载，无需在主程序中硬编码引用。
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded text-xs focus:outline-hidden focus:border-sky-500"
            placeholder="输入参数..."
          />
          <button
            onClick={handleExecute}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded font-medium flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>执行</span>
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 mb-1">
            <Terminal className="w-3 h-3" />
            <span>执行日志与反馈</span>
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
