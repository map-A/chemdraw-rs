import { t } from '../../i18n';
import React, { useEffect } from 'react';

export interface CanvasInlineEditorProps {
  visible: boolean;
  wx: number;
  wy: number;
  pan: [number, number];
  zoom: number;
  text: string;
  onChangeText: (val: string) => void;
  onCommit: () => void;
  onCancel: () => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export const CanvasInlineEditor: React.FC<CanvasInlineEditorProps> = ({
  visible,
  wx,
  wy,
  pan,
  zoom,
  text,
  onChangeText,
  onCommit,
  onCancel,
  inputRef,
}) => {
  useEffect(() => {
    if (visible && inputRef?.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [visible, inputRef]);

  if (!visible) return null;

  return (
    <div
      className="absolute z-50 transform -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${wx * zoom + pan[0]}px`,
        top: `${wy * zoom + pan[1]}px`,
      }}
    >
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={e => onChangeText(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onCommit();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            onCancel();
          }
        }}
        onBlur={onCommit}
        placeholder={t('canvas.inline_atom_placeholder', 'Element / Group (e.g. O, COOH, Ph)')}
        className="px-2 py-0.5 bg-white border-2 border-sky-500 rounded shadow-lg text-xs font-bold text-slate-800 outline-none min-w-[70px] text-center"
      />
    </div>
  );
};
