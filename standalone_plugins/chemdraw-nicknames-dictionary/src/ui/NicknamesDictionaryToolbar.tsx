import React, { useCallback, useEffect, useState } from 'react';
import { BookMarked, Minimize2, Maximize2, Plus, Search, Trash2 } from 'lucide-react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@/plugin/pluginSdk';
import {
  contractSelectedLabels,
  expandSelectedLabels,
} from '@/plugin/structureActions';
import {
  docExtractSelectedFragment,
  nicknameDelete,
  nicknameListCategories,
  nicknameQueryPage,
  nicknameSave,
  type NicknameRecordDto,
  type SelectedFragmentDto,
} from '@/api/modules/documentSession';
import { notificationService } from '@/services/notificationService';

export const NicknamesDictionaryToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();

  const [tab, setTab] = useState<'browse' | 'capture'>('browse');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [categories, setCategories] = useState<string[]>(['ALL']);
  const [items, setItems] = useState<NicknameRecordDto[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [captured, setCaptured] = useState<SelectedFragmentDto | null>(null);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Custom');
  const [attachAtomId, setAttachAtomId] = useState<number | null>(null);

  const selectedAtomIds = Array.from(store.selectedAtomIds);

  const loadDictionary = useCallback(async () => {
    try {
      const cats = await nicknameListCategories();
      setCategories(['ALL', ...cats]);
      const res = await nicknameQueryPage(page, 18, search.trim(), category);
      setItems(res.items);
      setTotal(res.total);
      setTotalPages(Math.max(1, res.total_pages));
    } catch {
      // ignore offline browser preview error
    }
  }, [page, search, category]);

  useEffect(() => {
    void loadDictionary();
  }, [loadDictionary]);

  const handleRefreshCapture = useCallback(async () => {
    const doc = store.activeDoc;
    if (!doc || selectedAtomIds.length === 0) {
      setCaptured(null);
      return;
    }
    try {
      const frag = await docExtractSelectedFragment(doc.id, selectedAtomIds);
      setCaptured(frag);
      if (frag) {
        setAttachAtomId(frag.suggested_attachment_atom_id ?? selectedAtomIds[0] ?? null);
      }
    } catch {
      setCaptured(null);
    }
  }, [store.activeDoc, selectedAtomIds.join(',')]);

  useEffect(() => {
    if (tab === 'capture') {
      void handleRefreshCapture();
    }
  }, [tab, handleRefreshCapture]);

  const handleInsertExpanded = async (entry: NicknameRecordDto) => {
    if (!entry.smiles) return;
    const cleanSmiles = entry.smiles.replace(/\[\*\]/g, '');
    await stampSmiles(cleanSmiles, undefined, entry.name);
  };

  const handleApplyLabel = (entry: NicknameRecordDto) => {
    if (selectedAtomIds.length > 0) {
      for (const aid of selectedAtomIds) {
        store.updateAtom(aid, { custom_label: entry.name });
      }
      notificationService.success(
        t('plugin.nicknames.applied_label_toast', 'Labeled {count} atom(s) as -{name}', {
          count: selectedAtomIds.length,
          name: entry.name,
        }),
        { source: 'Nicknames' }
      );
    } else if (entry.smiles) {
      void handleInsertExpanded(entry);
    }
  };

  const handleSaveCustomNickname = async () => {
    const trimmed = newName.trim();
    if (!trimmed || !captured?.smiles) {
      notificationService.warning(
        t('plugin.nicknames.enter_name_warn', 'Select a fragment and enter an abbreviation name'),
        { source: 'Nicknames' }
      );
      return;
    }
    const now = Date.now();
    await nicknameSave({
      id: `user_${now}`,
      name: trimmed,
      category: newCategory.trim() || 'Custom',
      formula: null,
      smiles: captured.smiles,
      cdxml: null,
      attachment_atom_id: attachAtomId,
      is_builtin: false,
      updated_at: now,
    });
    notificationService.success(
      t('msg.added_to_dictionary', 'Saved {name} ({smiles}) to dictionary', {
        name: trimmed,
        smiles: captured.smiles,
      }),
      { source: 'Nicknames' }
    );
    setNewName('');
    setTab('browse');
    void loadDictionary();
  };

  const handleDeleteEntry = async (entry: NicknameRecordDto) => {
    if (entry.is_builtin) return;
    await nicknameDelete(entry.id);
    void loadDictionary();
  };

  return (
    <DockableToolbarFrame
      toolbarId="nicknames_dictionary"
      title={t('toolbar_title.nicknames_dictionary', 'Nicknames Dictionary')}
      defaultWidth={316}
      minWidth={260}
    >
      <div className="flex flex-col gap-2 p-1.5 w-full text-xs select-none">
        {/* Top Expand / Contract RDKit Subgraph Quick Bar */}
        <div className="grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => expandSelectedLabels()}
            className="py-1 px-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] flex items-center justify-center gap-1 cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>{t('inspector.op_expand_label', 'Expand Label')}</span>
          </button>
          <button
            type="button"
            onClick={() => contractSelectedLabels()}
            className="py-1 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[10px] flex items-center justify-center gap-1 cursor-pointer"
          >
            <Minimize2 className="w-3 h-3 text-emerald-600" />
            <span>{t('inspector.op_contract_auto', 'Contract Group')}</span>
          </button>
        </div>

        {/* Mode Switcher: Browse SQLite Dictionary vs Capture Selection */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-md border border-slate-200 text-[10px] font-semibold">
          <button
            type="button"
            onClick={() => setTab('browse')}
            className={`py-1 rounded ${
              tab === 'browse' ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'text-slate-600'
            }`}
          >
            {t('plugin.nicknames.tab_browse', 'Dictionary ({count})', { count: total })}
          </button>
          <button
            type="button"
            onClick={() => setTab('capture')}
            className={`py-1 rounded flex items-center justify-center gap-1 ${
              tab === 'capture' ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'text-slate-600'
            }`}
          >
            <Plus className="w-3 h-3" />
            <span>{t('plugin.nicknames.tab_define', 'Define From Selection')}</span>
          </button>
        </div>

        {tab === 'browse' ? (
          <div className="space-y-1.5">
            <div className="flex gap-1">
              <div className="relative flex-1">
                <Search className="w-3 h-3 text-slate-400 absolute left-2 top-1.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Boc, Fmoc, Ph, Ts..."
                  className="w-full py-1 pl-6 pr-1.5 bg-white border border-slate-200 rounded text-[10.5px]"
                />
              </div>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="py-1 px-1 bg-white border border-slate-200 rounded text-[10px] max-w-[100px]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="max-h-52 overflow-y-auto space-y-1 border border-slate-200 rounded-lg p-1 bg-slate-50/70">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="px-2 py-1 rounded bg-white border border-slate-200 flex items-center justify-between gap-1"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <BookMarked className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                      <span className="font-mono font-bold text-slate-800 text-[11px]">
                        -{item.name}
                      </span>
                      <span className="text-[9px] text-slate-400 truncate">{item.category}</span>
                    </div>
                    <div className="text-[9px] font-mono text-slate-400 truncate">
                      {item.smiles || item.formula || ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleApplyLabel(item)}
                      className="px-1.5 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold text-[9.5px]"
                      title={t('plugin.nicknames.insert_label_tip', 'Apply as abbreviated label')}
                    >
                      {t('plugin.nicknames.insert_label', 'Label')}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleInsertExpanded(item)}
                      className="px-1.5 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[9.5px]"
                      title={t('plugin.nicknames.insert_expanded_tip', 'Stamp full structure')}
                    >
                      {t('plugin.nicknames.insert_expanded', 'Expand')}
                    </button>
                    {!item.is_builtin && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteEntry(item)}
                        className="p-0.5 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <div className="text-center text-slate-400 py-4 text-[10px]">
                  {t('plugin.nicknames.empty_title', 'No matching nickname entries found')}
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between text-[10px] text-slate-500 px-0.5">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-1.5 py-0.5 rounded border border-slate-200 bg-white disabled:opacity-40"
                >
                  {t('plugin.nicknames.prev_page', 'Prev')}
                </button>
                <span className="font-mono">
                  {page} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-1.5 py-0.5 rounded border border-slate-200 bg-white disabled:opacity-40"
                >
                  {t('plugin.nicknames.next_page', 'Next')}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            {selectedAtomIds.length === 0 ? (
              <div className="text-[10.5px] text-slate-500 py-3 text-center">
                {t(
                  'plugin.nicknames.no_selection_desc',
                  'Select a molecular fragment on the canvas first to define a reusable abbreviation.'
                )}
              </div>
            ) : (
              <>
                <div className="text-[10px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-2 py-1 truncate">
                  SMILES: {captured?.smiles || '—'} ({selectedAtomIds.length} atoms)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-0.5">
                      {t('plugin.nicknames.col_nickname', 'Nickname')}
                    </label>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Ar1, Pg2"
                      className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-0.5">
                      {t('plugin.nicknames.col_category', 'Category')}
                    </label>
                    <input
                      type="text"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px]"
                    />
                  </div>
                </div>
                {captured && captured.molecule.atoms.length > 0 && (
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-0.5">
                      {t('plugin.nicknames.attach_atom', 'Attachment Atom:')}
                    </label>
                    <select
                      value={attachAtomId ?? ''}
                      onChange={(e) => setAttachAtomId(parseInt(e.target.value, 10) || null)}
                      className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[10.5px]"
                    >
                      {captured.molecule.atoms.map((a) => (
                        <option key={a.id} value={a.id}>
                          #{a.id} ({a.element})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => void handleSaveCustomNickname()}
                  className="w-full py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px]"
                >
                  {t('plugin.nicknames.save_btn', 'Save to SQLite Dictionary')}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
