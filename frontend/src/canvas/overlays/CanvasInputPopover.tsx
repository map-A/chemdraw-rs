import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../../i18n';

export interface CanvasInputPopoverProps {
  visible: boolean;
  wx: number;
  wy: number;
  pan: [number, number];
  zoom: number;
  type: 'table' | 'chain';
  chainType?: 'chain_acyclic' | 'chain_snaking';
  onCommitTable: (rows: number, cols: number) => void;
  onCommitChain: (carbons: number) => void;
  onCancel: () => void;
}

export const CanvasInputPopover: React.FC<CanvasInputPopoverProps> = ({
  visible,
  wx,
  wy,
  pan,
  zoom,
  type,
  chainType,
  onCommitTable,
  onCommitChain,
  onCancel,
}) => {
  const { t } = useTranslation();
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(2);
  const [carbons, setCarbons] = useState(6);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (visible) {
      setRows(2);
      setCols(2);
      setCarbons(6);
      const timer = setTimeout(() => {
        firstInputRef.current?.focus();
        firstInputRef.current?.select();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [visible, type]);

  useEffect(() => {
    if (!visible) return;
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown, true);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown, true);
  }, [visible, onCancel]);

  if (!visible) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (type === 'table') {
      const validRows = Math.max(1, Math.min(50, Number(rows) || 2));
      const validCols = Math.max(1, Math.min(50, Number(cols) || 2));
      onCommitTable(validRows, validCols);
    } else {
      const validCarbons = Math.max(2, Math.min(100, Number(carbons) || 6));
      onCommitChain(validCarbons);
    }
  };

  const title =
    type === 'table'
      ? t('canvas_popover.table', 'Table')
      : chainType === 'chain_snaking'
      ? t('canvas_popover.snaking_chain', 'Snaking Chain')
      : t('canvas_popover.acyclic_chain', 'Acyclic Chain');

  // Calculate screen position clamped within canvas bounds
  const screenX = wx * zoom + pan[0];
  const screenY = wy * zoom + pan[1];

  return (
    <div
      className="absolute z-[9999] pointer-events-auto shadow-2xl rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 p-3 min-w-[200px]"
      style={{
        left: `${Math.max(12, screenX)}px`,
        top: `${Math.max(12, screenY)}px`,
      }}
      onMouseDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-700/60">
        <span className="text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-200">
          {title}
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs px-1"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        {type === 'table' ? (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {t('canvas_popover.rows', 'Rows')}
              </label>
              <input
                ref={firstInputRef}
                type="number"
                min={1}
                max={50}
                value={rows}
                onChange={e => setRows(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                {t('canvas_popover.columns', 'Columns')}
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={cols}
                onChange={e => setCols(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
              {t('canvas_popover.carbon_count', 'Number of Carbons')}
            </label>
            <input
              ref={firstInputRef}
              type="number"
              min={2}
              max={100}
              value={carbons}
              onChange={e => setCarbons(Math.max(2, parseInt(e.target.value, 10) || 2))}
              className="w-full px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>
        )}

        <div className="flex items-center justify-end gap-1.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-2 py-1 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 rounded"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button
            type="submit"
            className="px-2.5 py-1 text-xs font-medium text-white bg-sky-600 hover:bg-sky-500 rounded shadow-sm"
          >
            {t('action.ok', 'OK')}
          </button>
        </div>
      </form>
    </div>
  );
};
