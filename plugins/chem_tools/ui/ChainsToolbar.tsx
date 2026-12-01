import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { useTranslation } from '@/i18n';

export const ChainsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('chains');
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

  const curWidth = toolbarConfig?.size?.width ?? 164;
  const currentCols = Math.max(1, Math.min(chainLengths.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="chains"
      title={t('toolbar_title.chains', 'Chains')}
      defaultWidth={164}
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
        {chainLengths.map(len => (
          <button
            key={len}
            onClick={() => handleGenerateChain(len)}
            className="w-7 h-7 rounded-md border border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80 flex items-center justify-center text-[10px] font-mono font-bold transition-all cursor-pointer"
            title={t('plugin.chains.generate', 'Generate alkane chain (C{len})', { len })}
          >
            C{len}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
