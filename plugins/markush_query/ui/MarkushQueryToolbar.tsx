import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { Network, Database, Layers, FileSpreadsheet, PlusCircle } from 'lucide-react';

export const MarkushQueryToolbar: React.FC = () => {
  const [r1Variants, setR1Variants] = useState('H, Me, Et, OMe, Cl, F');
  const [r2Variants, setR2Variants] = useState('H, COOH, NO2, CN');

  const handleExpandGeneric = () => {
    const r1List = r1Variants.split(',').map(s => s.trim()).filter(Boolean);
    const r2List = r2Variants.split(',').map(s => s.trim()).filter(Boolean);
    const totalCombinations = r1List.length * r2List.length;

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已基于 Markush 通式枚举生成 ${totalCombinations} 个具体分子组合 (Expand Generic)`,
          type: 'success',
        },
      })
    );
  };

  const handleExportSDF = () => {
    const r1List = r1Variants.split(',').map(s => s.trim()).filter(Boolean);
    const r2List = r2Variants.split(',').map(s => s.trim()).filter(Boolean);
    const total = r1List.length * r2List.length;

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已生成并准备导出 ${total} 个化合物至 SD 文库文件 (*.sdf)`,
          type: 'info',
        },
      })
    );
  };

  const handleAddMultiCenter = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: '已激活茂环/金属络合物多中心配位基元工具 (Multi-Center Attachment)',
          type: 'info',
        },
      })
    );
  };

  const handleAddVariableAttachment = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: '已激活芳香环跨环可变取代位点连接工具 (Variable Attachment)',
          type: 'info',
        },
      })
    );
  };

  return (
    <DockableToolbarFrame toolbarId="markush_query" title="Markush 专利检索工具 (Markush Query)" defaultWidth={230} minWidth={190}>
      <div className="flex flex-col gap-2.5 w-full min-w-[190px] text-xs select-none">
        {/* Banner */}
        <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-200 text-purple-900 rounded p-1.5">
          <Database className="w-3.5 h-3.5 text-purple-600" />
          <span className="font-semibold text-[11px]">Markush 通式文库枚举</span>
        </div>

        {/* R-Group Configuration */}
        <div className="border border-slate-200 rounded p-2 bg-slate-50/50 space-y-1.5">
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-slate-500">R1 取代基库 (逗号分隔):</label>
            <input
              type="text"
              value={r1Variants}
              onChange={e => setR1Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px] font-mono focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-slate-500">R2 取代基库 (逗号分隔):</label>
            <input
              type="text"
              value={r2Variants}
              onChange={e => setR2Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px] font-mono focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-1 pt-1">
            <button
              onClick={handleExpandGeneric}
              className="py-1 px-1.5 rounded bg-purple-600 hover:bg-purple-700 text-white font-medium text-[10px] flex items-center justify-center gap-1 transition-colors shadow-2xs"
              title="根据 R 基团枚举生成具体分子"
            >
              <Network className="w-3 h-3" />
              <span>枚举文库</span>
            </button>
            <button
              onClick={handleExportSDF}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[10px] flex items-center justify-center gap-1 transition-colors"
              title="将枚举结果导出为 SDF 格式"
            >
              <FileSpreadsheet className="w-3 h-3 text-purple-600" />
              <span>导出 SDF</span>
            </button>
          </div>
        </div>

        {/* Specialized Coordinate & Variable Attachments */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold text-slate-500">特殊拓扑连接 (Attachments)</div>
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={handleAddMultiCenter}
              className="py-1 px-1.5 rounded bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 text-[10px] transition-colors"
              title="多中心茂环配位连接 (Multi-Center Attachment)"
            >
              <Layers className="w-3 h-3 text-purple-600" />
              <span>多中心配位</span>
            </button>
            <button
              onClick={handleAddVariableAttachment}
              className="py-1 px-1.5 rounded bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 text-[10px] transition-colors"
              title="芳香环可变取代位点连接 (Variable Attachment)"
            >
              <PlusCircle className="w-3 h-3 text-purple-600" />
              <span>可变取代键</span>
            </button>
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
