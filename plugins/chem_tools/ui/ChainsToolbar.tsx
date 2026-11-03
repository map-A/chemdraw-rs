import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';

export const ChainsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const chainLengths = [4, 6, 8, 10, 12];

  const handleGenerateChain = async (length: number) => {
    const activeDoc = store.activeDoc;
    let attachAtomId: number | undefined;

    if (activeDoc && activeDoc.selectedAtomIds.size === 1) {
      attachAtomId = Array.from(activeDoc.selectedAtomIds)[0];
    }

    await store.applyChemTool({
      action: 'Chain',
      payload: {
        chain_type: 'acyclic',
        length,
        attach_atom_id: attachAtomId,
        start_pos: attachAtomId ? undefined : [300, 300],
      },
    });
  };

  return (
    <DockableToolbarFrame toolbarId="chains" title="碳链生成 (Chains)">
      <div className="flex items-center gap-1">
        {chainLengths.map(len => (
          <button
            key={len}
            onClick={() => handleGenerateChain(len)}
            className="px-1.5 py-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-xs font-mono font-semibold"
            title={`生成烷烃链 (C${len})`}
          >
            C{len}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
