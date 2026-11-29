import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';

export const FragmentsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('fragments');
  const fragments = [
    { id: 'phenyl', label: '苯基 (Ph)', short: 'Ph' },
    { id: 'tertbutyl', label: '叔丁基 (t-Bu)', short: 't-Bu' },
    { id: 'isopropyl', label: '异丙基 (i-Pr)', short: 'i-Pr' },
    { id: 'acetyl', label: '乙酰基 (Ac)', short: 'Ac' },
    { id: 'nitro', label: '硝基 (NO₂)', short: 'NO₂' },
    { id: 'hydroxyl', label: '羟基 (OH)', short: 'OH' },
    { id: 'carboxyl', label: '羧基 (COOH)', short: 'COOH' },
    { id: 'amino', label: '氨基 (NH₂)', short: 'NH₂' },
  ];

  const handleStampFragment = async (fragmentId: string) => {
    const activeDoc = store.activeDoc;
    let attachAtomId: number | undefined;

    if (activeDoc && activeDoc.selectedAtomIds.size === 1) {
      attachAtomId = Array.from(activeDoc.selectedAtomIds)[0];
    }

    await store.applyChemTool({
      action: 'StampFragment',
      payload: {
        fragment_type: fragmentId,
        attach_atom_id: attachAtomId,
        pos: attachAtomId ? undefined : [300, 300],
      },
    });
  };

  const curWidth = toolbarConfig?.size?.width ?? 132;
  const currentCols = Math.max(1, Math.min(fragments.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="fragments"
      title="常用化学基团 (Fragments)"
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
        {fragments.map(f => (
          <button
            key={f.id}
            onClick={() => handleStampFragment(f.id)}
            className="w-7 h-7 rounded-md border border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80 flex items-center justify-center text-[9px] font-mono font-bold transition-all cursor-pointer truncate"
            title={`盖章基团: ${f.label}`}
          >
            {f.short}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
