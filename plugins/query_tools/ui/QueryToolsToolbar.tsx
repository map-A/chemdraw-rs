import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';
import type { ChemTool } from '@/types/chem';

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
  { id: 'X', name: '卤素通配 (Halogen)', tool: 'atom_cl', desc: '通用卤素基团 (F, Cl, Br, I)' },
  { id: 'A', name: '任意原子 (Any Atom)', wildcardSmiles: '[*]', desc: '任意非氢重原子检索通配符' },
  { id: 'Q', name: '任意杂原子 (Hetero)', wildcardSmiles: '[#7,#8,#16]', desc: '任意 N/O/S 杂原子通配' },
  { id: 'M', name: '任意金属 (Metal)', wildcardSmiles: '[#26]', desc: '过渡金属中心通配符' },
  { id: 'R1', name: '取代基 R1', wildcardSmiles: '[R1]', desc: '马库什 (Markush) 取代基 1' },
  { id: 'R2', name: '取代基 R2', wildcardSmiles: '[R2]', desc: '马库什 (Markush) 取代基 2' },
];

export const QueryToolsToolbar: React.FC = () => {
  const store = useDocumentStore();

  const handleClick = async (q: QueryItem) => {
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

  return (
    <DockableToolbarFrame toolbarId="query_tools" title="检索标记 (Query Tools)" defaultWidth={190} minWidth={150}>
      <div className="flex flex-col gap-1.5 w-full min-w-[150px] select-none p-0.5">
        <div className="text-[10px] text-slate-400">
          点击激活对应检索原子画笔或置入马库什通配符:
        </div>
        <div className="flex flex-wrap gap-1">
          {QUERY_ITEMS.map(q => (
            <button
              key={q.id}
              onClick={() => handleClick(q)}
              className="px-2 py-1 rounded bg-white hover:bg-sky-50 hover:border-sky-300 border border-slate-200 text-xs font-mono font-bold shadow-2xs text-slate-700 transition-all hover:scale-105 active:scale-95"
              title={`${q.name}\n${q.desc}`}
            >
              {q.id}
            </button>
          ))}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
