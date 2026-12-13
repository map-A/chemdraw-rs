import React, { useState, useRef, useEffect } from 'react';
import {
  Terminal,
  Play,
  RotateCcw,
  Copy,
  Code2,
  Check,
  Sparkles,
  Layers,
  ChevronDown
} from 'lucide-react';
import { getChemScriptHost } from '../engine/hostBridge';
import { getPyodide, isPyodideLoaded } from '../engine/pythonRunner';

export type ScriptMode = 'python' | 'javascript';

interface PresetScript {
  title: string;
  language: ScriptMode;
  code: string;
}

const PRESET_SCRIPTS: PresetScript[] = [
  {
    title: '🐍 Python: 分子拓扑与描述符计算',
    language: 'python',
    code: `# ChemScript Python API: 提取画布分子并计算分子特征
mol = chemdraw.get_active_molecule()
print("=== [Python ChemScript] 活跃分子拓扑报告 ===")
atoms = mol.get('atoms', [])
bonds = mol.get('bonds', [])
print(f"原子数: {len(atoms)}, 化学键数: {len(bonds)}")

formula = chemdraw.get_formula()
mw = chemdraw.get_molecular_weight()
print(f"化学分子式: {formula}")
print(f"分子量 (MW): {mw:.3f} g/mol")

elem_stats = {}
for a in atoms:
    el = a.get('element', 'C')
    elem_stats[el] = elem_stats.get(el, 0) + 1
print("元素组成:", elem_stats)
`,
  },
  {
    title: '🐍 Python: 批量构建同系物库',
    language: 'python',
    code: `# ChemScript: 批量合成烷烃同系物并置入画布
print("正在通过 Python 生成烷烃系列分子...")
series = [
    ("甲烷 (Methane)", "C"),
    ("乙烷 (Ethane)", "CC"),
    ("丙烷 (Propane)", "CCC"),
    ("异丁烷 (Isobutane)", "CC(C)C"),
    ("新戊烷 (Neopentane)", "CC(C)(C)C"),
]

for name, smiles in series:
    chemdraw.stamp_smiles(smiles, name)
    print(f"✓ 已注入画布: {name} -> {smiles}")

chemdraw.notify("已成功批量置入 5 个烷烃结构！", "success")
`,
  },
  {
    title: '⚡ JS: 坐标包围盒几何分析',
    language: 'javascript',
    code: `// ChemScript JS API: 提取分子坐标并计算几何包围盒
const mol = chemdraw.getActiveMolecule();
if (!mol.atoms || mol.atoms.length === 0) {
  console.warn("画布为空，请先绘制分子！");
} else {
  const xs = mol.atoms.map(a => a.pos[0]);
  const ys = mol.atoms.map(a => a.pos[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const cx = ((minX + maxX) / 2).toFixed(1);
  const cy = ((minY + maxY) / 2).toFixed(1);
  console.log("=== 几何分析 ===");
  console.log("几何质心坐标 (Centroid): (" + cx + ", " + cy + ")");
  console.log("包围盒跨度: " + (maxX - minX).toFixed(1) + " × " + (maxY - minY).toFixed(1) + " pt");
  chemdraw.notify("几何分析完成", "info");
}
`,
  },
  {
    title: '⚡ JS: 苯环与芳香化合物置入',
    language: 'javascript',
    code: `// ChemScript JS API: 快速生成芳香基团
console.log("正在生成经典芳香母核...");
chemdraw.stampSmiles("c1ccccc1", "苯 (Benzene)");
chemdraw.stampSmiles("c1ccccc1O", "苯酚 (Phenol)");
chemdraw.stampSmiles("c1ccc2ccccc2c1", "萘 (Naphthalene)");
console.log("✓ 芳香母核置入完成！");
chemdraw.notify("芳香结构库已置入", "success");
`,
  },
];

export const ChemScriptPanel: React.FC = () => {
  const [activePreset, setActivePreset] = useState(0);
  const [language, setLanguage] = useState<ScriptMode>('python');
  const [scriptCode, setScriptCode] = useState(PRESET_SCRIPTS[0].code);
  const [logs, setLogs] = useState<string[]>([
    'ChemScript 脚本控制台就绪 (Python 3.12 + JavaScript ESNext)',
    '支持调用 chemdraw API 与画布实时交互、批量生成与自动化计算',
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pyodideStatus, setPyodideStatus] = useState<string>(
    isPyodideLoaded() ? 'Python 内核就绪' : 'Python 内核待就绪 (按需加载)'
  );

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleSelectPreset = (idx: number) => {
    setActivePreset(idx);
    const p = PRESET_SCRIPTS[idx];
    setLanguage(p.language);
    setScriptCode(p.code);
  };

  const handleLanguageChange = (mode: ScriptMode) => {
    setLanguage(mode);
    const found = PRESET_SCRIPTS.find(p => p.language === mode);
    if (found) {
      setScriptCode(found.code);
    }
  };

  const handleRunScript = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const host = getChemScriptHost();

    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `\n>>> [${timestamp}] 开始执行 ${language === 'python' ? 'Python' : 'JavaScript'} 脚本...`]);

    const capturedLogs: string[] = [];
    const appendLog = (line: string) => {
      capturedLogs.push(line);
      setLogs(prev => [...prev, line]);
    };

    if (language === 'javascript') {
      const virtualConsole = {
        log: (...args: unknown[]) => {
          appendLog(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        warn: (...args: unknown[]) => {
          appendLog('[WARN] ' + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
        error: (...args: unknown[]) => {
          appendLog('[ERROR] ' + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
        },
      };

      try {
        const runner = new Function('chemdraw', 'console', scriptCode);
        await Promise.resolve(runner(host, virtualConsole));
        appendLog('✓ JavaScript 脚本执行成功 (Status: OK)');
      } catch (err: unknown) {
        const errMsg = err instanceof Error ? err.message : String(err);
        appendLog(`❌ 运行时异常: ${errMsg}`);
      }
    } else {
      // Python runtime (Pyodide)
      try {
        setPyodideStatus('正在准备 Python 解释器...');
        const pyodide = await getPyodide((msg) => {
          setPyodideStatus(msg);
          appendLog(`[Pyodide] ${msg}`);
        });
        setPyodideStatus('Python 3.12 内核已连接');

        // Setup Python stdout/stderr interceptor & chemdraw bridge
        const pyBridge = {
          get_active_molecule: () => host.getActiveMolecule(),
          get_formula: () => host.getFormula(),
          get_molecular_weight: () => host.getMolecularWeight(),
          stamp_smiles: (smiles: string, name?: string) => host.stampSmiles(smiles, name),
          notify: (msg: string, type?: 'info' | 'success' | 'warning' | 'error') =>
            host.notify(msg, type || 'info'),
        };

        pyodide.registerJsModule('chemdraw', pyBridge);

        // Redirect stdout
        pyodide.setStdout({
          batched: (text: string) => {
            appendLog(text);
          },
        });
        pyodide.setStderr({
          batched: (text: string) => {
            appendLog(`[ERROR] ${text}`);
          },
        });

        await pyodide.runPythonAsync(scriptCode);
        appendLog('✓ Python 脚本执行成功 (Status: OK)');
      } catch (err: unknown) {
        const errMsg = err instanceof Error ? err.message : String(err);
        appendLog(`❌ Python 执行异常: ${errMsg}`);
      }
    }

    setIsRunning(false);
  };

  const handleCopyLogs = async () => {
    try {
      await navigator.clipboard.writeText(logs.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white select-none text-xs overflow-hidden">
      {/* Top Header */}
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-emerald-600" />
          <span className="font-bold text-slate-800">Python ChemScript 自动化与批处理控制台</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono">
            {language === 'python' ? 'Python 3.12 (Pyodide Wasm)' : 'JavaScript ESNext'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="flex bg-slate-200 p-0.5 rounded-md">
            <button
              onClick={() => handleLanguageChange('python')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                language === 'python'
                  ? 'bg-white text-emerald-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🐍 Python
            </button>
            <button
              onClick={() => handleLanguageChange('javascript')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                language === 'javascript'
                  ? 'bg-white text-sky-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚡ JavaScript
            </button>
          </div>

          <button
            onClick={() => setLogs([])}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-600 flex items-center gap-1 text-[11px] font-medium transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>清空控制台</span>
          </button>
          <button
            onClick={handleRunScript}
            disabled={isRunning}
            className="px-3.5 py-1 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded font-semibold flex items-center gap-1.5 text-[11px] transition-colors shadow-2xs disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isRunning ? '执行中...' : '运行脚本 (Run)'}</span>
          </button>
        </div>
      </div>

      {/* Preset Script Tabs */}
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-slate-100 bg-slate-50/60 shrink-0 overflow-x-auto">
        <span className="text-[10px] text-slate-400 font-semibold px-1">示例脚本:</span>
        {PRESET_SCRIPTS.map((ps, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectPreset(idx)}
            className={`px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors border shrink-0 ${
              activePreset === idx
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold shadow-2xs'
                : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            {ps.title}
          </button>
        ))}
      </div>

      {/* Split Code Editor & Output Console */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left: Code Editor */}
        <div className="flex-1 flex flex-col border-r border-slate-200 p-2 overflow-hidden bg-slate-900">
          <div className="text-[10px] text-slate-400 font-semibold mb-1 flex items-center justify-between px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              {language === 'python' ? 'Python 源码编辑器:' : 'JavaScript 源码编辑器:'}
            </span>
            <span className="font-mono text-slate-500">{pyodideStatus}</span>
          </div>
          <textarea
            value={scriptCode}
            onChange={e => setScriptCode(e.target.value)}
            className="flex-1 w-full bg-slate-950 text-emerald-300 font-mono text-[11px] p-2.5 rounded-lg border border-slate-800 resize-none focus:outline-none shadow-inner leading-relaxed overflow-y-auto"
            spellCheck={false}
          />
        </div>

        {/* Right: Console Output */}
        <div className="w-full md:w-96 flex flex-col p-2 bg-slate-950 text-slate-100 overflow-hidden shrink-0 border-t md:border-t-0 border-slate-800">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 px-1">
            <div className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold text-slate-300">交互执行终端 (REPL Output)</span>
            </div>
            <button
              onClick={handleCopyLogs}
              className="hover:text-white flex items-center gap-0.5 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? '已复制' : '复制'}</span>
            </button>
          </div>
          <div className="flex-1 font-mono text-[10px] p-2 bg-slate-900 rounded-lg border border-slate-800 overflow-y-auto space-y-1">
            {logs.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith('❌')
                    ? 'text-rose-400'
                    : line.startsWith('✓')
                    ? 'text-emerald-400 font-semibold'
                    : line.startsWith('>>>')
                    ? 'text-sky-400 font-semibold'
                    : line.startsWith('[Pyodide]')
                    ? 'text-amber-400'
                    : 'text-slate-300'
                }
              >
                {line}
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};
