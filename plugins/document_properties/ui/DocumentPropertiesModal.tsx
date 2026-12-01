import React, { useState, useEffect } from 'react';
import { X, FileText, Check, Plus, Trash2, Atom } from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { DocumentMetadata } from '@/types/chem';
import { structureAnalysisStore, useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { useTranslation } from '@/i18n';

export const DocumentPropertiesModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const analysisState = useStructureAnalysisStore();
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState<DocumentMetadata>(() => ({ ...store.currentMetadata }));
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setForm({ ...store.currentMetadata });
      void structureAnalysisStore.refreshAnalysis();
      setIsOpen(true);
    };
    window.addEventListener('chemdraw-open-document-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-document-properties', handleOpen);
  }, [store.currentMetadata]);

  if (!isOpen) return null;

  const mol = store.molecule;
  const atomCount = mol?.atoms?.length || 0;
  const bondCount = mol?.bonds?.length || 0;
  const rawFormula = analysisState.chemStats.raw_formula;
  const formulaStr =
    atomCount > 0 && rawFormula && rawFormula !== '-'
      ? rawFormula
      : t('plugin.doc_props.empty_canvas', 'Empty Canvas');

  const handleAddCustomProp = () => {
    if (!newKey.trim()) return;
    setForm({
      ...form,
      custom_properties: {
        ...form.custom_properties,
        [newKey.trim()]: newVal.trim(),
      },
    });
    setNewKey('');
    setNewVal('');
  };

  const handleRemoveCustomProp = (key: string) => {
    const next = { ...form.custom_properties };
    delete next[key];
    setForm({ ...form, custom_properties: next });
  };

  const handleSave = () => {
    store.setDocumentMetadata(form);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-xl overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <FileText className="w-4 h-4 text-sky-600" />
            <span>{t('plugin.doc_props.title', 'Document Properties & Metadata')}</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
            title={t('action.close', 'Close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[460px] overflow-y-auto text-xs text-slate-700 space-y-4">
          <div className="p-3 bg-sky-50/60 border border-sky-100 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                <Atom className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sky-950 text-xs">
                  {t('plugin.doc_props.summary_title', 'Topology Summary')}
                </div>
                <div className="text-[11px] text-sky-800 font-mono mt-0.5">
                  {t('plugin.doc_props.formula_label', 'Formula')}:{' '}
                  <span className="font-semibold">{formulaStr}</span> |{' '}
                  {t('plugin.doc_props.atoms_label', 'Atoms')}: {atomCount} |{' '}
                  {t('plugin.doc_props.bonds_label', 'Bonds')}: {bondCount}
                </div>
              </div>
            </div>
            <div className="text-[10px] text-sky-600 font-mono text-right">
              {store.currentFilePath
                ? store.currentFilePath.split(/[/\\]/).pop()
                : t('plugin.doc_props.unsaved_draft', 'Unsaved Draft')}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium text-slate-800 mb-1">
                {t('plugin.doc_props.doc_title', 'Title:')}
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder={t('plugin.doc_props.doc_title_placeholder', 'e.g. Natural Product Total Synthesis')}
              />
            </div>
            <div>
              <label className="block font-medium text-slate-800 mb-1">
                {t('plugin.doc_props.author', 'Author:')}
              </label>
              <input
                type="text"
                value={form.author}
                onChange={e => setForm({ ...form, author: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder={t('plugin.doc_props.author_placeholder', 'e.g. Jane Doe')}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium text-slate-800 mb-1">
                {t('plugin.doc_props.organization', 'Organization:')}
              </label>
              <input
                type="text"
                value={form.organization}
                onChange={e => setForm({ ...form, organization: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder={t('plugin.doc_props.org_placeholder', 'e.g. Department of Chemistry')}
              />
            </div>
            <div>
              <label className="block font-medium text-slate-800 mb-1">
                {t('plugin.doc_props.keywords', 'Keywords (comma-separated):')}
              </label>
              <input
                type="text"
                value={form.keywords?.join(', ') || ''}
                onChange={e =>
                  setForm({
                    ...form,
                    keywords: e.target.value.split(/[,;]/).map(s => s.trim()).filter(Boolean),
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder={t('plugin.doc_props.keywords_placeholder', 'synthesis, catalysis, cycloaddition')}
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-800 mb-1">
              {t('plugin.doc_props.comments', 'Comments & Notes:')}
            </label>
            <textarea
              rows={2}
              value={form.comments}
              onChange={e => setForm({ ...form, comments: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 resize-none text-xs"
              placeholder={t('plugin.doc_props.comments_placeholder', 'Enter background notes, literature references, or experimental details...')}
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <label className="font-semibold text-slate-800">
                {t('plugin.doc_props.custom_props', 'Custom Properties:')}
              </label>
              <span className="text-[10px] text-slate-400">
                {t('plugin.doc_props.custom_hint', 'Persisted with XCDX/CDXML')}
              </span>
            </div>

            <div className="space-y-1.5 mb-2.5 max-h-28 overflow-y-auto">
              {Object.entries(form.custom_properties || {}).length === 0 ? (
                <div className="text-center py-2 text-slate-400 italic text-[11px]">
                  {t('plugin.doc_props.no_custom_props', 'No custom properties')}
                </div>
              ) : (
                Object.entries(form.custom_properties || {}).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between px-2.5 py-1.5 bg-slate-50 border border-slate-200/80 rounded-md"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className="font-semibold text-slate-800 font-mono">{k}</span>
                      <span className="text-slate-400">=</span>
                      <span className="text-slate-600 truncate">{v}</span>
                    </div>
                    <button
                      onClick={() => handleRemoveCustomProp(k)}
                      className="text-slate-400 hover:text-red-600 p-0.5 rounded transition-colors"
                      title={t('action.delete', 'Delete')}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={t('plugin.doc_props.key_placeholder', 'Key (e.g. ProjectCode)')}
                value={newKey}
                onChange={e => setNewKey(e.target.value)}
                className="w-1/3 px-2 py-1 rounded border border-slate-200 text-xs font-mono"
              />
              <input
                type="text"
                placeholder={t('plugin.doc_props.val_placeholder', 'Value (e.g. PRJ-2026-X)')}
                value={newVal}
                onChange={e => setNewVal(e.target.value)}
                className="flex-1 px-2 py-1 rounded border border-slate-200 text-xs"
              />
              <button
                onClick={handleAddCustomProp}
                disabled={!newKey.trim()}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs disabled:opacity-40 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                {t('plugin.doc_props.add_btn', 'Add')}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end px-5 py-3 bg-slate-50 border-t border-slate-200 gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors text-xs"
          >
            {t('action.cancel', 'Cancel')}
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
          >
            <Check className="w-3.5 h-3.5" />
            {t('plugin.doc_props.save_btn', 'Save Properties')}
          </button>
        </div>
      </div>
    </div>
  );
};
