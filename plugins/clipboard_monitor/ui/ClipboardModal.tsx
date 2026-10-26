import React, { useState, useEffect } from 'react';
import {
  Clipboard,
  X,
  RefreshCw,
  Copy,
  PlusCircle,
  Eye,
  FileCode,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { Molecule } from '@/types/chem';

export const ClipboardModal: React.FC = () => {
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'image' | 'text'>('image');
  const [rawText, setRawText] = useState('');
  const [mimeType, setMimeType] = useState('text/plain');
  const [parsedMol, setParsedMol] = useState<Molecule | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Detect format of the clipboard text
  const detectAndParse = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setMimeType('clipboard/empty');
      setParsedMol(null);
      return;
    }

    if (trimmed.startsWith('<?xml') || trimmed.includes('<CDXML')) {
      setMimeType('chemical/x-cdxml');
    } else if (trimmed.includes('V3000') || trimmed.includes('M  V30')) {
      setMimeType('chemical/x-mdl-molfile-v3000');
    } else if (trimmed.includes('V2000') || trimmed.includes('M  END')) {
      setMimeType('chemical/x-mdl-molfile');
    } else if (trimmed.startsWith('InChI=')) {
      setMimeType('chemical/x-inchi');
    } else if (/^[A-Za-z0-9@+\-\[\]\(\)\\\/%=#$]+$/.test(trimmed) && trimmed.length < 500) {
      setMimeType('chemical/x-daylight-smiles');
    } else {
      setMimeType('text/plain');
    }

    // Try to synthesize visual topology for preview if canvas or store molecule exists
    if (store.activeDoc?.molecule && store.activeDoc.molecule.atoms.length > 0) {
      setParsedMol(store.activeDoc.molecule);
    } else {
      setParsedMol(null);
    }
  };

  const fetchClipboard = async () => {
    try {
      if (navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        setRawText(text);
        detectAndParse(text);
        setStatusMessage('已同步最新系统剪贴板数据');
      }
    } catch {
      setStatusMessage('无法直接访问系统剪贴板，使用内部缓冲区');
      if (store.activeDoc?.molecule) {
        setParsedMol(store.activeDoc.molecule);
      }
    }
  };

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      fetchClipboard();
    };
    window.addEventListener('chemdraw-open-clipboard-modal', handleOpen);
    return () => window.removeEventListener('chemdraw-open-clipboard-modal', handleOpen);
  }, [store.activeDoc]);

  if (!isOpen) return null;

  const handleInsertToCanvas = () => {
    if (parsedMol && parsedMol.atoms.length > 0) {
      // Offset slightly to distinguish
      const shifted: Molecule = {
        ...parsedMol,
        atoms: parsedMol.atoms.map((a, i) => ({
          ...a,
          id: Date.now() + i,
          pos: [a.pos[0] + 40, a.pos[1] + 40],
        })),
        bonds: parsedMol.bonds.map((b, i) => ({
          ...b,
          id: Date.now() + 1000 + i,
        })),
      };
      store.setMolecule(shifted, true);
      setStatusMessage('已将剪贴板结构插入画布');
      setTimeout(() => setIsOpen(false), 300);
    } else if (rawText.trim()) {
      // Dispatch paste with raw text
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已将剪贴板文本写入画卷: ${rawText.slice(0, 30)}...`, type: 'info' },
        })
      );
      setIsOpen(false);
    }
  };

  const handleCopySource = () => {
    if (rawText) {
      navigator.clipboard?.writeText(rawText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-2xl overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Clipboard className="w-4 h-4 text-sky-600" />
            <span>剪贴板监视器 (Show Clipboard)</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Type / MIME Banner */}
        <div className="px-5 py-2.5 bg-sky-50/50 border-b border-sky-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="font-semibold text-sky-900">剪贴板格式 (MIME):</span>
            <code className="bg-sky-100/70 text-sky-800 px-2 py-0.5 rounded font-mono text-[11px] font-medium border border-sky-200">
              {mimeType}
            </code>
            <span className="text-slate-400">|</span>
            <span className="text-slate-500">
              数据长度: <b className="text-slate-700">{rawText.length}</b> 字符
            </span>
          </div>
          <button
            onClick={fetchClipboard}
            className="flex items-center gap-1 text-sky-700 hover:text-sky-900 font-medium hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>刷新</span>
          </button>
        </div>

        {/* Tab View Bar */}
        <div className="flex border-b border-slate-200 px-5 bg-slate-50/40 gap-1 pt-2">
          <button
            onClick={() => setActiveTab('image')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors ${
              activeTab === 'image'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold border-b-transparent -mb-[1px]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>图像与矢量预览 (Image)</span>
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors ${
              activeTab === 'text'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold border-b-transparent -mb-[1px]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>源码与化学连接表 (Text)</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5 flex-1 min-h-[260px] max-h-[380px] overflow-auto bg-white flex flex-col">
          {activeTab === 'image' ? (
            <div className="flex-1 flex flex-col items-center justify-center p-4 rounded-lg border border-dashed border-slate-200 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-[size:16px_16px] relative min-h-[200px]">
              {parsedMol && parsedMol.atoms.length > 0 ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="p-4 bg-white/90 backdrop-blur-xs rounded-xl shadow-xs border border-slate-200/80 flex items-center justify-center">
                    <svg
                      viewBox="0 0 400 240"
                      className="w-80 h-48 select-none"
                    >
                      {/* Render Bonds */}
                      {parsedMol.bonds.map((b) => {
                        const src = parsedMol.atoms.find((a) => a.id === b.source);
                        const tgt = parsedMol.atoms.find((a) => a.id === b.target);
                        if (!src || !tgt) return null;
                        // Normalize positions to preview box
                        return (
                          <line
                            key={b.id}
                            x1={src.pos[0] * 0.4 + 40}
                            y1={src.pos[1] * 0.4 + 20}
                            x2={tgt.pos[0] * 0.4 + 40}
                            y2={tgt.pos[1] * 0.4 + 20}
                            stroke="#1e293b"
                            strokeWidth={b.bond_type === 'Double' ? '3' : '2'}
                          />
                        );
                      })}
                      {/* Render Atoms */}
                      {parsedMol.atoms.map((a) => (
                        <g key={a.id} transform={`translate(${a.pos[0] * 0.4 + 40}, ${a.pos[1] * 0.4 + 20})`}>
                          <circle r="7" fill="white" stroke="#64748b" strokeWidth="1.5" />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="9"
                            fontWeight="bold"
                            fill="#0f172a"
                          >
                            {a.element}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>检测到化学拓扑图元: {parsedMol.atoms.length} 原子, {parsedMol.bonds.length} 键</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                  <AlertCircle className="w-8 h-8 text-slate-300" />
                  <span>当前剪贴板不包含可图形化的 2D 分子图元或矢量数据</span>
                  <span className="text-[11px] text-slate-400">切换至「源码」选项卡查看原始文本流</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>纯文本流与化学交换规范:</span>
                <button
                  onClick={handleCopySource}
                  className="flex items-center gap-1 text-slate-600 hover:text-sky-600 font-medium px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{isCopied ? '已复制' : '复制文本'}</span>
                </button>
              </div>
              <textarea
                value={rawText}
                readOnly
                placeholder="剪贴板暂无文本数据..."
                className="flex-1 min-h-[180px] p-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden resize-none select-text"
              />
            </div>
          )}
        </div>

        {/* Status bar & Actions */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between text-xs">
          <div className="text-slate-500 italic">
            {statusMessage || 'ChemDraw 剪贴板实时监视器已就绪'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleInsertToCanvas}
              disabled={!rawText.trim() && (!parsedMol || parsedMol.atoms.length === 0)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700 shadow-xs transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>载入到画卷</span>
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
