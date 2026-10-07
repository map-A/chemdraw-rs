import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { Square, Circle, Minus, Type } from 'lucide-react';

export const DrawingElementsToolbar: React.FC = () => {
  const store = useMoleculeStore();

  return (
    <DockableToolbarFrame toolbarId="drawing_elements" title="图形绘图元素 (Drawing)">
      <div className="flex items-center gap-1">
        <button
          onClick={() => store.setActiveTool('marquee')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="矩形区域 (Rectangle)"
        >
          <Square className="w-3.5 h-3.5 text-slate-700" />
        </button>
        <button
          onClick={() => store.setActiveTool('lasso')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="椭圆与圆 (Circle)"
        >
          <Circle className="w-3.5 h-3.5 text-slate-700" />
        </button>
        <button
          onClick={() => store.setActiveTool('bond_single')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="线段 (Line)"
        >
          <Minus className="w-3.5 h-3.5 text-slate-700" />
        </button>
        <button
          onClick={() => store.setActiveTool('text')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="文字标注 (Text)"
        >
          <Type className="w-3.5 h-3.5 text-slate-700" />
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
