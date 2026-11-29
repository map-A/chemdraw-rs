import React, { useState, useEffect } from 'react';
import {
  pyGetRuntimeInfo,
  pyExecCell,
  pyResetSession,
  type PythonRuntimeInfo,
} from '@/api';
import {
  Play,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Copy,
  Check,
  FileText,
  BookOpen,
  Send,
} from 'lucide-react';

export interface NotebookCell {
  id: string;
  type: 'code' | 'markdown';
  content: string;
  executionCount: number | null;
  isRunning?: boolean;
  output?: {
    stdout: string;
    stderr: string;
    exitCode: number;
    durationMs: number;
    detectedSmiles?: string;
  };
}

const DEFAULT_SESSION_ID = 'chemdraw_jupyter_main';

const INITIAL_CELLS: NotebookCell[] = [
  {
    id: 'cell_md_intro',
    type: 'markdown',
    content: `# 🪐 ChemDraw Interactive Chemical Computing Notebook
内置 **独立 Python 3.11 环境** (由 \`uv\` 隔离管理)，已预置 **\`chemdraw\` (PyO3 原生后端)** 与 **官方 \`rdkit\`**。
执行下方代码，可直接在 ChemDraw 当前主画布 (Layout Canvas) 实时生成与操作化学分子结构。`,
    executionCount: null,
  },
  {
    id: 'cell_code_import',
    type: 'code',
    content: `import chemdraw as cd
import rdkit
from rdkit import Chem
from rdkit.Chem import Descriptors

print("🚀 ChemDraw Python SDK version:", cd.__version__)
print("🧪 Official RDKit version:", rdkit.__version__)

app = cd.connect()
doc = app.active_document
print("📄 Active Canvas Document:", doc.name)`,
    executionCount: null,
  },
  {
    id: 'cell_code_aspirin',
    type: 'code',
    content: `# 1. 构建阿司匹林 (Aspirin) 分子并计算力导向 2D 构象
aspirin = cd.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
aspirin.cleanup_2d()

# 2. 🎯 将分子直接插入到当前 ChemDraw 主画布 Layout 中！
doc.add_molecule(aspirin)

# 3. 打印理化属性
desc = aspirin.descriptors()
print("💊 分子式 (Formula):", desc["formula"])
print(f"⚖️ 平均分子量 (MW): {desc['molecular_weight']:.2f} g/mol")
print(f"🔬 精确质量 (Exact Mass): {desc['exact_mass']:.4f}")
print("✨ 已成功将阿司匹林结构实时插入到 ChemDraw 画布上！")`,
    executionCount: null,
  },
  {
    id: 'cell_code_rdkit',
    type: 'code',
    content: `# 官方 RDKit 互操作：将 chemdraw 分子转为原生 RDKit Mol 并计算理化指标
rdkit_mol = aspirin.to_rdkit()
logp = Descriptors.MolLogP(rdkit_mol)
tpsa = Descriptors.TPSA(rdkit_mol)
print(f"🧪 RDKit 计算 LogP: {logp:.2f}")
print(f"🧪 RDKit 拓扑极性表面积 (TPSA): {tpsa:.2f} Å²")

# 计算 2048-bit Morgan/ECFP4 拓扑分子指纹 (用于 LanceDB 向量检索)
fp = aspirin.morgan_fingerprint(2, 2048)
on_bits = [i for i, b in enumerate(fp) if b]
print(f"🧬 Morgan Fingerprint Active Bits: {len(on_bits)} / 2048")
print(f"前 10 个激活位点索引: {on_bits[:10]}")`,
    executionCount: null,
  },
  {
    id: 'cell_code_add_ring',
    type: 'code',
    content: `# 在主画布上追加标准六元苯环
doc.add_ring("benzene")
print("✨ 已在主画布 Layout 上绘制标准苯环 (Benzene Ring)！")`,
    executionCount: null,
  },
];

export const JupyterPanel: React.FC = () => {
  const [cells, setCells] = useState<NotebookCell[]>(INITIAL_CELLS);
  const [activeCellId, setActiveCellId] = useState<string>(INITIAL_CELLS[1].id);
  const [runtimeInfo, setRuntimeInfo] = useState<PythonRuntimeInfo | null>(null);
  const [kernelStatus, setKernelStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const [copiedCellId, setCopiedCellId] = useState<string | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    pyGetRuntimeInfo()
      .then((info) => {
        if (!isMounted) return;
        setRuntimeInfo(info);
      })
      .catch(() => {
        if (!isMounted) return;
        setKernelStatus('error');
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRunCell = async (cellId: string) => {
    const targetCell = cells.find((c) => c.id === cellId);
    if (!targetCell) return;

    if (targetCell.type === 'markdown') {
      return;
    }

    setKernelStatus('busy');
    setCells((prev) =>
      prev.map((c) => (c.id === cellId ? { ...c, isRunning: true } : c))
    );

    try {
      const res = await pyExecCell(DEFAULT_SESSION_ID, targetCell.content);

      // Detect SMILES in output for chemical action
      let detectedSmiles: string | undefined = undefined;
      const smilesRegex = /([A-Za-z0-9@+\-\[\]\(\)\\=#$:]{4,})/;
      const match = res.stdout.match(smilesRegex);
      if (match && !match[1].includes(' ')) {
        detectedSmiles = match[1];
      }

      setCells((prev) => {
        const nextExecCount =
          Math.max(
            0,
            ...prev.map((c) => (typeof c.executionCount === 'number' ? c.executionCount : 0))
          ) + 1;

        return prev.map((c) => {
          if (c.id === cellId) {
            return {
              ...c,
              isRunning: false,
              executionCount: nextExecCount,
              output: {
                stdout: res.stdout,
                stderr: res.stderr,
                exitCode: res.exit_code,
                durationMs: res.duration_ms,
                detectedSmiles,
              },
            };
          }
          return c;
        });
      });
      setKernelStatus('idle');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setCells((prev) =>
        prev.map((c) => {
          if (c.id === cellId) {
            return {
              ...c,
              isRunning: false,
              output: {
                stdout: '',
                stderr: `Cell execution error: ${msg}`,
                exitCode: -1,
                durationMs: 0,
              },
            };
          }
          return c;
        })
      );
      setKernelStatus('error');
    }
  };

  const handleRunAll = async () => {
    for (const cell of cells) {
      if (cell.type === 'code') {
        await handleRunCell(cell.id);
      }
    }
  };

  const handleRestartKernel = async () => {
    setKernelStatus('busy');
    try {
      await pyResetSession(DEFAULT_SESSION_ID);
      setCells((prev) =>
        prev.map((c) => ({
          ...c,
          executionCount: null,
          isRunning: false,
          output: undefined,
        }))
      );
      setKernelStatus('idle');
    } catch {
      setKernelStatus('error');
    }
  };

  const handleClearOutputs = () => {
    setCells((prev) =>
      prev.map((c) => ({
        ...c,
        executionCount: null,
        output: undefined,
      }))
    );
  };

  const handleAddCell = (type: 'code' | 'markdown', afterId?: string) => {
    const newCell: NotebookCell = {
      id: `cell_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      type,
      content: type === 'code' ? '# Write chemical Python code here\n' : '### Markdown Note\n',
      executionCount: null,
    };

    setCells((prev) => {
      if (!afterId) return [...prev, newCell];
      const idx = prev.findIndex((c) => c.id === afterId);
      if (idx === -1) return [...prev, newCell];
      const copy = [...prev];
      copy.splice(idx + 1, 0, newCell);
      return copy;
    });
    setActiveCellId(newCell.id);
  };

  const handleDeleteCell = (id: string) => {
    if (cells.length <= 1) return;
    setCells((prev) => prev.filter((c) => c.id !== id));
  };

  const handleMoveCell = (id: string, direction: 'up' | 'down') => {
    setCells((prev) => {
      const idx = prev.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    });
  };

  const handleUpdateCellContent = (id: string, content: string) => {
    setCells((prev) =>
      prev.map((c) => (c.id === id ? { ...c, content } : c))
    );
  };

  const handlePasteToCanvas = async (smiles: string) => {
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
    } catch (err: unknown) {
      console.warn('Failed to paste SMILES to canvas:', err);
    }
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCellId(id);
    setTimeout(() => setCopiedCellId(null), 2000);
  };

  const handleInsertSnippet = (key: string) => {
    setSelectedSnippet('');
    let snippet = '';
    if (key === 'aspirin_canvas') {
      snippet = `# 构建阿司匹林并直接输出至画布
aspirin = cd.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
aspirin.cleanup_2d()
doc.add_molecule(aspirin)
print("Aspirin rendered to canvas.")`;
    } else if (key === 'rdkit_logp') {
      snippet = `# 官方 RDKit 物化性质计算
import rdkit
from rdkit import Chem
from rdkit.Chem import Descriptors
m = Chem.MolFromSmiles("c1ccccc1O")
print("Phenol LogP:", Descriptors.MolLogP(m))`;
    } else if (key === 'benzene_ring') {
      snippet = `# 在画布上绘制标准苯环
doc.add_ring("benzene")
print("Benzene ring stamped on canvas.")`;
    } else if (key === 'lancedb') {
      snippet = `# 2048 维分子指纹计算
mol = cd.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
fp = mol.morgan_fingerprint(2, 2048)
print(f"Computed fingerprint vector: {len(fp)} dims")`;
    }

    if (snippet) {
      const newCell: NotebookCell = {
        id: `cell_${Date.now()}_snippet`,
        type: 'code',
        content: snippet,
        executionCount: null,
      };
      setCells((prev) => [...prev, newCell]);
      setActiveCellId(newCell.id);
    }
  };

  const handleExportNotebook = () => {
    const content = cells
      .map((c) => {
        if (c.type === 'markdown') {
          return `"""\n${c.content}\n"""`;
        }
        return c.content;
      })
      .join('\n\n# %%\n');

    const blob = new Blob([content], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chemdraw_notebook.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full h-full bg-slate-50 text-slate-800 flex flex-col font-sans text-xs select-text overflow-hidden">
      {/* Top Kernel & Notebook Action Bar */}
      <div className="h-9 px-3 bg-white border-b border-slate-200 flex items-center justify-between shrink-0 select-none shadow-sm">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-sky-600" />
          <span className="font-semibold text-slate-800 text-[12px]">Jupyter Chemical Notebook</span>

          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono border ${
              kernelStatus === 'busy'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : kernelStatus === 'error'
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                kernelStatus === 'busy'
                  ? 'bg-amber-500 animate-spin'
                  : kernelStatus === 'error'
                  ? 'bg-rose-500'
                  : 'bg-emerald-500 animate-pulse'
              }`}
            />
            Python 3.11 (uv) | chemdraw v0.1.0 | RDKit v2026.09.2
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => handleRunCell(activeCellId)}
            className="flex items-center gap-1 px-2 py-1 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium transition-colors text-[11px]"
            title="Run Selected Cell (Ctrl+Enter)"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Run</span>
          </button>
          <button
            onClick={handleRunAll}
            className="flex items-center gap-1 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded transition-colors text-[11px]"
            title="Run All Code Cells"
          >
            <Play className="w-3 h-3" />
            <span>Run All</span>
          </button>
          <button
            onClick={handleRestartKernel}
            className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded transition-colors"
            title="Restart Python Kernel Session"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleClearOutputs}
            className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded transition-colors"
            title="Clear All Outputs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-slate-200 mx-0.5" />

          <button
            onClick={() => handleAddCell('code', activeCellId)}
            className="flex items-center gap-1 px-1.5 py-1 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded transition-colors text-[11px]"
            title="Add Code Cell"
          >
            <Plus className="w-3 h-3" />
            <span>Code</span>
          </button>
          <button
            onClick={() => handleAddCell('markdown', activeCellId)}
            className="flex items-center gap-1 px-1.5 py-1 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded transition-colors text-[11px]"
            title="Add Markdown Cell"
          >
            <Plus className="w-3 h-3" />
            <span>Markdown</span>
          </button>

          <div className="h-4 w-px bg-slate-200 mx-0.5" />

          <select
            value={selectedSnippet}
            onChange={(e) => handleInsertSnippet(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 text-[11px] outline-none hover:border-slate-300"
          >
            <option value="">✨ Insert Chemical Snippet...</option>
            <option value="aspirin_canvas">Aspirin to Canvas</option>
            <option value="rdkit_logp">RDKit LogP & Descriptors</option>
            <option value="benzene_ring">Stamp Benzene Ring</option>
            <option value="lancedb">Morgan Fingerprint</option>
          </select>

          <button
            onClick={handleExportNotebook}
            className="p-1.5 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded transition-colors"
            title="Export as Python Script (.py)"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Notebook Scrollable Cells Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
        {cells.map((cell, idx) => {
          const isSelected = cell.id === activeCellId;

          return (
            <div
              key={cell.id}
              onClick={() => setActiveCellId(cell.id)}
              className={`rounded-lg border transition-all ${
                isSelected
                  ? 'border-sky-400 bg-white shadow-sm ring-1 ring-sky-200'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              {/* Cell Toolbar Header */}
              <div className="h-7 px-3 bg-slate-50/70 border-b border-slate-100 rounded-t-lg flex items-center justify-between text-[11px] text-slate-500 select-none">
                <div className="flex items-center gap-2">
                  {cell.type === 'code' ? (
                    <span className="font-mono text-sky-700 font-semibold text-[11px]">
                      In [{cell.executionCount ?? (cell.isRunning ? '*' : ' ')}]:
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500 text-[11px]">
                      <FileText className="w-3 h-3 text-slate-400" />
                      Markdown
                    </span>
                  )}
                  {cell.output?.durationMs !== undefined && cell.output.durationMs > 0 && (
                    <span className="text-[10px] text-slate-400 font-mono">
                      {cell.output.durationMs}ms
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 opacity-80 hover:opacity-100">
                  {cell.type === 'code' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRunCell(cell.id);
                      }}
                      className="p-1 hover:bg-slate-200 rounded text-slate-600 hover:text-sky-700 transition-colors"
                      title="Run Cell"
                    >
                      <Play className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyCode(cell.id, cell.content);
                    }}
                    className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors"
                    title="Copy Code"
                  >
                    {copiedCellId === cell.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMoveCell(cell.id, 'up');
                    }}
                    disabled={idx === 0}
                    className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 disabled:opacity-30"
                    title="Move Cell Up"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMoveCell(cell.id, 'down');
                    }}
                    disabled={idx === cells.length - 1}
                    className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 disabled:opacity-30"
                    title="Move Cell Down"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCell(cell.id);
                    }}
                    disabled={cells.length <= 1}
                    className="p-1 hover:bg-rose-100 hover:text-rose-600 rounded text-slate-400 transition-colors disabled:opacity-30"
                    title="Delete Cell"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Cell Input Editor Area */}
              <div className="p-3">
                <textarea
                  value={cell.content}
                  onChange={(e) => handleUpdateCellContent(cell.id, e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleRunCell(cell.id);
                    }
                  }}
                  rows={Math.max(2, cell.content.split('\n').length)}
                  className={`w-full bg-transparent resize-y outline-none font-mono text-[11px] leading-relaxed text-slate-800 border-none ${
                    cell.type === 'markdown' ? 'text-slate-700 italic' : ''
                  }`}
                  placeholder={cell.type === 'code' ? 'Enter Python code...' : 'Enter Markdown...'}
                />
              </div>

              {/* Cell Execution Output Area */}
              {cell.output && (
                <div className="border-t border-slate-100 bg-slate-50/50 p-3 rounded-b-lg font-mono text-[11px] space-y-2">
                  <div className="flex items-center justify-between text-slate-400 select-none text-[10px]">
                    <span className="text-sky-600 font-semibold font-mono">
                      Out [{cell.executionCount}]:
                    </span>
                    <div className="flex items-center gap-2">
                      {cell.output.detectedSmiles && (
                        <button
                          onClick={() => handlePasteToCanvas(cell.output!.detectedSmiles!)}
                          className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded text-[10px] font-sans font-medium transition-colors"
                          title="Paste detected structure to active canvas"
                        >
                          <Send className="w-2.5 h-2.5" />
                          <span>Paste to Canvas</span>
                        </button>
                      )}
                      <span className="text-slate-400">Exit {cell.output.exitCode}</span>
                    </div>
                  </div>

                  {cell.output.stdout && (
                    <pre className="whitespace-pre-wrap break-all text-slate-800 font-mono text-[11px] leading-relaxed">
                      {cell.output.stdout}
                    </pre>
                  )}

                  {cell.output.stderr && (
                    <pre className="whitespace-pre-wrap break-all text-amber-700 bg-amber-50/60 p-2 rounded border border-amber-200 font-mono text-[11px]">
                      {cell.output.stderr}
                    </pre>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
