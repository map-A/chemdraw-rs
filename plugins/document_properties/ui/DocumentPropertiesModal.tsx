import React, { useState, useEffect } from 'react';
import { X, FileText, Check, Plus, Trash2, Info, Atom } from 'lucide-react';
import { useDocumentStore } from '@/store';
import type { DocumentMetadata } from '@/types/chem';

export const DocumentPropertiesModal: React.FC = () => {
  const store = useDocumentStore();
  const [isOpen, setIsOpen] = useState(false);

  const [form, setForm] = useState<DocumentMetadata>(() => ({ ...store.currentMetadata }));
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setForm({ ...store.currentMetadata });
      setIsOpen(true);
    };
    window.addEventListener('chemdraw-open-document-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-document-properties', handleOpen);
  }, [store.currentMetadata]);

  if (!isOpen) return null;

  const mol = store.molecule;
  const atomCount = mol?.atoms?.length || 0;
  const bondCount = mol?.bonds?.length || 0;

  // Approximate formula computation
  const elementCounts: Record<string, number> = {};
  mol?.atoms?.forEach(a => {
    elementCounts[a.element] = (elementCounts[a.element] || 0) + 1;
  });
  const formulaStr = Object.entries(elementCounts)
    .sort(([a], [b]) => (a === 'C' ? -1 : b === 'C' ? 1 : a === 'H' ? -1 : b === 'H' ? 1 : a.localeCompare(b)))
    .map(([elem, cnt]) => `${elem}${cnt > 1 ? cnt : ''}`)
    .join('') || '空画卷 (Empty)';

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
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <FileText className="w-4 h-4 text-sky-600" />
            <span>文档属性与元数据 (Document Properties)</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 max-h-[460px] overflow-y-auto text-xs text-slate-700 space-y-4">
          {/* Quick Structural Summary Card */}
          <div className="p-3 bg-sky-50/60 border border-sky-100 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                <Atom className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-sky-950 text-xs">画卷拓扑摘要 (Summary)</div>
                <div className="text-[11px] text-sky-800 font-mono mt-0.5">
                  分子式: <span className="font-semibold">{formulaStr}</span> | 原子: {atomCount} | 化学键: {bondCount}
                </div>
              </div>
            </div>
            <div className="text-[10px] text-sky-600 font-mono text-right">
              {store.currentFilePath ? store.currentFilePath.split(/[/\\]/).pop() : '未落盘草稿'}
            </div>
          </div>

          {/* Standard Metadata Fields */}
          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium text-slate-800 mb-1">画稿标题 (Title):</label>
              <input
                type="text"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder="例如: 某天然产物全合成路线"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-800 mb-1">创作者 / 作者 (Author):</label>
              <input
                type="text"
                value={form.author}
                onChange={e => setForm({ ...form, author: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder="例如: 张三 (San Zhang)"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium text-slate-800 mb-1">所属课题组 / 机构 (Organization):</label>
              <input
                type="text"
                value={form.organization}
                onChange={e => setForm({ ...form, organization: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder="例如: 化学工程系 State Key Lab"
              />
            </div>
            <div>
              <label className="block font-medium text-slate-800 mb-1">关键词标签 (以逗号分隔):</label>
              <input
                type="text"
                value={form.keywords?.join(', ') || ''}
                onChange={e =>
                  setForm({
                    ...form,
                    keywords: e.target.value.split(/[,，]/).map(s => s.trim()).filter(Boolean),
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500"
                placeholder="有机合成, 催化, 环加成"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-800 mb-1">备注说明与实验记录 (Comments):</label>
            <textarea
              rows={2}
              value={form.comments}
              onChange={e => setForm({ ...form, comments: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-sky-500 resize-none text-xs"
              placeholder="填写该画稿的设计背景、文献出处或实验注意事项..."
            />
          </div>

          {/* Custom Extended Key-Value Properties */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <label className="font-semibold text-slate-800">自定义属性扩展 (Custom Properties):</label>
              <span className="text-[10px] text-slate-400">将随 XCDX/CDXML 保存</span>
            </div>

            {/* List */}
            <div className="space-y-1.5 mb-2.5 max-h-28 overflow-y-auto">
              {Object.entries(form.custom_properties || {}).length === 0 ? (
                <div className="text-center py-2 text-slate-400 italic text-[11px]">暂无自定义属性</div>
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
                      title="删除该属性"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Add row */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="属性名 (如 ProjectCode)"
                value={newKey}
                onChange={e => setNewKey(e.target.value)}
                className="w-1/3 px-2 py-1 rounded border border-slate-200 text-xs font-mono"
              />
              <input
                type="text"
                placeholder="属性值 (如 PRJ-2026-X)"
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
                添加
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end px-5 py-3 bg-slate-50 border-t border-slate-200 gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium transition-colors text-xs"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-xs transition-colors text-xs"
          >
            <Check className="w-3.5 h-3.5" />
            保存属性
          </button>
        </div>
      </div>
    </div>
  );
};
