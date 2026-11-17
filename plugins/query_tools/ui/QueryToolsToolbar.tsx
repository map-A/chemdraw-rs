import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { stampSmiles } from '@/plugin/pluginSdk';
import type { ChemTool, ElementSymbol } from '@/types/chem';

interface QueryItem {
  id: string;
  name: string;
  tool?: ChemTool;
  wildcardSmiles?: string;
  desc: string;
}

const QUERY_ITEMS: QueryItem[] = [
  { id: 'C', name: '碳原子 (C)', tool: 'atom_c', desc: '标准碳原子工具' },
  { id: 'N', name: '氮原子 (N)', tool: 'atom_n', desc: '标准氮杂原子' },
  { id: 'O', name: '氧原子 (O)', tool: 'atom_o', desc: '标准氧杂原子' },
  { id: 'S', name: '硫原子 (S)', tool: 'atom_s', desc: '标准硫杂原子' },
  { id: 'P', name: '磷原子 (P)', tool: 'atom_p', desc: '标准磷杂原子' },
  { id: 'X', name: '卤素通配 (Halogen)', desc: '通用卤素基团 (F, Cl, Br, I)' },
  { id: 'A', name: '任意原子 (Any Atom)', wildcardSmiles: '[*]', desc: '任意非氢重原子检索通配符' },
  { id: 'Q', name: '任意杂原子 (Hetero)', wildcardSmiles: '[#7,#8,#16]', desc: '任意 N/O/S 杂原子通配' },
  { id: 'M', name: '任意金属 (Metal)', wildcardSmiles: '[#26]', desc: '过渡金属中心通配符' },
  { id: 'R1', name: '取代基 R1', wildcardSmiles: '[R1]', desc: '马库什 (Markush) 取代基 1' },
  { id: 'R2', name: '取代基 R2', wildcardSmiles: '[R2]', desc: '马库什 (Markush) 取代基 2' },
  { id: 'R3', name: '取代基 R3', wildcardSmiles: '[R3]', desc: '马库什 (Markush) 取代基 3' },
  { id: 'R4', name: '取代基 R4', wildcardSmiles: '[R4]', desc: '马库什 (Markush) 取代基 4' },
];

export const QueryToolsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const doc = store.activeDoc;
  const toolbarConfig = toolbox.getToolbar('query_tools');

  const handleClick = async (q: QueryItem) => {
    if (doc && doc.selectedAtomIds.size > 0) {
      doc.selectedAtomIds.forEach(atomId => {
        store.updateAtom(atomId, { element: q.id as ElementSymbol });
      });
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已将选中的 ${doc.selectedAtomIds.size} 个原子标记为检索基元: [${q.id}]`, type: 'success' },
        })
      );
      return;
    }

    if (q.tool) {
      store.setActiveTool(q.tool);
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已激活检索画笔: ${q.name}`, type: 'info' },
        })
      );
    } else if (q.wildcardSmiles) {
      await stampSmiles(q.wildcardSmiles, undefined, q.name);
    }
  };

  const curWidth = toolbarConfig?.size?.width ?? 132;
  const currentCols = Math.max(1, Math.min(QUERY_ITEMS.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="query_tools"
      title="检索标记 (Query Tools)"
      defaultWidth={132}
      minWidth={36}
      contentClassName="p-0 overflow-hidden"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${currentCols}, 28px)`,
          gap: '4px',
          padding: '3px',
        }}
        className="w-full h-full select-none items-start content-start overflow-hidden"
      >
        {QUERY_ITEMS.map(q => {
          const isActive = q.tool && store.activeTool === q.tool;
          return (
            <button
              key={q.id}
              onClick={() => handleClick(q)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center text-[10px] font-mono font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={`${q.name}\n${q.desc}\n(选中原子时点击可一键替换)`}
            >
              {q.id}
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
