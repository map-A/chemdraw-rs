import React, { useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { Keyboard, X, Search, Sparkles } from 'lucide-react';

interface ShortcutItem {
  keys: string[];
  action: string;
  category: 'hotkeys' | 'shortcuts' | 'mouse';
  description: string;
}

const ALL_SHORTCUTS: ShortcutItem[] = [
  // ChemDraw Hotkeys (Atomic & Bond hover hotkeys)
  { keys: ['C'], action: 'Carbon (C)', category: 'hotkeys', description: 'Change hovered atom to Carbon (C)' },
  { keys: ['N'], action: 'Nitrogen (N)', category: 'hotkeys', description: 'Change hovered atom to Nitrogen (N)' },
  { keys: ['O'], action: 'Oxygen (O)', category: 'hotkeys', description: 'Change hovered atom to Oxygen (O)' },
  { keys: ['S'], action: 'Sulfur (S)', category: 'hotkeys', description: 'Change hovered atom to Sulfur (S)' },
  { keys: ['P'], action: 'Phosphorus (P)', category: 'hotkeys', description: 'Change hovered atom to Phosphorus (P)' },
  { keys: ['F'], action: 'Fluorine (F)', category: 'hotkeys', description: 'Change hovered atom to Fluorine (F)' },
  { keys: ['Cl'], action: 'Chlorine (Cl)', category: 'hotkeys', description: 'Change hovered atom to Chlorine (Cl)' },
  { keys: ['Br'], action: 'Bromine (Br)', category: 'hotkeys', description: 'Change hovered atom to Bromine (Br)' },
  { keys: ['I'], action: 'Iodine (I)', category: 'hotkeys', description: 'Change hovered atom to Iodine (I)' },
  { keys: ['H'], action: 'Hydrogen / Implicit H', category: 'hotkeys', description: 'Toggle explicit / implicit hydrogens' },
  { keys: ['1'], action: 'Single Bond', category: 'hotkeys', description: 'Change hovered bond to single bond' },
  { keys: ['2'], action: 'Double Bond', category: 'hotkeys', description: 'Change hovered bond to double bond' },
  { keys: ['3'], action: 'Triple Bond', category: 'hotkeys', description: 'Change hovered bond to triple bond' },
  { keys: ['W'], action: 'Wedge Bond', category: 'hotkeys', description: 'Stereochemical solid wedge bond pointing forward' },
  { keys: ['H'], action: 'Hash Bond', category: 'hotkeys', description: 'Stereochemical hashed wedge bond pointing backward' },
  { keys: ['+'], action: 'Positive Charge (+)', category: 'hotkeys', description: 'Add formal positive charge on hovered atom' },
  { keys: ['-'], action: 'Negative Charge (−)', category: 'hotkeys', description: 'Add formal negative charge on hovered atom' },

  // System & Application Shortcuts
  { keys: ['⌘', 'N'], action: 'New Document', category: 'shortcuts', description: 'Create a new blank chemical document' },
  { keys: ['⌘', 'O'], action: 'Open File', category: 'shortcuts', description: 'Open CDXML, CDX, MOL or SMILES' },
  { keys: ['⌘', 'S'], action: 'Save Document', category: 'shortcuts', description: 'Save current active document' },
  { keys: ['⇧', '⌘', 'S'], action: 'Save As', category: 'shortcuts', description: 'Save as different file path or format' },
  { keys: ['⌘', 'Z'], action: 'Undo', category: 'shortcuts', description: 'Undo last editing step' },
  { keys: ['⇧', '⌘', 'Z'], action: 'Redo', category: 'shortcuts', description: 'Redo last editing step' },
  { keys: ['⌘', 'K'], action: 'Clean Up Structure', category: 'shortcuts', description: 'Force-directed 2D layout normalization and angle beautification' },
  { keys: ['⌘', 'J'], action: 'Join Atoms', category: 'shortcuts', description: 'Join and merge close overlapping atoms in selection' },
  { keys: ['⌘', 'B'], action: 'Toggle Primary Sidebar', category: 'shortcuts', description: 'Toggle visibility of left primary sidebar' },
  { keys: ['⌥', '⌘', 'B'], action: 'Toggle Secondary Sidebar', category: 'shortcuts', description: 'Toggle visibility of right inspector sidebar' },
  { keys: ['⇧', '⌘', 'F'], action: 'Format Formula', category: 'shortcuts', description: 'Convert formula stoichiometric numbers to subscripts' },
  { keys: ['⌘', '/'], action: 'Keyboard Cheat Sheet', category: 'shortcuts', description: 'Open this hotkeys and shortcuts cheat sheet' },
  { keys: ['Esc'], action: 'Exit Tool / Deselect', category: 'shortcuts', description: 'Exit drawing tool back to select tool; deselect current elements' },

  // Mouse & Canvas Tricks
  { keys: ['Space', '+', 'Drag'], action: 'Pan Canvas', category: 'mouse', description: 'Hold Space key and drag to pan viewport' },
  { keys: ['Wheel'], action: 'Zoom Canvas', category: 'mouse', description: 'Scroll mouse wheel to zoom (25% - 800%)' },
  { keys: ['Dbl-Click Atom'], action: 'Edit Atom Label', category: 'mouse', description: 'Double click atom to open text label editor' },
  { keys: ['Dbl-Click Bond'], action: 'Cycle Bond Type', category: 'mouse', description: 'Double click bond to cycle single, double, triple' },
];

export const ShortcutsModal: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [tab, setTab] = useState<'all' | 'hotkeys' | 'shortcuts' | 'mouse'>('all');
  const [search, setSearch] = useState('');

  if (!store.isShortcutsOpen) return null;

  const filtered = ALL_SHORTCUTS.filter(s => {
    if (tab !== 'all' && s.category !== tab) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      s.action.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.keys.some(k => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[540px] max-h-[85vh] flex flex-col overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">{t('shortcuts.title', 'Keyboard Shortcuts (Cheat Sheet)')}</h2>
              <p className="text-[11px] text-slate-500">{t('shortcuts.subtitle', 'ChemDraw Hotkeys & ChemDraw-RS Global Shortcuts')}</p>
            </div>
          </div>
          <button
            onClick={() => store.setShortcutsOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar: Search & Filter Tabs */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2 bg-white">
          <div className="flex-1 relative flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5" />
            <input
              type="text"
              placeholder={t('shortcuts.search_placeholder', 'Search shortcut or command...')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[10px]">
            <button
              onClick={() => setTab('all')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'all' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t('shortcuts.tab_all', 'All')}
            </button>
            <button
              onClick={() => setTab('hotkeys')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'hotkeys' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t('shortcuts.tab_hotkeys', 'Hotkeys')}
            </button>
            <button
              onClick={() => setTab('shortcuts')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'shortcuts' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t('shortcuts.tab_shortcuts', 'System')}
            </button>
            <button
              onClick={() => setTab('mouse')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'mouse' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t('shortcuts.tab_mouse', 'Mouse')}
            </button>
          </div>
        </div>

        {/* Shortcuts List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 divide-y divide-slate-100">
          {filtered.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 px-2 hover:bg-slate-50/80 rounded-lg transition-colors">
              <div className="flex-1 pr-3">
                <div className="text-xs font-semibold text-slate-800">{item.action}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{item.description}</div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {item.keys.map((k, kidx) => (
                  <kbd
                    key={kidx}
                    className="px-1.5 py-0.5 text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-300 rounded shadow-2xs min-w-[22px] text-center"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              {t('shortcuts.no_matches', 'No matching shortcuts found')}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>{t('shortcuts.hint', 'Tip: Hover cursor over an atom or bond to trigger hotkeys')}</span>
          </span>
          <button
            onClick={() => store.setShortcutsOpen(false)}
            className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium transition-colors"
          >
            {t('shortcuts.done', 'Done')}
          </button>
        </div>
      </div>
    </div>
  );
};
