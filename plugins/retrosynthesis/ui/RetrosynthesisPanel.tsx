import React, { useState } from 'react';
import {
  GitFork,
  Download,
  Copy,
  ChevronRight,
  ChevronDown,
  Sparkles,
  FlaskConical,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useSpectroscopyStore } from '@plugins/spectroscopy/ui';
import { stampSmiles } from '@plugins/structure/ui';
import { moleculeToSmiles } from '@/api';

interface RetroNode {
  id: string;
  name: string;
  smiles: string;
  yieldPct: number;
  reactionType: string;
  conditions: string;
  precursors: RetroNode[];
}

const DEFAULT_ROUTE: RetroNode = {
  id: 'target',
  name: '目标产物 (Target Molecule)',
  smiles: 'CC(=O)Nc1ccc(O)cc1',
  yieldPct: 100,
  reactionType: '终产物',
  conditions: '纯度 >99%',
  precursors: [
    {
      id: 'precursor-1',
      name: '前体 A: 对氨基苯酚',
      smiles: 'Nc1ccc(O)cc1',
      yieldPct: 88,
      reactionType: '酰胺化缩合 (Amide Coupling)',
      conditions: 'Ac₂O, AcOH, 80°C, 2h',
      precursors: [
        {
          id: 'sm-1',
          name: '原料: 对硝基苯酚',
          smiles: 'O=[N+]([O-])c1ccc(O)cc1',
          yieldPct: 95,
          reactionType: '硝基催化加氢还原',
          conditions: 'H₂, Pd/C 10%, EtOH, 25°C',
          precursors: [],
        },
      ],
    },
    {
      id: 'precursor-2',
      name: '前体 B: 乙酸酐',
      smiles: 'CC(=O)OC(=O)C',
      yieldPct: 92,
      reactionType: '亲核酰化试剂',
      conditions: '市售大宗化学品 (CAS: 108-24-7)',
      precursors: [],
    },
  ],
};

export const RetrosynthesisPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useSpectroscopyStore();
  const [route, setRoute] = useState<RetroNode>(DEFAULT_ROUTE);
  const [collapsedNodes, setCollapsedNodes] = useState<Record<string, boolean>>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string>('target');

  const toggleCollapse = (id: string) => {
    setCollapsedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStampSmiles = async (smiles: string, name: string) => {
    await stampSmiles(smiles, undefined, name);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已置入结构 [${name}] 到画布`, type: 'success' },
      })
    );
  };

  const handleSyncCurrentMolecule = async () => {
    const smiles = await moleculeToSmiles(store.molecule);
    if (!smiles || smiles.trim().length === 0) {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: '当前画布无有效结构', type: 'error' },
        })
      );
      return;
    }
    const formula = spec.chemStats.subscript_formula || '自定义目标分子';
    setRoute({
      id: 'target',
      name: `目标产物 (${formula})`,
      smiles: smiles.trim(),
      yieldPct: 100,
      reactionType: '终产物',
      conditions: `MW: ${spec.chemStats.formatted_mw}`,
      precursors: [
        {
          id: 'frag-a',
          name: '断键前体片断 1',
          smiles: smiles.split('.')[0] || smiles,
          yieldPct: 85,
          reactionType: '碳-碳偶联 / 取代',
          conditions: 'Pd 催化剂, 碱, 溶剂, 回流',
          precursors: [],
        },
      ],
    });
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '已同步画布分子为逆合成分析根节点', type: 'success' },
      })
    );
  };

  const calculateCumulativeYield = (node: RetroNode): number => {
    if (node.precursors.length === 0) return node.yieldPct / 100;
    const precursorProd = node.precursors.reduce((acc, p) => acc * calculateCumulativeYield(p), 1);
    return (node.yieldPct / 100) * precursorProd;
  };

  const renderNode = (node: RetroNode, depth = 0) => {
    const isCollapsed = !!collapsedNodes[node.id];
    const isSelected = selectedNodeId === node.id;
    const hasChildren = node.precursors.length > 0;

    return (
      <div key={node.id} className="flex flex-col">
        <div
          onClick={() => setSelectedNodeId(node.id)}
          className={`flex items-start gap-1.5 p-2 rounded-lg cursor-pointer transition-all border ${
            isSelected
              ? 'bg-sky-50/80 border-sky-300 shadow-2xs'
              : 'hover:bg-slate-50 border-slate-200/60'
          }`}
          style={{ marginLeft: `${depth * 14}px` }}
        >
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCollapse(node.id);
              }}
              className="mt-0.5 text-slate-400 hover:text-slate-600 shrink-0"
            >
              {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          ) : (
            <span className="w-3.5 shrink-0" />
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-semibold text-slate-800 truncate">{node.name}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                {node.yieldPct}%
              </span>
            </div>

            <div className="text-[10px] text-slate-500 font-mono truncate mt-0.5" title={node.smiles}>
              {node.smiles}
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-sky-700">
              <span className="bg-sky-100/70 px-1 rounded">{node.reactionType}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500 truncate">{node.conditions}</span>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStampSmiles(node.smiles, node.name);
                }}
                className="px-2 py-0.5 text-[10px] rounded bg-white hover:bg-sky-50 text-sky-600 border border-sky-200 shadow-2xs flex items-center gap-1 transition-colors"
                title="置入前体到当前画布"
              >
                <FlaskConical className="w-3 h-3" />
                置入画布
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard.writeText(node.smiles);
                  window.dispatchEvent(
                    new CustomEvent('chemdraw-notification', {
                      detail: { message: `已复制 SMILES: ${node.smiles}`, type: 'info' },
                    })
                  );
                }}
                className="px-2 py-0.5 text-[10px] rounded bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 shadow-2xs flex items-center gap-1 transition-colors"
                title="复制 SMILES"
              >
                <Copy className="w-3 h-3" />
                复制
              </button>
            </div>
          </div>
        </div>

        {!isCollapsed && hasChildren && (
          <div className="flex flex-col gap-1.5 mt-1.5 border-l-2 border-dashed border-sky-200/80 pl-1 ml-3">
            {node.precursors.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const cumulative = Math.round(calculateCumulativeYield(route) * 100);

  return (
    <div className="h-full flex flex-col bg-white text-slate-700 overflow-hidden select-none">
      {/* Top Header */}
      <div className="px-3 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitFork className="w-4 h-4 text-sky-600" />
          <span className="text-xs font-bold text-slate-800">逆合成路线树</span>
        </div>
        <button
          onClick={handleSyncCurrentMolecule}
          className="flex items-center gap-1 px-2 py-1 text-[11px] rounded bg-sky-600 hover:bg-sky-700 text-white shadow-2xs transition-colors"
          title="将画布当前分子设为分析根节点"
        >
          <Sparkles className="w-3 h-3" />
          同步画布分子
        </button>
      </div>

      {/* Metrics Banner */}
      <div className="px-3 py-2 bg-gradient-to-r from-sky-50 to-indigo-50 border-b border-sky-100 flex items-center justify-between text-xs">
        <div>
          <span className="text-[10px] text-slate-500">路线总步数: </span>
          <span className="font-bold text-slate-800">3 步合成</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500">全路线累计收率: </span>
          <span className="font-mono font-bold text-emerald-600">{cumulative}%</span>
        </div>
      </div>

      {/* Route Tree Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {renderNode(route)}
      </div>

      {/* Bottom Actions */}
      <div className="p-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
        <button
          onClick={() => {
            const json = JSON.stringify(route, null, 2);
            navigator.clipboard.writeText(json);
            window.dispatchEvent(
              new CustomEvent('chemdraw-notification', {
                detail: { message: '合成路线 JSON 已复制到剪贴板', type: 'success' },
              })
            );
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-2xs transition-colors"
        >
          <Download className="w-3 h-3" />
          导出路线 JSON
        </button>

        <span className="text-[10px] text-slate-400">Slot: sidebar</span>
      </div>
    </div>
  );
};
