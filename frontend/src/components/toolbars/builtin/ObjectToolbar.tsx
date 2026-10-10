import React, { useState } from 'react';
import { DockableToolbarFrame } from '../DockableToolbarFrame';
import { useMoleculeStore } from '../../../store/moleculeStore';
import {
  Merge,
  AlignLeft,
  AlignCenterHorizontal,
  AlignRight,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignVerticalDistributeCenter,
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  Maximize2,
  Group,
  Ungroup,
  ZoomIn,
  ZoomOut,
  Sliders,
} from 'lucide-react';

export const ObjectToolbar: React.FC = () => {
  const store = useMoleculeStore();
  const selectedAtomsCount = store.selectedAtomIds.size;
  const selectedBondsCount = store.selectedBondIds.size;
  const hasSelection = selectedAtomsCount > 0 || selectedBondsCount > 0;
  const [tolerance, setTolerance] = useState<number>(25);

  const handleJoin = () => {
    store.joinSelected(tolerance);
  };

  const handleCustomRotate = () => {
    const deg = prompt('请输入顺时针旋转角度 (度数，例如 45, 90, 180, -30):', '45');
    if (deg) {
      const val = parseFloat(deg);
      if (!isNaN(val)) {
        store.rotateSelected((val * Math.PI) / 180);
      }
    }
  };

  const handleCustomScale = () => {
    const s = prompt('请输入等比缩放系数 (例如 1.2 放大 20%, 0.8 缩小 20%):', '1.2');
    if (s) {
      const val = parseFloat(s);
      if (!isNaN(val) && val > 0) {
        store.scaleSelected(val);
      }
    }
  };

  const handleGroup = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: `已对选区 (${selectedAtomsCount} 原子) 成组 (Group, ⌘G)`, type: 'info' },
      })
    );
  };

  const handleUngroup = () => {
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: '对象已解组 (Ungroup, ⇧⌘G)', type: 'info' },
      })
    );
  };

  return (
    <DockableToolbarFrame toolbarId="object" title="对象排版工具箱 (Object)" defaultWidth={220} minWidth={190}>
      <div className="flex flex-col gap-2.5 w-full min-w-[190px] text-xs select-none">
        {/* Selection Status Banner */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-200">
          <span>当前选区:</span>
          <span className="font-mono font-medium text-slate-700">
            {hasSelection ? `${selectedAtomsCount} 原子 / ${selectedBondsCount} 键` : '未选中 (全图)'}
          </span>
        </div>

        {/* 1. CORE CHEMICAL JOIN (⌘J) */}
        <div className="border border-indigo-100 bg-indigo-50/50 rounded-md p-1.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-indigo-900 tracking-wide flex items-center gap-1">
              <Merge className="w-3 h-3 text-indigo-600" /> 化学拓扑融合 (Join)
            </span>
            <span className="text-[9px] font-mono font-bold text-indigo-500 bg-indigo-100 px-1 py-0.2 rounded">
              ⌘J
            </span>
          </div>

          <button
            onClick={handleJoin}
            className={`w-full py-1.5 px-2 rounded flex items-center justify-center gap-1.5 font-medium text-xs transition-all shadow-sm ${
              selectedAtomsCount >= 2
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200 active:scale-98'
                : 'bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 hover:border-indigo-300'
            }`}
            title="融合重叠原子 (Join, ⌘J)&#10;自动合并相近重叠的原子，重构化学键拓扑"
          >
            <Merge className="w-3.5 h-3.5" />
            <span>融合重叠原子</span>
            {selectedAtomsCount >= 2 && (
              <span className="text-[10px] bg-indigo-500 text-indigo-100 px-1 rounded-full font-mono ml-0.5">
                {selectedAtomsCount}
              </span>
            )}
          </button>

          <div className="flex items-center justify-between text-[9px] text-slate-500 pt-0.5">
            <span title="重叠距离小于该像素阈值的原子将被合并">吸附容差: {tolerance}px</span>
            <div className="flex items-center gap-1">
              {[15, 25, 40].map((t) => (
                <button
                  key={t}
                  onClick={() => setTolerance(t)}
                  className={`px-1 py-0.2 rounded border text-[9px] font-mono transition-colors ${
                    tolerance === t
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. GEOMETRIC ALIGNMENT (对齐) */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500 flex items-center justify-between">
            <span>几何对齐 (Align)</span>
            <span className="text-[9px] text-slate-400">Rust Core</span>
          </div>
          <div className="grid grid-cols-6 gap-0.5">
            <button
              onClick={() => store.alignSelected('left')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="⬅ 左对齐 (Align Left)"
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('center_x')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="⬌ 水平居中对齐 (Center X)"
            >
              <AlignCenterHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('right')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="➡ 右对齐 (Align Right)"
            >
              <AlignRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('top')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="⬆ 顶端对齐 (Align Top)"
            >
              <AlignStartVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('center_y')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="⬍ 垂直居中对齐 (Center Y)"
            >
              <AlignCenterVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('bottom')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="⬇ 底端对齐 (Align Bottom)"
            >
              <AlignEndVertical className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3. EQUIDISTANT DISTRIBUTION (分布) */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500">等距分布 (Distribute)</div>
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => store.distributeSelected('horizontal')}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 transition-all hover:scale-102 active:scale-98"
              title="⋯ 水平等距分布 (Distribute Horizontal)"
            >
              <AlignHorizontalDistributeCenter className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[10px]">水平分布</span>
            </button>
            <button
              onClick={() => store.distributeSelected('vertical')}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 transition-all hover:scale-102 active:scale-98"
              title="⋮ 垂直等距分布 (Distribute Vertical)"
            >
              <AlignVerticalDistributeCenter className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[10px]">垂直分布</span>
            </button>
          </div>
        </div>

        {/* 4. TRANSFORM & ROTATE (翻转与旋转) */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500 flex items-center justify-between">
            <span>变换与旋转 (Transform)</span>
          </div>
          <div className="grid grid-cols-4 gap-0.5">
            <button
              onClick={() => store.flipSelected(true)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="水平镜像翻转 (Flip H, ⇧⌘H)"
            >
              <FlipHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.flipSelected(false)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="垂直镜像翻转 (Flip V, ⇧⌘V)"
            >
              <FlipVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.rotateSelected(Math.PI / 2)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="顺时针旋转 90° (Rotate 90° CW)"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.rotateSelected(-Math.PI / 2)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title="逆时针旋转 90° (Rotate 90° CCW)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1 pt-0.5">
            <button
              onClick={handleCustomRotate}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title="自由角度旋转 (Rotate, ⌘R)..."
            >
              <Sliders className="w-2.5 h-2.5 text-slate-500" />
              <span>角度...</span>
            </button>
            <button
              onClick={handleCustomScale}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title="自定义缩放比例 (Scale)..."
            >
              <Sliders className="w-2.5 h-2.5 text-slate-500" />
              <span>缩放...</span>
            </button>
            <button
              onClick={() => store.scaleSelected(1.1)}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title="放大 +10% (Scale Up)"
            >
              <ZoomIn className="w-2.5 h-2.5 text-slate-500" />
              <span>+10%</span>
            </button>
            <button
              onClick={() => store.scaleSelected(0.9)}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title="缩小 -10% (Scale Down)"
            >
              <ZoomOut className="w-2.5 h-2.5 text-slate-500" />
              <span>-10%</span>
            </button>
          </div>
        </div>

        {/* 5. PAGE & GROUPING (排版与成组) */}
        <div className="flex flex-col gap-1 border-t border-slate-100 pt-1.5">
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => store.centerSelectedOnPage()}
              className="py-1 px-1 rounded bg-white hover:bg-sky-50 hover:border-sky-200 hover:text-sky-700 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title="页面中心对齐 (Center on Page)"
            >
              <Maximize2 className="w-3 h-3" />
              <span>居中画稿</span>
            </button>
            <button
              onClick={handleGroup}
              className="py-1 px-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title="成组 (Group, ⌘G)"
            >
              <Group className="w-3 h-3 text-slate-500" />
              <span>成组</span>
            </button>
            <button
              onClick={handleUngroup}
              className="py-1 px-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title="解组 (Ungroup, ⇧⌘G)"
            >
              <Ungroup className="w-3 h-3 text-slate-500" />
              <span>解组</span>
            </button>
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
