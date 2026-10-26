import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { DrawingBracket } from '@/types/chem';

export const BracketPropertiesModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [targetBracketId, setTargetBracketId] = useState<number | null>(null);

  // Form State
  const [usage, setUsage] = useState<string>('SRU');
  const [repeatPattern, setRepeatPattern] = useState<'HeadToTail' | 'HeadToHead' | 'Either'>('HeadToTail');
  const [flipType, setFlipType] = useState<'NoFlip' | 'Flip' | 'Unspecified'>('NoFlip');
  const [subscript, setSubscript] = useState<string>('n');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ bracketId?: number }>;
      let brkId = customEvent.detail?.bracketId;

      const mol = documentStore.molecule;
      if (!brkId && mol.brackets && mol.brackets.length > 0) {
        brkId = mol.brackets[0].id;
      }

      if (brkId && mol.brackets) {
        const brk = mol.brackets.find((b: DrawingBracket) => b.id === brkId);
        if (brk) {
          setTargetBracketId(brk.id);
          setUsage(brk.usage || 'SRU');
          setRepeatPattern(brk.repeat_pattern || 'HeadToTail');
          setFlipType(brk.flip_type || 'NoFlip');
          setSubscript(brk.subscript || 'n');
        }
      }
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-bracket-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-bracket-properties', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (targetBracketId !== null) {
      documentStore.updateBracket(targetBracketId, {
        usage,
        repeat_pattern: repeatPattern,
        flip_type: flipType,
        subscript: subscript.trim() || undefined,
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[440px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">Bracket Properties (聚合物括号属性)</span>
            {targetBracketId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetBracketId}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1">聚合物与括号用途 (Bracket Usage)</label>
            <select
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <optgroup label="基础聚合物结构 (Basic Polymers)">
                <option value="SRU">SRU (结构重复单元 - n)</option>
                <option value="Mer">Mer (链节 - mer)</option>
                <option value="Monomer">Monomer (聚合单体 - mon)</option>
                <option value="AnyPolymer">Anypolymer (任意大分子 - anyp)</option>
              </optgroup>
              <optgroup label="共聚物 (Copolymers)">
                <option value="Copolymer">Copolymer (通用共聚物 - co)</option>
                <option value="CopolymerAlt">Copolymer, alternating (交替共聚物 - alt)</option>
                <option value="CopolymerBlk">Copolymer, block (嵌段共聚物 - blk)</option>
                <option value="CopolymerRan">Copolymer, random (无规共聚物 - ran)</option>
                <option value="Graft">Graft (接枝共聚物 - grf)</option>
                <option value="Crosslink">Crosslink (网状交联聚合物 - xl)</option>
              </optgroup>
              <optgroup label="混合物与配位 (Mixtures & Complexes)">
                <option value="Component">Component (反应物料平衡组分 - c)</option>
                <option value="MixtureOrd">Mixture, ordered (配比有序混合物 - f)</option>
                <option value="MixtureUnord">Mixture, unordered (任意比例混合物 - mix)</option>
                <option value="Modification">Modification (化学修饰组分 - mod)</option>
                <option value="MultipleGroup">Multiple Group (基团重复倍数 - #)</option>
                <option value="Generic">Generic (通用括号 - 空)</option>
              </optgroup>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-600 mb-1">重复连接方向 (Repeat Pattern)</label>
              <select
                value={repeatPattern}
                onChange={(e) => setRepeatPattern(e.target.value as any)}
                className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
              >
                <option value="HeadToTail">Head-to-Tail (头尾相连)</option>
                <option value="HeadToHead">Head-to-Head (头头相连)</option>
                <option value="Either">Either/Unknown (任意或未知)</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">空间翻转 (Flip Type)</label>
              <select
                value={flipType}
                onChange={(e) => setFlipType(e.target.value as any)}
                className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
              >
                <option value="NoFlip">No Flip (沿主链不翻转)</option>
                <option value="Flip">Flip (沿主链空间翻转)</option>
                <option value="Unspecified">Unspecified (未指定)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">聚合度/标签下标 (Repeat Count / Subscript)</label>
            <input
              type="text"
              value={subscript}
              onChange={(e) => setSubscript(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs focus:outline-none focus:border-sky-500"
              placeholder="例如: n, x, 2-4, 50-100, MW: 50,000"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={() => {
              setUsage('SRU');
              setRepeatPattern('HeadToTail');
              setFlipType('NoFlip');
              setSubscript('n');
            }}
            className="px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            恢复默认 (Use Defaults)
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
            >
              取消 (Cancel)
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
            >
              应用保存 (Apply)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
