import React from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import { PenTool, MousePointer } from 'lucide-react';

export const PenToolsToolbar: React.FC = () => {
  const store = useMoleculeStore();

  return (
    <DockableToolbarFrame toolbarId="pen_tools" title="贝塞尔钢笔 (Pen Tools)">
      <div className="flex items-center gap-1">
        <button
          onClick={() => store.setActiveTool('bond_single')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="贝塞尔曲线钢笔 (Bezier Pen)"
        >
          <PenTool className="w-3.5 h-3.5 text-slate-700" />
        </button>
        <button
          onClick={() => store.setActiveTool('lasso')}
          className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200"
          title="锚点编辑与选择 (Anchor Select)"
        >
          <MousePointer className="w-3.5 h-3.5 text-slate-700" />
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
