import React, { useEffect, useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { documentStore, useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docGetDocumentExtra } from '@/api';
import { Eraser, FileDown, Plus, Save, Tag, Trash2 } from 'lucide-react';

interface CustomFieldRow {
  key: string;
  value: string;
}

interface StoredObjectMetadata {
  compoundId: string;
  casNumber: string;
  purity: string;
  yieldPct: string;
  batchCode: string;
  customFields: CustomFieldRow[];
  atomIds: number[];
  updatedAt: number;
}

const EXTRA_STORAGE_KEY = 'object_metadata_records';

export const ObjectMetadataToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();

  const [compoundId, setCompoundId] = useState('');
  const [casNumber, setCasNumber] = useState('');
  const [purity, setPurity] = useState('');
  const [yieldPct, setYieldPct] = useState('');
  const [batchCode, setBatchCode] = useState('');
  const [customFields, setCustomFields] = useState<CustomFieldRow[]>([]);

  const docId = store.activeDoc?.id || '';
  const selectedAtomIds = Array.from(store.selectedAtomIds);

  useEffect(() => {
    if (!docId) return;
    let alive = true;
    void docGetDocumentExtra<StoredObjectMetadata>(docId, EXTRA_STORAGE_KEY).then((saved) => {
      if (!alive || !saved) return;
      setCompoundId(saved.compoundId || '');
      setCasNumber(saved.casNumber || '');
      setPurity(saved.purity || '');
      setYieldPct(saved.yieldPct || '');
      setBatchCode(saved.batchCode || '');
      setCustomFields(Array.isArray(saved.customFields) ? saved.customFields : []);
    });
    return () => {
      alive = false;
    };
  }, [docId]);

  const buildPayload = (): StoredObjectMetadata => ({
    compoundId: compoundId.trim(),
    casNumber: casNumber.trim(),
    purity: purity.trim(),
    yieldPct: yieldPct.trim(),
    batchCode: batchCode.trim(),
    customFields: customFields.filter((f) => f.key.trim() || f.value.trim()),
    atomIds: selectedAtomIds,
    updatedAt: Date.now(),
  });

  const formatStampText = (): string => {
    const lines: string[] = [];
    if (compoundId.trim()) lines.push(compoundId.trim());
    if (casNumber.trim()) lines.push(`CAS: ${casNumber.trim()}`);
    const metrics: string[] = [];
    if (yieldPct.trim()) metrics.push(`Yield: ${yieldPct.trim()}%`);
    if (purity.trim()) metrics.push(`Purity: ${purity.trim()}%`);
    if (metrics.length > 0) lines.push(metrics.join(' • '));
    if (batchCode.trim()) lines.push(`Lot: ${batchCode.trim()}`);
    for (const row of customFields) {
      if (row.key.trim() && row.value.trim()) {
        lines.push(`${row.key.trim()}: ${row.value.trim()}`);
      }
    }
    return lines.join('\n');
  };

  const computeBelowPos = (): [number, number] => {
    const atoms =
      selectedAtomIds.length > 0
        ? store.molecule.atoms.filter((a) => store.selectedAtomIds.has(a.id))
        : store.molecule.atoms;
    if (atoms.length > 0) {
      let minX = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const a of atoms) {
        if (a.pos[0] < minX) minX = a.pos[0];
        if (a.pos[0] > maxX) maxX = a.pos[0];
        if (a.pos[1] > maxY) maxY = a.pos[1];
      }
      return [Math.max(40, Math.round((minX + maxX) * 0.5 - 56)), Math.round(maxY + 26)];
    }
    return [180, 260];
  };

  const handleSaveToDocument = async () => {
    if (!docId) return;
    await documentStore.setDocumentExtra(EXTRA_STORAGE_KEY, buildPayload());
    notificationService.success(
      t('plugin_objmeta.saved_toast', 'Saved object metadata into .xcdx document'),
      { source: 'Metadata' }
    );
  };

  const handleStampTag = async () => {
    const text = formatStampText();
    if (!text) {
      notificationService.warning(
        t('plugin_objmeta.empty_warn', 'Enter at least one metadata field before stamping'),
        { source: 'Metadata' }
      );
      return;
    }
    if (docId) {
      await documentStore.setDocumentExtra(EXTRA_STORAGE_KEY, buildPayload());
    }
    documentStore.addTextAnnotation({
      text,
      pos: computeBelowPos(),
      fontSize: store.currentFont.size || 10,
      fontFamily: store.currentFont.family || 'Arial',
      alignment: 'left',
    });
    notificationService.success(
      t('plugin_objmeta.stamped_toast', 'Stamped metadata annotation below structure'),
      { source: 'Metadata' }
    );
  };

  const handleClearAnnotations = () => {
    documentStore.clearAnnotations();
    notificationService.info(
      t('plugin_objmeta.cleared_toast', 'Cleared text annotations on active canvas'),
      { source: 'Metadata' }
    );
  };

  return (
    <DockableToolbarFrame
      toolbarId="object_metadata"
      title={t('toolbar_title.object_metadata', 'Object Data & Annotations')}
    >
      <div className="w-64 p-2.5 space-y-2.5 text-xs text-slate-700 select-none">
        <div className="flex items-center justify-between px-2 py-1 rounded bg-teal-50 border border-teal-200 text-[10px]">
          <span className="font-bold text-teal-900 flex items-center gap-1">
            <Tag className="w-3 h-3 text-teal-600" />
            <span>{t('plugin_objmeta.header_badge', 'XCDX Object Metadata')}</span>
          </span>
          <span className="font-mono text-teal-700">
            {selectedAtomIds.length > 0
              ? t('plugin_objmeta.scope_sel', '{count} Atoms', { count: selectedAtomIds.length })
              : t('plugin_objmeta.scope_doc', 'Document')}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <label className="text-[10px] text-slate-500 block mb-0.5">
                {t('plugin_objmeta.compound_id', 'Compound ID')}
              </label>
              <input
                type="text"
                value={compoundId}
                onChange={(e) => setCompoundId(e.target.value)}
                placeholder="Compound 3a"
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded text-[11px]"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-0.5">
                {t('plugin_objmeta.cas_no', 'CAS No.')}
              </label>
              <input
                type="text"
                value={casNumber}
                onChange={(e) => setCasNumber(e.target.value)}
                placeholder="50-78-2"
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div>
              <label className="text-[10px] text-slate-500 block mb-0.5">
                {t('plugin_objmeta.yield_pct', 'Yield %')}
              </label>
              <input
                type="text"
                value={yieldPct}
                onChange={(e) => setYieldPct(e.target.value)}
                placeholder="92"
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-0.5">
                {t('plugin_objmeta.purity_pct', 'Purity %')}
              </label>
              <input
                type="text"
                value={purity}
                onChange={(e) => setPurity(e.target.value)}
                placeholder="99.5"
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 block mb-0.5">
                {t('plugin_objmeta.batch_lot', 'Batch')}
              </label>
              <input
                type="text"
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
                placeholder="ELN-042"
                className="w-full py-1 px-1.5 bg-white border border-slate-200 rounded font-mono text-[11px]"
              />
            </div>
          </div>
        </div>

        {/* Custom Key / Value Pairs */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase">
              {t('plugin_objmeta.custom_kv_title', 'Custom Fields')}
            </span>
            <button
              type="button"
              onClick={() => setCustomFields((prev) => [...prev, { key: '', value: '' }])}
              className="text-[10px] text-teal-700 hover:underline font-semibold flex items-center gap-0.5 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>{t('plugin_objmeta.add_field_btn', 'Add')}</span>
            </button>
          </div>
          {customFields.map((row, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <input
                type="text"
                value={row.key}
                onChange={(e) =>
                  setCustomFields((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, key: e.target.value } : item))
                  )
                }
                placeholder="Key"
                className="w-20 py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px]"
              />
              <input
                type="text"
                value={row.value}
                onChange={(e) =>
                  setCustomFields((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item))
                  )
                }
                placeholder="Value"
                className="flex-1 min-w-0 py-0.5 px-1.5 bg-white border border-slate-200 rounded text-[10px]"
              />
              <button
                type="button"
                onClick={() => setCustomFields((prev) => prev.filter((_, i) => i !== idx))}
                className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                title={t('action.delete', 'Delete')}
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={() => void handleSaveToDocument()}
            className="py-1.5 px-2 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-[10px] flex items-center justify-center gap-1 cursor-pointer"
          >
            <Save className="w-3 h-3 text-teal-600" />
            <span>{t('plugin_objmeta.save_xcdx_btn', 'Save .xcdx')}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleStampTag()}
            className="py-1.5 px-2 rounded bg-teal-600 hover:bg-teal-700 text-white font-semibold text-[10px] flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
          >
            <FileDown className="w-3 h-3" />
            <span>{t('plugin_objmeta.stamp_tag_btn', 'Stamp Tag')}</span>
          </button>
          <button
            type="button"
            onClick={handleClearAnnotations}
            className="col-span-2 py-1 px-2 rounded bg-white hover:bg-rose-50 border border-slate-200 text-rose-700 font-medium text-[10px] flex items-center justify-center gap-1 cursor-pointer"
          >
            <Eraser className="w-3 h-3" />
            <span>{t('plugin_objmeta.clear_annotations_btn', 'Clear Canvas Annotations')}</span>
          </button>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
