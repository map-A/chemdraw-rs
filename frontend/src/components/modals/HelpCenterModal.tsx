import React, { useState, useEffect, useRef } from 'react';
import { useMoleculeStore } from '../../store/moleculeStore';
import { getAllDocs, getDocCategories, type DocMeta } from '../../docs/docLoader';
import { MarkdownViewer } from '../common/MarkdownViewer';
import {
  BookOpen,
  Keyboard,
  Search,
  X,
  RotateCcw,
  Edit2,
  Check,
  AlertTriangle,
  FileText,
  Command,
  Clock,
  Sparkles,
} from 'lucide-react';

export interface ShortcutItem {
  id: string;
  defaultKeys: string[];
  action: string;
  category: 'hotkeys' | 'shortcuts' | 'mouse';
  description: string;
}

export const BASE_SHORTCUTS: ShortcutItem[] = [
  // ChemDraw Hotkeys (Atomic & Bond hover hotkeys)
  { id: 'atom_c', defaultKeys: ['C'], action: '碳原子 (Carbon)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，快速将其转为碳 (C)' },
  { id: 'atom_n', defaultKeys: ['N'], action: '氮原子 (Nitrogen)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为氮 (N)' },
  { id: 'atom_o', defaultKeys: ['O'], action: '氧原子 (Oxygen)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为氧 (O)' },
  { id: 'atom_s', defaultKeys: ['S'], action: '硫原子 (Sulfur)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为硫 (S)' },
  { id: 'atom_p', defaultKeys: ['P'], action: '磷原子 (Phosphorus)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为磷 (P)' },
  { id: 'atom_f', defaultKeys: ['F'], action: '氟原子 (Fluorine)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为氟 (F)' },
  { id: 'atom_cl', defaultKeys: ['Cl'], action: '氯原子 (Chlorine)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为氯 (Cl)' },
  { id: 'atom_br', defaultKeys: ['Br'], action: '溴原子 (Bromine)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为溴 (Br)' },
  { id: 'atom_i', defaultKeys: ['I'], action: '碘原子 (Iodine)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为碘 (I)' },
  { id: 'atom_h', defaultKeys: ['H'], action: '氢原子 / 隐式氢', category: 'hotkeys', description: '切换显式或隐式氢原子' },
  { id: 'bond_single', defaultKeys: ['1'], action: '单键 (Single Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为单键' },
  { id: 'bond_double', defaultKeys: ['2'], action: '双键 (Double Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为双键' },
  { id: 'bond_triple', defaultKeys: ['3'], action: '三键 (Triple Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为三键' },
  { id: 'bond_wedge', defaultKeys: ['W'], action: '楔形键 (Wedge Bond)', category: 'hotkeys', description: '立体化学前向实心楔形键' },
  { id: 'bond_hash', defaultKeys: ['H'], action: '虚线键 (Hash Bond)', category: 'hotkeys', description: '立体化学后向虚线楔形键' },
  { id: 'charge_pos', defaultKeys: ['+'], action: '正电荷 (+)', category: 'hotkeys', description: '在悬停原子上增加一个形式正电荷' },
  { id: 'charge_neg', defaultKeys: ['-'], action: '负电荷 (-)', category: 'hotkeys', description: '在悬停原子上增加一个形式负电荷' },

  // System & Application Shortcuts
  { id: 'file_new', defaultKeys: ['⌘', 'N'], action: '新建画稿 (New Document)', category: 'shortcuts', description: '创建全新的空白化学画稿' },
  { id: 'file_open', defaultKeys: ['⌘', 'O'], action: '打开文件 (Open File)', category: 'shortcuts', description: '打开 CDXML, CDX, MOL 或 SMILES' },
  { id: 'file_save', defaultKeys: ['⌘', 'S'], action: '保存画稿 (Save)', category: 'shortcuts', description: '快速保存当前文档' },
  { id: 'file_save_as', defaultKeys: ['⇧', '⌘', 'S'], action: '另存为 (Save As)', category: 'shortcuts', description: '另存为不同文件路径或格式' },
  { id: 'edit_undo', defaultKeys: ['⌘', 'Z'], action: '撤销 (Undo)', category: 'shortcuts', description: '回退一步编辑操作' },
  { id: 'edit_redo', defaultKeys: ['⇧', '⌘', 'Z'], action: '重做 (Redo)', category: 'shortcuts', description: '重做一步编辑操作' },
  { id: 'chem_cleanup', defaultKeys: ['⌘', 'K'], action: '美化结构 (Clean Up 2D)', category: 'shortcuts', description: '力导向 2D 坐标标准化与几何键角美化' },
  { id: 'chem_join', defaultKeys: ['⌘', 'J'], action: 'Join 原子熔合', category: 'shortcuts', description: '将选区中两个重叠/接近的原子熔合成一个' },
  { id: 'view_sidebar', defaultKeys: ['⌘', 'B'], action: '主侧边栏显隐 (Primary Sidebar)', category: 'shortcuts', description: '快速切换左侧工作区侧边栏显示状态' },
  { id: 'view_sec_sidebar', defaultKeys: ['⌥', '⌘', 'B'], action: '辅助侧边栏显隐 (Secondary)', category: 'shortcuts', description: '快速切换右侧属性检查器显示状态' },
  { id: 'format_formula', defaultKeys: ['⇧', '⌘', 'F'], action: '分子式智能格式化', category: 'shortcuts', description: '智能将文本中的化学化学计量数转为下标' },
  { id: 'plugin_manager', defaultKeys: ['⇧', '⌘', 'X'], action: '插件管理中心 (Plugin Manager)', category: 'shortcuts', description: '呼出插件扩展管理中心' },
  { id: 'help_cheat_sheet', defaultKeys: ['⌘', '/'], action: '帮助中心速查 (Cheat Sheet)', category: 'shortcuts', description: '呼出帮助中心与热键速查窗口' },

  // Mouse & Canvas Tricks
  { id: 'mouse_pan', defaultKeys: ['Space', '+', '拖拽'], action: '平移画布 (Pan)', category: 'mouse', description: '按住空格键拖动鼠标平移观察整个分子体系' },
  { id: 'mouse_zoom', defaultKeys: ['滚轮'], action: '画布缩放 (Zoom)', category: 'mouse', description: '平滑缩放视口比例 (25% ~ 800%)' },
  { id: 'mouse_atom_label', defaultKeys: ['双击原子'], action: '编辑原子标签 (Edit Label)', category: 'mouse', description: '打开文本输入框直接键入原子或缩写基团' },
  { id: 'mouse_bond_cycle', defaultKeys: ['双击化学键'], action: '轮换键型 (Cycle Bond Type)', category: 'mouse', description: '在单键、双键、三键之间快速循环切换' },
];

export const HelpCenterModal: React.FC = () => {
  const store = useMoleculeStore();

  const [activeTab, setActiveTab] = useState<'docs' | 'shortcuts'>('docs');
  const [selectedDocId, setSelectedDocId] = useState<string>('getting-started');
  const [docSearch, setDocSearch] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Shortcuts state
  const [shortcutCategory, setShortcutCategory] = useState<'all' | 'hotkeys' | 'shortcuts' | 'mouse'>('all');
  const [shortcutSearch, setShortcutSearch] = useState<string>('');
  const [customKeybindings, setCustomKeybindings] = useState<Record<string, string[]>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [recordedKeys, setRecordedKeys] = useState<string[]>([]);
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);
  const recordInputRef = useRef<HTMLInputElement>(null);

  // All docs loaded from independent markdown files
  const allDocs = getAllDocs();
  const categories = getDocCategories();

  // Load custom keybindings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('chemdraw_custom_keybindings');
      if (stored) {
        setCustomKeybindings(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync store state when open tab or docId changes
  useEffect(() => {
    if (store.isHelpOpen) {
      if (store.helpActiveTab === 'shortcuts') {
        setActiveTab('shortcuts');
      } else {
        setActiveTab('docs');
      }
      if (store.helpActiveDocId) {
        // match by ID prefix or exact id
        const found = allDocs.find(
          d => d.id === store.helpActiveDocId || d.id.includes(store.helpActiveDocId)
        );
        if (found) setSelectedDocId(found.id);
      }
    }
  }, [store.isHelpOpen, store.helpActiveTab, store.helpActiveDocId]);

  // Focus key recorder when editing
  useEffect(() => {
    if (editingId && recordInputRef.current) {
      recordInputRef.current.focus();
    }
  }, [editingId]);

  if (!store.isHelpOpen) return null;

  const handleClose = () => {
    store.setHelpOpen(false);
    setEditingId(null);
    setConflictWarning(null);
  };

  const getEffectiveKeys = (item: ShortcutItem): string[] => {
    return customKeybindings[item.id] || item.defaultKeys;
  };

  const isCustomized = (item: ShortcutItem): boolean => {
    return Boolean(customKeybindings[item.id]);
  };

  // Start editing a shortcut
  const handleStartEdit = (item: ShortcutItem) => {
    setEditingId(item.id);
    setRecordedKeys(getEffectiveKeys(item));
    setConflictWarning(null);
  };

  // Keyboard capture for shortcut recording
  const handleRecordKeyDown = (e: React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.key === 'Escape') {
      setEditingId(null);
      setConflictWarning(null);
      return;
    }

    if (e.key === 'Enter') {
      if (editingId && recordedKeys.length > 0) {
        handleSaveCustomKeys(editingId, recordedKeys);
      }
      return;
    }

    const parts: string[] = [];
    if (e.metaKey || e.ctrlKey) parts.push('⌘');
    if (e.altKey) parts.push('⌥');
    if (e.shiftKey) parts.push('⇧');

    let keyName = e.key;
    if (['Meta', 'Control', 'Alt', 'Shift'].includes(keyName)) {
      setRecordedKeys(parts);
      return;
    }

    // Capitalize single letters or friendly format
    if (keyName.length === 1) {
      keyName = keyName.toUpperCase();
    }
    parts.push(keyName);

    setRecordedKeys(parts);

    // Conflict detection
    const conflict = BASE_SHORTCUTS.find(s => {
      if (s.id === editingId) return false;
      const otherKeys = getEffectiveKeys(s);
      return otherKeys.join('+').toLowerCase() === parts.join('+').toLowerCase();
    });

    if (conflict) {
      setConflictWarning(`与「${conflict.action}」存在键位冲突！`);
    } else {
      setConflictWarning(null);
    }
  };

  const handleSaveCustomKeys = (id: string, keys: string[]) => {
    const updated = { ...customKeybindings, [id]: keys };
    setCustomKeybindings(updated);
    try {
      localStorage.setItem('chemdraw_custom_keybindings', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setEditingId(null);
    setConflictWarning(null);
  };

  const handleResetSingle = (id: string) => {
    const updated = { ...customKeybindings };
    delete updated[id];
    setCustomKeybindings(updated);
    try {
      localStorage.setItem('chemdraw_custom_keybindings', JSON.stringify(updated));
    } catch {
      // ignore
    }
    if (editingId === id) setEditingId(null);
  };

  const handleResetAll = () => {
    if (window.confirm('确定要恢复所有全局快捷键与化学热键为默认设置吗？')) {
      setCustomKeybindings({});
      localStorage.removeItem('chemdraw_custom_keybindings');
      setEditingId(null);
      setConflictWarning(null);
    }
  };

  // Filter docs
  const filteredDocs = allDocs.filter(doc => {
    if (activeCategory !== 'all' && doc.category !== activeCategory) return false;
    if (!docSearch.trim()) return true;
    const q = docSearch.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      doc.rawMarkdown.toLowerCase().includes(q)
    );
  });

  const selectedDoc: DocMeta =
    allDocs.find(d => d.id === selectedDocId) || allDocs[0] || {
      id: 'empty',
      title: '暂无文档',
      category: '通用',
      order: 0,
      readTime: '0 分钟',
      summary: '',
      rawMarkdown: '# 暂无文档',
    };

  // Filter shortcuts
  const filteredShortcuts = BASE_SHORTCUTS.filter(s => {
    if (shortcutCategory !== 'all' && s.category !== shortcutCategory) return false;
    if (!shortcutSearch.trim()) return true;
    const q = shortcutSearch.toLowerCase();
    const effectiveKeys = getEffectiveKeys(s);
    return (
      s.action.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      effectiveKeys.some(k => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs select-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[880px] max-h-[88vh] flex flex-col overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150">
        {/* Top Header */}
        <div className="px-6 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-200/50 text-sky-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-800">ChemDraw-RS 知识与帮助中心 (Knowledge & Help Center)</h2>
                <span className="text-[10px] font-mono bg-sky-50 text-sky-600 px-1.5 py-0.2 rounded border border-sky-200">
                  Markdown 驱动
                </span>
              </div>
              <p className="text-[11px] text-slate-400">官方使用与出版规范指南、围绕 Layout 的插件开发手册及全局热键自定义</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-2.5 pb-2 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('docs')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors ${
                activeTab === 'docs'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              帮助手册与运维文档 ({allDocs.length})
            </button>
            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors ${
                activeTab === 'shortcuts'
                  ? 'bg-sky-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" />
              全局快捷键 & 自定义键位 ({BASE_SHORTCUTS.length})
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-hidden flex">
          {/* TAB 1: DOCUMENTATION (LOADS INDEPENDENT MARKDOWN FILES) */}
          {activeTab === 'docs' && (
            <div className="flex-1 flex overflow-hidden">
              {/* Left sidebar: Categorized Document Table of Contents */}
              <div className="w-68 border-r border-slate-100 bg-slate-50/50 flex flex-col p-3 gap-2 shrink-0">
                {/* Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="搜索 Markdown 运维手册..."
                    value={docSearch}
                    onChange={e => setDocSearch(e.target.value)}
                    className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                {/* Category Pill Filters */}
                <div className="flex flex-wrap gap-1 pt-0.5 pb-1">
                  <button
                    onClick={() => setActiveCategory('all')}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                      activeCategory === 'all'
                        ? 'bg-slate-700 text-white'
                        : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    全部
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
                        activeCategory === cat
                          ? 'bg-sky-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Article List */}
                <div className="flex-1 overflow-y-auto space-y-1">
                  {filteredDocs.map(doc => {
                    const isSelected = doc.id === selectedDoc.id;
                    const isPluginDoc = doc.id === 'plugin-development';

                    return (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDocId(doc.id)}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-white border-sky-300 text-sky-800 shadow-xs ring-1 ring-sky-200'
                            : 'bg-transparent border-transparent text-slate-600 hover:bg-white hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                          <span className="flex items-center gap-1">
                            {isPluginDoc && <Sparkles className="w-2.5 h-2.5 text-purple-500" />}
                            {doc.category}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-2.5 h-2.5" />
                            {doc.readTime}
                          </span>
                        </div>
                        <div className="font-semibold text-xs mt-1 line-clamp-1">
                          {doc.title}
                        </div>
                        {doc.summary && (
                          <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                            {doc.summary}
                          </div>
                        )}
                      </button>
                    );
                  })}
                  {filteredDocs.length === 0 && (
                    <div className="py-8 text-center text-xs text-slate-400">
                      未找到匹配的手册文档
                    </div>
                  )}
                </div>
              </div>

              {/* Right column: Markdown Article Viewer */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Meta Banner */}
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-600">
                    <span className="bg-sky-50 text-sky-700 px-2 py-0.5 rounded border border-sky-200 text-[10px]">
                      {selectedDoc.category}
                    </span>
                    <span>•</span>
                    <span className="text-slate-400 font-normal">{selectedDoc.readTime}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    docs/markdown/{selectedDoc.id}.md
                  </span>
                </div>

                {/* Markdown Viewer */}
                <MarkdownViewer content={selectedDoc.rawMarkdown} />
              </div>
            </div>
          )}

          {/* TAB 2: KEYBOARD SHORTCUTS & CUSTOMIZER */}
          {activeTab === 'shortcuts' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Filter and Search Bar */}
              <div className="px-6 py-2.5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/40">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setShortcutCategory('all')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'all'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    全部 ({BASE_SHORTCUTS.length})
                  </button>
                  <button
                    onClick={() => setShortcutCategory('hotkeys')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'hotkeys'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    化学单键热键
                  </button>
                  <button
                    onClick={() => setShortcutCategory('shortcuts')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'shortcuts'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    系统全局快捷键
                  </button>
                  <button
                    onClick={() => setShortcutCategory('mouse')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'mouse'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    鼠标与画布交互
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                    <input
                      type="text"
                      placeholder="查找按键或功能..."
                      value={shortcutSearch}
                      onChange={e => setShortcutSearch(e.target.value)}
                      className="pl-7 pr-2.5 py-1 text-xs bg-white rounded-md border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500 w-44"
                    />
                  </div>

                  {Object.keys(customKeybindings).length > 0 && (
                    <button
                      onClick={handleResetAll}
                      className="px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-md transition-colors flex items-center gap-1"
                      title="重置所有已自定义的快捷键为出厂默认"
                    >
                      <RotateCcw className="w-3 h-3" />
                      恢复全部默认
                    </button>
                  )}
                </div>
              </div>

              {/* Conflict / Recorder Prompt Banner */}
              {editingId && (
                <div className="px-6 py-2 bg-sky-50 border-b border-sky-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Command className="w-4 h-4 text-sky-600 animate-pulse" />
                    <span className="font-semibold text-sky-900">
                      请直接按下您希望绑定的按键组合：
                    </span>
                    <span className="px-2 py-0.5 bg-white border border-sky-300 rounded text-sky-700 font-mono font-bold">
                      {recordedKeys.length > 0 ? recordedKeys.join(' + ') : '等待键盘输入...'}
                    </span>
                    {conflictWarning && (
                      <span className="text-amber-700 font-medium flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                        {conflictWarning}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={recordInputRef}
                      type="text"
                      className="opacity-0 w-0 h-0 absolute"
                      onKeyDown={handleRecordKeyDown}
                    />
                    <button
                      onClick={() => handleSaveCustomKeys(editingId, recordedKeys)}
                      disabled={recordedKeys.length === 0}
                      className="px-2.5 py-0.5 bg-sky-600 hover:bg-sky-700 text-white rounded text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Check className="w-3 h-3" />
                      确认保存 (Enter)
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setConflictWarning(null);
                      }}
                      className="px-2 py-0.5 text-slate-500 hover:bg-slate-200/60 rounded text-xs"
                    >
                      取消 (Esc)
                    </button>
                  </div>
                </div>
              )}

              {/* Shortcuts List */}
              <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-6 py-2">
                {filteredShortcuts.map(item => {
                  const effectiveKeys = getEffectiveKeys(item);
                  const isCustom = isCustomized(item);
                  const isEditingThis = editingId === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`py-2.5 flex items-center justify-between gap-4 transition-colors ${
                        isEditingThis ? 'bg-sky-50/50 -mx-3 px-3 rounded-lg' : ''
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs text-slate-800">{item.action}</span>
                          {isCustom && (
                            <span className="text-[9px] bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.2 rounded font-medium">
                              已自定义
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.description}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Keys Badge */}
                        <div className="flex items-center gap-1">
                          {effectiveKeys.map((k, idx) => (
                            <span
                              key={idx}
                              className={`px-2 py-1 text-xs font-mono font-bold rounded-md shadow-2xs border ${
                                isCustom
                                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                                  : 'bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              {k}
                            </span>
                          ))}
                        </div>

                        {/* Action buttons (Edit & Reset) */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleStartEdit(item)}
                            className="p-1 rounded text-slate-400 hover:text-sky-600 hover:bg-sky-50 transition-colors"
                            title="自定义此快捷键"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          {isCustom && (
                            <button
                              onClick={() => handleResetSingle(item.id)}
                              className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              title="恢复出厂默认键位"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredShortcuts.length === 0 && (
                  <div className="py-12 text-center text-xs text-slate-400">
                    未找到匹配的快捷键或操作
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
