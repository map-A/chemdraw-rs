import React, { useState } from 'react';
import { useTranslation } from '@/i18n';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { Network, FileSpreadsheet } from 'lucide-react';
import { stampSmiles } from '@/plugin/pluginSdk';
import {
  markushEnumerateLibrary,
  type MarkushEnumeratedItemDto,
} from '@/api/modules/domainCalculations';
import { notificationService } from '@/services/notificationService';
import { useDocumentStore } from '@/store';

export const MarkushQueryToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [coreScaffold, setCoreScaffold] = useState<string>('c1c([R1])ccc([R2])c1');
  const [r1Variants, setR1Variants] = useState<string>('H, C, CC, OC, Cl, F');
  const [r2Variants, setR2Variants] = useState<string>('H, C(=O)O, [N+](=O)[O-], C#N');
  const [enumeratedList, setEnumeratedList] = useState<MarkushEnumeratedItemDto[]>([]);
  const [sdfContent, setSdfContent] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const runEnumeration = async () => {
    const rGroups = [
      {
        label: 'R1',
        substituents: r1Variants.split(',').map((s) => s.trim()).filter(Boolean),
      },
      {
        label: 'R2',
        substituents: r2Variants.split(',').map((s) => s.trim()).filter(Boolean),
      },
    ];
    const res = await markushEnumerateLibrary(coreScaffold, rGroups, store.activeDoc?.id ?? null);
    if (!res) return null;
    setEnumeratedList(res.items);
    setSdfContent(res.sdf_content);
    setIsExpanded(true);
    return res;
  };

  const handleEnumerate = async () => {
    const res = await runEnumeration();
    if (res) {
      notificationService.success(
        t('plugin.markush.enum_toast', 'Enumerated {count} Markush structures', {
          count: res.items.length,
        }),
        { source: 'Markush' }
      );
    }
  };

  const handleStampCompound = async (mol: MarkushEnumeratedItemDto) => {
    await stampSmiles(mol.smiles, undefined, `Markush #${mol.index} (${mol.labels_summary})`);
  };

  const handleExportSDF = async () => {
    let sdf = sdfContent;
    let count = enumeratedList.length;
    if (!sdf) {
      const res = await runEnumeration();
      if (!res) return;
      sdf = res.sdf_content;
      count = res.items.length;
    }
    if (!sdf) return;

    const blob = new Blob([sdf], { type: 'chemical/x-mdl-sdfile;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markush_library_${count}_compounds.sdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    notificationService.success(
      t('plugin.markush.export_sdf_toast', 'Exported SD library ({count} compounds)', { count }),
      { source: 'Markush' }
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="markush_query"
      title={t('plugin.markush.title', 'Markush Patent Query')}
      defaultWidth={260}
      minWidth={210}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        <div className="space-y-0.5">
          <label className="text-[10px] font-semibold text-slate-600">
            {t('plugin.markush.scaffold_label', 'Core Scaffold SMILES ([R1], [R2]):')}
          </label>
          <input
            type="text"
            value={coreScaffold}
            onChange={(e) => setCoreScaffold(e.target.value)}
            className="w-full py-0.5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[11px] font-mono text-purple-900 focus:outline-none focus:ring-1 focus:ring-purple-400"
          />
        </div>

        <div className="border border-purple-100 rounded-lg p-1.5 bg-purple-50/40 space-y-1.5">
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-purple-900">
              {t('plugin.markush.r1_label', 'R1 Substituents (comma-separated):')}
            </label>
            <input
              type="text"
              value={r1Variants}
              onChange={(e) => setR1Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-purple-200 rounded text-[10px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>
          <div className="space-y-0.5">
            <label className="text-[10px] font-semibold text-purple-900">
              {t('plugin.markush.r2_label', 'R2 Substituents (comma-separated):')}
            </label>
            <input
              type="text"
              value={r2Variants}
              onChange={(e) => setR2Variants(e.target.value)}
              className="w-full py-0.5 px-1.5 bg-white border border-purple-200 rounded text-[10px] font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-1 pt-0.5">
            <button
              onClick={handleEnumerate}
              className="py-1 px-1.5 rounded bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors shadow-2xs"
              title={t('plugin.markush.enumerate_tooltip', 'Combinatorially enumerate Markush library')}
            >
              <Network className="w-3 h-3" />
              <span>{t('plugin.markush.enumerate_btn', 'Enumerate')}</span>
            </button>
            <button
              onClick={handleExportSDF}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[10px] flex items-center justify-center gap-1 transition-colors"
              title={t('plugin.markush.export_sdf_tooltip', 'Export enumerated library as V2000 SDF')}
            >
              <FileSpreadsheet className="w-3 h-3 text-purple-600" />
              <span>{t('plugin.markush.export_sdf_btn', 'Export SDF')}</span>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 px-0.5">
              <span>
                {t('plugin.markush.results_header', 'Library ({count}):', {
                  count: enumeratedList.length,
                })}
              </span>
              <span className="text-purple-600 font-mono">
                {t('plugin.markush.click_to_stamp', 'Click to insert')}
              </span>
            </div>
            <div className="max-h-40 overflow-y-auto space-y-1 border border-slate-200 rounded-lg p-1 bg-slate-50/70">
              {enumeratedList.map((mol) => (
                <div
                  key={mol.index}
                  onClick={() => handleStampCompound(mol)}
                  className="p-1 rounded bg-white hover:bg-purple-50 hover:border-purple-300 border border-slate-200 cursor-pointer transition-all flex items-center justify-between shadow-2xs group"
                  title={mol.smiles}
                >
                  <div className="flex items-center gap-1.5 truncate flex-1 min-w-0 pr-1">
                    <span className="text-[9px] font-bold text-purple-700 font-mono">#{mol.index}</span>
                    <span className="text-[9px] text-slate-500 font-medium">{mol.labels_summary}</span>
                    <span className="text-[9px] font-mono text-slate-400 truncate">{mol.smiles}</span>
                  </div>
                  <span className="text-[9px] text-purple-600 font-semibold shrink-0 group-hover:underline">
                    {t('plugin.bio.stamp_btn', 'Insert')} ↗
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DockableToolbarFrame>
  );
};
