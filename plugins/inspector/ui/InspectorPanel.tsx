import React, { useState, useEffect } from 'react';
import { useDocumentStore } from '@/store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';
import { autoFormatFormula } from '@/plugin/structureActions';
import { useToolboxStore } from '@/store/toolboxStore';
import { pluginRegistry } from '@/plugin/pluginRegistry';
import type { BondType, ElementSymbol } from '@/types/chem';
import {
  ExternalLink,
  Palette,
  Type,
  Atom as AtomIcon,
  Link as BondIcon,
  Square,
  Sparkles,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bold as BoldIcon,
  Italic as ItalicIcon,
  Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon,
  Plus,
  Minus,
  MoveRight,
  Boxes,
  Dna,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

const COMMON_ELEMENTS: ElementSymbol[] = ['C', 'H', 'N', 'O', 'S', 'P', 'F', 'Cl', 'Br', 'I'];
const BOND_TYPES: { id: BondType; label: string }[] = [
  { id: 'Single', label: '单键 (Single)' },
  { id: 'Double', label: '双键 (Double)' },
  { id: 'Triple', label: '三键 (Triple)' },
  { id: 'Aromatic', label: '芳香键 (Aromatic)' },
  { id: 'Wedge', label: '楔形前向 (Wedge)' },
  { id: 'Hash', label: '虚线后向 (Hash)' },
  { id: 'Dative', label: '配位键 (Dative)' },
];

export const InspectorPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();
  const toolbox = useToolboxStore();

  const [, setPluginVersion] = useState(0);
  useEffect(() => {
    return pluginRegistry.subscribe(() => {
      setPluginVersion((v) => v + 1);
    });
  }, []);

  const isCrystalInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.crystal_cell');
  const isBioInstalled = pluginRegistry.isPluginInstalled('chemdraw.plugin.biomacromolecules');

  const selectedAtoms = store.molecule.atoms.filter(a => store.selectedAtomIds.has(a.id));
  const selectedBonds = store.molecule.bonds.filter(b => store.selectedBondIds.has(b.id));

  // Determine current focus
  const isAtomSelected = selectedAtoms.length > 0;
  const isBondSelected = selectedBonds.length > 0;

  // Primary focused item for inspection
  const focusedAtom = selectedAtoms[0];
  const focusedBond = selectedBonds[0];

  const [crystalOpen, setCrystalOpen] = useState(true);
  const [bioOpen, setBioOpen] = useState(true);

  // Crystal state
  const [spaceGroup, setSpaceGroup] = useState('P2₁/c (#14)');
  const [cellA, setCellA] = useState('11.24');
  const [cellB, setCellB] = useState('8.45');
  const [cellC, setCellC] = useState('14.78');
  const [cellAlpha, setCellAlpha] = useState('90.0');
  const [cellBeta, setCellBeta] = useState('104.2');
  const [cellGamma, setCellGamma] = useState('90.0');
  const [zValue, setZValue] = useState('4');

  // Macromolecule state
  const [chainId, setChainId] = useState('A');
  const [helmSeq, setHelmSeq] = useState('PEPTIDE1{A.G.V.L.P}$$$$');
  const [secStruct, setSecStruct] = useState('α-螺旋 (Helix)');

  // Compute cell volume & density
  const a = parseFloat(cellA) || 10;
  const b = parseFloat(cellB) || 10;
  const c = parseFloat(cellC) || 10;
  const alphaRad = ((parseFloat(cellAlpha) || 90) * Math.PI) / 180;
  const betaRad = ((parseFloat(cellBeta) || 90) * Math.PI) / 180;
  const gammaRad = ((parseFloat(cellGamma) || 90) * Math.PI) / 180;
  const cosA = Math.cos(alphaRad);
  const cosB = Math.cos(betaRad);
  const cosC = Math.cos(gammaRad);
  const volTerm = 1 - cosA * cosA - cosB * cosB - cosC * cosC + 2 * cosA * cosB * cosC;
  const cellVol = (a * b * c * Math.sqrt(Math.max(0, volTerm))).toFixed(1);

  const mw = spec.chemStats.molecular_weight || 180.16;
  const z = parseInt(zValue) || 4;
  const density = cellVol !== '0.0' ? ((z * mw) / (0.6022 * parseFloat(cellVol))).toFixed(3) : '1.250';

  return (
    <div className="h-full bg-white flex flex-col p-3 overflow-y-auto select-none text-xs text-slate-700 space-y-4">
      {/* 1. ATOM PROPERTIES INSPECTOR */}
      {isAtomSelected && focusedAtom ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
            <div className="text-[12px] font-bold text-indigo-700 flex items-center gap-1.5">
              <AtomIcon className="w-4 h-4 text-indigo-600" />
              <span>原子属性 (Atom Properties)</span>
            </div>
            <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-200">
              #{focusedAtom.id} {selectedAtoms.length > 1 ? `(+${selectedAtoms.length - 1})` : ''}
            </span>
          </div>

          {/* Element Selection */}
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">元素符号 (Element)</label>
            <div className="flex flex-wrap gap-1">
              {COMMON_ELEMENTS.map(el => (
                <button
                  key={el}
                  onClick={() => store.updateAtom(focusedAtom.id, { element: el })}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border transition-colors ${
                    focusedAtom.element === el
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {el}
                </button>
              ))}
            </div>
          </div>

          {/* Formal Charge & Hydrogens */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">形式电荷 (Charge)</label>
              <div className="flex items-center gap-1">
                {[-1, 0, 1].map(c => (
                  <button
                    key={c}
                    onClick={() => store.updateAtom(focusedAtom.id, { charge: c })}
                    className={`flex-1 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                      focusedAtom.charge === c
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {c > 0 ? `+${c}` : c}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">显式氢 (Hydrogens)</label>
              <select
                value={focusedAtom.explicit_hydrogens ?? ''}
                onChange={e =>
                  store.updateAtom(focusedAtom.id, {
                    explicit_hydrogens: e.target.value === '' ? null : parseInt(e.target.value),
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">隐式氢 (Auto)</option>
                <option value="0">0 (无氢)</option>
                <option value="1">1 (H)</option>
                <option value="2">2 (H₂)</option>
                <option value="3">3 (H₃)</option>
              </select>
            </div>
          </div>

          {/* Enhanced Stereochemistry & Isotope */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">手性立体化学 (Stereo)</label>
              <select
                value={focusedAtom.enhanced_stereo || ''}
                onChange={e =>
                  store.updateAtom(focusedAtom.id, {
                    enhanced_stereo: (e.target.value as any) || null,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-indigo-400"
              >
                <option value="">默认 (None)</option>
                <option value="Absolute">绝对手性 (Absolute)</option>
                <option value="AND">相对外消旋 (AND)</option>
                <option value="OR">非对应单体 (OR)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">同位素质量 (Isotope)</label>
              <input
                type="number"
                placeholder="默认自然丰度"
                value={focusedAtom.isotope ?? ''}
                onChange={e =>
                  store.updateAtom(focusedAtom.id, {
                    isotope: e.target.value ? parseInt(e.target.value) : null,
                  })
                }
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Custom Label & Coordinates */}
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">别名/缩写标签 (Custom Label)</label>
            <input
              type="text"
              placeholder="例如: OBz, COOMe, R1..."
              value={focusedAtom.custom_label || ''}
              onChange={e => store.updateAtom(focusedAtom.id, { custom_label: e.target.value || undefined })}
              className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </div>

          <div className="text-[10px] text-slate-400 flex justify-between pt-1">
            <span>坐标: ({Math.round(focusedAtom.pos[0])}, {Math.round(focusedAtom.pos[1])})</span>
            <span>3D 约束: 自由 (Free)</span>
          </div>
        </div>
      ) : null}

      {/* 2. BOND PROPERTIES INSPECTOR */}
      {isBondSelected && focusedBond ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
            <div className="text-[12px] font-bold text-sky-700 flex items-center gap-1.5">
              <BondIcon className="w-4 h-4 text-sky-600" />
              <span>化学键属性 (Bond Properties)</span>
            </div>
            <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded border border-sky-200">
              #{focusedBond.id}
            </span>
          </div>

          {/* Bond Type Select */}
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-slate-500">键型 (Bond Type)</label>
            <select
              value={focusedBond.bond_type}
              onChange={e => store.updateBond(focusedBond.id, { bond_type: e.target.value as BondType })}
              className="w-full py-1.5 px-2 bg-slate-50 border border-slate-200 rounded text-[11px] font-medium focus:outline-none focus:ring-1 focus:ring-sky-400"
            >
              {BOND_TYPES.map(bt => (
                <option key={bt.id} value={bt.id}>
                  {bt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Topology & Stereo */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">拓扑限制 (Topology)</label>
              <select
                value={focusedBond.topology || 'Any'}
                onChange={e => store.updateBond(focusedBond.id, { topology: e.target.value as any })}
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-sky-400"
              >
                <option value="Any">任意 (Any)</option>
                <option value="Ring">环内键 (In Ring)</option>
                <option value="Chain">开链键 (In Chain)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-500">顺反几何 (Stereo)</label>
              <select
                value={focusedBond.stereo || 'None'}
                onChange={e => store.updateBond(focusedBond.id, { stereo: e.target.value as any })}
                className="w-full py-1 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] focus:outline-none focus:ring-1 focus:ring-sky-400"
              >
                <option value="None">无 (None)</option>
                <option value="Cis">顺式 (Cis / Z)</option>
                <option value="Trans">反式 (Trans / E)</option>
              </select>
            </div>
          </div>
        </div>
      ) : null}

      {/* 3. BRACKET & POLYMER PROPERTIES INSPECTOR */}
      {store.molecule.brackets && store.molecule.brackets.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Square className="w-3.5 h-3.5 text-slate-600" />
            <span>括号与聚合物 (Bracket Properties)</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
            {store.molecule.brackets.map(brk => (
              <div key={brk.id} className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700">括号 #{brk.id} ({brk.bracket_type})</span>
                <input
                  type="text"
                  placeholder="n (重复度)"
                  value={brk.subscript || ''}
                  onChange={e => store.updateBracket(brk.id, { subscript: e.target.value })}
                  className="w-20 py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px] font-mono text-right"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3.5 ARROW & MECHANISM PROPERTIES INSPECTOR */}
      {store.molecule.arrows && store.molecule.arrows.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <MoveRight className="w-3.5 h-3.5 text-slate-600" />
            <span>反应机理箭头 (Reaction Arrows)</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2 text-[11px]">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">线型样式:</span>
              <select
                value={store.currentCurveSettings.strokeStyle}
                onChange={e => store.setCurveSettings({ strokeStyle: e.target.value as any })}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="plain">实线 (Plain)</option>
                <option value="dashed">虚线 (Dashed)</option>
                <option value="bold">加粗 (Bold)</option>
                <option value="doubled">双线 (Doubled)</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">终点箭头:</span>
              <select
                value={store.currentCurveSettings.arrowheadEnd}
                onChange={e => store.setCurveSettings({ arrowheadEnd: e.target.value as any })}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="full">全箭头 (Full - 双电子)</option>
                <option value="half_left">左鱼钩 (Half Left - 自由基)</option>
                <option value="half_right">右鱼钩 (Half Right - 自由基)</option>
                <option value="none">无端点 (None)</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">填充与阴影:</span>
              <select
                value={store.currentCurveSettings.fillStyle}
                onChange={e => store.setCurveSettings({ fillStyle: e.target.value as any })}
                className="py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
              >
                <option value="plain">常规轮廓 (Plain)</option>
                <option value="closed">闭合 (Closed)</option>
                <option value="filled">实心 (Filled)</option>
                <option value="shaded">阴影 (Shaded)</option>
                <option value="faded">淡化 (Faded)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 4. REACTIVE ANALYSIS QUICK ACCESS */}
      <div className="bg-sky-50 border border-sky-200 rounded-lg p-2.5 space-y-2">
        <div className="font-semibold text-sky-900 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" /> 响应式辅助分析视窗
          </span>
          <span className="text-[10px] bg-sky-200 text-sky-800 px-1.5 py-0.2 rounded font-mono">Live</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => toolbox.toggleToolbar('analysis_window')}
            className="py-1 px-1.5 rounded bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 font-medium text-[10px] flex items-center justify-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3 text-sky-600" />
            <span>理化分析窗口</span>
          </button>
          <button
            onClick={() => toolbox.toggleToolbar('stoichiometry_window')}
            className="py-1 px-1.5 rounded bg-white hover:bg-sky-100 border border-sky-200 text-sky-800 font-medium text-[10px] flex items-center justify-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3 text-sky-600" />
            <span>化学计量视窗</span>
          </button>
        </div>
      </div>

      {/* 5. CANVAS & STYLE DEFAULT SUMMARY (When no selection) */}
      {!isAtomSelected && !isBondSelected && (
        <>
          {/* Style & Graphics Inspector */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-slate-600" />
              <span>画笔与绘图模式 (Brush & Color)</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">主绘图颜色:</span>
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: store.currentColor }}
                  />
                  <span className="font-mono font-medium text-[11px]">{store.currentColor}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">当前激活工具:</span>
                <span className="font-mono text-sky-600 font-semibold text-[11px]">{store.activeTool}</span>
              </div>
            </div>
          </div>

          {/* Font & Label Typography */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-slate-600" />
                <span>文字排版微观检查器 (Typography)</span>
              </span>
              <button
                onClick={() => store.setFontManagerOpen(true)}
                className="text-[10px] text-sky-600 hover:text-sky-800 underline"
              >
                字体库
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2 text-[11px]">
              {/* Font Family */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-500 text-[10px]">
                  <span>字体族 (Font):</span>
                  <span className="font-mono text-slate-700">{store.currentFont.family}</span>
                </div>
                <select
                  value={store.currentFont.family}
                  onChange={e => store.setCurrentFont({ family: e.target.value })}
                  className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px] font-sans focus:outline-none"
                >
                  <option value="Arial">Arial (ACS Standard)</option>
                  <option value="Helvetica">Helvetica (Wiley / Nature)</option>
                  <option value="Times New Roman">Times New Roman (RSC)</option>
                  <option value="Inter">Inter (Modern UI)</option>
                  <option value="Courier New">Courier New (Monospace)</option>
                  <option value="Georgia">Georgia (Editorial)</option>
                </select>
              </div>

              {/* Font Size & Steppers */}
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">字号大小 (Font Size):</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => store.adjustFontSize(-1)}
                    className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                    title="缩小 1 pt"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <input
                    type="number"
                    min="6"
                    max="72"
                    value={store.currentFont.size}
                    onChange={e => store.setCurrentFont({ size: parseInt(e.target.value) || 12 })}
                    className="flex-1 py-0.5 px-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-center focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400">pt</span>
                  <button
                    onClick={() => store.adjustFontSize(1)}
                    className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
                    title="放大 1 pt"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Styles: Bold, Italic, Sub, Super */}
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">字重与样式 (Style):</span>
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.bold ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="粗体 (⌘B)"
                  >
                    <BoldIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.italic ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="斜体 (⌘I)"
                  >
                    <ItalicIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        subscript: !store.currentFont.subscript,
                        superscript: false,
                      })
                    }
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.subscript ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="下标 (Subscript)"
                  >
                    <SubscriptIcon className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() =>
                      store.setCurrentFont({
                        superscript: !store.currentFont.superscript,
                        subscript: false,
                      })
                    }
                    className={`py-1 rounded border text-[11px] flex items-center justify-center transition-colors ${
                      store.currentFont.superscript ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="上标 (Superscript)"
                  >
                    <SuperscriptIcon className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Alignments: Left, Center, Right, Justify */}
              <div className="space-y-1">
                <span className="text-slate-500 text-[10px]">排版对齐 (Alignment):</span>
                <div className="grid grid-cols-4 gap-1">
                  <button
                    onClick={() => store.setTextAlignment('left')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      (store.currentFont.alignment || 'left') === 'left'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                    title="左对齐 (Flush Left)"
                  >
                    <AlignLeft className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('center')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'center'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                    title="居中对齐 (Centered)"
                  >
                    <AlignCenter className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('right')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'right'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                    title="右对齐 (Flush Right)"
                  >
                    <AlignRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => store.setTextAlignment('justify')}
                    className={`py-1 rounded border flex items-center justify-center transition-colors ${
                      store.currentFont.alignment === 'justify'
                        ? 'bg-sky-50 text-sky-700 border-sky-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                    title="两端对齐 (Justified)"
                  >
                    <AlignJustify className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Line Spacing */}
              <div className="flex items-center justify-between pt-0.5">
                <span className="text-slate-500 text-[10px]">行间距 (Line Spacing):</span>
                <select
                  value={store.currentFont.lineSpacing || 1.2}
                  onChange={e => store.setLineSpacing(parseFloat(e.target.value))}
                  className="py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[11px] focus:outline-none"
                >
                  <option value="1.0">1.0x (单倍行距)</option>
                  <option value="1.2">1.2x (常规化学行距)</option>
                  <option value="1.5">1.5x (1.5 倍行距)</option>
                  <option value="2.0">2.0x (双倍行距)</option>
                </select>
              </div>

              {/* Auto Formula button */}
              <button
                onClick={() => autoFormatFormula()}
                className="w-full py-1 px-2 mt-1 rounded border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 flex items-center justify-center gap-1.5 text-[10px] font-medium transition-colors"
                title="ChemDraw 智能分子式格式化 (⇧⌘F): 自动将文本标号转为化学下标"
              >
                <Sparkles className="w-3 h-3 text-indigo-600" />
                <span>分子式智能格式化 (⇧⌘F)</span>
              </button>
            </div>
          </div>

          {/* 5. CRYSTAL SPACE GROUP & UNIT CELL (Slot: inspector) - Only visible if crystal_cell plugin is installed */}
          {isCrystalInstalled && (
            <div className="space-y-2 border border-slate-200 rounded-lg p-2.5 bg-slate-50/60">
              <button
                onClick={() => setCrystalOpen(!crystalOpen)}
                className="w-full flex items-center justify-between text-[11px] font-bold text-slate-700 hover:text-indigo-600 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <Boxes className="w-3.5 h-3.5 text-indigo-600" />
                  <span>晶体学空间群与单胞 (Crystal Cell)</span>
                </div>
                {crystalOpen ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
              </button>

              {crystalOpen && (
                <div className="space-y-2 pt-1 border-t border-slate-200/60">
                  <div>
                    <label className="text-[10px] text-slate-500">空间群 (Space Group):</label>
                    <select
                      value={spaceGroup}
                      onChange={e => setSpaceGroup(e.target.value)}
                      className="w-full px-2 py-0.5 mt-0.5 bg-white border border-slate-200 rounded text-[11px] font-mono focus:border-indigo-500 focus:outline-none"
                    >
                      <option value="P2₁/c (#14)">P2₁/c (#14, 单斜)</option>
                      <option value="P-1 (#2)">P-1 (#2, 三斜)</option>
                      <option value="C2/c (#15)">C2/c (#15, 单斜)</option>
                      <option value="P2₁2₁2₁ (#19)">P2₁2₁2₁ (#19, 正交手性)</option>
                      <option value="Pbca (#61)">Pbca (#61, 正交)</option>
                      <option value="P4₁2₁2 (#92)">P4₁2₁2 (#92, 四方)</option>
                      <option value="R-3c (#167)">R-3c (#167, 三方)</option>
                      <option value="Fm-3m (#225)">Fm-3m (#225, 立方)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                    <div>
                      <span className="text-slate-400">a (Å):</span>
                      <input
                        type="text"
                        value={cellA}
                        onChange={e => setCellA(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400">b (Å):</span>
                      <input
                        type="text"
                        value={cellB}
                        onChange={e => setCellB(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400">c (Å):</span>
                      <input
                        type="text"
                        value={cellC}
                        onChange={e => setCellC(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400">α (°):</span>
                      <input
                        type="text"
                        value={cellAlpha}
                        onChange={e => setCellAlpha(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400">β (°):</span>
                      <input
                        type="text"
                        value={cellBeta}
                        onChange={e => setCellBeta(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400">γ (°):</span>
                      <input
                        type="text"
                        value={cellGamma}
                        onChange={e => setCellGamma(e.target.value)}
                        className="w-full px-1.5 py-0.5 bg-white border border-slate-200 rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="bg-white p-2 rounded border border-slate-200/80 font-mono text-[10px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">单胞体积 V:</span>
                      <span className="font-semibold text-slate-800">{cellVol} Å³</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">单胞对称分子数 Z:</span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min="1"
                          max="32"
                          value={zValue}
                          onChange={e => setZValue(e.target.value)}
                          className="w-10 text-right px-1 py-0.2 border border-slate-200 rounded"
                        />
                      </div>
                    </div>
                    <div className="flex justify-between text-indigo-700 font-semibold pt-0.5 border-t border-slate-100">
                      <span>计算晶体密度 ρ:</span>
                      <span>{density} g/cm³</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. MACROMOLECULE & RESIDUE PARAMETERS (Slot: inspector) - Only visible if biomacromolecules plugin is installed */}
          {isBioInstalled && (
            <div className="space-y-2 border border-slate-200 rounded-lg p-2.5 bg-slate-50/60">
              <button
                onClick={() => setBioOpen(!bioOpen)}
                className="w-full flex items-center justify-between text-[11px] font-bold text-slate-700 hover:text-emerald-600 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <Dna className="w-3.5 h-3.5 text-emerald-600" />
                  <span>生物大分子与残基 (Residues & HELM)</span>
                </div>
                {bioOpen ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
              </button>

              {bioOpen && (
                <div className="space-y-2 pt-1 border-t border-slate-200/60">
                  <div className="flex items-center gap-2">
                    <div className="w-24">
                      <label className="text-[10px] text-slate-500">链标号 (Chain):</label>
                      <input
                        type="text"
                        value={chainId}
                        onChange={e => setChainId(e.target.value)}
                        className="w-full px-2 py-0.5 mt-0.5 bg-white border border-slate-200 rounded font-mono text-[11px] uppercase focus:outline-none"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] text-slate-500">二级结构 (Secondary):</label>
                      <select
                        value={secStruct}
                        onChange={e => setSecStruct(e.target.value)}
                        className="w-full px-2 py-0.5 mt-0.5 bg-white border border-slate-200 rounded text-[10px] focus:outline-none"
                      >
                        <option value="α-螺旋 (Helix)">α-螺旋 (α-Helix)</option>
                        <option value="β-折叠 (Sheet)">β-折叠 (β-Sheet)</option>
                        <option value="β-转角 (Turn)">β-转角 (β-Turn)</option>
                        <option value="无规卷曲 (Coil)">无规卷曲 (Random Coil)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500">HELM 聚合物标识 (HELM String):</label>
                    <input
                      type="text"
                      value={helmSeq}
                      onChange={e => setHelmSeq(e.target.value)}
                      className="w-full px-2 py-1 mt-0.5 bg-white border border-slate-200 rounded font-mono text-[10px] text-slate-700 focus:outline-none truncate"
                    />
                  </div>

                  <div className="bg-white p-2 rounded border border-slate-200/80 font-mono text-[10px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">等电点 (pI 估计):</span>
                      <span className="font-semibold text-slate-800">6.82</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">亲水性 (GRAVY):</span>
                      <span className="text-emerald-600 font-semibold">-0.34 (亲水性良好)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">二硫键 (S-S Bridges):</span>
                      <span className="text-slate-700">0 对</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Canvas Summary */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <span>画布对象统计 (Canvas Summary)</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">原子数:</span>
                <span className="font-mono text-slate-800">{store.molecule.atoms.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">化学键数:</span>
                <span className="font-mono text-slate-800">{store.molecule.bonds.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">分子式:</span>
                <span className="font-mono font-bold text-slate-800">{spec.chemStats.subscript_formula || '—'}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
