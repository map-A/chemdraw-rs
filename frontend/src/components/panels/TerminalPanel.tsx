import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { useDocumentStore } from '../../store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { loadPreset } from '@plugins/template_library/ui';
import { pasteSmiles } from '@/plugin/pluginSdk';
import { executeWasmAction } from '../../plugin/wasmDispatcher';
import { Terminal as TerminalIcon, Play, Trash2, Copy, Check } from 'lucide-react';

interface LogEntry {
  id: string;
  type: 'info' | 'success' | 'warn' | 'cmd';
  time: string;
  text: string;
}

export const TerminalPanel: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const [inputVal, setInputVal] = useState('');
  const [copied, setCopied] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init_1',
      type: 'info',
      time: new Date().toLocaleTimeString(),
      text: 'ChemDraw-RS v0.2.0 Native Core [Rust + WGPU] initialized.',
    },
    {
      id: 'init_2',
      type: 'info',
      time: new Date().toLocaleTimeString(),
      text: 'Tauri IPC backend bridge connected. Chemical computing delegated to Rust.',
    },
    {
      id: 'init_3',
      type: 'success',
      time: new Date().toLocaleTimeString(),
      text: 'Workspace ready. Type chemical SMILES or command (try: "help", "benzene", "formula").',
    },
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (text: string, type: LogEntry['type'] = 'info') => {
    const entry: LogEntry = {
      id: `log_${Date.now()}_${Math.random()}`,
      type,
      time: new Date().toLocaleTimeString(),
      text,
    };
    setLogs(prev => [...prev, entry]);
  };

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;
    setInputVal('');

    addLog(`chemdraw> ${cmd}`, 'cmd');

    const lower = cmd.toLowerCase();
    if (lower === 'clear' || lower === 'cls') {
      setLogs([]);
      return;
    }
    if (lower === 'help') {
      addLog('Available commands:');
      addLog('  smiles <string>   - Parse and load SMILES structure onto canvas');
      addLog('  clean             - Force-directed 2D structure clean up via Rust');
      addLog('  formula           - Print current Hill formula & MW from Rust engine');
      addLog('  benzene / aspirin - Load chemical preset molecule');
      addLog('  clear             - Clear terminal logs');
      return;
    }
    if (lower === 'formula') {
      addLog(`Formula: ${spec.chemStats.raw_formula} (${spec.chemStats.subscript_formula})`);
      addLog(`MW: ${spec.chemStats.formatted_mw}`);
      return;
    }
    if (lower === 'clean') {
      await executeWasmAction('struct.cleanup');
      addLog('Structure force-directed 2D cleaned up via Rust backend.', 'success');
      return;
    }
    if (lower === 'benzene' || lower === 'aspirin') {
      await loadPreset(lower);
      addLog(`Loaded preset: ${lower}`, 'success');
      return;
    }
    if (lower.startsWith('smiles ')) {
      const smiles = cmd.slice(7).trim();
      try {
        await pasteSmiles(smiles);
        addLog(`Imported SMILES "${smiles}" onto canvas.`, 'success');
      } catch (err: any) {
        addLog(`Error parsing SMILES: ${err?.message || err}`, 'warn');
      }
      return;
    }

    addLog(`Unknown command: "${cmd}". Type "help" for a list of commands.`, 'warn');
  };

  const copyAll = () => {
    const text = logs.map(l => `[${l.time}] ${l.text}`).join('\n');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full bg-slate-50 text-slate-800 flex flex-col font-mono text-xs select-text overflow-hidden">
      {/* Terminal mini header bar */}
      <div className="h-7 px-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between shrink-0 select-none text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-sky-600" />
          <span className="text-slate-700 font-semibold">1: zsh / chemdraw-engine</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={copyAll}
            className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors"
            title={t('terminal.copy', 'Copy All')}
          >
            {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
          </button>
          <button
            onClick={() => setLogs([])}
            className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors"
            title={t('terminal.clear', 'Clear Terminal')}
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Terminal Output logs */}
      <div className="flex-1 p-3 overflow-y-auto space-y-1 font-mono text-[11px] leading-relaxed bg-slate-50">
        {logs.map(log => {
          let color = 'text-slate-700';
          if (log.type === 'success') color = 'text-emerald-600 font-medium';
          else if (log.type === 'warn') color = 'text-amber-600 font-medium';
          else if (log.type === 'cmd') color = 'text-sky-700 font-semibold';

          return (
            <div key={log.id} className="flex items-start gap-2">
              <span className="text-slate-400 select-none shrink-0 text-[10px]">{log.time}</span>
              <span className={`break-all ${color}`}>{log.text}</span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Terminal command input line */}
      <form
        onSubmit={handleCommand}
        className="h-8 px-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
      >
        <span className="text-emerald-600 font-bold select-none text-[11px]">chemdraw❯</span>
        <input
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          placeholder={t('terminal.placeholder', 'Enter chemical command or SMILES... (type help)')}
          className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder-slate-400 text-[11px] font-mono"
        />
        <button
          type="submit"
          className="text-slate-400 hover:text-sky-600 p-1"
          title={t('terminal.execute', 'Execute Command')}
        >
          <Play className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
};
