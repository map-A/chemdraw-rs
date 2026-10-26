import React, { useState, useEffect } from 'react';

interface RLogicRow {
  id: string;
  rGroup: string;
  occurrence: string;
  restH: boolean;
  ifThen: string;
}

export const RLogicQueryModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [rows, setRows] = useState<RLogicRow[]>([
    { id: '1', rGroup: 'R1', occurrence: '1', restH: true, ifThen: '' },
    { id: '2', rGroup: 'R2', occurrence: '0, 1', restH: false, ifThen: 'IF R1' },
  ]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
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

  const handleSave = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已成功保存 ${rows.length} 组 R-Logic 专利检索逻辑`, type: 'success' },
      })
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[520px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-base font-semibold text-slate-800">R-Logic Query (马库什取代基逻辑设置)</span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="text-[11px] text-slate-500">
            在专利马库什结构式中配置各 R-取代基的出现频次 (Occurrence) 与相互依存逻辑 (IF... THEN...)。
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 border-b border-slate-200 font-medium">
                <tr>
                  <th className="py-2 px-3">R-Group</th>
                  <th className="py-2 px-3">Occurrence (频次)</th>
                  <th className="py-2 px-3 text-center">RestH (补氢)</th>
                  <th className="py-2 px-3">Condition (If... Then)</th>
                  <th className="py-2 px-2 text-center">操作</th>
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
                        placeholder="如: IF R1"
                        className="w-28 px-2 py-1 border border-slate-300 rounded text-xs"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        onClick={() => handleRemoveRow(row.id)}
                        className="text-red-500 hover:text-red-700 text-[11px] p-1"
                      >
                        删除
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
            + 添加新 R-Group 规则行
          </button>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            取消 (Cancel)
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
          >
            应用规则 (Apply)
          </button>
        </div>
      </div>
    </div>
  );
};
