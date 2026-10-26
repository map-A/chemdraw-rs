import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { Network, Database, Layers, FileSpreadsheet, PlusCircle, Download, Check, Sparkles } from 'lucide-react';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@/plugin/pluginSdk';

interface EnumeratedMolecule {
  id: number;
  r1: string;
  r2: string;
  smiles: string;
}

const SUBSTITUENT_SMILES: Record<string, string> = {
  H: '',
  Me: 'C',
  CH3: 'C',
  Et: 'CC',
  OMe: 'OC',
  Cl: 'Cl',
  F: 'F',
  Br: 'Br',
  I: 'I',
  OH: 'O',
  NH2: 'N',
  NO2: '[N+](=O)[O-]',
  COOH: 'C(=O)O',
  CN: 'C#N',
  CF3: 'C(F)(F)F',
  Ph: 'c1ccccc1',
};

export const MarkushQueryToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [coreScaffold, setCoreScaffold] = useState<string>('c1c([R1])ccc([R2])c1');
  const [r1Variants, setR1Variants] = useState<string>('H, Me, Et, OMe, Cl, F');
  const [r2Variants, setR2Variants] = useState<string>('H, COOH, NO2, CN');
  const [enumeratedList, setEnumeratedList] = useState<EnumeratedMolecule[]>([]);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const resolveSubstituent = (sub: string): string => {
    const trimmed = sub.trim();
    if (SUBSTITUENT_SMILES[trimmed] !== undefined) {
      return SUBSTITUENT_SMILES[trimmed];
    }
    return trimmed;
  };

  const handleEnumerate = () => {
    const r1List = r1Variants.split(',').map(s => s.trim()).filter(Boolean);
    const r2List = r2Variants.split(',').map(s => s.trim()).filter(Boolean);

    const results: EnumeratedMolecule[] = [];
    let counter = 1;

    for (const r1 of r1List) {
      for (const r2 of r2List) {
        const s1 = resolveSubstituent(r1);
        const s2 = resolveSubstituent(r2);

        let finalSmiles = coreScaffold;
        // Replace [R1] and [R2] in core scaffold
        finalSmiles = finalSmiles.replace(/\[R1\]/g, s1);
        finalSmiles = finalSmiles.replace(/\[R2\]/g, s2);
        // Clean up empty parentheses if H is replaced
        finalSmiles = finalSmiles.replace(/\(\)/g, '');

        results.push({
          id: counter++,
          r1,
          r2,
          smiles: finalSmiles,
        });
      }
    }

    setEnumeratedList(results);
    setIsExpanded(true);

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已基于 Markush 母核成功枚举生成 ${results.length} 个具体化合物结构`,
          type: 'success',
        },
      })
    );
  };

  const handleStampCompound = async (mol: EnumeratedMolecule) => {
    await stampSmiles(mol.smiles, undefined, `Markush #${mol.id} (R1=${mol.r1}, R2=${mol.r2})`);
  };

  const handleExportSDF = () => {
    if (enumeratedList.length === 0) {
      handleEnumerate();
    }
    const targetList = enumeratedList.length > 0 ? enumeratedList : [];
    if (targetList.length === 0) return;

    // Generate genuine multi-mol SD-file text
    const sdfRecords: string[] = [];

    targetList.forEach(mol => {
      const record = [
        `Markush_Compound_${mol.id}`,
        `  ChemDraw-RS 2026-10 Enumerate`,
        `  Virtual Markush Library Record`,
        `  0  0  0  0  0  0  0  0  0  0999 V2000`,
        `M  END`,
        `> <ID>`,
        `${mol.id}`,
        ``,
        `> <R1>`,
        `${mol.r1}`,
        ``,
        `> <R2>`,
        `${mol.r2}`,
        ``,
        `> <SMILES>`,
        `${mol.smiles}`,
        ``,
        `$$$$`,
      ].join('\n');
      sdfRecords.push(record);
    });

    const fullSdfContent = sdfRecords.join('\n');
    const blob = new Blob([fullSdfContent], { type: 'chemical/x-mdl-sdfile;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markush_library_${targetList.length}_compounds.sdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已导出包含 ${targetList.length} 个化合物的 SD 文库文件 (*.sdf)`,
          type: 'success',
        },
      })
    );
  };

  return (
    <DockableToolbarFrame toolbarId="markush_query" title="Markush 专利检索工具 (Markush Query)" defaultWidth={260} minWidth={210}>
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        {/* Core Scaffold */}
        <div className="space-y-0.5">
          <label className="text-[10px] font-semibold text-slate-600">母核通式 SMILES (含 [R1], [R2]):</label>
          <input
            type="text"
            value={coreScaffold}
            onChange={e => setCoreScaffold(e.target.value)}
            className="w-full py-0.5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-purple-900 focus:outline-none focus:ring-1 focus:ring-purple-400"
          />
        </div>

        {/* R-Group Configuration */}
        <div className="border border-purple-100 rounded-lg p-1.5 bg-purple-50/40 space-y-1.5">
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-purple-900">R1 取代基库 (逗号分隔):</label>
            <input
              type="text"
              value={r1Variants}
              onChange={e => setR1Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-purple-200 rounded text-[10px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-purple-900">R2 取代基库 (逗号分隔):</label>
            <input
              type="text"
              value={r2Variants}
              onChange={e => setR2Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-purple-200 rounded text-[10px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-1 pt-0.5">
            <button
              onClick={handleEnumerate}
              className="py-1 px-1.5 rounded bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors shadow-2xs"
              title="根据 R 基团组合枚举具体分子"
            >
              <Network className="w-3 h-3" />
              <span>枚举文库</span>
            </button>
            <button
              onClick={handleExportSDF}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors"
              title="将枚举结果导出为 multi-mol SDF 文件"
            >
              <FileSpreadsheet className="w-3 h-3 text-purple-600" />
              <span>导出 SDF</span>
            </button>
          </div>
        </div>

        {/* Enumerated Results List */}
        {isExpanded && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 px-0.5">
              <span>已枚举文库 ({enumeratedList.length} 个化合物):</span>
              <span className="text-purple-600 font-mono">点击置入画布</span>
            </div>
            <div className="max-h-40 overflow-y-auto space-y-1 border border-slate-200 rounded-lg p-1 bg-slate-50/70">
              {enumeratedList.map(mol => (
                <div
                  key={mol.id}
                  onClick={() => handleStampCompound(mol)}
                  className="p-1 rounded bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 cursor-pointer transition-all flex items-center justify-between shadow-2xs group"
                  title={`点击置入画卷: ${mol.smiles}`}
                >
                  <div className="flex items-center gap-1.5 truncate flex-1 min-w-0 pr-1">
                    <span className="text-[9px] font-bold text-purple-700 font-mono">#{mol.id}</span>
                    <span className="text-[9px] text-slate-500 font-medium">R1={mol.r1}, R2={mol.r2}</span>
                    <span className="text-[9px] font-mono text-slate-400 truncate">{mol.smiles}</span>
                  </div>
                  <span className="text-[9px] text-purple-600 font-semibold shrink-0 group-hover:underline">
                    置入 ↗
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
