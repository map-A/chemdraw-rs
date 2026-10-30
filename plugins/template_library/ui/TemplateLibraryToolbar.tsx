import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { syncMenuChecked } from '@/api';
import { Search, Plus, Trash2, Loader2 } from 'lucide-react';
import type { Molecule } from '@/types/chem';
import categoriesIndex from '../assets/categories_index.json';

interface ExtractedTemplateItem {
  name: string;
  category: string;
  atomCount: number;
  bondCount: number;
  previewSvg?: string;
  molecule: Molecule;
}

interface CategoryManifest {
  category: string;
  slug: string;
  domain: string;
  count: number;
  file: string;
}

const LOCAL_STORAGE_KEY = 'chemdraw_custom_templates';

// Vite dynamic glob import to lazy-load json files on demand
const templateModules = import.meta.glob<ExtractedTemplateItem[]>([
  '../assets/templates/*.json',
  '../../biodraw/assets/templates/*.json',
  '../../accessories/assets/templates/*.json'
]);

export const TemplateLibraryToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [customTemplates, setCustomTemplates] = useState<ExtractedTemplateItem[]>([]);
  const [filterText, setFilterText] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('Aromatics');
  const [categoryData, setCategoryData] = useState<Record<string, ExtractedTemplateItem[]>>({});
  const [loading, setLoading] = useState<boolean>(false);

  // Listen for external category switch events (e.g. from top native View -> Templates menu or ChemToolsBox)
  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail && typeof customEvent.detail === 'string') {
        setSelectedCat(customEvent.detail);
      }
    };
    window.addEventListener('chemdraw-select-template-category', handler as EventListener);
    return () => {
      window.removeEventListener('chemdraw-select-template-category', handler as EventListener);
    };
  }, []);

  // Sync active category checkmark to native top menu bar
  useEffect(() => {
    const catToMenuMap: Record<string, string> = {
      'Aromatics': 'template_aromatics',
      'Amino Acids': 'template_amino_acids',
      'Anatomy': 'template_anatomy',
      'Bicyclics': 'template_bicyclics',
      'Bio Instruments': 'template_bio_instruments',
      'Conformers': 'template_conformers',
      'Cycloalkanes': 'template_cycloalkanes',
      'DNA Templates': 'template_dna_rna',
      'Functional Groups': 'template_functional_groups',
      'Hexoses': 'template_hexoses',
      'Nanotubes': 'template_nanotubes',
      'Polyhedra': 'template_polyhedra',
      'Supramolecules': 'template_supramolecules',
    };
    for (const [catName, menuId] of Object.entries(catToMenuMap)) {
      syncMenuChecked(menuId, selectedCat === catName);
    }
  }, [selectedCat]);

    // Load custom templates from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCustomTemplates(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load custom templates from localStorage:', e);
    }
  }, []);

  const saveCustomTemplates = (items: ExtractedTemplateItem[]) => {
    setCustomTemplates(items);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to save custom templates to localStorage:', e);
    }
  };

  // Combine categories
  const categoriesList = useMemo(() => {
    return ['New Templates (自定义)', ...categoriesIndex.map(c => c.category)];
  }, []);

  // Find category meta
  const currentMeta = useMemo(() => {
    return (categoriesIndex as CategoryManifest[]).find(c => c.category === selectedCat);
  }, [selectedCat]);

  // Lazy load category data when selected
  useEffect(() => {
    if (selectedCat === 'New Templates (自定义)') return;
    if (categoryData[selectedCat]) return; // Already cached
    if (!currentMeta) return;

    let path = '';
    if (currentMeta.domain === 'biodraw') {
      path = `../../biodraw/assets/templates/${currentMeta.file}`;
    } else if (currentMeta.domain === 'accessories') {
      path = `../../accessories/assets/templates/${currentMeta.file}`;
    } else {
      path = `../assets/templates/${currentMeta.file}`;
    }

    const loader = templateModules[path];
    if (loader) {
      setLoading(true);
      loader()
        .then(mod => {
          const items = (mod as any).default || mod;
          setCategoryData(prev => ({ ...prev, [selectedCat]: items }));
        })
        .catch(err => {
          console.error(`Failed to load template category ${selectedCat}:`, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [selectedCat, currentMeta, categoryData]);

  // Current category items
  const currentItems = useMemo(() => {
    if (selectedCat === 'New Templates (自定义)') {
      if (!filterText.trim()) return customTemplates;
      const q = filterText.toLowerCase();
      return customTemplates.filter(item => item.name.toLowerCase().includes(q));
    }

    const loaded = categoryData[selectedCat] || [];
    if (!filterText.trim()) return loaded;
    const q = filterText.toLowerCase();
    return loaded.filter(item => item.name.toLowerCase().includes(q));
  }, [filterText, selectedCat, customTemplates, categoryData]);

  // Handle clicking template: arm stamping tool on single click, stamp at center on double click
  const handleInsertTemplate = (item: ExtractedTemplateItem) => {
    if (item.molecule) {
      store.setActiveTemplate(item.molecule, item.name, selectedCat);
    }
  };

  const handleDoubleClickTemplate = (item: ExtractedTemplateItem) => {
    if (item.molecule) {
      store.stampMolecule(item.molecule, undefined, item.name);
    }
  };

  // Create New Template from current canvas selection or entire canvas
  const handleCreateNewTemplate = () => {
    const doc = store.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) {
      alert('画布上暂无分子结构！请先在画布上绘制分子后再保存为模板。');
      return;
    }

    const name = window.prompt('请输入新自定义模板名称 (Template Name):', `自定义模板 #${customTemplates.length + 1}`);
    if (!name) return;

    let sourceMol = doc.molecule;
    if (doc.selectedAtomIds.size > 0) {
      const selIds = doc.selectedAtomIds;
      const atoms = sourceMol.atoms.filter(a => selIds.has(a.id));
      const bonds = sourceMol.bonds.filter(b => selIds.has(b.source) && selIds.has(b.target));
      sourceMol = { ...sourceMol, atoms, bonds };
    }

    const xs = sourceMol.atoms.map(a => a.pos[0]);
    const ys = sourceMol.atoms.map(a => a.pos[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;

    const centeredAtoms = sourceMol.atoms.map(a => ({
      ...a,
      pos: [Math.round((a.pos[0] - cx) * 10) / 10, Math.round((a.pos[1] - cy) * 10) / 10] as [number, number],
    }));

    const scale = Math.min(54 / Math.max(Math.max(...xs) - Math.min(...xs), 10), 54 / Math.max(Math.max(...ys) - Math.min(...ys), 10));
    const atomMap = new Map(centeredAtoms.map(a => [a.id, a]));
    const svgLines = ['<svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">'];
    for (const b of sourceMol.bonds) {
      const a1 = atomMap.get(b.source);
      const a2 = atomMap.get(b.target);
      if (a1 && a2) {
        const x1 = Math.round(40 + a1.pos[0] * scale);
        const y1 = Math.round(40 + a1.pos[1] * scale);
        const x2 = Math.round(40 + a2.pos[0] * scale);
        const y2 = Math.round(40 + a2.pos[1] * scale);
        svgLines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>`);
      }
    }
    for (const a of centeredAtoms) {
      if (a.element !== 'C') {
        const x = Math.round(40 + a.pos[0] * scale);
        const y = Math.round(40 + a.pos[1] * scale);
        svgLines.push(`<circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="#94a3b8" stroke-width="0.5"/>`);
        svgLines.push(`<text x="${x}" y="${y + 3.5}" fill="#0284c7" font-size="9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">${a.element}</text>`);
      }
    }
    svgLines.push('</svg>');

    const newTemplate: ExtractedTemplateItem = {
      name,
      category: 'New Templates (自定义)',
      atomCount: centeredAtoms.length,
      bondCount: sourceMol.bonds.length,
      previewSvg: svgLines.join(''),
      molecule: {
        atoms: centeredAtoms,
        bonds: sourceMol.bonds,
      },
    };

    const updated = [newTemplate, ...customTemplates];
    saveCustomTemplates(updated);
    setSelectedCat('New Templates (自定义)');
  };

  const handleDeleteCustomTemplate = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除此自定义模板吗？')) {
      const updated = customTemplates.filter((_, i) => i !== index);
      saveCustomTemplates(updated);
    }
  };

  return (
    <DockableToolbarFrame toolbarId="templates_plugin" title="领域模板库 (Templates)">
      <div className="flex flex-col gap-2 p-2 w-80 text-xs select-none">
        {/* Top Search & Actions Bar */}
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1 flex items-center bg-slate-100 rounded-lg px-2 py-1 border border-slate-200">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
            <input
              type="text"
              placeholder="搜索模板名称..."
              value={filterText}
              onChange={e => setFilterText(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Escape') {
                  e.stopPropagation();
                  if (filterText) {
                    setFilterText('');
                  } else {
                    (e.target as HTMLElement).blur();
                    store.resetToSelectTool();
                  }
                }
              }}
              className="w-full bg-transparent text-[11px] text-slate-800 focus:outline-none placeholder:text-slate-400"
            />
            {filterText && (
              <button
                onClick={() => setFilterText('')}
                className="text-[10px] text-slate-400 hover:text-slate-600 px-1"
              >
                ×
              </button>
            )}
          </div>

          <button
            onClick={handleCreateNewTemplate}
            className="flex items-center gap-1 px-2.5 py-1 bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white rounded-lg text-[11px] font-semibold shrink-0 shadow-2xs transition-colors"
            title="将当前画布选中结构（或整张画布）保存为新自定义模板 (New Template)"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>新建模板</span>
          </button>
        </div>

        {/* Category Pills Bar */}
        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto p-0.5 border-b border-slate-100 pb-1.5">
          {categoriesList.map(cat => {
            const isCustom = cat === 'New Templates (自定义)';
            const meta = (categoriesIndex as CategoryManifest[]).find(c => c.category === cat);
            const count = isCustom ? customTemplates.length : (meta?.count || 0);
            const isSelected = selectedCat === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-2 py-0.5 rounded-full text-[10px] transition-colors border flex items-center gap-1 ${
                  isSelected
                    ? 'bg-sky-500 text-white border-sky-600 font-semibold shadow-2xs'
                    : isCustom
                    ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300 font-medium'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                <span>{cat.split(' (')[0]}</span>
                <span className={`text-[9px] px-1 py-0.2 rounded-full ${isSelected ? 'bg-white/20' : 'bg-slate-200/60'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ready to Stamp Active Prompt Banner */}
        {store.activeTool === 'template' && store.activeTemplate && (
          <div className="flex items-center justify-between px-2 py-1 bg-sky-50 border border-sky-200 rounded text-[10px] text-sky-800 animate-in fade-in">
            <span className="truncate">
              已就绪: <strong>{store.activeTemplate.name.split(' (')[0]}</strong> (点击画布置入 · 按 Esc 退出)
            </span>
            <button
              onClick={() => store.resetToSelectTool()}
              className="text-slate-400 hover:text-slate-600 px-1 font-bold"
              title="取消并回到选择 (Esc)"
            >
              ×
            </button>
          </div>
        )}

        {/* Templates Visual Image/SVG Gallery Grid */}
        <div className="grid grid-cols-3 gap-1.5 max-h-72 overflow-y-auto p-1 bg-slate-50/60 rounded-xl border border-slate-200/80 min-h-[140px] relative">
          {loading && (
            <div className="col-span-3 py-10 flex flex-col items-center justify-center text-slate-500 gap-2">
              <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
              <span className="text-xs">正在按需加载 {selectedCat} 模板组件...</span>
            </div>
          )}

          {!loading && currentItems.map((item, idx) => {
            const isCustom = selectedCat === 'New Templates (自定义)' || item.category === 'New Templates (自定义)';
            return (
              <button
                key={`${item.category}-${item.name}-${idx}`}
                onClick={() => handleInsertTemplate(item)}
                onDoubleClick={() => handleDoubleClickTemplate(item)}
                className={`relative flex flex-col items-center justify-between p-1 rounded-lg transition-all shadow-2xs group aspect-square overflow-hidden ${
                  store.activeTool === 'template' && store.activeTemplate?.name === item.name
                    ? 'ring-2 ring-sky-500 bg-sky-100/90 border-sky-400 font-semibold shadow-xs scale-102'
                    : 'bg-white hover:bg-sky-50/80 hover:border-sky-300 border border-slate-200 hover:scale-[1.02] active:scale-[0.98]'
                }`}
                title={`${item.name} (${item.category})\n包含 ${item.atomCount} 个原子, ${item.bondCount} 根化学键\n• 单击选择图元，在画布上点击任意位置置入\n• 双击直接置入画布中央`}
              >
                <div
                  className="w-full flex-1 flex items-center justify-center pointer-events-none p-1"
                  dangerouslySetInnerHTML={{ __html: item.previewSvg || '' }}
                />
                <span className="w-full text-center text-[10px] font-medium text-slate-700 truncate px-0.5 group-hover:text-sky-700">
                  {item.name}
                </span>

                {isCustom && (
                  <button
                    onClick={e => handleDeleteCustomTemplate(idx, e)}
                    className="absolute top-1 right-1 w-4 h-4 rounded bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    title="删除此自定义模板"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                )}
              </button>
            );
          })}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-10 flex flex-col items-center justify-center text-slate-400 gap-2">
              <span className="text-xs">
                {selectedCat === 'New Templates (自定义)' ? '暂无自定义模板，点击上方“新建模板”保存当前分子！' : '未找到匹配的模板结构'}
              </span>
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
