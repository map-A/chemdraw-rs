import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { useDocumentStore } from '../../store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { loadPreset } from '@plugins/template_library/ui';
import { executeWasmAction } from '../../plugin/wasmDispatcher';
import {
  pyGetRuntimeInfo,
  pyExecCode,
  type PythonRuntimeInfo,
} from '../../api';
import {
  Terminal as TerminalIcon,
  Play,
  Trash2,
  Copy,
  Check,
} from 'lucide-react';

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
  const [isRunning, setIsRunning] = useState(false);
  const [pythonInfo, setPythonInfo] = useState<PythonRuntimeInfo | null>(null);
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
  ]);

  useEffect(() => {
    let isMounted = true;
    pyGetRuntimeInfo()
      .then((info) => {
        if (!isMounted) return;
        setPythonInfo(info);
        addLog(
          `🐍 Embedded Python: ${info.python_version} (Self-contained via uv)`,
          'info'
        );
        addLog(
          `📦 chemdraw SDK: v${info.chemdraw_sdk_version || '0.1.0'} | ipykernel: ${
            info.ipykernel_available ? 'Ready' : 'Not detected'
          }`,
          'success'
        );
        addLog(
          'Workspace ready. Type chemical command or evaluate Python with "py <expr>".',
          'info'
        );
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const msg = err instanceof Error ? err.message : String(err);
        addLog(`Warning: Failed to query embedded python runtime: ${msg}`, 'warn');
      });

    return () => {
      isMounted = false;
    };
  }, []);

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
    setLogs((prev) => [...prev, entry]);
  };

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd || isRunning) return;
    setInputVal('');

    addLog(`chemdraw> ${cmd}`, 'cmd');

    const lower = cmd.toLowerCase();
    if (lower === 'clear' || lower === 'cls') {
      setLogs([]);
      return;
    }
    if (lower === 'help') {
      addLog('Available commands:');
      addLog('  py <code>         - Execute Python code in embedded runtime (e.g. py 2+2)');
      addLog('  python <script>   - Run Python script in embedded runtime');
      addLog('  packages          - List packages installed in embedded Python');
      addLog('  env / pyenv       - Display embedded Python runtime details');
      addLog('  smiles <string>   - Parse and load SMILES structure onto canvas');
      addLog('  clean             - Force-directed 2D structure clean up via Rust');
      addLog('  formula           - Print current Hill formula & MW from Rust engine');
      addLog('  benzene / aspirin - Load chemical preset molecule');
      addLog('  clear             - Clear terminal logs');
      return;
    }
    if (lower === 'packages' || lower === 'pip list') {
      if (!pythonInfo || pythonInfo.packages.length === 0) {
        addLog('No packages reported or runtime not yet loaded.', 'warn');
      } else {
        addLog(`Installed in embedded Python (${pythonInfo.packages.length} packages):`);
        pythonInfo.packages.forEach((pkg) => addLog(`  • ${pkg}`, 'info'));
      }
      return;
    }
    if (lower === 'env' || lower === 'pyenv') {
      if (pythonInfo) {
        addLog(`Python binary : ${pythonInfo.python_path}`);
        addLog(`Python version: ${pythonInfo.python_version}`);
        addLog(`uv binary path: ${pythonInfo.uv_path || 'Not detected'}`);
        addLog(`chemdraw SDK  : v${pythonInfo.chemdraw_sdk_version || 'N/A'}`);
        addLog(`ipykernel     : ${pythonInfo.ipykernel_available ? 'Installed' : 'Missing'}`);
      } else {
        addLog('Embedded Python runtime info unavailable.', 'warn');
      }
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
        const { documentStore } = await import('@/store/documentStore');
        const ok = await documentStore.pasteSmiles(smiles);
        if (!ok) {
          const stampFn = (window as unknown as { __CHEMDRAW_STAMP_SMILES__?: (s: string) => Promise<void> }).__CHEMDRAW_STAMP_SMILES__;
          if (typeof stampFn === 'function') {
            await stampFn(smiles);
          } else {
            const { pasteSmiles } = await import('@/plugin/pluginSdk');
            await pasteSmiles(smiles);
          }
        }
        addLog(`Imported SMILES "${smiles}" onto canvas.`, 'success');
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        addLog(`Error parsing SMILES: ${msg}`, 'warn');
      }
      return;
    }

    // Python direct execution: starts with 'py ', 'python ', 'python3 ', '>>> ', or direct python statements
    const isPyCommand =
      lower.startsWith('py ') ||
      lower.startsWith('python ') ||
      lower.startsWith('python3 ') ||
      cmd.startsWith('>>> ') ||
      cmd.startsWith('import ') ||
      cmd.startsWith('from ') ||
      cmd.startsWith('print(');

    if (isPyCommand) {
      let pyCode = cmd;
      if (lower.startsWith('py ')) {
        pyCode = cmd.slice(3).trim();
      } else if (lower.startsWith('python ')) {
        pyCode = cmd.slice(7).trim();
      } else if (lower.startsWith('python3 ')) {
        pyCode = cmd.slice(8).trim();
      } else if (cmd.startsWith('>>> ')) {
        pyCode = cmd.slice(4).trim();
      }

      setIsRunning(true);
      try {
        const res = await pyExecCode(pyCode);
        if (res.stdout) {
          const lines = res.stdout.trim().split('\n');
          lines.forEach((l) => addLog(l, 'info'));
        }
        if (res.stderr) {
          const errLines = res.stderr.trim().split('\n');
          errLines.forEach((l) => addLog(l, 'warn'));
        }
        if (res.success) {
          addLog(`[Done in ${res.duration_ms}ms, exit code ${res.exit_code}]`, 'success');
        } else {
          addLog(`[Failed with exit code ${res.exit_code} in ${res.duration_ms}ms]`, 'warn');
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        addLog(`Python execution error: ${msg}`, 'warn');
      } finally {
        setIsRunning(false);
      }
      return;
    }

    addLog(`Unknown command: "${cmd}". Type "help" or run Python with "py <code>".`, 'warn');
  };

  const copyAll = () => {
    const text = logs.map((l) => `[${l.time}] ${l.text}`).join('\n');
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
          <span className="text-slate-700 font-semibold">1: zsh / chemdraw-cli</span>

          {pythonInfo && (
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-sans bg-emerald-50 text-emerald-700 border border-emerald-200"
              title={`Embedded Python: ${pythonInfo.python_path}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Python 3.11 (uv)
            </span>
          )}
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
        {logs.map((log) => {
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
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={
            isRunning
              ? 'Executing...'
              : t('terminal.placeholder', 'Enter command, SMILES, or "py <expr>"... (type help)')
          }
          disabled={isRunning}
          className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder-slate-400 text-[11px] font-mono disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isRunning}
          className="text-slate-400 hover:text-sky-600 p-1 disabled:opacity-50"
          title={t('terminal.execute', 'Execute Command')}
        >
          <Play className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
        </button>
      </form>
    </div>
  );
};
