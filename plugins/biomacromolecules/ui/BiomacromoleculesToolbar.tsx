import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2, Plus, Trash2, Sparkles, Dna } from 'lucide-react';
import type { Molecule, DrawingShape } from '@/types/chem';

export interface BioMacroTemplateItem {
  name: string;
  category: string;
  atomCount?: number;
  bondCount?: number;
  previewSvg?: string;
  molecule: Molecule;
  keywords?: string[];
  formula?: string;
  smiles?: string;
  cas?: string;
  type?: string;
}

interface CategoryMeta {
  id: string;
  name: string;
  shortName: string;
  file: string;
  count: number;
}

const BIOMACROMOLECULES_CATEGORIES: CategoryMeta[] = [
  { id: 'polypeptides', name: '多肽与二级结构 (Polypeptides & Secondary)', shortName: '多肽链', file: '../assets/templates/polypeptides.json', count: 15 },
  { id: 'amino_acids', name: '天然氨基酸 (Amino Acids)', shortName: '天然氨基酸', file: '../assets/templates/amino_acids.json', count: 20 },
  { id: 'amino_acid_side_chains', name: '侧链残基基团 (Side Chains)', shortName: '侧链残基', file: '../assets/templates/amino_acid_side_chains.json', count: 20 },
  { id: 'dna_templates', name: 'DNA 脱氧核酸链 (DNA Templates)', shortName: 'DNA 链', file: '../assets/templates/dna_templates.json', count: 16 },
  { id: 'rna_templates', name: 'RNA 核糖核酸链 (RNA Templates)', shortName: 'RNA 链', file: '../assets/templates/rna_templates.json', count: 16 },
  { id: 'custom', name: '自定义大分子图元 (Custom Bio Figures)', shortName: '自定义大分子', file: '', count: 0 },
];

const LOCAL_STORAGE_KEY = 'chemdraw_biomacromolecules_custom_figures';

const templateModules = import.meta.glob<BioMacroTemplateItem[]>('../assets/templates/*.json');

function generatePreviewSvg(mol: Molecule): string {
  const hasAtoms = Boolean(mol.atoms && mol.atoms.length > 0);
  const hasShapes = Boolean(mol.shapes && mol.shapes.length > 0);

  // If molecule has pure vector shapes
  if (hasShapes && !hasAtoms) {
    const minX = Math.min(...mol.shapes!.map(s => Math.min(s.start_pos[0], s.end_pos[0])));
    const maxX = Math.max(...mol.shapes!.map(s => Math.max(s.start_pos[0], s.end_pos[0])));
    const minY = Math.min(...mol.shapes!.map(s => Math.min(s.start_pos[1], s.end_pos[1])));
    const maxY = Math.max(...mol.shapes!.map(s => Math.max(s.start_pos[1], s.end_pos[1])));
    const w = Math.max(maxX - minX, 10);
    const h = Math.max(maxY - minY, 10);
    const pad = Math.max(w, h) * 0.08;

    const paths: string[] = [];
    for (const s of mol.shapes!) {
      if (s.svg_path) {
        paths.push(`<path d="${s.svg_path}" fill="${s.fill_color || 'none'}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${s.line_width || 1}" stroke-linecap="round" stroke-linejoin="round"/>`);
      } else if (s.shape_type === 'oval') {
        const cx = (s.start_pos[0] + s.end_pos[0]) / 2;
        const cy = (s.start_pos[1] + s.end_pos[1]) / 2;
        const rx = Math.abs(s.end_pos[0] - s.start_pos[0]) / 2;
        const ry = Math.abs(s.end_pos[1] - s.start_pos[1]) / 2;
        paths.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${s.fill_color || 'none'}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${s.line_width || 1}"/>`);
      } else if (s.shape_type === 'rectangle') {
        const x = Math.min(s.start_pos[0], s.end_pos[0]);
        const y = Math.min(s.start_pos[1], s.end_pos[1]);
        const rw = Math.abs(s.end_pos[0] - s.start_pos[0]);
        const rh = Math.abs(s.end_pos[1] - s.start_pos[1]);
        paths.push(`<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${s.fill_color || 'none'}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${s.line_width || 1}"/>`);
      } else if (s.shape_type === 'line') {
        paths.push(`<line x1="${s.start_pos[0]}" y1="${s.start_pos[1]}" x2="${s.end_pos[0]}" y2="${s.end_pos[1]}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${s.line_width || 1}" stroke-linecap="round"/>`);
      }
    }
    return `<svg viewBox="${minX - pad} ${minY - pad} ${w + pad * 2} ${h + pad * 2}" width="80" height="80" xmlns="http://www.w3.org/2000/svg">${paths.join('')}</svg>`;
  }

  // If molecule has atoms & bonds
  const xs = (mol.atoms || []).map(a => a.pos[0]);
  const ys = (mol.atoms || []).map(a => a.pos[1]);
  if (hasShapes) {
    mol.shapes!.forEach(s => {
      xs.push(s.start_pos[0], s.end_pos[0]);
      ys.push(s.start_pos[1], s.end_pos[1]);
    });
  }

  const minX = xs.length > 0 ? Math.min(...xs) : 0;
  const maxX = xs.length > 0 ? Math.max(...xs) : 10;
  const minY = ys.length > 0 ? Math.min(...ys) : 0;
  const maxY = ys.length > 0 ? Math.max(...ys) : 10;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const span = Math.max(maxX - minX, maxY - minY, 10);
  const scale = 54 / span;

  const svgLines = ['<svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">'];

  for (const b of (mol.bonds || [])) {
    const a1 = mol.atoms?.find(a => a.id === b.source);
    const a2 = mol.atoms?.find(a => a.id === b.target);
    if (!a1 || !a2) continue;
    const x1 = 40 + (a1.pos[0] - cx) * scale;
    const y1 = 40 + (a1.pos[1] - cy) * scale;
    const x2 = 40 + (a2.pos[0] - cx) * scale;
    const y2 = 40 + (a2.pos[1] - cy) * scale;

    if (b.bond_type === 'Double') {
      const dx = y2 - y1;
      const dy = x1 - x2;
      const len = Math.hypot(dx, dy) || 1;
      const ox = (dx / len) * 1.6;
      const oy = (dy / len) * 1.6;
      svgLines.push(`<line x1="${(x1 + ox).toFixed(1)}" y1="${(y1 + oy).toFixed(1)}" x2="${(x2 + ox).toFixed(1)}" y2="${(y2 + oy).toFixed(1)}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>`);
      svgLines.push(`<line x1="${(x1 - ox).toFixed(1)}" y1="${(y1 - oy).toFixed(1)}" x2="${(x2 - ox).toFixed(1)}" y2="${(y2 - oy).toFixed(1)}" stroke="#0f172a" stroke-width="1.3" stroke-linecap="round"/>`);
    } else {
      svgLines.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>`);
    }
  }

  for (const a of (mol.atoms || [])) {
    if (a.element !== 'C') {
      const x = 40 + (a.pos[0] - cx) * scale;
      const y = 40 + (a.pos[1] - cy) * scale;
      const elColor =
        a.element === 'O' ? '#ef4444' :
        a.element === 'N' ? '#3b82f6' :
        a.element === 'S' ? '#eab308' :
        a.element === 'P' ? '#f97316' :
        a.element === 'F' ? '#10b981' :
        a.element === 'Cl' ? '#059669' : '#0f172a';
      svgLines.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.5"/>`);
      svgLines.push(`<text x="${x.toFixed(1)}" y="${(y + 3.8).toFixed(1)}" fill="${elColor}" font-size="9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">${a.element}</text>`);
    }
  }

  svgLines.push('</svg>');
  return svgLines.join('');
}

export const BiomacromoleculesToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [activeCategory, setActiveCategory] = useState<string>('polypeptides');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<BioMacroTemplateItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [customFigures, setCustomFigures] = useState<BioMacroTemplateItem[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Save custom figures to localStorage
  const saveCustomFigures = (newFigs: BioMacroTemplateItem[]) => {
    setCustomFigures(newFigs);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newFigs));
    } catch (e) {
      console.error('Failed to save biomacromolecules custom figures to localStorage', e);
    }
  };

  // Load standard category templates
  useEffect(() => {
    if (activeCategory === 'custom') {
      setItems(customFigures);
      setLoading(false);
      return;
    }

    const catMeta = BIOMACROMOLECULES_CATEGORIES.find(c => c.id === activeCategory);
    if (!catMeta || !catMeta.file) {
      setItems([]);
      return;
    }

    setLoading(true);
    const importer = templateModules[catMeta.file];
    if (importer) {
      importer()
        .then(mod => {
          const raw = ((mod as any).default || mod) as BioMacroTemplateItem[];
          setItems(raw);
        })
        .catch(err => {
          console.error(`Failed to load biomacromolecule template category: ${activeCategory}`, err);
          setItems([]);
        })
        .finally(() => setLoading(false));
    } else {
      console.warn(`Template module not found for: ${catMeta.file}`);
      setItems([]);
      setLoading(false);
    }
  }, [activeCategory, customFigures]);

  // Filter items by search query
  const filteredItems = useMemo(() => {
    const list = activeCategory === 'custom' ? customFigures : items;
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(q);
      const kwMatch = item.keywords?.some(k => k.toLowerCase().includes(q));
      const smilesMatch = item.smiles?.toLowerCase().includes(q);
      const formulaMatch = item.formula?.toLowerCase().includes(q);
      return nameMatch || kwMatch || smilesMatch || formulaMatch;
    });
  }, [items, customFigures, activeCategory, searchQuery]);

  // Create new custom figure from canvas selection or whole canvas
  const handleCreateCustomFigure = () => {
    const doc = store.activeDoc;
    if (!doc) return;

    const sourceMol = doc.molecule;
    const hasAtoms = sourceMol.atoms && sourceMol.atoms.length > 0;
    const hasShapes = sourceMol.shapes && sourceMol.shapes.length > 0;

    if (!hasAtoms && !hasShapes) {
      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: {
          message: '当前画板为空，请先绘制生物大分子、多肽或核酸结构！',
          type: 'warning',
        },
      }));
      return;
    }

    const selAtomIds = new Set(doc.selectedAtomIds || []);
    const selShapeIds = new Set(doc.selectedShapeIds || []);
    const selBondIds = new Set(doc.selectedBondIds || []);

    const hasSelection = selAtomIds.size > 0 || selShapeIds.size > 0;

    let targetAtoms = hasSelection
      ? (sourceMol.atoms || []).filter(a => selAtomIds.has(a.id))
      : [...(sourceMol.atoms || [])];

    let targetBonds = hasSelection
      ? (sourceMol.bonds || []).filter(b => selBondIds.has(b.id) || (selAtomIds.has(b.source) && selAtomIds.has(b.target)))
      : [...(sourceMol.bonds || [])];

    let targetShapes: DrawingShape[] = hasSelection
      ? (sourceMol.shapes || []).filter(s => selShapeIds.has(s.id))
      : [...(sourceMol.shapes || [])];

    if (targetAtoms.length === 0 && targetShapes.length === 0) {
      window.dispatchEvent(new CustomEvent('chemdraw-notification', {
        detail: {
          message: '选区内无有效的大分子原子或图元！',
          type: 'warning',
        },
      }));
      return;
    }

    const defaultName = `自定义大分子 ${customFigures.length + 1}`;
    const name = window.prompt(
      hasSelection
        ? `将选中的 ${targetAtoms.length} 个原子、${targetShapes.length} 个图元存为生物大分子：`
        : `将当前画板内容存为自定义生物大分子图元：`,
      defaultName
    );

    if (!name || !name.trim()) return;

    // Calculate center of target structure
    const allX: number[] = [];
    const allY: number[] = [];
    targetAtoms.forEach(a => {
      allX.push(a.pos[0]);
      allY.push(a.pos[1]);
    });
    targetShapes.forEach(s => {
      allX.push(s.start_pos[0], s.end_pos[0]);
      allY.push(s.start_pos[1], s.end_pos[1]);
    });

    const cx = allX.length > 0 ? (Math.min(...allX) + Math.max(...allX)) / 2 : 0;
    const cy = allY.length > 0 ? (Math.min(...allY) + Math.max(...allY)) / 2 : 0;

    const centeredAtoms = targetAtoms.map(a => ({
      ...a,
      pos: [Math.round((a.pos[0] - cx) * 10) / 10, Math.round((a.pos[1] - cy) * 10) / 10] as [number, number],
    }));

    const centeredShapes = targetShapes.map(s => ({
      ...s,
      start_pos: [Math.round((s.start_pos[0] - cx) * 10) / 10, Math.round((s.start_pos[1] - cy) * 10) / 10] as [number, number],
      end_pos: [Math.round((s.end_pos[0] - cx) * 10) / 10, Math.round((s.end_pos[1] - cy) * 10) / 10] as [number, number],
    }));

    const newMol: Molecule = {
      atoms: centeredAtoms,
      bonds: targetBonds,
      shapes: centeredShapes,
    };

    const previewSvg = generatePreviewSvg(newMol);

    const newItem: BioMacroTemplateItem = {
      name: name.trim(),
      category: '自定义大分子',
      atomCount: centeredAtoms.length,
      bondCount: targetBonds.length,
      previewSvg,
      molecule: newMol,
      keywords: [name.trim(), 'custom', '自定义', '生物大分子', 'macromolecule'],
    };

    const updated = [newItem, ...customFigures];
    saveCustomFigures(updated);
    setActiveCategory('custom');

    window.dispatchEvent(new CustomEvent('chemdraw-notification', {
      detail: {
        message: `成功保存自定义大分子图元 “${name.trim()}” 到生物大分子工具栏`,
        type: 'success',
      },
    }));
  };

  const handleDeleteCustomFigure = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const item = customFigures[idx];
    if (!item) return;
    if (window.confirm(`确定删除自定义大分子图元 “${item.name}” 吗？`)) {
      const nextCustom = customFigures.filter((_, i) => i !== idx);
      saveCustomFigures(nextCustom);
    }
  };

  // Click arm template stamp tool
  const handleSelectTemplate = (item: BioMacroTemplateItem) => {
    if (item.molecule) {
      store.setActiveTemplate(item.molecule, item.name, item.category);
    }
  };

  // Double click stamp directly to canvas center
  const handleStampNow = (item: BioMacroTemplateItem) => {
    if (item.molecule) {
      store.stampMolecule(item.molecule, undefined, item.name);
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="biomacromolecules"
      title="生物大分子与单体 (Biomacromolecules)"
      defaultWidth={240}
      minWidth={200}
      minHeight={320}
    >
      <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs select-none">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1 p-1.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          {BIOMACROMOLECULES_CATEGORIES.map(cat => {
            const isCustom = cat.id === 'custom';
            const count = isCustom ? customFigures.length : cat.count;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
                title={cat.name}
              >
                {cat.shortName}
                <span className={`ml-1 text-[9px] opacity-75 ${isActive ? 'text-emerald-100' : 'text-slate-500'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Action & Search Bar */}
        <div className="p-1.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 bg-slate-100/60 dark:bg-slate-900/60">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-2 top-2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索单体、残基、结构..."
              className="w-full pl-7 pr-2 py-1 text-xs rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            onClick={handleCreateCustomFigure}
            className="flex items-center gap-1 px-2 py-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded font-medium shadow-sm transition-all"
            title="将当前画板或选中的大分子/残基存为自定义图元"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新建图元</span>
          </button>
        </div>

        {/* Ready to Stamp Active Prompt Banner */}
        {store.activeTool === 'template' && store.activeTemplate && (
          <div className="flex items-center justify-between px-2 py-1 bg-emerald-50 border-b border-emerald-200 text-[10px] text-emerald-800 animate-in fade-in">
            <span className="truncate">
              已选印章: <strong>{store.activeTemplate.name || '生物大分子'}</strong>
            </span>
            <button
              onClick={() => store.resetToSelectTool()}
              className="ml-1 text-emerald-600 hover:text-emerald-800 font-bold"
            >
              取消
            </button>
          </div>
        )}

        {/* Content Template Grid */}
        <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-32 gap-2 text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>加载大分子图元库...</span>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-slate-400 dark:text-slate-500 text-center px-4">
              <Sparkles className="w-8 h-8 mb-2 opacity-40 text-emerald-500" />
              <p className="font-medium text-xs">暂无大分子图元</p>
              {activeCategory === 'custom' ? (
                <p className="text-[11px] mt-1 text-slate-400">
                  在画布中选中大分子链或结构，点击上方 <span className="text-emerald-600 font-semibold">“新建图元”</span> 即可快速添加！
                </p>
              ) : (
                <p className="text-[11px] mt-1">未找到匹配的图元</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {filteredItems.map((item, idx) => {
                const svgContent = item.previewSvg || (item.molecule ? generatePreviewSvg(item.molecule) : '');

                return (
                  <div
                    key={`${item.name}-${idx}`}
                    onClick={() => handleSelectTemplate(item)}
                    onDoubleClick={() => handleStampNow(item)}
                    title={`${item.name}\n单击拾取印章，双击直接置入中心`}
                    className="group relative flex flex-col items-center p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-md cursor-pointer transition-all"
                  >
                    {/* SVG Preview Frame */}
                    <div
                      className="w-16 h-16 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 rounded p-1 group-hover:scale-105 transition-transform"
                      dangerouslySetInnerHTML={{ __html: svgContent }}
                    />

                    {/* Figure Title */}
                    <span className="mt-1.5 text-[11px] font-medium text-center text-slate-700 dark:text-slate-300 line-clamp-2 leading-tight">
                      {item.name}
                    </span>

                    {/* Metadata badge */}
                    {item.atomCount !== undefined && (
                      <span className="text-[9px] text-slate-400 mt-0.5">
                        {item.atomCount} 原子 · {item.bondCount || 0} 键
                      </span>
                    )}

                    {/* Delete button for custom figures */}
                    {activeCategory === 'custom' && (
                      <button
                        onClick={e => handleDeleteCustomFigure(idx, e)}
                        title="删除自定义图元"
                        className="absolute top-1 right-1 p-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Status & Guide */}
        <div className="p-1.5 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-950 flex justify-between items-center">
          <span>单击拾取 · 双击置入</span>
          <span>共 {filteredItems.length} 项</span>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
