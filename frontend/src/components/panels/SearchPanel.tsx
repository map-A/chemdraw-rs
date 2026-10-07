import React, { useState, useMemo } from 'react';
import {
  Search,
  Replace,
  ChevronDown,
  ChevronRight,
  Circle,
  Link,
  FileCode,
  CaseSensitive,
  WholeWord,
  Regex,
  RefreshCw,
  Check,
} from 'lucide-react';
import { useMoleculeStore } from '../../store/moleculeStore';

export const SearchPanel: React.FC = () => {
  const store = useMoleculeStore();
  const mol = store.getMolecule();

  const [query, setQuery] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [showReplace, setShowReplace] = useState(false);
  const [matchCase, setMatchCase] = useState(false);
  const [matchWhole, setMatchWhole] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  // Collapsed sections in results
  const [collapsedAtoms, setCollapsedAtoms] = useState(false);
  const [collapsedBonds, setCollapsedBonds] = useState(false);
  const [collapsedDocs, setCollapsedDocs] = useState(false);

  const queryTrimmed = query.trim();

  // Test match helper
  const isMatch = (target: string): boolean => {
    if (!queryTrimmed) return false;
    if (useRegex) {
      try {
        const regex = new RegExp(queryTrimmed, matchCase ? '' : 'i');
        return regex.test(target);
      } catch {
        return false;
      }
    }
    const t = matchCase ? target : target.toLowerCase();
    const q = matchCase ? queryTrimmed : queryTrimmed.toLowerCase();
    if (matchWhole) {
      return t === q;
    }
    return t.includes(q);
  };

  // Matched Atoms
  const matchedAtoms = useMemo(() => {
    if (!queryTrimmed) return [];
    return mol.atoms.filter(a => {
      return (
        isMatch(a.element) ||
        isMatch(String(a.id)) ||
        (a.charge !== 0 && isMatch(String(a.charge)))
      );
    });
  }, [mol.atoms, queryTrimmed, matchCase, matchWhole, useRegex]);

  // Matched Bonds
  const matchedBonds = useMemo(() => {
    if (!queryTrimmed) return [];
    return mol.bonds.filter(b => {
      return isMatch(b.bond_type) || isMatch(String(b.id));
    });
  }, [mol.bonds, queryTrimmed, matchCase, matchWhole, useRegex]);

  // Matched Documents
  const matchedDocs = useMemo(() => {
    if (!queryTrimmed) return [];
    const docs = store.getAllDocuments();
    return docs.filter(d => {
      return isMatch(d.fileName) || (d.filePath && isMatch(d.filePath));
    });
  }, [store.documents, store.revision, queryTrimmed, matchCase, matchWhole, useRegex]);

  const totalMatches = matchedAtoms.length + matchedBonds.length + matchedDocs.length;

  // Replace Atom Element
  const handleReplaceAtom = (atomId: number) => {
    if (!replaceText.trim()) return;
    const newElement = replaceText.trim() as any;
    const updatedAtoms = mol.atoms.map(a =>
      a.id === atomId ? { ...a, element: newElement } : a
    );
    store.setMolecule({ ...mol, atoms: updatedAtoms });
  };

  // Replace All Atoms
  const handleReplaceAllAtoms = () => {
    if (!replaceText.trim()) return;
    const newElement = replaceText.trim() as any;
    const matchedIds = new Set(matchedAtoms.map(a => a.id));
    const updatedAtoms = mol.atoms.map(a =>
      matchedIds.has(a.id) ? { ...a, element: newElement } : a
    );
    store.setMolecule({ ...mol, atoms: updatedAtoms });
  };

  return (
    <div className="w-full h-full flex flex-col bg-white select-none text-slate-700 text-xs font-sans">
      {/* Header with Search & Replace inputs */}
      <div className="p-2 border-b border-slate-200/80 bg-slate-50/60 space-y-1.5 shrink-0">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
          <span>全局搜索 (Search)</span>
          <button
            onClick={() => {
              setQuery('');
              setReplaceText('');
            }}
            className="p-1 hover:bg-slate-200/60 rounded text-slate-400 hover:text-slate-700 transition-colors"
            title="清空搜索 (Clear Search)"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>

        {/* Search input line */}
        <div className="relative flex items-center">
          <button
            onClick={() => setShowReplace(!showReplace)}
            className="p-1 -ml-1 text-slate-400 hover:text-slate-700 transition-colors"
            title={showReplace ? '隐藏替换 (Hide Replace)' : '展开替换 (Show Replace)'}
          >
            {showReplace ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
          <div className="relative flex-1 flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 pointer-events-none" />
            <input
              type="text"
              placeholder="搜索原子元素、键型、文档..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-7 pr-20 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-sky-500 focus:border-sky-500 placeholder:text-slate-400"
            />
            {/* Search toggles: Aa, \b, .* */}
            <div className="absolute right-1 flex items-center gap-0.5">
              <button
                onClick={() => setMatchCase(!matchCase)}
                className={`p-1 rounded text-[10px] transition-colors ${
                  matchCase
                    ? 'bg-sky-100 text-sky-700 font-bold border border-sky-300'
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
                title="区分大小写 (Match Case)"
              >
                <CaseSensitive className="w-3 h-3" />
              </button>
              <button
                onClick={() => setMatchWhole(!matchWhole)}
                className={`p-1 rounded text-[10px] transition-colors ${
                  matchWhole
                    ? 'bg-sky-100 text-sky-700 font-bold border border-sky-300'
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
                title="全字匹配 (Match Whole Word)"
              >
                <WholeWord className="w-3 h-3" />
              </button>
              <button
                onClick={() => setUseRegex(!useRegex)}
                className={`p-1 rounded text-[10px] transition-colors ${
                  useRegex
                    ? 'bg-sky-100 text-sky-700 font-bold border border-sky-300'
                    : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                }`}
                title="使用正则表达式 (Use Regular Expression)"
              >
                <Regex className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Replace input line (collapsible) */}
        {showReplace && (
          <div className="relative flex items-center pl-4">
            <div className="relative flex-1 flex items-center">
              <Replace className="w-3.5 h-3.5 text-slate-400 absolute left-2 pointer-events-none" />
              <input
                type="text"
                placeholder="替换为新原子元素 (如 N, O)..."
                value={replaceText}
                onChange={e => setReplaceText(e.target.value)}
                className="w-full pl-7 pr-16 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-sky-500 focus:border-sky-500 placeholder:text-slate-400"
              />
              <button
                onClick={handleReplaceAllAtoms}
                disabled={!replaceText.trim() || matchedAtoms.length === 0}
                className="absolute right-1 px-1.5 py-0.5 rounded text-[10px] bg-sky-50 hover:bg-sky-100 text-sky-700 font-medium border border-sky-200 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                title="全部替换匹配的原子 (Replace All Atoms)"
              >
                全部替换
              </button>
            </div>
          </div>
        )}

        {/* Result summary */}
        {queryTrimmed && (
          <div className="text-[11px] text-slate-500 flex items-center justify-between px-1 pt-0.5">
            <span>找到 {totalMatches} 个匹配项</span>
          </div>
        )}
      </div>

      {/* Results Tree List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-1">
        {!queryTrimmed ? (
          <div className="h-40 flex flex-col items-center justify-center text-slate-400 text-center px-4">
            <Search className="w-8 h-8 text-slate-300 mb-2" />
            <p className="text-xs">输入化学图元或文档名称开始搜索</p>
            <p className="text-[11px] text-slate-400 mt-1">支持原子元素、键型、文档名匹配</p>
          </div>
        ) : totalMatches === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center text-slate-400 text-center px-4">
            <p className="text-xs">未找到与 "{query}" 匹配的结果</p>
          </div>
        ) : (
          <div className="space-y-1">
            {/* Matched Atoms Section */}
            {matchedAtoms.length > 0 && (
              <div>
                <button
                  onClick={() => setCollapsedAtoms(!collapsedAtoms)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 rounded"
                >
                  <span className="flex items-center gap-1.5">
                    {collapsedAtoms ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <Circle className="w-3 h-3 text-sky-600 fill-sky-200" />
                    匹配原子 (Atoms)
                  </span>
                  <span className="text-[10px] bg-sky-100 text-sky-700 px-1.5 py-0.2 rounded font-mono font-semibold">
                    {matchedAtoms.length}
                  </span>
                </button>

                {!collapsedAtoms && (
                  <div className="pl-4 pr-1 py-0.5 space-y-0.5">
                    {matchedAtoms.map(atom => (
                      <div
                        key={atom.id}
                        className="group flex items-center justify-between px-2 py-1 rounded hover:bg-slate-100 text-slate-700 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-sky-700">{atom.element}</span>
                          <span className="text-[10px] text-slate-400 font-mono">#{atom.id}</span>
                          <span className="text-[10px] text-slate-400">
                            ({atom.pos[0].toFixed(0)}, {atom.pos[1].toFixed(0)})
                          </span>
                          {atom.charge !== 0 && (
                            <span className="text-[10px] text-amber-600 font-bold">
                              {atom.charge > 0 ? `+${atom.charge}` : atom.charge}
                            </span>
                          )}
                        </div>

                        {showReplace && replaceText.trim() && (
                          <button
                            onClick={() => handleReplaceAtom(atom.id)}
                            className="opacity-0 group-hover:opacity-100 px-1.5 py-0.5 rounded text-[10px] bg-white border border-slate-200 hover:bg-sky-50 text-sky-600 transition-all"
                            title="替换此原子"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Matched Bonds Section */}
            {matchedBonds.length > 0 && (
              <div>
                <button
                  onClick={() => setCollapsedBonds(!collapsedBonds)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 rounded"
                >
                  <span className="flex items-center gap-1.5">
                    {collapsedBonds ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <Link className="w-3 h-3 text-emerald-600" />
                    匹配化学键 (Bonds)
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-1.5 py-0.2 rounded font-mono font-semibold">
                    {matchedBonds.length}
                  </span>
                </button>

                {!collapsedBonds && (
                  <div className="pl-4 pr-1 py-0.5 space-y-0.5">
                    {matchedBonds.map(bond => (
                      <div
                        key={bond.id}
                        className="flex items-center justify-between px-2 py-1 rounded hover:bg-slate-100 text-slate-700 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-emerald-700">
                            {bond.bond_type}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">#{bond.id}</span>
                          <span className="text-[10px] text-slate-500">
                            (原子 #{bond.source} → #{bond.target})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Matched Documents Section */}
            {matchedDocs.length > 0 && (
              <div>
                <button
                  onClick={() => setCollapsedDocs(!collapsedDocs)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 rounded"
                >
                  <span className="flex items-center gap-1.5">
                    {collapsedDocs ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <FileCode className="w-3 h-3 text-sky-600" />
                    匹配画稿文档 (Documents)
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded font-mono font-semibold">
                    {matchedDocs.length}
                  </span>
                </button>

                {!collapsedDocs && (
                  <div className="pl-4 pr-1 py-0.5 space-y-0.5">
                    {matchedDocs.map(doc => (
                      <div
                        key={doc.id}
                        onClick={() => {
                          store.setActiveDocument(doc.id);
                          window.dispatchEvent(
                            new CustomEvent('chemdraw-focus-tab', { detail: doc.id })
                          );
                        }}
                        className="flex items-center justify-between px-2 py-1 rounded hover:bg-sky-50 text-slate-700 text-xs cursor-pointer"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileCode className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                          <span className="font-medium text-slate-800 truncate">
                            {doc.fileName}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
