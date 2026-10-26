import React, { useState, useMemo, useEffect } from 'react';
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
  Database,
  Sparkles,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import {
  dbSearchDocuments,
  vectorSearchSimilar,
  type DocumentIndexRecord,
  type VectorHit,
} from '../../api/modules/storage';
import { dispatchWasmPluginCommand } from '../../api/modules/wasm_plugins';

export const SearchPanel: React.FC = () => {
  const store = useDocumentStore();
  const mol = store.getMolecule();

  const [query, setQuery] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [showReplace, setShowReplace] = useState(false);
  const [matchCase, setMatchCase] = useState(false);
  const [matchWhole, setMatchWhole] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  // Active view tab
  const [activeTab, setActiveTab] = useState<'all' | 'editor' | 'db' | 'ai'>('all');

  // SQLite and LanceDB states
  const [dbResults, setDbResults] = useState<DocumentIndexRecord[]>([]);
  const [vectorHits, setVectorHits] = useState<VectorHit[]>([]);
  const [isSearchingDb, setIsSearchingDb] = useState(false);
  const [isSearchingVector, setIsSearchingVector] = useState(false);

  // Collapsed sections in results
  const [collapsedAtoms, setCollapsedAtoms] = useState(false);
  const [collapsedBonds, setCollapsedBonds] = useState(false);
  const [collapsedDocs, setCollapsedDocs] = useState(false);
  const [collapsedDb, setCollapsedDb] = useState(false);
  const [collapsedAi, setCollapsedAi] = useState(false);

  const queryTrimmed = query.trim();

  // Test match helper for in-memory items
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

  // Matched Documents (open tabs)
  const matchedDocs = useMemo(() => {
    if (!queryTrimmed) return [];
    const docs = store.getAllDocuments();
    return docs.filter(d => {
      return isMatch(d.fileName) || (d.filePath && isMatch(d.filePath));
    });
  }, [store.documents, store.revision, queryTrimmed, matchCase, matchWhole, useRegex]);

  // Asynchronous Search for SQLite Document Index and LanceDB Vector Store
  useEffect(() => {
    if (!queryTrimmed) {
      setDbResults([]);
      setVectorHits([]);
      return;
    }

    const timer = setTimeout(async () => {
      // 1. Search SQLite Database Index
      setIsSearchingDb(true);
      try {
        const results = await dbSearchDocuments(queryTrimmed, undefined, undefined, 20);
        setDbResults(results);
      } catch (e) {
        console.error('dbSearch error:', e);
      } finally {
        setIsSearchingDb(false);
      }

      // 2. Search LanceDB Vector Index
      setIsSearchingVector(true);
      try {
        const vResults = await vectorSearchSimilar(queryTrimmed, undefined, 10);
        setVectorHits(vResults);
      } catch {
        // Suppress if not valid SMILES query
        setVectorHits([]);
      } finally {
        setIsSearchingVector(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [queryTrimmed]);

  const totalEditorMatches = matchedAtoms.length + matchedBonds.length + matchedDocs.length;
  const totalMatches = totalEditorMatches + dbResults.length + vectorHits.length;

  // Open indexed document from SQLite
  const handleOpenIndexedDoc = async (item: DocumentIndexRecord) => {
    try {
      await store.loadChemicalFile(item.file_path);
    } catch (e) {
      console.error('无法打开索引文档:', e);
    }
  };

  // Import SMILES from LanceDB vector hit
  const handleImportVectorHit = async (hit: VectorHit) => {
    try {
      const res = await dispatchWasmPluginCommand('chemdraw.plugin.structure', {
        command_id: 'struct.name_to_struct',
        args: hit.smiles,
      });
      if (res.success && res.modified_molecule_json) {
        const m = JSON.parse(res.modified_molecule_json);
        store.openMoleculeAsDocument(hit.title || hit.smiles, m);
      }
    } catch (e) {
      console.error('无法解析向量命中结构:', e);
    }
  };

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
              placeholder="搜索原子、键、知识库文档、SMILES..."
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
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setReplaceText('');
                  }}
                  className="p-1 rounded text-[10px] text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="清空搜索 (Clear Search)"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              )}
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

        {/* Search Category Filter Tabs */}
        <div className="flex items-center gap-1 pt-1 border-t border-slate-200/60">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === 'all'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            全部 ({totalMatches})
          </button>
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === 'editor'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            画布 ({totalEditorMatches})
          </button>
          <button
            onClick={() => setActiveTab('db')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === 'db'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Database className="w-2.5 h-2.5" />
            SQLite ({dbResults.length})
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              activeTab === 'ai'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-2.5 h-2.5" />
            LanceDB ({vectorHits.length})
          </button>
        </div>
      </div>

      {/* Results Tree List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-1">
        {!queryTrimmed ? (
          <div className="h-44 flex flex-col items-center justify-center text-slate-400 text-center px-4">
            <Search className="w-8 h-8 text-slate-300 mb-2" />
            <p className="text-xs font-medium text-slate-500">多模态化学检索中心</p>
            <p className="text-[11px] text-slate-400 mt-1">
              支持原子/键图元、SQLite 知识库索引与 LanceDB 向量相似度查询
            </p>
          </div>
        ) : totalMatches === 0 && !isSearchingDb && !isSearchingVector ? (
          <div className="h-40 flex flex-col items-center justify-center text-slate-400 text-center px-4">
            <p className="text-xs">未找到与 "{query}" 匹配的结果</p>
          </div>
        ) : (
          <div className="space-y-1">
            {/* 1. Matched Atoms Section */}
            {(activeTab === 'all' || activeTab === 'editor') && matchedAtoms.length > 0 && (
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
                    {matchedAtoms.slice(0, 100).map(atom => (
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
                    {matchedAtoms.length > 100 && (
                      <div className="text-[10px] text-slate-400 pl-2 py-1 italic">
                        仅展示前 100 条匹配原子（共 {matchedAtoms.length} 条），以确保超大分子流畅响应
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. Matched Bonds Section */}
            {(activeTab === 'all' || activeTab === 'editor') && matchedBonds.length > 0 && (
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
                    {matchedBonds.slice(0, 100).map(bond => (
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
                    {matchedBonds.length > 100 && (
                      <div className="text-[10px] text-slate-400 pl-2 py-1 italic">
                        仅展示前 100 条匹配化学键（共 {matchedBonds.length} 条），以确保超大分子流畅响应
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. Matched Documents (Open Tabs) Section */}
            {(activeTab === 'all' || activeTab === 'editor') && matchedDocs.length > 0 && (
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
                    当前打开标签 (Active Tabs)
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

            {/* 4. SQLite Indexed Documents Section */}
            {(activeTab === 'all' || activeTab === 'db') && dbResults.length > 0 && (
              <div>
                <button
                  onClick={() => setCollapsedDb(!collapsedDb)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 rounded"
                >
                  <span className="flex items-center gap-1.5">
                    {collapsedDb ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <Database className="w-3 h-3 text-amber-600" />
                    SQLite 知识库索引 (Indexed Documents)
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-mono font-semibold">
                    {dbResults.length}
                  </span>
                </button>

                {!collapsedDb && (
                  <div className="pl-3 pr-1 py-1 space-y-1">
                    {dbResults.map(item => (
                      <div
                        key={item.id}
                        onClick={() => handleOpenIndexedDoc(item)}
                        className="group flex flex-col p-2 rounded-md border border-slate-200/80 hover:border-amber-400 hover:bg-amber-50/40 cursor-pointer transition-all"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1.5 truncate">
                            <FileText className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span className="font-semibold text-slate-800 truncate">
                              {item.file_name}
                            </span>
                            <span className="text-[9px] bg-slate-100 text-slate-600 uppercase px-1 py-0.2 rounded font-mono">
                              {item.file_format}
                            </span>
                          </div>
                          <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-amber-600 transition-colors" />
                        </div>

                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                          {item.formula && (
                            <span className="text-slate-700 font-semibold">{item.formula}</span>
                          )}
                          {item.molecular_weight && (
                            <span>{item.molecular_weight.toFixed(2)} g/mol</span>
                          )}
                          <span>({item.atom_count} 原 / {item.bond_count} 键)</span>
                        </div>

                        {item.smiles && (
                          <div className="text-[9px] text-slate-400 font-mono truncate mt-0.5">
                            SMILES: {item.smiles}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. LanceDB AI Vector Search Hits Section */}
            {(activeTab === 'all' || activeTab === 'ai') && vectorHits.length > 0 && (
              <div>
                <button
                  onClick={() => setCollapsedAi(!collapsedAi)}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 rounded"
                >
                  <span className="flex items-center gap-1.5">
                    {collapsedAi ? (
                      <ChevronRight className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    LanceDB 向量相似度检索 (Vector AI)
                  </span>
                  <span className="text-[10px] bg-purple-100 text-purple-800 px-1.5 py-0.2 rounded font-mono font-semibold">
                    {vectorHits.length}
                  </span>
                </button>

                {!collapsedAi && (
                  <div className="pl-3 pr-1 py-1 space-y-1">
                    {vectorHits.map(hit => (
                      <div
                        key={hit.id}
                        onClick={() => handleImportVectorHit(hit)}
                        className="group flex flex-col p-2 rounded-md border border-slate-200/80 hover:border-purple-400 hover:bg-purple-50/40 cursor-pointer transition-all"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1.5 truncate">
                            <Sparkles className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                            <span className="font-semibold text-slate-800 truncate">
                              {hit.title || hit.formula || '结构命中'}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-purple-600 bg-purple-50 px-1 py-0.2 rounded border border-purple-200">
                            距离: {hit.distance.toFixed(3)}
                          </span>
                        </div>

                        <div className="text-[10px] text-slate-600 font-mono truncate">
                          {hit.smiles}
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
