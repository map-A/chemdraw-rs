import React, { useEffect, useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { getAllDocs, getDocCategories, type DocMeta } from '@/utils/docLoader';
import { MarkdownViewer } from '../common/MarkdownViewer';
import {
  BookOpen,
  Clock,
  FileText,
  Keyboard,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

export interface ShortcutItem {
  id: string;
  defaultKeys: string[];
  action: string;
  category: 'hotkeys' | 'shortcuts' | 'mouse';
  description: string;
}

export const BASE_SHORTCUTS: ShortcutItem[] = [
  // 1. ChemDraw Hover Single-Key Hotkeys (Atoms & Bonds)
  { id: 'atom_c', defaultKeys: ['C'], action: 'Carbon (C)', category: 'hotkeys', description: 'Set hovered atom to Carbon (C)' },
  { id: 'atom_n', defaultKeys: ['N'], action: 'Nitrogen (N)', category: 'hotkeys', description: 'Set hovered atom to Nitrogen (N)' },
  { id: 'atom_o', defaultKeys: ['O'], action: 'Oxygen (O)', category: 'hotkeys', description: 'Set hovered atom to Oxygen (O)' },
  { id: 'atom_s', defaultKeys: ['S'], action: 'Sulfur (S)', category: 'hotkeys', description: 'Set hovered atom to Sulfur (S)' },
  { id: 'atom_p', defaultKeys: ['P'], action: 'Phosphorus (P)', category: 'hotkeys', description: 'Set hovered atom to Phosphorus (P)' },
  { id: 'atom_f', defaultKeys: ['F'], action: 'Fluorine (F)', category: 'hotkeys', description: 'Set hovered atom to Fluorine (F)' },
  { id: 'atom_cl', defaultKeys: ['Cl'], action: 'Chlorine (Cl)', category: 'hotkeys', description: 'Set hovered atom to Chlorine (Cl)' },
  { id: 'atom_br', defaultKeys: ['Br'], action: 'Bromine (Br)', category: 'hotkeys', description: 'Set hovered atom to Bromine (Br)' },
  { id: 'atom_i', defaultKeys: ['I'], action: 'Iodine (I)', category: 'hotkeys', description: 'Set hovered atom to Iodine (I)' },
  { id: 'atom_h', defaultKeys: ['H'], action: 'Hydrogen (H)', category: 'hotkeys', description: 'Set hovered atom to Hydrogen or hashed bond on hovered bond' },
  { id: 'atom_props_slash', defaultKeys: ['/'], action: 'Inspect Atom Properties', category: 'hotkeys', description: 'Focus hovered or selected atom in Right Panel Inspector' },
  { id: 'atom_enter', defaultKeys: ['Enter'], action: 'Inline Atom Formula Editor', category: 'hotkeys', description: 'Open inline functional-group label editor on hovered atom' },
  { id: 'bond_single', defaultKeys: ['1'], action: 'Single Bond', category: 'hotkeys', description: 'Switch hovered bond to single bond' },
  { id: 'bond_double', defaultKeys: ['2'], action: 'Double Bond', category: 'hotkeys', description: 'Switch hovered bond to double bond' },
  { id: 'bond_triple', defaultKeys: ['3'], action: 'Triple Bond', category: 'hotkeys', description: 'Switch hovered bond to triple bond' },
  { id: 'bond_wedge', defaultKeys: ['W'], action: 'Solid Wedge Bond', category: 'hotkeys', description: 'Switch hovered bond to forward stereochemical wedge' },
  { id: 'bond_bold', defaultKeys: ['B'], action: 'Bold Bond', category: 'hotkeys', description: 'Switch hovered bond to bold projection bond' },
  { id: 'chain_acyclic', defaultKeys: ['⇧', 'X'], action: 'Acyclic Chain Tool', category: 'hotkeys', description: 'Activate acyclic carbon chain drawing tool' },

  // 2. Global Workbench, Chemistry & Layout Shortcuts
  { id: 'file_new', defaultKeys: ['⌘', 'N'], action: 'New Document', category: 'shortcuts', description: 'Create a new blank chemical canvas' },
  { id: 'file_open', defaultKeys: ['⌘', 'O'], action: 'Open File', category: 'shortcuts', description: 'Open XCDX, CDXML, CDX, MOL, SDF, or SMILES file' },
  { id: 'file_save', defaultKeys: ['⌘', 'S'], action: 'Save Document', category: 'shortcuts', description: 'Save active document' },
  { id: 'file_save_as', defaultKeys: ['⇧', '⌘', 'S'], action: 'Save As...', category: 'shortcuts', description: 'Export or save document to a new path/format' },
  { id: 'edit_undo', defaultKeys: ['⌘', 'Z'], action: 'Undo', category: 'shortcuts', description: 'Undo last authoritative XCDX transaction' },
  { id: 'edit_redo', defaultKeys: ['⇧', '⌘', 'Z'], action: 'Redo', category: 'shortcuts', description: 'Redo last undone transaction' },
  { id: 'chem_cleanup', defaultKeys: ['⌘', 'K'], action: 'Clean Up 2D Structure', category: 'shortcuts', description: 'Normalize 2D bond lengths and ring/chain angles' },
  { id: 'chem_check_structure', defaultKeys: ['⇧', '⌘', 'K'], action: 'Check Structure (RDKit)', category: 'shortcuts', description: 'Run RDKit valence, aromaticity, and steric diagnostics in Inspector' },
  { id: 'chem_toggle_aromatic', defaultKeys: ['⌥', '⌘', 'K'], action: 'Kekule / Aromatic Toggle', category: 'shortcuts', description: 'Alternate conjugated Kekule double bonds and aromatic representation' },
  { id: 'chem_cleanup_3d', defaultKeys: ['⇧', '⌘', 'D'], action: 'Generate 3D Conformer', category: 'shortcuts', description: 'Compute 3D conformer coordinates for structure' },
  { id: 'chem_perspective', defaultKeys: ['⌥', '⌘', 'S'], action: 'Toggle 3D Perspective', category: 'shortcuts', description: 'Toggle 3D depth perspective projection on structure' },
  { id: 'chem_cleanup_reaction', defaultKeys: ['⇧', '⌘', 'X'], action: 'Align Reaction Scheme', category: 'shortcuts', description: 'Clean up and horizontally align reactants, arrow, and products' },
  { id: 'chem_name_to_struct', defaultKeys: ['⇧', '⌘', 'N'], action: 'Name / SMILES to Structure', category: 'shortcuts', description: 'Focus Inspector quick chemical name / SMILES resolver' },
  { id: 'chem_struct_to_name', defaultKeys: ['⌥', '⌘', 'N'], action: 'Structure to IUPAC Name', category: 'shortcuts', description: 'Resolve IUPAC / preferred name and place caption below molecule' },
  { id: 'chem_join', defaultKeys: ['⌘', 'J'], action: 'Join Overlapping Atoms', category: 'shortcuts', description: 'Fuse selected terminal/overlapping atoms' },
  { id: 'obj_group', defaultKeys: ['⌘', 'G'], action: 'Group Selection', category: 'shortcuts', description: 'Group selected molecules, arrows, brackets, and graphics' },
  { id: 'obj_ungroup', defaultKeys: ['⇧', '⌘', 'G'], action: 'Ungroup Selection', category: 'shortcuts', description: 'Ungroup selected composite group' },
  { id: 'obj_rotate_dialog', defaultKeys: ['⌘', 'R'], action: 'Rotate Selection...', category: 'shortcuts', description: 'Open precision angle rotation dialog' },
  { id: 'view_split_right', defaultKeys: ['⌘', '\\'], action: 'Split Editor Right', category: 'shortcuts', description: 'Split active canvas into side-by-side editor group' },
  { id: 'view_sidebar', defaultKeys: ['⌘', 'B'], action: 'Toggle Left Explorer Sidebar', category: 'shortcuts', description: 'Show or hide left primary workspace sidebar' },
  { id: 'view_sec_sidebar', defaultKeys: ['⌥', '⌘', 'B'], action: 'Toggle Right Property Inspector', category: 'shortcuts', description: 'Show or hide right fused Property Inspector' },
  { id: 'help_cheat_sheet', defaultKeys: ['⌘', '/'], action: 'Shortcuts & Hotkeys Reference', category: 'shortcuts', description: 'Open or close this keyboard shortcuts reference' },
  { id: 'esc_select', defaultKeys: ['Esc'], action: 'Return to Select Tool', category: 'shortcuts', description: 'Cancel active gesture/modal and return to Marquee Select' },

  // 3. Mouse & Canvas Gestures
  { id: 'mouse_pan', defaultKeys: ['Space', '+', 'Drag'], action: 'Pan Viewport', category: 'mouse', description: 'Hold Space and drag anywhere to pan infinite canvas' },
  { id: 'mouse_zoom', defaultKeys: ['Wheel'], action: 'Cursor-Centered Zoom', category: 'mouse', description: 'Scroll wheel or trackpad pinch to zoom smoothly' },
  { id: 'mouse_subtool', defaultKeys: ['Hold / Right-Click Tool'], action: 'Open Sub-Tool Flyout', category: 'mouse', description: 'Click tool corner arrow or right-click toolbox icon for sub-tools and tear-off pods' },
  { id: 'mouse_atom_label', defaultKeys: ['Double-Click Atom'], action: 'Edit Atom / Group Label', category: 'mouse', description: 'Double-click any atom to type element or abbreviation (-Boc, -COOH, -Ph)' },
  { id: 'mouse_bond_cycle', defaultKeys: ['Click Existing Bond'], action: 'Cycle Bond Order', category: 'mouse', description: 'Click bond with Single Bond tool to cycle Single / Double / Triple' },
];

export const HelpCenterModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();

  const [activeTab, setActiveTab] = useState<'docs' | 'shortcuts'>('docs');
  const [selectedDocId, setSelectedDocId] = useState<string>('getting-started');
  const [docSearch, setDocSearch] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const [shortcutCategory, setShortcutCategory] = useState<'all' | 'hotkeys' | 'shortcuts' | 'mouse'>('all');
  const [shortcutSearch, setShortcutSearch] = useState<string>('');

  const allDocs = getAllDocs();
  const categories = getDocCategories();

  useEffect(() => {
    if (store.isHelpOpen) {
      setActiveTab(store.helpActiveTab === 'shortcuts' ? 'shortcuts' : 'docs');
      if (store.helpActiveDocId) {
        const found = allDocs.find(
          (d) => d.id === store.helpActiveDocId || d.id.includes(store.helpActiveDocId)
        );
        if (found) setSelectedDocId(found.id);
      }
    }
  }, [store.isHelpOpen, store.helpActiveTab, store.helpActiveDocId]);

  if (!store.isHelpOpen) return null;

  const handleClose = () => {
    store.setHelpOpen(false);
  };

  const filteredDocs = allDocs.filter((doc) => {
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
    allDocs.find((d) => d.id === selectedDocId) ||
    allDocs[0] || {
      id: 'empty',
      title: t('help.no_docs_title', 'No Documents'),
      category: 'General',
      order: 0,
      readTime: '1 min',
      summary: '',
      rawMarkdown: '# No Documents',
    };

  const filteredShortcuts = BASE_SHORTCUTS.filter((s) => {
    if (shortcutCategory !== 'all' && s.category !== shortcutCategory) return false;
    if (!shortcutSearch.trim()) return true;
    const q = shortcutSearch.toLowerCase();
    return (
      s.action.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.defaultKeys.some((k) => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs select-none">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-[860px] max-h-[86vh] flex flex-col overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150">
        {/* Top Header */}
        <div className="px-6 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-200/50 text-sky-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-800">
                  {t('help.title', 'ChemDraw-RS Knowledge & Help Center')}
                </h2>
                <span className="text-[10px] font-mono bg-sky-50 text-sky-600 px-1.5 py-0.2 rounded border border-sky-200">
                  {t('help.markdown_badge', 'Built-in Docs')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {t('help.subtitle', 'User manuals, chemical hotkeys, global shortcuts & canvas gestures')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-2.5 pb-2 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('docs')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'docs'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>
                {t('help.tab_manual', 'Help Manuals')} ({allDocs.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('shortcuts')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'shortcuts'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>
                {t('help.tab_shortcuts', 'Shortcuts & Hotkeys')} ({BASE_SHORTCUTS.length})
              </span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-hidden flex">
          {activeTab === 'docs' && (
            <div className="flex-1 flex overflow-hidden">
              <div className="w-64 border-r border-slate-100 bg-slate-50/50 flex flex-col p-3 gap-2 shrink-0">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder={t('help.search_docs', 'Search manuals...')}
                    value={docSearch}
                    onChange={(e) => setDocSearch(e.target.value)}
                    className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                <div className="flex flex-wrap gap-1 pt-0.5 pb-1">
                  <button
                    type="button"
                    onClick={() => setActiveCategory('all')}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                      activeCategory === 'all'
                        ? 'bg-slate-700 text-white'
                        : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {t('help.cat_all', 'All')}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                        activeCategory === cat
                          ? 'bg-sky-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto space-y-1">
                  {filteredDocs.map((doc) => {
                    const isSelected = doc.id === selectedDoc.id;
                    const isPluginDoc = doc.id === 'plugin-development';
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setSelectedDocId(doc.id)}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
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
                        <div className="font-semibold text-xs mt-1 line-clamp-1">{doc.title}</div>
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

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-600">
                    <span className="bg-sky-50 text-sky-700 px-2 py-0.5 rounded border border-sky-200 text-[10px]">
                      {selectedDoc.category}
                    </span>
                    <span>•</span>
                    <span className="text-slate-400 font-normal">{selectedDoc.readTime}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    docs/user/{selectedDoc.id}.md
                  </span>
                </div>
                <MarkdownViewer content={selectedDoc.rawMarkdown} />
              </div>
            </div>
          )}

          {activeTab === 'shortcuts' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="px-6 py-2.5 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50/40">
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `${t('help.cat_all', 'All')} (${BASE_SHORTCUTS.length})` },
                      { id: 'hotkeys', label: t('help.cat_hotkeys', 'Chemical Hotkeys') },
                      { id: 'shortcuts', label: t('help.cat_system', 'Global Shortcuts') },
                      { id: 'mouse', label: t('help.cat_mouse', 'Mouse & Canvas') },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setShortcutCategory(cat.id)}
                      className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                        shortcutCategory === cat.id
                          ? 'bg-slate-800 text-white font-medium'
                          : 'text-slate-500 hover:bg-slate-200/60'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                  <input
                    type="text"
                    placeholder={t('help.search_keys', 'Search keys or actions...')}
                    value={shortcutSearch}
                    onChange={(e) => setShortcutSearch(e.target.value)}
                    className="pl-7 pr-2.5 py-1 text-xs bg-white rounded-md border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500 w-52"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-6 py-2">
                {filteredShortcuts.map((item) => (
                  <div
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 px-2 rounded-lg transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs text-slate-800">{item.action}</div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.defaultKeys.map((k, idx) => (
                        <kbd
                          key={idx}
                          className="px-2 py-1 text-xs font-mono font-bold rounded-md shadow-2xs border bg-slate-50 text-slate-700 border-slate-200"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}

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
