import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { Bond, BondType } from '@/types/chem';

export const BondPropertiesModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [targetBondId, setTargetBondId] = useState<number | null>(null);

  // Form State
  const [bondType, setBondType] = useState<BondType>('Single');
  const [topology, setTopology] = useState<'Ring' | 'Chain' | 'Any' | 'Unspecified'>('Unspecified');
  const [reactionCenter, setReactionCenter] = useState<string>('Unspecified');
  const [position, setPosition] = useState<'auto' | 'left' | 'center' | 'right'>('auto');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ bondId?: number }>;
      let bondId = customEvent.detail?.bondId;
      if (!bondId) {
        const selectedIds = Array.from(documentStore.selectedBondIds);
        if (selectedIds.length > 0) {
          bondId = selectedIds[0];
        }
      }

      if (!bondId) {
        const mol = documentStore.molecule;
        if (mol.bonds && mol.bonds.length > 0) {
          bondId = mol.bonds[0].id;
        }
      }

      if (bondId) {
        const bond = documentStore.molecule.bonds.find((b: Bond) => b.id === bondId);
        if (bond) {
          setTargetBondId(bond.id);
          setBondType(bond.bond_type || 'Single');
          setTopology(bond.topology || 'Unspecified');
          setReactionCenter(bond.reaction_center || 'Unspecified');
          setPosition(bond.position || 'auto');
        }
      }
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-bond-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-bond-properties', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (targetBondId !== null) {
      documentStore.updateBond(targetBondId, {
        bond_type: bondType,
        topology: topology !== 'Unspecified' ? topology : null,
        reaction_center: (reactionCenter !== 'Unspecified' ? reactionCenter : null) as any,
        position,
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[440px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">Bond Properties (化学键属性)</span>
            {targetBondId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetBondId}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1">键型变体 (Bond Type / Variation)</label>
            <select
              value={bondType}
              onChange={(e) => setBondType(e.target.value as BondType)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <optgroup label="单键变体 (Single Variations)">
                <option value="Single">Plain (标准实线单键)</option>
                <option value="HashedLine">Dashed / Hashed (虚线单键)</option>
                <option value="Hash">Hashed Wedged (虚楔形键)</option>
                <option value="Bold">Bold (加粗实线键)</option>
                <option value="Wedge">Bold Wedged (实楔形键)</option>
                <option value="HollowWedge">Hollow Wedged (空心楔形键)</option>
                <option value="Dative">Dative (配位键 / 偶极箭头)</option>
                <option value="Wavy">Wavy (波浪键 / 未知构型)</option>
              </optgroup>
              <optgroup label="双键变体 (Double Variations)">
                <option value="Double">Plain Double (标准双键)</option>
                <option value="Aromatic">Aromatic (芳香虚实共轭双键)</option>
              </optgroup>
              <optgroup label="多重键变体 (Multi-Bond Variations)">
                <option value="Triple">Triple (标准三键)</option>
                <option value="Quadruple">Quadruple (金属四重键)</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">拓扑环境约束 (Topology)</label>
            <select
              value={topology}
              onChange={(e) => setTopology(e.target.value as any)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="Unspecified">Unspecified (未指定约束)</option>
              <option value="Ring">In a Ring (必须在环内闭合)</option>
              <option value="Chain">In a Chain (必须在开链直链)</option>
              <option value="Any">In Ring or Chain (环或链均可)</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">反应中心标注 (Reaction Center)</label>
            <select
              value={reactionCenter}
              onChange={(e) => setReactionCenter(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="Unspecified">Unspecified (未指定)</option>
              <option value="Center">Center (属于反应中心)</option>
              <option value="MakeOrBreak">Make/Break (发生断键或成键)</option>
              <option value="Change">Change (键级发生变化)</option>
              <option value="MakeAndChange">Make & Change (成键且键级改变)</option>
              <option value="NotCenter">Not Center (明确排除为反应中心)</option>
              <option value="NotModified">Not Modified (反应中完全保持未修饰)</option>
              <option value="Unmapped">Unmapped (不参与原子示踪映射)</option>
            </select>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">双键次键相对偏置 (Bond Position)</label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as any)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="auto">Automatic (根据环张力自动居侧)</option>
              <option value="left">Left / Top (偏向左侧/上方)</option>
              <option value="center">Centered (平分完全对称居中)</option>
              <option value="right">Right / Bottom (偏向右侧/下方)</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={() => {
              setBondType('Single');
              setTopology('Unspecified');
              setReactionCenter('Unspecified');
              setPosition('auto');
            }}
            className="px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            恢复默认 (Use Defaults)
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
            >
              取消 (Cancel)
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
            >
              应用保存 (Apply)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
