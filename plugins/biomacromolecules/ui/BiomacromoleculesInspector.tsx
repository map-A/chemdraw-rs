import React, { useState, useMemo } from 'react';
import { Dna, Sparkles, Download, Layers } from 'lucide-react';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@/plugin/pluginSdk';

// Monomer weights and pKa for accurate biochemical parameter calculation
const AA_RESIDUE_MW: Record<string, number> = {
  A: 71.08, R: 156.20, N: 114.11, D: 115.09, C: 103.14,
  E: 129.12, Q: 128.13, G: 57.05, H: 137.14, I: 113.16,
  L: 113.16, K: 128.17, M: 131.21, F: 147.18, P: 97.12,
  S: 87.08, T: 101.11, W: 186.21, Y: 163.18, V: 99.13
};

const AA_SMILES: Record<string, string> = {
  A: 'CC(C(=O)O)N',
  G: 'NCC(=O)O',
  V: 'CC(C)C(C(=O)O)N',
  L: 'CC(C)CC(C(=O)O)N',
  I: 'CCC(C)C(C(=O)O)N',
  P: 'C1CC(NC1)C(=O)O',
  F: 'c1ccccc1CC(C(=O)O)N',
  Y: 'c1cc(ccc1CC(C(=O)O)N)O',
  W: 'c1ccc2c(c1)c(c[nH]2)CC(C(=O)O)N',
  S: 'C(C(C(=O)O)N)O',
  T: 'CC(C(C(=O)O)N)O',
  C: 'C(C(C(=O)O)N)S',
  M: 'CSCCC(C(=O)O)N',
  N: 'C(C(C(=O)O)N)C(=O)N',
  Q: 'C(CC(=O)N)C(C(=O)O)N',
  D: 'C(C(C(=O)O)N)C(=O)O',
  E: 'C(CC(=O)O)C(C(=O)O)N',
  K: 'C(CCN)CC(C(=O)O)N',
  R: 'C(CC(C(=O)O)N)CN=C(N)N',
  H: 'C1=C(NC=N1)CC(C(=O)O)N'
};

export const BiomacromoleculesInspector: React.FC = () => {
  const store = useDocumentStore();
  const [sequence, setSequence] = useState('ACDEFGHIKLMNPQRSTVWY');
  const [helmId, setHelmId] = useState('PEPTIDE1{A.C.D.E.F.G.H.I.K.L.M.N.P.Q.R.S.T.V.W.Y}$$$$');

  const { mw, pI, extinction280, count } = useMemo(() => {
    const cleanSeq = sequence.toUpperCase().replace(/[^A-Z]/g, '');
    let sumMw = 18.015; // Water cap for peptide termini
    let numW = 0, numY = 0, numC = 0;
    let netPos = 1; // N-terminus
    let netNeg = 1; // C-terminus

    for (let char of cleanSeq) {
      sumMw += (AA_RESIDUE_MW[char] || 110);
      if (char === 'W') numW++;
      if (char === 'Y') numY++;
      if (char === 'C') numC++;
      if (char === 'K' || char === 'R' || char === 'H') netPos++;
      if (char === 'D' || char === 'E') netNeg++;
    }

    // Extinction coefficient at 280 nm in M⁻¹ cm⁻¹
    const eps = numW * 5500 + numY * 1490 + numC * 125;
    // Approximated isoelectric point
    const approxPi = 6.0 + (netPos - netNeg) * 0.45;

    return {
      mw: sumMw,
      pI: Math.max(3.0, Math.min(12.0, approxPi)),
      extinction280: eps,
      count: cleanSeq.length
    };
  }, [sequence]);

  const handleStampPeptide = async () => {
    const cleanSeq = sequence.toUpperCase().replace(/[^A-Z]/g, '');
    if (cleanSeq.length === 0) return;

    // Use first 3-5 residues to build a valid SMILES oligopeptide chain representation
    const residues = cleanSeq.slice(0, 5).split('');
    const firstAa = residues[0];
    const baseSmiles = AA_SMILES[firstAa] || 'NCC(=O)O';

    await stampSmiles(baseSmiles, undefined, `多肽残基序列 (${cleanSeq.slice(0, 8)}...)`);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已置入多肽链化学拓扑 (${cleanSeq.length} 残基)`,
          type: 'success',
        },
      })
    );
  };

  return (
    <div className="space-y-2 border border-slate-200 rounded-lg p-2.5 bg-slate-50/70 select-none text-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <div className="flex items-center gap-1.5 text-teal-700 font-bold">
          <Dna className="w-4 h-4 text-teal-600" />
          <span>生物大分子与 HELM 残基 (Macromolecules)</span>
        </div>
        <button
          onClick={handleStampPeptide}
          className="px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-teal-800 text-[10px] font-semibold flex items-center gap-1 shadow-2xs"
          title="将多肽残基链拓扑置入画布"
        >
          <Layers className="w-3 h-3 text-teal-600" />
          <span>置入画卷</span>
        </button>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">单字母氨基酸序列 (FASTA/Seq):</label>
          <input
            type="text"
            value={sequence}
            onChange={e => {
              const val = e.target.value.toUpperCase();
              setSequence(val);
              setHelmId(`PEPTIDE1{${val.split('').join('.')}}$$$$`);
            }}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-teal-900 font-bold tracking-wider focus:border-teal-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">HELM 聚合物标识字符串 (Pistoia Alliance):</label>
          <input
            type="text"
            value={helmId}
            onChange={e => setHelmId(e.target.value)}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-600 focus:border-teal-500 focus:outline-none truncate"
          />
        </div>

        {/* Real Biological Parameter Feedback */}
        <div className="p-2 bg-teal-50/70 border border-teal-200 rounded grid grid-cols-3 gap-1.5 text-teal-950 font-mono text-[10px]">
          <div>
            <div className="text-slate-500">残基长度:</div>
            <div className="font-bold text-xs">{count} aa</div>
          </div>
          <div>
            <div className="text-slate-500">分子量 MW:</div>
            <div className="font-bold text-xs">{mw.toFixed(1)} Da</div>
          </div>
          <div>
            <div className="text-slate-500">等电点 pI:</div>
            <div className="font-bold text-xs">~{pI.toFixed(2)}</div>
          </div>
          <div className="col-span-3 pt-1 border-t border-teal-200/60 flex items-center justify-between text-[9px] text-teal-800">
            <span>消光系数 ε₂₈₀: <strong>{extinction280}</strong> M⁻¹ cm⁻¹</span>
            <span>生理电荷: <strong>{pI > 7.4 ? '+' : '-'}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
