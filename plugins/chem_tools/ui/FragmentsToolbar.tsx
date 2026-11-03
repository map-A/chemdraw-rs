import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';

export const FragmentsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const fragments = [
    { id: 'phenyl', label: '苯基 (Ph)' },
    { id: 'tertbutyl', label: '叔丁基 (t-Bu)' },
    { id: 'isopropyl', label: '异丙基 (i-Pr)' },
    { id: 'acetyl', label: '乙酰基 (Ac)' },
    { id: 'nitro', label: '硝基 (NO₂)' },
    { id: 'hydroxyl', label: '羟基 (OH)' },
    { id: 'carboxyl', label: '羧基 (COOH)' },
    { id: 'amino', label: '氨基 (NH₂)' },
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

  return (
    <DockableToolbarFrame toolbarId="fragments" title="常用化学基团 (Fragments)" defaultWidth={190} minWidth={150}>
      <div className="flex flex-wrap items-center gap-1 w-full min-w-[150px]">
        {fragments.map(f => (
          <button
            key={f.id}
            onClick={() => handleStampFragment(f.id)}
            className="px-1.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-xs font-mono font-medium shadow-2xs hover:scale-105 active:scale-95 transition-all text-slate-700"
            title={`盖章基团: ${f.label}`}
          >
            {f.label.split(' ')[1] || f.label}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
