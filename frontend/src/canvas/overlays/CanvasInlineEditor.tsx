import { t } from '../../i18n';
import React, { useEffect, useRef } from 'react';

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
  const mountTimeRef = useRef<number>(0);

  useEffect(() => {
    if (visible) {
      mountTimeRef.current = Date.now();
      const timer = setTimeout(() => {
        if (inputRef?.current) {
          inputRef.current.focus();
          inputRef.current.select();
        }
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [visible, inputRef]);

  if (!visible) return null;

  const handleBlur = () => {
    // Prevent premature commit/destruction caused by mouseup/focus race condition within 150ms of mounting
    if (Date.now() - mountTimeRef.current < 150) {
      inputRef?.current?.focus();
      return;
    }
    onCommit();
  };

  return (
    <div
      className="absolute z-[9999] pointer-events-auto transform -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${wx * zoom + pan[0]}px`,
        top: `${wy * zoom + pan[1]}px`,
      }}
      onMouseDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      <input
        ref={inputRef}
        type="text"
        value={text}
        autoFocus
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
        onBlur={handleBlur}
        placeholder={t('canvas.inline_atom_placeholder', 'Element / Text (e.g. O, COOH, Ph, Note)')}
        className="px-2.5 py-1 bg-white border-2 border-sky-500 rounded shadow-xl text-sm font-semibold text-slate-900 outline-none min-w-[90px] text-left select-text"
      />
    </div>
  );
};
