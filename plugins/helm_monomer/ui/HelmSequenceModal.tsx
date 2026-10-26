import React, { useState, useEffect } from 'react';
import {
  X,
  Dna,
  Sparkles,
  Layers,
  ArrowRight,
  Check,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { stampSmiles } from '@/plugin/pluginSdk';

interface HelmSequenceModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const HelmSequenceModal: React.FC<HelmSequenceModalProps> = ({ isOpen: propIsOpen, onClose: propOnClose }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = propIsOpen !== undefined ? propIsOpen : internalOpen;
  const handleClose = () => {
    setInternalOpen(false);
    propOnClose?.();
  };

  const [seqType, setSeqType] = useState<'peptide' | 'rna' | 'dna'>('peptide');
  const [sequenceInput, setSequenceInput] = useState('Ala-Gly-Val-Phe');
  const [polymerize, setPolymerize] = useState(true);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Listen to open events from menu or wasm dispatcher
  useEffect(() => {
    const handleOpen = () => setInternalOpen(true);
    window.addEventListener('open_helm_sequence_builder', handleOpen);
    window.addEventListener('chemdraw-open-helm-sequence-builder', handleOpen);
    return () => {
      window.removeEventListener('open_helm_sequence_builder', handleOpen);
      window.removeEventListener('chemdraw-open-helm-sequence-builder', handleOpen);
    };
  }, []);

  if (!isOpen) return null;

  const PRESETS = [
    { label: '脑啡肽 (Leu-Enkephalin)', type: 'peptide' as const, seq: 'Tyr-Gly-Gly-Phe-Leu' },
    { label: '谷胱甘肽 (Glutathione)', type: 'peptide' as const, seq: 'Glu-Cys-Gly' },
    { label: '催产素环肽片段', type: 'peptide' as const, seq: 'Cys-Tyr-Ile-Gln-Asn-Cys' },
    { label: 'RNA 起始三联体 (AUG)', type: 'rna' as const, seq: 'A-U-G' },
    { label: 'DNA 探针序列', type: 'dna' as const, seq: 'A-T-C-G-G-A' },
  ];

  const handleApplyPreset = (item: typeof PRESETS[0]) => {
    setSeqType(item.type);
    setSequenceInput(item.seq);
  };

  const handleBuild = async () => {
    const input = sequenceInput.trim();
    if (!input) return;

    try {
      if (polymerize) {
        // Construct canonical peptide or oligo SMILES
        let tokens: string[] = [];
        if (input.includes('{') && input.includes('}')) {
          const inner = input.split('{')[1].split('}')[0];
          tokens = inner.split('.').map(s => s.trim()).filter(Boolean);
        } else if (input.includes('-')) {
          tokens = input.split('-').map(s => s.trim()).filter(Boolean);
        } else {
          tokens = input.split('').map(s => s.trim()).filter(Boolean);
        }

        if (seqType === 'peptide') {
          const AA_MAP: Record<string, string> = {
            A: 'C', ALA: 'C',
            R: 'CCCNC(=N)N', ARG: 'CCCNC(=N)N',
            N: 'CC(=O)N', ASN: 'CC(=O)N',
            D: 'CC(=O)O', ASP: 'CC(=O)O',
            C: 'CS', CYS: 'CS',
            E: 'CCC(=O)O', GLU: 'CCC(=O)O',
            Q: 'CCC(=O)N', GLN: 'CCC(=O)N',
            G: '', GLY: '',
            H: 'Cc1c[nH]cn1', HIS: 'Cc1c[nH]cn1',
            I: 'C(C)CC', ILE: 'C(C)CC',
            L: 'CC(C)C', LEU: 'CC(C)C',
            K: 'CCCCN', LYS: 'CCCCN',
            M: 'CCSC', MET: 'CCSC',
            F: 'Cc1ccccc1', PHE: 'Cc1ccccc1',
            P: 'SPECIAL_PRO', PRO: 'SPECIAL_PRO',
            S: 'CO', SER: 'CO',
            T: 'C(C)O', THR: 'C(C)O',
            W: 'Cc1c[nH]c2ccccc12', TRP: 'Cc1c[nH]c2ccccc12',
            Y: 'Cc1ccc(O)cc1', TYR: 'Cc1ccc(O)cc1',
            V: 'C(C)C', VAL: 'C(C)C',
          };

          const smilesParts: string[] = [];
          tokens.forEach((t, i) => {
            const up = t.toUpperCase();
            const sc = AA_MAP[up];
            if (sc === undefined) throw new Error(`未知的多肽残基: ${t}`);

            const isLast = i === tokens.length - 1;
            if (sc === 'SPECIAL_PRO') {
              smilesParts.push(isLast ? 'N1CCC[C@H]1C(=O)O' : 'N1CCC[C@H]1C(=O)');
            } else if (!sc) {
              smilesParts.push(isLast ? 'NCC(=O)O' : 'NCC(=O)');
            } else {
              smilesParts.push(isLast ? `N[C@@H](${sc})C(=O)O` : `N[C@@H](${sc})C(=O)`);
            }
          });

          const fullSmiles = smilesParts.join('');
          await stampSmiles(fullSmiles, undefined, `多肽序列 (${tokens.join('-')})`);
        } else {
          // RNA / DNA
          const isDna = seqType === 'dna';
          const BASE_MAP: Record<string, string> = {
            A: 'n1cnc2c1ncnc2N', ADE: 'n1cnc2c1ncnc2N',
            C: 'n1ccc(N)nc1=O', CYT: 'n1ccc(N)nc1=O',
            G: 'n1c(N)nc2c1nc(=O)[nH]c2=O', GUA: 'n1c(N)nc2c1nc(=O)[nH]c2=O',
            T: 'Cc1c[nH]c(=O)nc1=O', THY: 'Cc1c[nH]c(=O)nc1=O',
            U: 'O=c1cc[nH]c(=O)[nH]1', URA: 'O=c1cc[nH]c(=O)[nH]1',
          };

          const smilesParts: string[] = [];
          tokens.forEach((t, i) => {
            const up = t.toUpperCase();
            const baseSmiles = BASE_MAP[up];
            if (!baseSmiles) throw new Error(`未知的核酸碱基: ${t}`);

            const isLast = i === tokens.length - 1;
            const sugar = isDna
              ? `O[C@H]1C[C@@H](O)[C@H](C${baseSmiles})O1`
              : `O[C@H]1[C@@H](O)[C@@H](O)[C@H](C${baseSmiles})O1`;

            if (isLast) {
              smilesParts.push(sugar);
            } else {
              smilesParts.push(`${sugar}OP(=O)(O)`);
            }
          });

          const fullSmiles = smilesParts.join('');
          await stampSmiles(fullSmiles, undefined, `核酸寡聚体 (${tokens.join('-')})`);
        }
      }

      setStatusMessage({ text: '✓ 已成功构建并置入画卷！', type: 'success' });
      setTimeout(() => {
        handleClose();
      }, 600);
    } catch (err: any) {
      setStatusMessage({ text: `构建失败: ${err.message || err}`, type: 'error' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-teal-700 via-sky-700 to-indigo-800 text-white">
          <div className="flex items-center gap-2">
            <Dna className="w-5 h-5 text-teal-300" />
            <h3 className="text-sm font-semibold tracking-wide">HELM 序列与生物多聚体构建器</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-md text-sky-100 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-700">
          {/* Polymer Type Tabs */}
          <div>
            <label className="block font-medium text-slate-700 mb-1.5">生物大分子类型 (Polymer Type)</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSeqType('peptide')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'peptide'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                多肽 / 蛋白质 (Peptide)
              </button>
              <button
                type="button"
                onClick={() => setSeqType('rna')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'rna'
                    ? 'border-purple-500 bg-purple-50 text-purple-800 ring-2 ring-purple-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                RNA 寡核苷酸
              </button>
              <button
                type="button"
                onClick={() => setSeqType('dna')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'dna'
                    ? 'border-sky-500 bg-sky-50 text-sky-800 ring-2 ring-sky-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                DNA 寡核苷酸
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div>
            <label className="block font-medium text-slate-600 mb-1">常用经典模型预设</label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-[10.5px] text-slate-700 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sequence Input Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-medium text-slate-700">
                序列输入 (支持 3 字母连字符、单字母或 HELM 1.0 记法)
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                例如: Ala-Gly-Val 或 PEPTIDE1&#123;A.G.V&#125;$$$$
              </span>
            </div>
            <textarea
              rows={3}
              value={sequenceInput}
              onChange={(e) => setSequenceInput(e.target.value)}
              placeholder="请输入多肽单体或核酸序列..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 font-mono text-[11px] outline-none"
            />
          </div>

          {/* Options: Polymerization checkbox */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-800">全自动化学键脱水缩合链式聚合</div>
              <div className="text-[10px] text-slate-500">
                开启后按酰胺键（多肽）或 3'-5' 磷酸二酯键（核酸）连接为完整共价分子
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={polymerize}
                onChange={(e) => setPolymerize(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>

          {/* Status message */}
          {statusMessage && (
            <div
              className={`p-2.5 rounded-lg text-xs font-medium ${
                statusMessage.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={handleClose}
            className="px-3.5 py-1.5 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-100 text-xs transition-colors"
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleBuild}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-medium text-xs shadow-2xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>构建并置入画卷</span>
          </button>
        </div>
      </div>
    </div>
  );
};
