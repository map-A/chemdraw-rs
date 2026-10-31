import React, { useState, useEffect, useRef } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { getAllDocs, getDocCategories, type DocMeta } from '@/utils/docLoader';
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
  { id: 'atom_c', defaultKeys: ['C'], action: 'Carbon (C)', category: 'hotkeys', description: 'Quickly set hovered atom to Carbon (C)' },
  { id: 'atom_n', defaultKeys: ['N'], action: 'Nitrogen (N)', category: 'hotkeys', description: 'Quickly set hovered atom to Nitrogen (N)' },
  { id: 'atom_o', defaultKeys: ['O'], action: 'Oxygen (O)', category: 'hotkeys', description: 'Quickly set hovered atom to Oxygen (O)' },
  { id: 'atom_s', defaultKeys: ['S'], action: 'Sulfur (S)', category: 'hotkeys', description: 'Quickly set hovered atom to Sulfur (S)' },
  { id: 'atom_p', defaultKeys: ['P'], action: 'Phosphorus (P)', category: 'hotkeys', description: 'Quickly set hovered atom to Phosphorus (P)' },
  { id: 'atom_f', defaultKeys: ['F'], action: 'Fluorine (F)', category: 'hotkeys', description: 'Quickly set hovered atom to Fluorine (F)' },
  { id: 'atom_cl', defaultKeys: ['Cl'], action: 'Chlorine (Cl)', category: 'hotkeys', description: 'Quickly set hovered atom to Chlorine (Cl)' },
  { id: 'atom_br', defaultKeys: ['Br'], action: 'Bromine (Br)', category: 'hotkeys', description: 'Quickly set hovered atom to Bromine (Br)' },
  { id: 'atom_i', defaultKeys: ['I'], action: 'Iodine (I)', category: 'hotkeys', description: 'Quickly set hovered atom to Iodine (I)' },
  { id: 'atom_h', defaultKeys: ['H'], action: 'Hydrogen / Implicit H', category: 'hotkeys', description: 'Toggle explicit or implicit hydrogen atoms' },
  { id: 'bond_single', defaultKeys: ['1'], action: 'Single Bond', category: 'hotkeys', description: 'Switch hovered bond to single bond' },
  { id: 'bond_double', defaultKeys: ['2'], action: 'Double Bond', category: 'hotkeys', description: 'Switch hovered bond to double bond' },
  { id: 'bond_triple', defaultKeys: ['3'], action: 'Triple Bond', category: 'hotkeys', description: 'Switch hovered bond to triple bond' },
  { id: 'bond_wedge', defaultKeys: ['W'], action: 'Wedge Bond', category: 'hotkeys', description: 'Stereochemical solid wedge bond pointing forward' },
  { id: 'bond_hash', defaultKeys: ['H'], action: 'Hash Bond', category: 'hotkeys', description: 'Stereochemical hashed wedge bond pointing backward' },
  { id: 'charge_pos', defaultKeys: ['+'], action: 'Positive Charge (+)', category: 'hotkeys', description: 'Add formal positive charge on hovered atom' },
  { id: 'charge_neg', defaultKeys: ['-'], action: 'Negative Charge (-)', category: 'hotkeys', description: 'Add formal negative charge on hovered atom' },

  // System & Application Shortcuts
  { id: 'file_new', defaultKeys: ['⌘', 'N'], action: 'New Document', category: 'shortcuts', description: 'Create a new blank document' },
  { id: 'file_open', defaultKeys: ['⌘', 'O'], action: 'Open File', category: 'shortcuts', description: 'Open chemical document or structure file' },
  { id: 'file_save', defaultKeys: ['⌘', 'S'], action: 'Save Document', category: 'shortcuts', description: 'Save current active document' },
  { id: 'file_save_as', defaultKeys: ['⇧', '⌘', 'S'], action: 'Save As', category: 'shortcuts', description: 'Save document with a new name or format' },
  { id: 'edit_undo', defaultKeys: ['⌘', 'Z'], action: 'Undo', category: 'shortcuts', description: 'Undo last editing step' },
  { id: 'edit_redo', defaultKeys: ['⇧', '⌘', 'Z'], action: 'Redo', category: 'shortcuts', description: 'Redo last editing step' },
  { id: 'chem_cleanup', defaultKeys: ['⌘', 'K'], action: 'Clean Up Structure', category: 'shortcuts', description: 'Force-directed 2D layout normalization and angle beautification' },
  { id: 'chem_check_structure', defaultKeys: ['⇧', '⌘', 'K'], action: 'Check Structure', category: 'shortcuts', description: 'Validate chemical valences and structural legality' },
  { id: 'chem_cleanup_reaction', defaultKeys: ['⇧', '⌘', 'X'], action: 'Clean Up Reaction', category: 'shortcuts', description: 'Align and space reactants, arrows, and products along reaction baseline' },
  { id: 'chem_cleanup_3d', defaultKeys: ['⇧', '⌘', 'D'], action: '3D Clean Up', category: 'shortcuts', description: 'Generate force-field optimized 3D conformer coordinates' },
  { id: 'chem_toggle_aromatic', defaultKeys: ['⌥', '⌘', 'K'], action: 'Toggle Aromatic Display', category: 'shortcuts', description: 'Toggle between Kekulé alternating bonds and aromatic circle representation' },
  { id: 'chem_perspective', defaultKeys: ['⌥', '⌘', 'S'], action: 'Structure Perspective', category: 'shortcuts', description: 'Apply 3D depth perspective scaling to structure' },
  { id: 'chem_name_to_struct', defaultKeys: ['⇧', '⌘', 'N'], action: 'Convert Name to Structure', category: 'shortcuts', description: 'Generate chemical structure from IUPAC name or CAS synonym' },
  { id: 'chem_struct_to_name', defaultKeys: ['⌥', '⌘', 'N'], action: 'Convert Structure to Name', category: 'shortcuts', description: 'Generate systematic IUPAC nomenclature from structure' },
  { id: 'chem_atom_properties', defaultKeys: ['/'], action: 'Atom Properties', category: 'shortcuts', description: 'Inspect and configure atom isotope, charge, and query flags' },
  { id: 'chem_join', defaultKeys: ['⌘', 'J'], action: 'Join Atoms', category: 'shortcuts', description: 'Join overlapping atoms and rebuild topology' },
  { id: 'obj_group', defaultKeys: ['⌘', 'G'], action: 'Group Objects', category: 'shortcuts', description: 'Group selected atoms, bonds, and graphics' },
  { id: 'obj_ungroup', defaultKeys: ['⇧', '⌘', 'G'], action: 'Ungroup Objects', category: 'shortcuts', description: 'Ungroup composite group into individual elements' },
  { id: 'obj_bring_front', defaultKeys: ['⌘', '['], action: 'Bring to Front', category: 'shortcuts', description: 'Raise selected object to topmost layer' },
  { id: 'obj_send_back', defaultKeys: ['⌘', ']'], action: 'Send to Back', category: 'shortcuts', description: 'Send selected object to bottom layer' },
  { id: 'obj_align_left', defaultKeys: ['⌥', '⇧', '⌘', 'L'], action: 'Align Left Edges', category: 'shortcuts', description: 'Align selected objects along left boundary' },
  { id: 'obj_align_center_x', defaultKeys: ['⌥', '⇧', '⌘', 'C'], action: 'Align L/R Centers', category: 'shortcuts', description: 'Center selected objects horizontally' },
  { id: 'obj_align_right', defaultKeys: ['⌥', '⇧', '⌘', 'R'], action: 'Align Right Edges', category: 'shortcuts', description: 'Align selected objects along right boundary' },
  { id: 'obj_align_top', defaultKeys: ['⌥', '⇧', '⌘', 'T'], action: 'Align Top Edges', category: 'shortcuts', description: 'Align selected objects along top boundary' },
  { id: 'obj_align_center_y', defaultKeys: ['⌥', '⇧', '⌘', 'M'], action: 'Align T/B Centers', category: 'shortcuts', description: 'Center selected objects vertically' },
  { id: 'obj_align_bottom', defaultKeys: ['⌥', '⇧', '⌘', 'B'], action: 'Align Bottom Edges', category: 'shortcuts', description: 'Align selected objects along bottom boundary' },
  { id: 'obj_distribute_h', defaultKeys: ['⌥', '⇧', '⌘', 'H'], action: 'Distribute Horizontally', category: 'shortcuts', description: 'Distribute selected objects evenly across horizontal space' },
  { id: 'obj_distribute_v', defaultKeys: ['⌥', '⇧', '⌘', 'V'], action: 'Distribute Vertically', category: 'shortcuts', description: 'Distribute selected objects evenly across vertical space' },
  { id: 'obj_rotate_180_h', defaultKeys: ['⇧', '⌘', 'H'], action: 'Rotate 180° Horizontal', category: 'shortcuts', description: 'Flip objects horizontally across center axis' },
  { id: 'obj_rotate_180_v', defaultKeys: ['⇧', '⌘', 'V'], action: 'Rotate 180° Vertical', category: 'shortcuts', description: 'Flip objects vertically across center axis' },
  { id: 'obj_rotate_dialog', defaultKeys: ['⌘', 'R'], action: 'Rotate Dialog', category: 'shortcuts', description: 'Open precise angle rotation dialog' },
  { id: 'obj_scale_dialog', defaultKeys: ['⌘', 'K'], action: 'Scale Dialog', category: 'shortcuts', description: 'Open scaling & bond length normalization dialog' },
  { id: 'view_sidebar', defaultKeys: ['⌘', 'B'], action: 'Toggle SideBar', category: 'shortcuts', description: 'Toggle visibility of left primary sidebar' },
  { id: 'view_sec_sidebar', defaultKeys: ['⌥', '⌘', 'B'], action: 'Toggle Secondary SideBar', category: 'shortcuts', description: 'Toggle visibility of right inspector sidebar' },
  { id: 'format_formula', defaultKeys: ['⇧', '⌘', 'F'], action: 'Format Formula', category: 'shortcuts', description: 'Convert formula stoichiometric numbers to subscripts' },
  { id: 'plugin_manager', defaultKeys: ['⇧', '⌘', 'X'], action: 'Plugin Manager', category: 'shortcuts', description: 'Open Plugin Manager modal' },
  { id: 'help_cheat_sheet', defaultKeys: ['⌘', '/'], action: 'Help Cheat Sheet', category: 'shortcuts', description: 'Open Help Center and cheat sheet' },

  // Mouse & Canvas Tricks
  { id: 'mouse_pan', defaultKeys: ['Space', '+', 'Drag'], action: 'Pan Canvas', category: 'mouse', description: 'Hold Space and drag to pan viewport' },
  { id: 'mouse_zoom', defaultKeys: ['Wheel'], action: 'Zoom Canvas', category: 'mouse', description: 'Scroll wheel to zoom (25% ~ 800%)' },
  { id: 'mouse_atom_label', defaultKeys: ['Dbl-Click Atom'], action: 'Edit Atom Label', category: 'mouse', description: 'Double click atom to edit chemical label' },
  { id: 'mouse_bond_cycle', defaultKeys: ['Dbl-Click Bond'], action: 'Cycle Bond Type', category: 'mouse', description: 'Double click bond to cycle single/double/triple' },
];

export const HelpCenterModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();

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
        setConflictWarning(t('help.conflict_warning', 'Key conflict with: ') + conflict.action);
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
    if (window.confirm(t('help.confirm_reset', 'Reset all shortcuts and hotkeys to defaults?'))) {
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
      title: t('help.no_docs_title', 'No Documents'),
      category: 'General',
      order: 0,
      readTime: '0 min',
      summary: '',
      rawMarkdown: '# No Documents',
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
              <h2 className="text-sm font-bold text-slate-800">{t('help.title', 'ChemDraw-RS Knowledge & Help Center')}</h2>
                <span className="text-[10px] font-mono bg-sky-50 text-sky-600 px-1.5 py-0.2 rounded border border-sky-200">
                  {t('help.markdown_badge', 'Markdown Powered')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{t('help.subtitle', 'Official guides, journal specifications, plugin architecture & hotkeys')}</p>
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
              {t('help.tab_manual', 'Help Manuals')} ({allDocs.length})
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
              {t('help.tab_shortcuts', 'Shortcuts & Hotkeys')} ({BASE_SHORTCUTS.length})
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
                    placeholder={t('help.search_docs', 'Search manuals...')}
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
                  {t('help.cat_all', 'All')}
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
                      {t('help.no_docs_found', 'No matching manuals found')}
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
              {t('help.cat_all', 'All')} ({BASE_SHORTCUTS.length})
                  </button>
                  <button
                    onClick={() => setShortcutCategory('hotkeys')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'hotkeys'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    {t('help.cat_hotkeys', 'Chemical Hotkeys')}
                  </button>
                  <button
                    onClick={() => setShortcutCategory('shortcuts')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'shortcuts'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    {t('help.cat_system', 'System Shortcuts')}
                  </button>
                  <button
                    onClick={() => setShortcutCategory('mouse')}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                      shortcutCategory === 'mouse'
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-500 hover:bg-slate-200/60'
                    }`}
                  >
                    {t('help.cat_mouse', 'Mouse & Canvas')}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                    <input
                      type="text"
                      placeholder={t('help.search_keys', 'Search keys or actions...')}
                      value={shortcutSearch}
                      onChange={e => setShortcutSearch(e.target.value)}
                      className="pl-7 pr-2.5 py-1 text-xs bg-white rounded-md border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500 w-44"
                    />
                  </div>

                  {Object.keys(customKeybindings).length > 0 && (
                    <button
                      onClick={handleResetAll}
                      className="px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 border border-rose-200 rounded-md transition-colors flex items-center gap-1"
                      title={t('help.reset_all_title', 'Reset all custom shortcuts to defaults')}
                    >
                      <RotateCcw className="w-3 h-3" />
                      {t('help.reset_all', 'Reset All Defaults')}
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
                      {t('help.press_keys', 'Press the key combination you wish to bind:')}
                    </span>
                    <span className="px-2 py-0.5 bg-white border border-sky-300 rounded text-sky-700 font-mono font-bold">
                      {recordedKeys.length > 0 ? recordedKeys.join(' + ') : t('help.waiting_key', 'Waiting for key press...')}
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
                      {t('help.confirm_save', 'Confirm (Enter)')}
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setConflictWarning(null);
                      }}
                      className="px-2 py-0.5 text-slate-500 hover:bg-slate-200/60 rounded text-xs"
                    >
                      {t('help.cancel_esc', 'Cancel (Esc)')}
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
                          {t('help.customized', 'Customized')}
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
                            title={t('help.customize_key', 'Customize shortcut')}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          {isCustom && (
                            <button
                              onClick={() => handleResetSingle(item.id)}
                              className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              title={t('help.restore_default', 'Restore default key')}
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
                    {t('help.no_keys_found', 'No matching shortcuts found')}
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