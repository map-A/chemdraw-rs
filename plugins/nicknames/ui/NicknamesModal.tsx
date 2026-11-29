import React, { useState, useEffect, useCallback, useRef } from 'react';
import { documentStore } from '@/store';
import {
  docExtractSelectedFragment,
  nicknameQueryPage,
  nicknameListCategories,
  nicknameSave,
  nicknameDelete,
  nicknameGetPreview,
  type SelectedFragmentDto,
  type NicknameRecordDto,
} from '@/api/modules/documentSession';

export const NicknamesModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [nicknames, setNicknames] = useState<NicknameRecordDto[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPageInput, setJumpPageInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'list' | 'capture'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [categories, setCategories] = useState<string[]>(['ALL']);

  // Selection & Structure Preview Popover State
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<NicknameRecordDto | null>(null);
  const [popoverPos, setPopoverPos] = useState<{ top: number; left: number } | null>(null);
  const [previewSvg, setPreviewSvg] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const previewCache = useRef<Map<string, string>>(new Map());
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Capture selection state
  const [extractedData, setExtractedData] = useState<SelectedFragmentDto | null>(null);
  const [chosenAttachId, setChosenAttachId] = useState<number | null>(null);
  const [captureName, setCaptureName] = useState('');
  const [captureCategory, setCaptureCategory] = useState('自定义 (Custom)');
  const [isExtracting, setIsExtracting] = useState(false);

  const activeDoc = documentStore.activeDoc;
  const searchDebounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  // Debounce search input by 300ms
  useEffect(() => {
    if (searchDebounceTimerRef.current) {
      clearTimeout(searchDebounceTimerRef.current);
    }
    searchDebounceTimerRef.current = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);

    return () => {
      if (searchDebounceTimerRef.current) {
        clearTimeout(searchDebounceTimerRef.current);
      }
    };
  }, [searchQuery]);

  // Load distinct categories from SQLite
  const loadCategories = useCallback(async () => {
    try {
      const cats = await nicknameListCategories();
      setCategories(['ALL', ...cats]);
    } catch {
      // ignore
    }
  }, []);

  // Fetch structure preview SVG
  const fetchPreview = useCallback(async (item: NicknameRecordDto) => {
    if (previewCache.current.has(item.id)) {
      setPreviewSvg(previewCache.current.get(item.id)!);
      setIsPreviewLoading(false);
      return;
    }
    setIsPreviewLoading(true);
    setPreviewSvg(null);
    try {
      const svg = await nicknameGetPreview(item.id);
      if (svg) {
        previewCache.current.set(item.id, svg);
        setPreviewSvg(svg);
      }
    } catch {
      // ignore
    } finally {
      setIsPreviewLoading(false);
    }
  }, []);

  // Load paginated nicknames from SQLite
  const loadPage = useCallback(async (
    targetPage: number,
    targetPageSize: number,
    search: string,
    category: string
  ) => {
    setIsLoading(true);
    try {
      const res = await nicknameQueryPage(targetPage, targetPageSize, search, category);
      setNicknames(res.items);
      setTotalCount(res.total);
      setTotalPages(Math.max(1, res.total_pages));
      // Scroll table to top on page change
      if (tableContainerRef.current) {
        tableContainerRef.current.scrollTop = 0;
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch page whenever page, pageSize, debouncedSearch, selectedCategory changes
  useEffect(() => {
    if (isOpen) {
      loadPage(page, pageSize, debouncedSearch, selectedCategory);
    }
  }, [isOpen, page, pageSize, debouncedSearch, selectedCategory, loadPage]);

  const handleCaptureSelection = useCallback(async () => {
    const curDoc = documentStore.activeDoc;
    if (!curDoc || curDoc.selectedAtomIds.size === 0) {
      setActiveTab('list');
      return;
    }
    setIsExtracting(true);
    setActiveTab('capture');
    try {
      const atomIds: number[] = Array.from(curDoc.selectedAtomIds);
      const res = await docExtractSelectedFragment(curDoc.id, atomIds);
      if (res) {
        setExtractedData(res);
        setChosenAttachId(res.suggested_attachment_atom_id ?? (res.molecule.atoms[0]?.id ?? null));
      }
    } catch {
      // ignore
    } finally {
      setIsExtracting(false);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      loadCategories();
      const curDoc = documentStore.activeDoc;
      if (curDoc && curDoc.selectedAtomIds.size > 0) {
        handleCaptureSelection();
      } else {
        setActiveTab('list');
      }
    };
    window.addEventListener('chemdraw-open-nicknames-editor', handleOpen);
    return () => window.removeEventListener('chemdraw-open-nicknames-editor', handleOpen);
  }, [loadCategories, handleCaptureSelection]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleSaveCaptured = async () => {
    if (!captureName.trim() || !extractedData) return;
    const newRecord: NicknameRecordDto = {
      id: `custom_${Date.now()}`,
      name: captureName.trim(),
      category: captureCategory,
      formula: 'Custom',
      smiles: extractedData.smiles,
      cdxml: null,
      attachment_atom_id: chosenAttachId ?? null,
      is_builtin: false,
      updated_at: Math.floor(Date.now() / 1000),
    };

    try {
      await nicknameSave(newRecord);
      await loadCategories();
      setPage(1);
      await loadPage(1, pageSize, debouncedSearch, selectedCategory);
    } catch {
      // ignore
    }

    setCaptureName('');
    setExtractedData(null);
    setActiveTab('list');
  };

  const handleDelete = async (id: string) => {
    try {
      await nicknameDelete(id);
      if (nicknames.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        await loadPage(page, pageSize, debouncedSearch, selectedCategory);
      }
      await loadCategories();
    } catch {
      // ignore
    }
  };

  // Stamp into canvas: Mode A (Abbreviation label) or Mode B (Expanded Fragment)
  const handleInsert = async (item: NicknameRecordDto, mode: 'superatom' | 'fragment') => {
    const curDoc = documentStore.activeDoc;
    if (!curDoc) return;
    const targetPos: [number, number] = [350, 300];
    const attachAtomId = curDoc.selectedAtomIds.size === 1
      ? Array.from(curDoc.selectedAtomIds)[0]
      : undefined;

    try {
      if (mode === 'superatom') {
        await documentStore.applyChemTool({
          action: 'StampSuperatom',
          payload: {
            label: item.name,
            target_pos: targetPos,
            pos: targetPos,
            attach_atom_id: attachAtomId,
          },
        });
      } else {
        await documentStore.applyChemTool({
          action: 'StampFragment',
          payload: {
            fragment_id: item.name.toLowerCase(),
            fragment_type: item.name.toLowerCase(),
            target_pos: targetPos,
            pos: targetPos,
            attach_atom_id: attachAtomId,
          },
        });
      }
      setIsOpen(false);
    } catch {
      // ignore
    }
  };

  const handleJumpPage = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseInt(jumpPageInput, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      setPage(p);
      setJumpPageInput('');
    }
  };

  // Row Hover / Click handler for Preview Popover & Row Selection
  const handleRowMouseEnter = (e: React.MouseEvent<HTMLTableRowElement>, item: NicknameRecordDto) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    const rect = e.currentTarget.getBoundingClientRect();
    hoverTimerRef.current = setTimeout(() => {
      const popoverWidth = 240;
      const popoverHeight = 220;
      let left = rect.right + 12;
      if (left + popoverWidth > window.innerWidth - 16) {
        left = Math.max(16, rect.left - popoverWidth - 12);
      }
      let top = Math.max(16, Math.min(rect.top - 20, window.innerHeight - popoverHeight - 16));

      setPopoverPos({ top, left });
      setHoveredItem(item);
      fetchPreview(item);
    }, 200);
  };

  const handleRowMouseLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setHoveredItem(null);
    }, 150);
  };

  const handleRowClick = (e: React.MouseEvent<HTMLTableRowElement>, item: NicknameRecordDto) => {
    setSelectedId(item.id);
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    const rect = e.currentTarget.getBoundingClientRect();
    const popoverWidth = 240;
    const popoverHeight = 220;
    let left = rect.right + 12;
    if (left + popoverWidth > window.innerWidth - 16) {
      left = Math.max(16, rect.left - popoverWidth - 12);
    }
    const top = Math.max(16, Math.min(rect.top - 20, window.innerHeight - popoverHeight - 16));

    setPopoverPos({ top, left });
    setHoveredItem(item);
    fetchPreview(item);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in p-4">
      <div
        style={{
          width: '74vw',
          minWidth: '600px',
          maxWidth: '880px',
          height: '66vh',
          minHeight: '380px',
          maxHeight: '620px',
        }}
        className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs"
      >
        {/* Header */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-800">
              Nicknames & Chemical Dictionary (化学基团缩写词典 - SQLite)
            </span>
            <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono">
              共 {totalCount} 组基团词条
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1 text-sm leading-none"
            title="关闭窗口"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-100/60 px-5 pt-2 gap-4 text-xs font-medium text-slate-600 shrink-0">
          <button
            onClick={() => setActiveTab('list')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'list'
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-800'
            }`}
          >
            基团词典列表 ({totalCount})
          </button>
          <button
            onClick={handleCaptureSelection}
            className={`pb-2 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'capture'
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-800'
            }`}
          >
            <span>+ 从画布选区捕获定义</span>
            {activeDoc && activeDoc.selectedAtomIds.size > 0 && (
              <span className="px-1.5 py-0.2 bg-sky-100 text-sky-800 rounded-full text-[10px]">
                {activeDoc.selectedAtomIds.size} 原子已选
              </span>
            )}
          </button>
        </div>

        {/* Body Content */}
        <div
          style={{ minHeight: 0, flex: '1 1 0%' }}
          className="flex flex-col p-4 overflow-hidden"
        >
          {activeTab === 'list' ? (
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="flex flex-col"
            >
              {/* Filter Bar (shrink-0) */}
              <div className="flex items-center gap-2.5 shrink-0 mb-2.5">
                <input
                  type="text"
                  placeholder="检索缩写代码、分子式或分类 (如 Boc, Ts, 芳基, Ala)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-md text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="px-2.5 py-1.5 border border-slate-300 rounded-md bg-white text-xs text-slate-700 focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c === 'ALL' ? '全部分类' : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Table List (minHeight: 0, flex: 1 1 0% - strictly bounded, scrollable) */}
              <div
                ref={tableContainerRef}
                style={{ minHeight: 0, flex: '1 1 0%' }}
                className="border border-slate-200 rounded-lg overflow-y-auto bg-white relative select-text"
              >
                {isLoading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-xs text-slate-500 z-20">
                    <span className="animate-pulse">正在从 SQLite 数据库加载基团词典...</span>
                  </div>
                ) : null}

                {nicknames.length === 0 && !isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                    <span className="text-sm">未找到匹配的基团缩写词条</span>
                    <span className="text-[11px] mt-1 text-slate-400">可尝试调整检索关键词或分类筛选条件</span>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-600 sticky top-0 border-b border-slate-200 font-medium z-10 shadow-2xs">
                      <tr>
                        <th className="py-2 px-3.5 bg-slate-100">缩写 (Nickname)</th>
                        <th className="py-2 px-2.5 bg-slate-100">分类</th>
                        <th className="py-2 px-2.5 bg-slate-100">化学式 / SMILES</th>
                        <th className="py-2 px-2.5 bg-slate-100">来源</th>
                        <th className="py-2 px-3.5 text-right bg-slate-100">插入画布</th>
                        <th className="py-2 px-2.5 text-center bg-slate-100">管理</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {nicknames.map((n) => {
                        const isSelected = selectedId === n.id;
                        return (
                          <tr
                            key={n.id}
                            onClick={(e) => handleRowClick(e, n)}
                            onMouseEnter={(e) => handleRowMouseEnter(e, n)}
                            onMouseLeave={handleRowMouseLeave}
                            className={`transition-colors cursor-pointer group select-none ${
                              isSelected
                                ? 'bg-sky-50/90 text-sky-950 font-semibold ring-1 ring-inset ring-sky-300 shadow-2xs'
                                : 'hover:bg-slate-50/80 text-slate-700'
                            }`}
                          >
                            <td className="py-2 px-3.5 font-mono font-bold">
                              <div className="flex items-center gap-1.5">
                                {isSelected ? (
                                  <span className="w-1.5 h-3 bg-sky-600 rounded-full inline-block shrink-0 animate-in fade-in duration-100" />
                                ) : (
                                  <span className="w-1.5 h-3 inline-block shrink-0" />
                                )}
                                <span className={isSelected ? 'text-sky-800' : 'text-sky-700'}>
                                  {n.name}
                                </span>
                              </div>
                            </td>
                            <td className="py-2 px-2.5 text-slate-500 text-[11px]">{n.category}</td>
                            <td
                              className="py-2 px-2.5 font-mono text-[11px] text-slate-500 max-w-[200px] truncate"
                              title={n.smiles || n.formula || ''}
                            >
                              {n.smiles || n.formula || '-'}
                            </td>
                            <td className="py-2 px-2.5">
                              {n.is_builtin ? (
                                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                  ChemDraw内置
                                </span>
                              ) : (
                                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded">
                                  用户自定义
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3.5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleInsert(n, 'superatom');
                                  }}
                                  className="px-2 py-0.8 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded text-[11px] font-medium transition-colors"
                                  title="作为文字缩写图元插入 (-Label)"
                                >
                                  缩写
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleInsert(n, 'fragment');
                                  }}
                                  className="px-2 py-0.8 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded text-[11px] font-medium transition-colors"
                                  title="展开为原子骨架插入画布"
                                >
                                  展开骨架
                                </button>
                              </div>
                            </td>
                            <td className="py-2 px-2.5 text-center">
                              {!n.is_builtin && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(n.id);
                                  }}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded px-1.5 py-0.5 text-[11px] transition-colors"
                                  title="删除此自定义基团"
                                >
                                  删除
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Pagination Controls (shrink-0 pinned below table) */}
              <div className="shrink-0 mt-2.5 pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-white">
                <div className="flex items-center gap-3">
                  <span>
                    第 <strong className="text-slate-800">{page}</strong> / <strong>{totalPages}</strong> 页
                    （本页 <strong>{nicknames.length}</strong> 条，共 <strong>{totalCount}</strong> 条）
                  </span>
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="text-slate-400">每页:</span>
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setPage(1);
                      }}
                      className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs text-slate-700 focus:outline-none"
                    >
                      <option value={10}>10 条/页</option>
                      <option value={20}>20 条/页</option>
                      <option value={50}>50 条/页</option>
                      <option value={100}>100 条/页</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPage(1)}
                    disabled={page <= 1 || isLoading}
                    className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[11px]"
                    title="首页"
                  >
                    首页
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1 || isLoading}
                    className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    上一页
                  </button>
                  <span className="px-2 py-1 font-mono text-sky-700 font-bold bg-sky-50 border border-sky-200 rounded min-w-[28px] text-center">
                    {page}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages || isLoading}
                    className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    下一页
                  </button>
                  <button
                    onClick={() => setPage(totalPages)}
                    disabled={page >= totalPages || isLoading}
                    className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[11px]"
                    title="末页"
                  >
                    末页
                  </button>

                  {/* Quick Jump Page */}
                  <form onSubmit={handleJumpPage} className="flex items-center gap-1 ml-2 text-[11px]">
                    <span className="text-slate-400">跳至</span>
                    <input
                      type="number"
                      min={1}
                      max={totalPages}
                      value={jumpPageInput}
                      onChange={(e) => setJumpPageInput(e.target.value)}
                      placeholder={page.toString()}
                      className="w-12 px-1.5 py-0.5 border border-slate-300 rounded text-center text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                    />
                    <span className="text-slate-400">页</span>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            /* Capture Mode Panel */
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="overflow-y-auto"
            >
              {isExtracting ? (
                <div className="py-20 text-center text-slate-500">正在分析画布选区拓扑与连接位点...</div>
              ) : !extractedData ? (
                <div className="py-16 text-center text-slate-400 space-y-2">
                  <div className="text-sm font-medium">画布上未检测到选中的化学图元</div>
                  <div className="text-xs">请先在画布中使用套索或框选工具选中分子片段，然后打开此面板。</div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full items-start">
                  {/* Left: Fragment Preview & Attachment Point Selector */}
                  <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 flex flex-col items-center">
                    <div className="text-xs font-semibold text-slate-700 mb-2 w-full text-left">
                      片段结构预览与连接位点 (Attachment Point):
                    </div>
                    <div
                      className="w-full h-48 bg-white border border-slate-200 rounded-lg flex items-center justify-center p-3 mb-3 overflow-hidden shadow-2xs"
                      dangerouslySetInnerHTML={{ __html: extractedData.svg_preview }}
                    />
                    <div className="w-full text-xs text-slate-600 flex items-center justify-between">
                      <span className="font-medium">建议连接原子位点:</span>
                      <select
                        value={chosenAttachId ?? ''}
                        onChange={(e) => setChosenAttachId(Number(e.target.value))}
                        className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs ml-1 focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      >
                        {extractedData.molecule.atoms.map((a) => (
                          <option key={a.id} value={a.id}>
                            原子 #{a.id} ({a.element})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Right: Metadata Form */}
                  <div className="space-y-4 bg-white p-4 border border-slate-200 rounded-lg">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">缩写代码 (Nickname/Symbol):</label>
                      <input
                        type="text"
                        placeholder="如 PMB, Fmoc, Dan"
                        value={captureName}
                        onChange={(e) => setCaptureName(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs font-mono focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">分类 (Category):</label>
                      <select
                        value={captureCategory}
                        onChange={(e) => setCaptureCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      >
                        <option value="自定义 (Custom)">自定义 (Custom)</option>
                        <option value="保护基 (Protecting)">保护基 (Protecting)</option>
                        <option value="芳基 (Aryl)">芳基 (Aryl)</option>
                        <option value="酰基 (Acyl)">酰基 (Acyl)</option>
                        <option value="硅基 (Silyl)">硅基 (Silyl)</option>
                        <option value="离去基 (Leaving Group)">离去基 (Leaving Group)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-500 text-[11px] mb-1">自动解析 SMILES 拓扑:</label>
                      <div className="font-mono text-[11px] bg-slate-100 text-slate-700 p-2.5 rounded-md break-all select-all border border-slate-200">
                        {extractedData.smiles || 'N/A'}
                      </div>
                    </div>

                    <button
                      onClick={handleSaveCaptured}
                      disabled={!captureName.trim()}
                      className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white rounded-lg font-medium text-xs transition-colors shadow-xs"
                    >
                      ✓ 保存为基团缩写并存入 SQLite
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-slate-500 text-[11px] shrink-0">
          <span>数据库：SQLite 权威持久化存储（当前第 {page}/{totalPages} 页，共 {totalCount} 组词条）。</span>
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-md font-medium shadow-xs transition-colors text-xs"
          >
            关闭 (Close)
          </button>
        </div>
      </div>

      {/* Floating Structure Preview Popover Tooltip */}
      {hoveredItem && popoverPos && (
        <div
          style={{ top: popoverPos.top, left: popoverPos.left }}
          className="fixed z-50 w-64 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-200/90 p-3 text-slate-800 animate-in fade-in zoom-in-95 duration-150 pointer-events-none select-none"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-sm text-sky-700">{hoveredItem.name}</span>
              <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 px-1.5 py-0.2 rounded font-medium">
                {hoveredItem.category}
              </span>
            </div>
            <span className="text-[10px] text-slate-400">
              {hoveredItem.is_builtin ? 'ChemDraw 内置' : '用户自定义'}
            </span>
          </div>

          {/* SVG Structure Preview Box */}
          <div className="w-full h-32 bg-slate-50/80 border border-slate-200/80 rounded-lg flex items-center justify-center p-2 my-2.5 overflow-hidden">
            {isPreviewLoading ? (
              <div className="flex flex-col items-center gap-1.5 text-slate-400">
                <span className="w-4 h-4 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                <span className="text-[10px]">渲染化学图元结构...</span>
              </div>
            ) : previewSvg ? (
              <div
                className="w-full h-full flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            ) : (
              <span className="text-[11px] text-slate-400">暂无结构图元预览</span>
            )}
          </div>

          <div className="space-y-1 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">SMILES:</span>
              <span className="font-mono text-slate-700 truncate max-w-[150px]" title={hoveredItem.smiles || '无'}>
                {hoveredItem.smiles || 'N/A'}
              </span>
            </div>
            {hoveredItem.formula && hoveredItem.formula !== 'Custom' && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">分子式:</span>
                <span className="font-mono text-slate-700">{hoveredItem.formula}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
