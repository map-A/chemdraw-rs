import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { useTranslation } from '@/i18n';

export const FragmentsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('fragments');
  const fragments = [
    { id: 'phenyl', label: t('plugin.fragments.phenyl', 'Phenyl (Ph)'), short: 'Ph' },
    { id: 'tertbutyl', label: t('plugin.fragments.tertbutyl', 'tert-Butyl (t-Bu)'), short: 't-Bu' },
    { id: 'isopropyl', label: t('plugin.fragments.isopropyl', 'Isopropyl (i-Pr)'), short: 'i-Pr' },
    { id: 'acetyl', label: t('plugin.fragments.acetyl', 'Acetyl (Ac)'), short: 'Ac' },
    { id: 'nitro', label: t('plugin.fragments.nitro', 'Nitro (NO₂)'), short: 'NO₂' },
    { id: 'hydroxyl', label: t('plugin.fragments.hydroxyl', 'Hydroxyl (OH)'), short: 'OH' },
    { id: 'carboxyl', label: t('plugin.fragments.carboxyl', 'Carboxyl (COOH)'), short: 'COOH' },
    { id: 'amino', label: t('plugin.fragments.amino', 'Amino (NH₂)'), short: 'NH₂' },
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
      title={t('toolbar_title.fragments', 'Fragments')}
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
            title={t('plugin.fragments.stamp_tip', 'Stamp fragment: {label}', { label: f.label })}
          >
            {f.short}
          </button>
        ))}
      </div>
    </DockableToolbarFrame>
  );
};
