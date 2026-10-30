import React, { useState } from 'react';
import { Terminal, Play, RotateCcw, Copy, Code2, Check, Sparkles } from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { stampSmiles } from '@/plugin/pluginSdk';

const PRESET_SCRIPTS = [
  {
    title: '分析当前画布分子 (Inspect Active Molecule)',
    code: `// ChemScript JS API: 提取画布分子拓扑与物理化学属性
const mol = chemdraw.getActiveMolecule();
console.log("=== ChemDraw-RS 活跃分子拓扑报告 ===");
console.log("原子总数:", mol.atoms.length);
console.log("化学键总数:", mol.bonds.length);

const elementCounts = {};
mol.atoms.forEach(a => {
  elementCounts[a.element] = (elementCounts[a.element] || 0) + 1;
});
console.log("元素分布:", JSON.stringify(elementCounts));
console.log("分子化学式:", chemdraw.getFormula());
console.log("精确分子量 (MW):", chemdraw.getMolecularWeight().toFixed(3), "g/mol");
`,
  },
  {
    title: '批量生成烷烃同系物 (Alkane Homologs Generator)',
    code: `// ChemScript: 批量合成烷烃同系物并置入画布
console.log("正在生成甲烷至己烷同系物系列...");
const alkanes = [
  { name: "甲烷 (Methane)", smiles: "C" },
  { name: "乙烷 (Ethane)", smiles: "CC" },
  { name: "丙烷 (Propane)", smiles: "CCC" },
  { name: "丁烷 (Butane)", smiles: "CCCC" },
  { name: "戊烷 (Pentane)", smiles: "CCCCC" },
];

for (let item of alkanes) {
  chemdraw.stampSmiles(item.smiles, item.name);
  console.log("✓ 已放置:", item.name, "->", item.smiles);
}
console.log("批量生成完成，共置入 5 个结构！");
`,
  },
  {
    title: '坐标平移与几何正交化 (Center & Translate Coordinates)',
    code: `// ChemScript: 检查坐标包围盒并自动居中
const mol = chemdraw.getActiveMolecule();
if (mol.atoms.length === 0) {
  console.warn("画布为空，请先绘制分子！");
} else {
  const xs = mol.atoms.map(a => a.pos[0]);
  const ys = mol.atoms.map(a => a.pos[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  console.log("分子质心坐标:", cx.toFixed(1), cy.toFixed(1));
  console.log("坐标包围盒跨度:", (Math.max(...xs) - Math.min(...xs)).toFixed(1), "×", (Math.max(...ys) - Math.min(...ys)).toFixed(1));
  console.log("✓ 几何分析完毕");
}
`,
  },
];

export const ChemScriptPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const [activeTab, setActiveTab] = useState(0);
  const [scriptCode, setScriptCode] = useState(PRESET_SCRIPTS[0].code);
  const [logs, setLogs] = useState<string[]>([
    'ChemScript 脚本引擎就绪 (ChemScript V2.4 Automation Environment)',
    '支持调用 chemdraw API 操作分子连接表与画卷',
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (idx: number) => {
    setActiveTab(idx);
    setScriptCode(PRESET_SCRIPTS[idx].code);
  };

  const handleRunScript = async () => {
    setIsRunning(true);
    const newLogs: string[] = [`\n>>> [${new Date().toLocaleTimeString()}] 执行脚本...`];

    const virtualConsole = {
      log: (...args: any[]) => {
        newLogs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
      },
      warn: (...args: any[]) => {
        newLogs.push('[WARN] ' + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
      },
      error: (...args: any[]) => {
        newLogs.push('[ERROR] ' + args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
      },
    };

    const chemdrawApi = {
      getActiveMolecule: () => {
        return store.activeDoc?.molecule || { atoms: [], bonds: [] };
      },
      getFormula: () => {
        return spec.chemStats.subscript_formula || 'N/A';
      },
      getMolecularWeight: () => {
        return spec.chemStats.molecular_weight || 0;
      },
      stampSmiles: (smiles: string, name?: string) => {
        stampSmiles(smiles, undefined, name);
      },
    };

    try {
      const runner = new Function('chemdraw', 'console', scriptCode);
      runner(chemdrawApi, virtualConsole);
      newLogs.push('✓ 执行成功 (Status: OK)');
    } catch (err: any) {
      newLogs.push(`❌ 运行时异常: ${err?.message || String(err)}`);
    }

    setLogs(prev => [...prev, ...newLogs]);
    setIsRunning(false);
  };

  const handleCopyLogs = async () => {
    try {
      await navigator.clipboard.writeText(logs.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white select-none text-xs overflow-hidden">
      {/* Top Header */}
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">ChemScript 自动化宏脚本</span>
        </div>

        <div className="flex items-center gap-1.5">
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
            className="px-3 py-1 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded font-semibold flex items-center gap-1.5 text-[11px] transition-colors shadow-2xs disabled:opacity-50"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>运行脚本 (Run)</span>
          </button>
        </div>
      </div>

      {/* Preset Tabs */}
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-slate-100 bg-slate-50/50 shrink-0 overflow-x-auto">
        {PRESET_SCRIPTS.map((ps, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectPreset(idx)}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors border ${
              activeTab === idx
                ? 'bg-sky-50 text-sky-700 border-sky-300 font-semibold shadow-2xs'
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
        <div className="flex-1 flex flex-col border-r border-slate-200 p-2 overflow-hidden">
          <div className="text-[10px] text-slate-500 font-semibold mb-1 flex items-center justify-between">
            <span>JavaScript / ChemScript 代码区:</span>
            <span className="font-mono text-slate-400">支持 ES6 语法</span>
          </div>
          <textarea
            value={scriptCode}
            onChange={e => setScriptCode(e.target.value)}
            className="flex-1 w-full bg-slate-900 text-sky-300 font-mono text-[11px] p-2.5 rounded-lg border border-slate-800 resize-none focus:outline-none shadow-inner leading-relaxed overflow-y-auto"
            spellCheck={false}
          />
        </div>

        {/* Right: Console Output */}
        <div className="w-full md:w-80 flex flex-col p-2 bg-slate-950 text-slate-100 overflow-hidden shrink-0">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 px-1">
            <div className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-semibold text-slate-300">执行输出终端 (Terminal)</span>
            </div>
            <button
              onClick={handleCopyLogs}
              className="hover:text-white flex items-center gap-0.5"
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
                    : 'text-slate-300'
                }
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
