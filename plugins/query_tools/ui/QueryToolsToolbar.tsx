import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { stampSmiles } from '@/plugin/pluginSdk';
import type { ChemTool, ElementSymbol } from '@/types/chem';
import { useTranslation } from '@/i18n';

interface QueryItem {
  id: string;
  defaultName: string;
  tool?: ChemTool;
  wildcardSmiles?: string;
  defaultDesc: string;
}

const QUERY_ITEMS: QueryItem[] = [
  { id: 'C', defaultName: 'Carbon (C)', tool: 'atom_c', defaultDesc: 'Standard carbon atom tool' },
  { id: 'N', defaultName: 'Nitrogen (N)', tool: 'atom_n', defaultDesc: 'Standard nitrogen heteroatom' },
  { id: 'O', defaultName: 'Oxygen (O)', tool: 'atom_o', defaultDesc: 'Standard oxygen heteroatom' },
  { id: 'S', defaultName: 'Sulfur (S)', tool: 'atom_s', defaultDesc: 'Standard sulfur heteroatom' },
  { id: 'P', defaultName: 'Phosphorus (P)', tool: 'atom_p', defaultDesc: 'Standard phosphorus heteroatom' },
  { id: 'X', defaultName: 'Halogen (X)', defaultDesc: 'Generic halogen group (F, Cl, Br, I)' },
  { id: 'A', defaultName: 'Any Atom (A)', wildcardSmiles: '[*]', defaultDesc: 'Any non-hydrogen heavy atom wildcard' },
  { id: 'Q', defaultName: 'Heteroatom (Q)', wildcardSmiles: '[#7,#8,#16]', defaultDesc: 'Any N/O/S heteroatom wildcard' },
  { id: 'M', defaultName: 'Metal (M)', wildcardSmiles: '[#26]', defaultDesc: 'Transition metal center wildcard' },
  { id: 'R1', defaultName: 'Substituent R1', wildcardSmiles: '[R1]', defaultDesc: 'Markush R-group 1' },
  { id: 'R2', defaultName: 'Substituent R2', wildcardSmiles: '[R2]', defaultDesc: 'Markush R-group 2' },
  { id: 'R3', defaultName: 'Substituent R3', wildcardSmiles: '[R3]', defaultDesc: 'Markush R-group 3' },
  { id: 'R4', defaultName: 'Substituent R4', wildcardSmiles: '[R4]', defaultDesc: 'Markush R-group 4' },
];

export const QueryToolsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const doc = store.activeDoc;
  const toolbarConfig = toolbox.getToolbar('query_tools');

  const handleClick = async (q: QueryItem) => {
    const localizedName = t(`plugin.query.${q.id}.name`, q.defaultName);
    if (doc && doc.selectedAtomIds.size > 0) {
      doc.selectedAtomIds.forEach(atomId => {
        store.updateAtom(atomId, { element: q.id as ElementSymbol });
      });
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: {
            message: t('plugin.query.marked_atoms', 'Marked {count} selected atom(s) as [{id}]', {
              count: doc.selectedAtomIds.size,
              id: q.id,
            }),
            type: 'success',
          },
        })
      );
      return;
    }

    if (q.tool) {
      store.setActiveTool(q.tool);
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: {
            message: t('plugin.query.activated_tool', 'Activated query tool: {name}', { name: localizedName }),
            type: 'info',
          },
        })
      );
    } else if (q.wildcardSmiles) {
      await stampSmiles(q.wildcardSmiles, undefined, localizedName);
    }
  };

  const curWidth = toolbarConfig?.size?.width ?? 132;
  const currentCols = Math.max(1, Math.min(QUERY_ITEMS.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="query_tools"
      title={t('toolbar_title.query_tools', 'Query Tools')}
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
          const localizedName = t(`plugin.query.${q.id}.name`, q.defaultName);
          const localizedDesc = t(`plugin.query.${q.id}.desc`, q.defaultDesc);
          return (
            <button
              key={q.id}
              onClick={() => handleClick(q)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center text-[10px] font-mono font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={`${localizedName}\n${localizedDesc}\n${t('plugin.query.replace_hint', '(Click with atoms selected to replace)')}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
