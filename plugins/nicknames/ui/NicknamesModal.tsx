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
import { useTranslation } from '@/i18n';

export const NicknamesModal: React.FC = () => {
  const { t } = useTranslation();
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

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<NicknameRecordDto | null>(null);
  const [popoverPos, setPopoverPos] = useState<{ top: number; left: number } | null>(null);
  const [previewSvg, setPreviewSvg] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const previewCache = useRef<Map<string, string>>(new Map());
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [extractedData, setExtractedData] = useState<SelectedFragmentDto | null>(null);
  const [chosenAttachId, setChosenAttachId] = useState<number | null>(null);
  const [captureName, setCaptureName] = useState('');
  const [captureCategory, setCaptureCategory] = useState('Custom');
  const [isExtracting, setIsExtracting] = useState(false);

  const activeDoc = documentStore.activeDoc;
  const searchDebounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);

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

  const loadCategories = useCallback(async () => {
    try {
      const cats = await nicknameListCategories();
      setCategories(['ALL', ...cats]);
    } catch {
      // ignore
    }
  }, []);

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
      if (tableContainerRef.current) {
        tableContainerRef.current.scrollTop = 0;
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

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
      const top = Math.max(16, Math.min(rect.top - 20, window.innerHeight - popoverHeight - 16));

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
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-800">
              {t('plugin.nicknames.title', 'Nicknames & Chemical Dictionary (SQLite)')}
            </span>
            <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono">
              {t('plugin.nicknames.total_badge', '{count} entries', { count: totalCount })}
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1 text-sm leading-none"
            title={t('action.close', 'Close')}
          >
            ✕
          </button>
        </div>

        <div className="flex border-b border-slate-200 bg-slate-100/60 px-5 pt-2 gap-4 text-xs font-medium text-slate-600 shrink-0">
          <button
            onClick={() => setActiveTab('list')}
            className={`pb-2 border-b-2 transition-colors ${
              activeTab === 'list'
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-800'
            }`}
          >
            {t('plugin.nicknames.tab_list', 'Dictionary List ({count})', { count: totalCount })}
          </button>
          <button
            onClick={handleCaptureSelection}
            className={`pb-2 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'capture'
                ? 'border-sky-600 text-sky-700 font-semibold'
                : 'border-transparent hover:text-slate-800'
            }`}
          >
            <span>{t('plugin.nicknames.tab_capture', '+ Capture from Selection')}</span>
            {activeDoc && activeDoc.selectedAtomIds.size > 0 && (
              <span className="px-1.5 py-0.2 bg-sky-100 text-sky-800 rounded-full text-[10px]">
                {t('plugin.nicknames.atoms_selected', '{count} atoms selected', {
                  count: activeDoc.selectedAtomIds.size,
                })}
              </span>
            )}
          </button>
        </div>

        <div
          style={{ minHeight: 0, flex: '1 1 0%' }}
          className="flex flex-col p-4 overflow-hidden"
        >
          {activeTab === 'list' ? (
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-2.5 shrink-0 mb-2.5">
                <input
                  type="text"
                  placeholder={t('plugin.nicknames.search_placeholder', 'Search symbol, formula, or category (e.g. Boc, Ts, Aryl, Ala)...')}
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
                      {c === 'ALL' ? t('plugin.nicknames.all_categories', 'All Categories') : c}
                    </option>
                  ))}
                </select>
              </div>

              <div
                ref={tableContainerRef}
                style={{ minHeight: 0, flex: '1 1 0%' }}
                className="border border-slate-200 rounded-lg overflow-y-auto bg-white relative select-text"
              >
                {isLoading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-xs text-slate-500 z-20">
                    <span className="animate-pulse">
                      {t('plugin.nicknames.loading', 'Loading nickname dictionary from SQLite...')}
                    </span>
                  </div>
                ) : null}

                {nicknames.length === 0 && !isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                    <span className="text-sm">{t('plugin.nicknames.empty_title', 'No matching nickname entries found')}</span>
                    <span className="text-[11px] mt-1 text-slate-400">
                      {t('plugin.nicknames.empty_desc', 'Try adjusting your search query or category filter')}
                    </span>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-600 sticky top-0 border-b border-slate-200 font-medium z-10 shadow-2xs">
                      <tr>
                        <th className="py-2 px-3.5 bg-slate-100">{t('plugin.nicknames.col_nickname', 'Nickname')}</th>
                        <th className="py-2 px-2.5 bg-slate-100">{t('plugin.nicknames.col_category', 'Category')}</th>
                        <th className="py-2 px-2.5 bg-slate-100">{t('plugin.nicknames.col_smiles', 'Formula / SMILES')}</th>
                        <th className="py-2 px-2.5 bg-slate-100">{t('plugin.nicknames.col_source', 'Source')}</th>
                        <th className="py-2 px-3.5 text-right bg-slate-100">{t('plugin.nicknames.col_insert', 'Insert')}</th>
                        <th className="py-2 px-2.5 text-center bg-slate-100">{t('plugin.nicknames.col_manage', 'Manage')}</th>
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
                                  {t('plugin.nicknames.builtin', 'Built-in')}
                                </span>
                              ) : (
                                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded">
                                  {t('plugin.nicknames.custom', 'Custom')}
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
                                  title={t('plugin.nicknames.insert_label_tip', 'Insert as superatom label (-Label)')}
                                >
                                  {t('plugin.nicknames.insert_label', 'Label')}
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleInsert(n, 'fragment');
                                  }}
                                  className="px-2 py-0.8 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded text-[11px] font-medium transition-colors"
                                  title={t('plugin.nicknames.insert_expanded_tip', 'Insert as expanded atom skeleton')}
                                >
                                  {t('plugin.nicknames.insert_expanded', 'Expand')}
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
                                  title={t('action.delete', 'Delete')}
                                >
                                  {t('action.delete', 'Delete')}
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

              <div className="shrink-0 mt-2.5 pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-white">
                <div className="flex items-center gap-3">
                  <span>
                    {t('plugin.nicknames.page_info', 'Page {page} / {totalPages} ({shown} shown, {total} total)', {
                      page,
                      totalPages,
                      shown: nicknames.length,
                      total: totalCount,
                    })}
                  </span>
                  <div className="flex items-center gap-1 text-[11px]">
                    <span className="text-slate-400">{t('plugin.nicknames.per_page', 'Per page:')}</span>
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setPage(1);
                      }}
                      className="px-2 py-0.5 bg-white border border-slate-300 rounded text-xs text-slate-700 focus:outline-none"
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPage(1)}
                    disabled={page <= 1 || isLoading}
                    className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[11px]"
                  >
                    {t('plugin.nicknames.first_page', 'First')}
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1 || isLoading}
                    className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    {t('plugin.nicknames.prev_page', 'Prev')}
                  </button>
                  <span className="px-2 py-1 font-mono text-sky-700 font-bold bg-sky-50 border border-sky-200 rounded min-w-[28px] text-center">
                    {page}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages || isLoading}
                    className="px-2.5 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    {t('plugin.nicknames.next_page', 'Next')}
                  </button>
                  <button
                    onClick={() => setPage(totalPages)}
                    disabled={page >= totalPages || isLoading}
                    className="px-2 py-1 border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-[11px]"
                  >
                    {t('plugin.nicknames.last_page', 'Last')}
                  </button>

                  <form onSubmit={handleJumpPage} className="flex items-center gap-1 ml-2 text-[11px]">
                    <span className="text-slate-400">{t('plugin.nicknames.jump_to', 'Go to')}</span>
                    <input
                      type="number"
                      min={1}
                      max={totalPages}
                      value={jumpPageInput}
                      onChange={(e) => setJumpPageInput(e.target.value)}
                      placeholder={page.toString()}
                      className="w-12 px-1.5 py-0.5 border border-slate-300 rounded text-center text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                    />
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{ minHeight: 0, flex: '1 1 0%' }}
              className="overflow-y-auto"
            >
              {isExtracting ? (
                <div className="py-20 text-center text-slate-500">
                  {t('plugin.nicknames.extracting', 'Analyzing selection topology and attachment sites...')}
                </div>
              ) : !extractedData ? (
                <div className="py-16 text-center text-slate-400 space-y-2">
                  <div className="text-sm font-medium">
                    {t('plugin.nicknames.no_selection_title', 'No selected chemical structure detected')}
                  </div>
                  <div className="text-xs">
                    {t('plugin.nicknames.no_selection_desc', 'Select a molecular fragment on the canvas using Lasso or Marquee first, then reopen this tab.')}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full items-start">
                  <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 flex flex-col items-center">
                    <div className="text-xs font-semibold text-slate-700 mb-2 w-full text-left">
                      {t('plugin.nicknames.preview_attachment', 'Fragment Preview & Attachment Point:')}
                    </div>
                    <div
                      className="w-full h-48 bg-white border border-slate-200 rounded-lg flex items-center justify-center p-3 mb-3 overflow-hidden shadow-2xs"
                      dangerouslySetInnerHTML={{ __html: extractedData.svg_preview }}
                    />
                    <div className="w-full text-xs text-slate-600 flex items-center justify-between">
                      <span className="font-medium">
                        {t('plugin.nicknames.attach_atom', 'Attachment Atom:')}
                      </span>
                      <select
                        value={chosenAttachId ?? ''}
                        onChange={(e) => setChosenAttachId(Number(e.target.value))}
                        className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs ml-1 focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      >
                        {extractedData.molecule.atoms.map((a) => (
                          <option key={a.id} value={a.id}>
                            #{a.id} ({a.element})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 bg-white p-4 border border-slate-200 rounded-lg">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">
                        {t('plugin.nicknames.symbol_label', 'Nickname / Symbol:')}
                      </label>
                      <input
                        type="text"
                        placeholder={t('plugin.nicknames.symbol_placeholder', 'e.g. PMB, Fmoc, Dan')}
                        value={captureName}
                        onChange={(e) => setCaptureName(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md text-xs font-mono focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">
                        {t('plugin.nicknames.category_label', 'Category:')}
                      </label>
                      <select
                        value={captureCategory}
                        onChange={(e) => setCaptureCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                      >
                        <option value="Custom">{t('plugin.nicknames.cat_custom', 'Custom')}</option>
                        <option value="Protecting">{t('plugin.nicknames.cat_protecting', 'Protecting Group')}</option>
                        <option value="Aryl">{t('plugin.nicknames.cat_aryl', 'Aryl')}</option>
                        <option value="Acyl">{t('plugin.nicknames.cat_acyl', 'Acyl')}</option>
                        <option value="Silyl">{t('plugin.nicknames.cat_silyl', 'Silyl')}</option>
                        <option value="Leaving Group">{t('plugin.nicknames.cat_leaving', 'Leaving Group')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-500 text-[11px] mb-1">
                        {t('plugin.nicknames.resolved_smiles', 'Resolved SMILES Topology:')}
                      </label>
                      <div className="font-mono text-[11px] bg-slate-100 text-slate-700 p-2.5 rounded-md break-all select-all border border-slate-200">
                        {extractedData.smiles || 'N/A'}
                      </div>
                    </div>

                    <button
                      onClick={handleSaveCaptured}
                      disabled={!captureName.trim()}
                      className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white rounded-lg font-medium text-xs transition-colors shadow-xs"
                    >
                      {t('plugin.nicknames.save_sqlite_btn', 'Save Nickname to SQLite')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-slate-500 text-[11px] shrink-0">
          <span>
            {t('plugin.nicknames.footer_info', 'SQLite persistent storage (Page {page}/{totalPages}, {total} entries)', {
              page,
              totalPages,
              total: totalCount,
            })}
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-md font-medium shadow-xs transition-colors text-xs"
          >
            {t('action.close', 'Close')}
          </button>
        </div>
      </div>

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
              {hoveredItem.is_builtin
                ? t('plugin.nicknames.builtin', 'Built-in')
                : t('plugin.nicknames.custom', 'Custom')}
            </span>
          </div>

          <div className="w-full h-32 bg-slate-50/80 border border-slate-200/80 rounded-lg flex items-center justify-center p-2 my-2.5 overflow-hidden">
            {isPreviewLoading ? (
              <div className="flex flex-col items-center gap-1.5 text-slate-400">
                <span className="w-4 h-4 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                <span className="text-[10px]">
                  {t('plugin.nicknames.rendering_preview', 'Rendering structure preview...')}
                </span>
              </div>
            ) : previewSvg ? (
              <div
                className="w-full h-full flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full"
                dangerouslySetInnerHTML={{ __html: previewSvg }}
              />
            ) : (
              <span className="text-[11px] text-slate-400">
                {t('plugin.nicknames.no_preview', 'No structure preview')}
              </span>
            )}
          </div>

          <div className="space-y-1 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">SMILES:</span>
              <span className="font-mono text-slate-700 truncate max-w-[150px]" title={hoveredItem.smiles || 'N/A'}>
                {hoveredItem.smiles || 'N/A'}
              </span>
            </div>
            {hoveredItem.formula && hoveredItem.formula !== 'Custom' && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">{t('plugin.doc_props.formula_label', 'Formula')}:</span>
                <span className="font-mono text-slate-700">{hoveredItem.formula}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
