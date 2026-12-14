import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/i18n';
import { documentStore } from '@/store';
import { docGetDocumentExtra, type RLogicRuleDto } from '@/api/modules/domainCalculations';
import { notificationService } from '@/services/notificationService';

interface RLogicRow {
  id: string;
  rGroup: string;
  occurrence: string;
  restH: boolean;
  ifThen: string;
}

export const RLogicQueryModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [rows, setRows] = useState<RLogicRow[]>([
    { id: '1', rGroup: 'R1', occurrence: '1', restH: true, ifThen: '' },
    { id: '2', rGroup: 'R2', occurrence: '0, 1', restH: false, ifThen: 'IF R1' },
  ]);

  useEffect(() => {
    const handleOpen = () => {
      const docId = documentStore.activeDoc?.id;
      if (docId) {
        void docGetDocumentExtra<RLogicRuleDto[]>(docId, 'r_logic_rules').then((saved) => {
          if (Array.isArray(saved) && saved.length > 0) {
            setRows(
              saved.map((item, idx) => ({
                id: String(idx + 1),
                rGroup: item.r_group,
                occurrence: item.occurrence,
                restH: item.rest_h,
                ifThen: item.if_then,
              }))
            );
          }
        });
      }
      setIsOpen(true);
    };
    window.addEventListener('chemdraw-open-r-logic-query', handleOpen);
    return () => window.removeEventListener('chemdraw-open-r-logic-query', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleAddRow = () => {
    const nextIdx = rows.length + 1;
    setRows([
      ...rows,
      {
        id: String(Date.now()),
        rGroup: `R${nextIdx}`,
        occurrence: '1',
        restH: true,
        ifThen: '',
      },
    ]);
  };

  const handleRemoveRow = (id: string) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  const handleSave = async () => {
    const payload: RLogicRuleDto[] = rows.map((r) => ({
      r_group: r.rGroup,
      occurrence: r.occurrence,
      rest_h: r.restH,
      if_then: r.ifThen,
    }));
    await documentStore.setDocumentExtra('r_logic_rules', payload);
    notificationService.success(
      t('plugin.r_logic.saved_msg', 'Saved {count} R-Logic patent query rule(s) to .xcdx document', {
        count: rows.length,
      }),
      { source: 'Markush' }
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[520px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-base font-semibold text-slate-800">
            {t('plugin.r_logic.title', 'Markush R-Logic Query')}
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            title={t('action.close', 'Close')}
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="text-[11px] text-slate-500">
            {t('plugin.r_logic.desc', 'Configure R-group occurrence counts and conditional dependencies (IF... THEN...) for Markush patent queries.')}
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 border-b border-slate-200 font-medium">
                <tr>
                  <th className="py-2 px-3">{t('plugin.r_logic.col_rgroup', 'R-Group')}</th>
                  <th className="py-2 px-3">{t('plugin.r_logic.col_occurrence', 'Occurrence')}</th>
                  <th className="py-2 px-3 text-center">{t('plugin.r_logic.col_resth', 'RestH')}</th>
                  <th className="py-2 px-3">{t('plugin.r_logic.col_condition', 'Condition (IF... THEN)')}</th>
                  <th className="py-2 px-2 text-center">{t('plugin.r_logic.col_actions', 'Action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-mono font-semibold text-sky-700">{row.rGroup}</td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={row.occurrence}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows(rows.map((r) => (r.id === row.id ? { ...r, occurrence: val } : r)));
                        }}
                        className="w-20 px-2 py-1 border border-slate-300 rounded text-xs"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={row.restH}
                        onChange={(e) => {
                          const val = e.target.checked;
                          setRows(rows.map((r) => (r.id === row.id ? { ...r, restH: val } : r)));
                        }}
                        className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={row.ifThen}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows(rows.map((r) => (r.id === row.id ? { ...r, ifThen: val } : r)));
                        }}
                        placeholder={t('plugin.r_logic.cond_placeholder', 'e.g. IF R1')}
                        className="w-28 px-2 py-1 border border-slate-300 rounded text-xs"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        onClick={() => handleRemoveRow(row.id)}
                        className="text-red-500 hover:text-red-700 text-[11px] p-1"
                      >
                        {t('action.delete', 'Delete')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={handleAddRow}
            className="px-3 py-1.5 border border-dashed border-slate-300 hover:border-sky-500 text-sky-600 rounded-lg text-xs font-medium w-full flex items-center justify-center gap-1 transition-colors"
          >
            {t('plugin.r_logic.add_row', '+ Add R-Group Rule')}
          </button>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {t('action.cancel', 'Cancel')}
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
          >
            {t('plugin.r_logic.apply_rules', 'Apply Rules')}
          </button>
        </div>
      </div>
    </div>
  );
};
