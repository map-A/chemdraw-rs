import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { Bold, Italic } from 'lucide-react';

export const StyleToolbar: React.FC = () => {
  const store = useMoleculeStore();

  return (
    <DockableToolbarFrame toolbarId="style" title="样式与字体 (Style)">
      <div className="flex items-center gap-1">
        <button
          className={`p-1.5 rounded border transition-colors ${
            store.currentFont.bold
              ? 'bg-sky-500 text-white border-sky-600'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
          onClick={() => store.setCurrentFont({ bold: !store.currentFont.bold })}
          title="粗体 (Bold ⌘B)"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          className={`p-1.5 rounded border transition-colors ${
            store.currentFont.italic
              ? 'bg-sky-500 text-white border-sky-600'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
          onClick={() => store.setCurrentFont({ italic: !store.currentFont.italic })}
          title="斜体 (Italic ⌘I)"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button
          className={`px-1.5 py-0.5 rounded text-xs font-mono border transition-colors ${
            store.currentFont.subscript
              ? 'bg-sky-500 text-white border-sky-600'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
          onClick={() => store.setCurrentFont({ subscript: !store.currentFont.subscript, superscript: false })}
          title="下标 (Subscript X₂)"
        >
          X₂
        </button>
        <button
          className={`px-1.5 py-0.5 rounded text-xs font-mono border transition-colors ${
            store.currentFont.superscript
              ? 'bg-sky-500 text-white border-sky-600'
              : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
          onClick={() => store.setCurrentFont({ superscript: !store.currentFont.superscript, subscript: false })}
          title="上标 (Superscript X²)"
        >
          X²
        </button>
        <div className="w-px h-4 bg-slate-200 mx-0.5" />
        <input
          type="color"
          value={store.currentColor}
          onChange={e => store.setCurrentColor(e.target.value)}
          className="w-6 h-6 p-0 border border-slate-300 rounded cursor-pointer"
          title="文字与线条调色"
        />
      </div>
    </DockableToolbarFrame>
  );
};
