import React, { useState } from 'react';
import { useTranslation } from '@/i18n';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { notificationService } from '@/services/notificationService';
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
  const { t } = useTranslation();
  const store = useDocumentStore();
  const selectedAtomsCount = store.selectedAtomIds.size;
  const selectedBondsCount = store.selectedBondIds.size;
  const selectedGraphicsCount =
    store.selectedShapeIds.size +
    store.selectedArrowIds.size +
    store.selectedBracketIds.size +
    store.selectedTextIds.size;
  const hasSelection = selectedAtomsCount > 0 || selectedBondsCount > 0 || selectedGraphicsCount > 0;
  const [tolerance, setTolerance] = useState<number>(25);

  const handleJoin = () => {
    store.joinSelected(tolerance);
  };

  const handleCustomRotate = () => {
    const deg = prompt(t('object.rotate_prompt', 'Rotate CW angle (-360 ~ 360):'), '45');
    if (deg) {
      const val = parseFloat(deg);
      if (!isNaN(val)) {
        store.rotateSelected((val * Math.PI) / 180);
      }
    }
  };

  const handleCustomScale = () => {
    const s = prompt(t('object.scale_prompt', 'Scale ratio (e.g. 1.2 for +20%, 0.8 for -20%):'), '1.2');
    if (s) {
      const val = parseFloat(s);
      if (!isNaN(val) && val > 0) {
        store.scaleSelected(val);
      }
    }
  };

  const handleGroup = () => {
    store.groupSelected();
    notificationService.info(
      t('msg.grouped_selection', 'Grouped selection ({count} items, ⌘G)', {
        count: selectedAtomsCount + selectedGraphicsCount,
      }),
      { source: 'Object' }
    );
  };

  const handleUngroup = () => {
    store.ungroupSelected();
    notificationService.info(
      t('msg.ungrouped', 'Ungrouped (⇧⌘G)'),
      { source: 'Object' }
    );
  };

  return (
    <DockableToolbarFrame toolbarId="object" title={t('object.title', 'Object Layout')} defaultWidth={220} minWidth={36}>
      <div className="flex flex-col gap-2.5 w-full text-xs select-none">
        {/* Selection Status Banner */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-200">
          <span>{t('object.selection', 'Selection:')}</span>
          <span className="font-mono font-medium text-slate-700">
            {hasSelection
              ? t('object.selection_counts', `${selectedAtomsCount} atoms / ${selectedBondsCount} bonds`, {
                  atoms: selectedAtomsCount,
                  bonds: selectedBondsCount,
                })
              : t('object.no_selection', 'None (Full Canvas)')}
          </span>
        </div>

        {/* 1. CORE CHEMICAL JOIN (⌘J) */}
        <div className="border border-indigo-100 bg-indigo-50/50 rounded-md p-1.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-indigo-900 tracking-wide flex items-center gap-1">
              <Merge className="w-3 h-3 text-indigo-600" /> {t('object.join', 'Join')}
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
            title={t('object.join_btn', 'Join Overlapping Atoms')}
          >
            <Merge className="w-3.5 h-3.5" />
            <span>{t('object.join_btn', 'Join Overlapping Atoms')}</span>
            {selectedAtomsCount >= 2 && (
              <span className="text-[10px] bg-indigo-500 text-indigo-100 px-1 rounded-full font-mono ml-0.5">
                {selectedAtomsCount}
              </span>
            )}
          </button>

          <div className="flex items-center justify-between text-[9px] text-slate-500 pt-0.5">
            <span>{t('object.tolerance', `Snap Tolerance: ${tolerance}px`, { n: tolerance })}</span>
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

        {/* 2. GEOMETRIC ALIGNMENT */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t('object.align', 'Geometric Alignment')}</span>
            <span className="text-[9px] text-slate-400">Rust Core</span>
          </div>
          <div className="grid grid-cols-6 gap-0.5">
            <button
              onClick={() => store.alignSelected('left')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_left', 'Align Left')}
            >
              <AlignLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('center_x')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_center_x', 'Center Horizontally')}
            >
              <AlignCenterHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('right')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_right', 'Align Right')}
            >
              <AlignRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('top')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_top', 'Align Top')}
            >
              <AlignStartVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('center_y')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_center_y', 'Center Vertically')}
            >
              <AlignCenterVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.alignSelected('bottom')}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.align_bottom', 'Align Bottom')}
            >
              <AlignEndVertical className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3. EQUIDISTANT DISTRIBUTION */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500">{t('object.distribute', 'Distribute')}</div>
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => store.distributeSelected('horizontal')}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 transition-all hover:scale-102 active:scale-98"
              title={t('object.distribute_h', 'Distribute Horizontally')}
            >
              <AlignHorizontalDistributeCenter className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[10px]">{t('object.distribute_h', 'Distribute Horizontally')}</span>
            </button>
            <button
              onClick={() => store.distributeSelected('vertical')}
              className="py-1 px-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-1 transition-all hover:scale-102 active:scale-98"
              title={t('object.distribute_v', 'Distribute Vertically')}
            >
              <AlignVerticalDistributeCenter className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-[10px]">{t('object.distribute_v', 'Distribute Vertically')}</span>
            </button>
          </div>
        </div>

        {/* 4. TRANSFORM & ROTATE */}
        <div className="flex flex-col gap-1">
          <div className="text-[10px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t('object.transform', 'Transform & Rotate')}</span>
          </div>
          <div className="grid grid-cols-4 gap-0.5">
            <button
              onClick={() => store.flipSelected(true)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.flip_h', 'Flip Horizontally')}
            >
              <FlipHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.flipSelected(false)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.flip_v', 'Flip Vertically')}
            >
              <FlipVertical className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.rotateSelected(Math.PI / 2)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.rotate_cw', 'Rotate 90° CW')}
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => store.rotateSelected(-Math.PI / 2)}
              className="p-1.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              title={t('object.rotate_ccw', 'Rotate 90° CCW')}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1 pt-0.5">
            <button
              onClick={handleCustomRotate}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title={t('object.rotate_deg', 'Rotate Angle...')}
            >
              <Sliders className="w-2.5 h-2.5 text-slate-500" />
              <span>{t('object.rotate_deg', 'Angle...')}</span>
            </button>
            <button
              onClick={handleCustomScale}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title={t('object.scale_ratio', 'Scale Ratio...')}
            >
              <Sliders className="w-2.5 h-2.5 text-slate-500" />
              <span>{t('object.scale_ratio', 'Scale...')}</span>
            </button>
            <button
              onClick={() => store.scaleSelected(1.1)}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title={t('object.scale_up', 'Scale Up (+10%)')}
            >
              <ZoomIn className="w-2.5 h-2.5 text-slate-500" />
              <span>+10%</span>
            </button>
            <button
              onClick={() => store.scaleSelected(0.9)}
              className="py-1 px-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[9px] transition-all hover:scale-102"
              title={t('object.scale_down', 'Scale Down (-10%)')}
            >
              <ZoomOut className="w-2.5 h-2.5 text-slate-500" />
              <span>-10%</span>
            </button>
          </div>
        </div>

        {/* 5. PAGE & GROUPING */}
        <div className="flex flex-col gap-1 border-t border-slate-100 pt-1.5">
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => store.centerSelectedOnPage()}
              className="py-1 px-1 rounded bg-white hover:bg-sky-50 hover:border-sky-200 hover:text-sky-700 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title={t('object.center_page', 'Center on Page')}
            >
              <Maximize2 className="w-3 h-3" />
              <span>{t('object.center_page', 'Center on Page')}</span>
            </button>
            <button
              onClick={handleGroup}
              className="py-1 px-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title={t('object.group', 'Group')}
            >
              <Group className="w-3 h-3 text-slate-500" />
              <span>{t('object.group', 'Group')}</span>
            </button>
            <button
              onClick={handleUngroup}
              className="py-1 px-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center gap-0.5 text-[10px] transition-colors"
              title={t('object.ungroup', 'Ungroup')}
            >
              <Ungroup className="w-3 h-3 text-slate-500" />
              <span>{t('object.ungroup', 'Ungroup')}</span>
            </button>
          </div>
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
