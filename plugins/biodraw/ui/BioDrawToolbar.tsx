import React, { useState, useMemo, useEffect } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Search, Loader2, Plus, Trash2, Sparkles } from 'lucide-react';
import type { Molecule, DrawingShape } from '@/types/chem';

export interface BioTemplateItem {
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

const BIODRAW_CATEGORIES: CategoryMeta[] = [
  { id: 'amino_acids', name: '天然氨基酸 (Amino Acids)', shortName: '天然氨基酸', file: '../assets/templates/amino_acids.json', count: 20 },
  { id: 'amino_acid_side_chains', name: '侧链基团 (Side Chains)', shortName: '氨基酸侧链', file: '../assets/templates/amino_acid_side_chains.json', count: 20 },
  { id: 'dna_templates', name: 'DNA 结构 (DNA Templates)', shortName: 'DNA 结构', file: '../assets/templates/dna_templates.json', count: 16 },
  { id: 'rna_templates', name: 'RNA 结构 (RNA Templates)', shortName: 'RNA 结构', file: '../assets/templates/rna_templates.json', count: 16 },
  { id: 'polypeptides', name: '多肽链 (Polypeptides)', shortName: '多肽链', file: '../assets/templates/polypeptides.json', count: 15 },
  { id: 'advanced_biodraw', name: '高级生物绘制 (Advanced)', shortName: '膜与受体', file: '../assets/templates/advanced_biodraw.json', count: 44 },
  { id: 'organelles', name: '细胞器 (Organelles)', shortName: '细胞器', file: '../assets/templates/organelles.json', count: 14 },
  { id: 'microorganisms', name: '微生物/菌类 (Microbes)', shortName: '微生物/病毒', file: '../assets/templates/microorganisms.json', count: 9 },
  { id: 'bugs', name: '模式昆虫 (Bugs)', shortName: '模式昆虫', file: '../assets/templates/bugs.json', count: 18 },
  { id: 'bioart', name: '科研图示 (BioArt)', shortName: '科研图示', file: '../assets/templates/bioart.json', count: 14 },
  { id: 'animals', name: '动物模型 (Animals)', shortName: '动物模型', file: '../assets/templates/animals.json', count: 48 },
  { id: 'anatomy', name: '人体解剖 (Anatomy)', shortName: '人体解剖', file: '../assets/templates/anatomy.json', count: 54 },
  { id: 'custom', name: '自定义生物图元 (Custom Bio Figures)', shortName: '自定义图元', file: '', count: 0 },
];

const LOCAL_STORAGE_KEY = 'chemdraw_biodraw_custom_figures';

const templateModules = import.meta.glob<BioTemplateItem[]>('../assets/templates/*.json');

function generatePreviewSvg(mol: Molecule): string {
  const hasAtoms = Boolean(mol.atoms && mol.atoms.length > 0);
  const hasShapes = Boolean(mol.shapes && mol.shapes.length > 0);

  // If molecule has pure vector shapes (like organelles, cells, animals or anatomy)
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

  // If molecule has atoms & bonds (peptides, DNA/RNA, nucleotides or mixed)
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

  // Draw shapes
  if (hasShapes) {
    for (const s of mol.shapes!) {
      const sx = 40 + (s.start_pos[0] - cx) * scale;
      const sy = 40 + (s.start_pos[1] - cy) * scale;
      const ex = 40 + (s.end_pos[0] - cx) * scale;
      const ey = 40 + (s.end_pos[1] - cy) * scale;
      if (s.shape_type === 'oval') {
        const ocx = (sx + ex) / 2;
        const ocy = (sy + ey) / 2;
        const rx = Math.abs(ex - sx) / 2;
        const ry = Math.abs(ey - sy) / 2;
        svgLines.push(`<ellipse cx="${ocx}" cy="${ocy}" rx="${rx}" ry="${ry}" fill="${s.fill_color || 'none'}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${(s.line_width || 1) * 0.8}"/>`);
      } else if (s.shape_type === 'rectangle') {
        const rx = Math.min(sx, ex);
        const ry = Math.min(sy, ey);
        const rw = Math.abs(ex - sx);
        const rh = Math.abs(ey - sy);
        svgLines.push(`<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${s.fill_color || 'none'}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${(s.line_width || 1) * 0.8}"/>`);
      } else {
        svgLines.push(`<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${s.stroke_color || '#0f172a'}" stroke-width="${(s.line_width || 1) * 0.8}" stroke-linecap="round"/>`);
      }
    }
  }

  // Draw bonds
  if (hasAtoms) {
    const atomMap = new Map((mol.atoms || []).map(a => [a.id, a]));
    for (const b of mol.bonds || []) {
      const a1 = atomMap.get(b.source);
      const a2 = atomMap.get(b.target);
      if (a1 && a2) {
        const x1 = Math.round(40 + (a1.pos[0] - cx) * scale);
        const y1 = Math.round(40 + (a1.pos[1] - cy) * scale);
        const x2 = Math.round(40 + (a2.pos[0] - cx) * scale);
        const y2 = Math.round(40 + (a2.pos[1] - cy) * scale);
        svgLines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`);
      }
    }
    for (const a of mol.atoms || []) {
      if (a.element !== 'C') {
        const x = Math.round(40 + (a.pos[0] - cx) * scale);
        const y = Math.round(40 + (a.pos[1] - cy) * scale);
        const textColor = a.element === 'N' ? '#3b82f6' : a.element === 'O' ? '#ef4444' : a.element === 'S' ? '#eab308' : '#059669';
        svgLines.push(`<circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="#94a3b8" stroke-width="0.5"/>`);
        svgLines.push(`<text x="${x}" y="${y + 3.5}" fill="${textColor}" font-size="9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle">${a.element}</text>`);
      }
    }
  }

  svgLines.push('</svg>');
  return svgLines.join('');
}

export const BioDrawToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [selectedCatId, setSelectedCatId] = useState<string>('amino_acids');
  const [filterText, setFilterText] = useState<string>('');
  const [categoryData, setCategoryData] = useState<Record<string, BioTemplateItem[]>>({});
  const [customFigures, setCustomFigures] = useState<BioTemplateItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Load custom bio figures from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCustomFigures(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to load custom bio figures from localStorage:', e);
    }
  }, []);

  const saveCustomFigures = (items: BioTemplateItem[]) => {
    setCustomFigures(items);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to save custom bio figures to localStorage:', e);
    }
  };

  // Lazy load JSON template data
  useEffect(() => {
    if (selectedCatId === 'custom') return;
    if (categoryData[selectedCatId]) return;

    const catMeta = BIODRAW_CATEGORIES.find(c => c.id === selectedCatId);
    if (!catMeta || !catMeta.file) return;

    const loader = templateModules[catMeta.file];
    if (loader) {
      setLoading(true);
      loader()
        .then(mod => {
          const items = (mod as any).default || mod;
          setCategoryData(prev => ({ ...prev, [selectedCatId]: items }));
        })
        .catch(err => {
          console.error(`Failed to load biodraw category ${selectedCatId}:`, err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [selectedCatId, categoryData]);

  const currentItems = useMemo(() => {
    const loaded = selectedCatId === 'custom' ? customFigures : (categoryData[selectedCatId] || []);
    if (!filterText.trim()) return loaded;
    const q = filterText.toLowerCase().trim();

    return loaded.filter(it => {
      if (it.name && it.name.toLowerCase().includes(q)) return true;
      if (it.category && it.category.toLowerCase().includes(q)) return true;
      if (it.formula && it.formula.toLowerCase().includes(q)) return true;
      if (it.smiles && it.smiles.toLowerCase().includes(q)) return true;
      if (it.cas && it.cas.includes(q)) return true;
      if (it.keywords && it.keywords.some(k => k.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [selectedCatId, categoryData, customFigures, filterText]);

  // Click selects tool and arms stamping; Double click directly stamps at center
  const handleSelectItem = (item: BioTemplateItem) => {
    if (item.molecule) {
      store.setActiveTemplate(item.molecule, item.name, item.category);
    }
  };

  const handleDoubleClickItem = (item: BioTemplateItem) => {
    if (item.molecule) {
      store.stampMolecule(item.molecule, undefined, item.name);
    }
  };

  // Add current canvas selection or whole canvas as a new custom biological figure
  const handleAddCurrentCanvasAsFigure = () => {
    const doc = store.activeDoc;
    if (!doc) return;

    const sourceMol = doc.molecule;
    const hasAtoms = sourceMol.atoms && sourceMol.atoms.length > 0;
    const hasShapes = sourceMol.shapes && sourceMol.shapes.length > 0;
    if (!hasAtoms && !hasShapes) {
      alert('画布上暂无任何生物图元、膜结构或分子残基！请先在画布上绘制后再添加。');
      return;
    }

    const defaultName = `自定义生物图元 #${customFigures.length + 1}`;
    const name = window.prompt('请输入自定义生物图元名称 (Bio Figure Name):', defaultName);
    if (!name || !name.trim()) return;

    let targetAtoms = sourceMol.atoms || [];
    let targetBonds = sourceMol.bonds || [];
    let targetShapes: DrawingShape[] = sourceMol.shapes || [];

    // If user made a partial selection, save only selected items
    const hasAtomSelection = doc.selectedAtomIds && doc.selectedAtomIds.size > 0;
    const hasShapeSelection = doc.selectedShapeIds && doc.selectedShapeIds.size > 0;

    if (hasAtomSelection || hasShapeSelection) {
      if (hasAtomSelection) {
        const selIds = doc.selectedAtomIds;
        targetAtoms = targetAtoms.filter(a => selIds.has(a.id));
        targetBonds = targetBonds.filter(b => selIds.has(b.source) && selIds.has(b.target));
      } else {
        targetAtoms = [];
        targetBonds = [];
      }
      if (hasShapeSelection) {
        const selShapes = doc.selectedShapeIds;
        targetShapes = targetShapes.filter(s => selShapes.has(s.id));
      } else {
        targetShapes = [];
      }
    }

    // Calculate center coordinates
    const allXs: number[] = [];
    const allYs: number[] = [];
    targetAtoms.forEach(a => {
      allXs.push(a.pos[0]);
      allYs.push(a.pos[1]);
    });
    targetShapes.forEach(s => {
      allXs.push(s.start_pos[0], s.end_pos[0]);
      allYs.push(s.start_pos[1], s.end_pos[1]);
    });

    if (allXs.length === 0 || allYs.length === 0) return;

    const cx = (Math.min(...allXs) + Math.max(...allXs)) / 2;
    const cy = (Math.min(...allYs) + Math.max(...allYs)) / 2;

    // Normalize coordinates around [0, 0]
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

    const newItem: BioTemplateItem = {
      name: name.trim(),
      category: '自定义生物图元',
      atomCount: centeredAtoms.length,
      bondCount: targetBonds.length,
      previewSvg,
      molecule: newMol,
      keywords: [name.trim(), 'custom', '自定义', '生物图元', 'bio'],
    };

    const updated = [newItem, ...customFigures];
    saveCustomFigures(updated);
    setSelectedCatId('custom');

    window.dispatchEvent(new CustomEvent('chemdraw-notification', {
      detail: {
        message: `成功保存自定义生物图元 “${name.trim()}” 到 BioDraw 工具箱`,
        type: 'success',
      },
    }));
  };

  const handleDeleteCustomFigure = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    const item = customFigures[index];
    if (!item) return;
    if (window.confirm(`确定删除自定义生物图元 “${item.name}” 吗？`)) {
      const updated = customFigures.filter((_, i) => i !== index);
      saveCustomFigures(updated);
    }
  };

  const currentCatMeta = BIODRAW_CATEGORIES.find(c => c.id === selectedCatId);
  const totalCount = selectedCatId === 'custom'
    ? customFigures.length
    : (categoryData[selectedCatId]?.length ?? currentCatMeta?.count ?? 0);

  return (
    <DockableToolbarFrame toolbarId="biodraw" title="BioDraw 生物绘制 (BioDraw)" defaultWidth={240} minWidth={200}>
      <div className="flex flex-col gap-1.5 w-full select-none text-xs p-1">
        {/* Category Selector Pills */}
        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto border-b border-slate-100 pb-1 scrollbar-thin">
          {BIODRAW_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCatId(cat.id)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors border ${
                selectedCatId === cat.id
                  ? 'bg-emerald-600 text-white border-emerald-700 font-semibold shadow-2xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
              title={`${cat.name} (${cat.count} 项)`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Action Bar (Only visible when Custom category is selected) */}
        {selectedCatId === 'custom' && (
          <div className="flex items-center justify-between p-1.5 bg-emerald-50/70 border border-emerald-200/80 rounded-lg">
            <div className="flex items-center gap-1.5 text-emerald-900">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-[10px] leading-tight text-slate-600">
                可将画布中选中的生物图元/膜结构/多肽链保存为常用图元
              </span>
            </div>
            <button
              onClick={handleAddCurrentCanvasAsFigure}
              className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded text-[10px] font-semibold flex items-center gap-1 shadow-2xs transition-colors shrink-0 cursor-pointer"
              title="将画布当前选区或全部生物图元添加为自定义图元"
            >
              <Plus className="w-3 h-3" />
              <span>新建图元</span>
            </button>
          </div>
        )}

        {/* Filter Input & Status Bar */}
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1 flex items-center bg-slate-100 rounded px-2 py-0.5 border border-slate-200">
            <Search className="w-3 h-3 text-slate-400 mr-1.5 shrink-0" />
            <input
              type="text"
              placeholder="搜索名称 / 英文 / 缩写 / 分子式..."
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
                className="text-[10px] text-slate-400 hover:text-slate-600 px-0.5"
                title="清空搜索"
              >
                ×
              </button>
            )}
          </div>
          <span className="text-[10px] text-slate-400 whitespace-nowrap tabular-nums">
            {filterText ? `${currentItems.length}/${totalCount}` : `${totalCount}项`}
          </span>
        </div>

        {/* Ready to Stamp Active Prompt Banner */}
        {store.activeTool === 'template' && store.activeTemplate && (
          <div className="flex items-center justify-between px-2 py-1 bg-emerald-50 border border-emerald-200 rounded text-[10px] text-emerald-800 animate-in fade-in">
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 gap-1 max-h-68 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200 min-h-[140px] scrollbar-thin">
          {loading && (
            <div className="col-span-3 py-10 flex flex-col items-center justify-center text-slate-400 gap-1.5">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span className="text-[10px]">加载生物图元资产库...</span>
            </div>
          )}

          {!loading && currentItems.map((it, idx) => {
            const primaryTitle = it.name.split(' (')[0];
            const secondaryTitle = it.name.includes(' (') ? it.name.slice(it.name.indexOf('(') + 1, -1) : '';
            const isCurrentActive = store.activeTool === 'template' && store.activeTemplate?.name === it.name;

            // Tooltip formatting
            let tooltip = `${it.name}\n分类: ${it.category}`;
            if (it.formula) tooltip += `\n分子式/规格: ${it.formula}`;
            if (it.type) tooltip += `\n特性: ${it.type}`;
            if (it.cas) tooltip += `\nCAS: ${it.cas}`;
            if (it.smiles) tooltip += `\nSMILES: ${it.smiles}`;

            const shapesCount = it.molecule?.shapes?.length ?? 0;
            const atomsCount = it.molecule?.atoms?.length ?? 0;
            if (shapesCount > 0) {
              tooltip += `\n包含 ${shapesCount} 个矢量图元`;
            } else if (atomsCount > 0) {
              tooltip += `\n包含 ${atomsCount} 个原子, ${it.molecule?.bonds?.length ?? 0} 根化学键`;
            }
            tooltip += '\n• 单击选择图元，在画布上点击任意位置置入\n• 双击直接置入画布中央';

            return (
              <div key={`${it.name}-${idx}`} className="relative group/card aspect-square">
                <button
                  type="button"
                  onClick={() => handleSelectItem(it)}
                  onDoubleClick={() => handleDoubleClickItem(it)}
                  className={`w-full h-full p-1 rounded transition-all flex flex-col items-center justify-between shadow-2xs overflow-hidden ${
                    isCurrentActive
                      ? 'ring-2 ring-emerald-500 bg-emerald-100/90 border-emerald-400 font-semibold shadow-xs scale-102'
                      : 'bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 hover:scale-102 active:scale-98'
                  }`}
                  title={tooltip}
                >
                  <div
                    className="w-full flex-1 flex items-center justify-center pointer-events-none p-0.5 overflow-hidden"
                    dangerouslySetInnerHTML={{ __html: it.previewSvg || '' }}
                  />
                  <div className="w-full text-center flex flex-col items-center justify-center leading-tight mt-0.5">
                    <span className={`w-full text-[9px] truncate ${
                      isCurrentActive ? 'font-semibold text-emerald-800' : 'font-medium text-slate-700 group-hover:text-emerald-700'
                    }`}>
                      {primaryTitle}
                    </span>
                    {secondaryTitle ? (
                      <span className="text-[8px] text-slate-400 truncate max-w-full">
                        {secondaryTitle.split(',')[0]}
                      </span>
                    ) : it.formula ? (
                      <span className="text-[8px] font-mono text-emerald-600 truncate max-w-full">
                        {it.formula}
                      </span>
                    ) : null}
                  </div>
                </button>

                {/* Delete button for custom figures */}
                {selectedCatId === 'custom' && (
                  <button
                    type="button"
                    onClick={(e) => handleDeleteCustomFigure(e, idx)}
                    className="absolute top-1 right-1 p-1 rounded bg-white/90 hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200/80 shadow-2xs opacity-0 group-hover/card:opacity-100 transition-opacity z-10"
                    title={`删除 “${it.name}”`}
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            );
          })}

          {!loading && currentItems.length === 0 && (
            <div className="col-span-3 py-10 text-center text-slate-400 text-[11px] flex flex-col items-center justify-center gap-1.5">
              {selectedCatId === 'custom' ? (
                <>
                  <span>暂无自定义生物图元</span>
                  <button
                    onClick={handleAddCurrentCanvasAsFigure}
                    className="text-xs text-emerald-600 hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>从画布添加当前生物图形</span>
                  </button>
                </>
              ) : (
                <span>未检索到与 “{filterText}” 匹配的生物图元</span>
              )}
            </div>
          )}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
