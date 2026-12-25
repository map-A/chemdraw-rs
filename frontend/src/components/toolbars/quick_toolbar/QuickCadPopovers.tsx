import React from 'react';
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndVertical,
  AlignHorizontalSpaceAround,
  AlignLeft,
  AlignRight,
  AlignStartVertical,
  AlignVerticalSpaceAround,
  ArrowDownToLine,
  ArrowUpToLine,
  Check,
  Crosshair,
  Maximize,
  RotateCcw,
  RotateCw,
  Scaling,
  Sliders,
} from 'lucide-react';
import { useTranslation } from '@/i18n';

export type ActiveHudPopover =
  | 'angle'
  | 'length'
  | 'snap'
  | 'rotate'
  | 'align'
  | 'color'
  | 'font_size'
  | 'zoom'
  | null;

const ANGLE_PRESETS = [15, 30, 45, 60, 90];
const LENGTH_PRESETS = [0.75, 1.0, 1.25, 1.5, 2.0];
const ROTATE_DEG_PRESETS = [
  { label: '-90°', rad: -Math.PI / 2 },
  { label: '-30°', rad: -Math.PI / 6 },
  { label: '+15°', rad: Math.PI / 12 },
  { label: '+30°', rad: Math.PI / 6 },
  { label: '+45°', rad: Math.PI / 4 },
  { label: '+90°', rad: Math.PI / 2 },
  { label: '180°', rad: Math.PI },
];
const QUICK_SWATCHES = [
  '#0f172a',
  '#dc2626',
  '#2563eb',
  '#16a34a',
  '#d97706',
  '#9333ea',
  '#0891b2',
  '#64748b',
];
const FONT_SIZE_PRESETS = [8, 9, 10, 11, 12, 14, 16, 18, 24];
const ZOOM_PRESETS = [25, 50, 75, 100, 125, 150, 200, 300];

function popoverPosClass(openUpward: boolean, alignRight = false): string {
  const vert = openUpward ? 'bottom-full mb-2' : 'top-full mt-2';
  const horiz = alignRight ? 'right-0' : 'left-1/2 -translate-x-1/2';
  return `absolute ${vert} ${horiz} z-50 bg-white/97 backdrop-blur-md border border-slate-200/95 rounded-xl shadow-xl p-1.5 text-xs text-slate-700 animate-in fade-in zoom-in-95 duration-100`;
}

export const AnglePresetPopover: React.FC<{
  openUpward: boolean;
  currentAngle: number;
  onSelectAngle: (deg: number) => void;
  onToggleOff: () => void;
  onOpenAdvanced: () => void;
}> = ({ openUpward, currentAngle, onSelectAngle, onToggleOff, onOpenAdvanced }) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-36`}>
      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {t('hud.angle_snap_title', 'Angle Snap')}
      </div>
      <div className="grid grid-cols-3 gap-1 p-0.5">
        {ANGLE_PRESETS.map((deg) => {
          const isActive = currentAngle > 0 && Math.round(currentAngle) === deg;
          return (
            <button
              key={deg}
              type="button"
              onClick={() => onSelectAngle(deg)}
              className={`px-2 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-sky-600 text-white font-semibold shadow-2xs'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              {deg}°
            </button>
          );
        })}
        <button
          type="button"
          onClick={onToggleOff}
          className={`px-2 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
            currentAngle <= 0
              ? 'bg-slate-200 text-slate-800 font-semibold'
              : 'hover:bg-slate-100 text-slate-500'
          }`}
        >
          {t('hud.off', 'Off')}
        </button>
      </div>
      <div className="my-1 border-t border-slate-100" />
      <button
        type="button"
        onClick={onOpenAdvanced}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <Sliders className="w-3 h-3 text-slate-400" />
        <span>{t('hud.custom_constraints', 'Custom Constraints...')}</span>
      </button>
    </div>
  );
};

export const LengthPresetPopover: React.FC<{
  openUpward: boolean;
  currentLength: number;
  onSelectLength: (mul: number) => void;
  onToggleOff: () => void;
  onOpenAdvanced: () => void;
}> = ({ openUpward, currentLength, onSelectLength, onToggleOff, onOpenAdvanced }) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-36`}>
      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {t('hud.length_snap_title', 'Bond Length')}
      </div>
      <div className="grid grid-cols-3 gap-1 p-0.5">
        {LENGTH_PRESETS.map((mul) => {
          const isActive = currentLength > 0 && Math.abs(currentLength - mul) < 0.02;
          return (
            <button
              key={mul}
              type="button"
              onClick={() => onSelectLength(mul)}
              className={`px-1.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-sky-600 text-white font-semibold shadow-2xs'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              {mul}×
            </button>
          );
        })}
        <button
          type="button"
          onClick={onToggleOff}
          className={`px-1.5 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
            currentLength <= 0
              ? 'bg-slate-200 text-slate-800 font-semibold'
              : 'hover:bg-slate-100 text-slate-500'
          }`}
        >
          {t('hud.off', 'Off')}
        </button>
      </div>
      <div className="my-1 border-t border-slate-100" />
      <button
        type="button"
        onClick={onOpenAdvanced}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <Sliders className="w-3 h-3 text-slate-400" />
        <span>{t('hud.custom_constraints', 'Custom Constraints...')}</span>
      </button>
    </div>
  );
};

export const RotateScalePopover: React.FC<{
  openUpward: boolean;
  onRotateRad: (rad: number) => void;
  onOpenRotateModal: () => void;
  onOpenScaleModal: () => void;
}> = ({ openUpward, onRotateRad, onOpenRotateModal, onOpenScaleModal }) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-44`}>
      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {t('hud.quick_rotate', 'Quick Rotate')}
      </div>
      <div className="grid grid-cols-4 gap-1 p-0.5">
        {ROTATE_DEG_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => onRotateRad(p.rad)}
            className="px-1.5 py-1 rounded-md font-mono text-[11px] hover:bg-sky-50 hover:text-sky-700 text-slate-700 transition-colors cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="my-1 border-t border-slate-100" />
      <button
        type="button"
        onClick={onOpenRotateModal}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <RotateCw className="w-3 h-3 text-slate-400" />
        <span>{t('hud.rotate_dialog', 'Custom Angle...')}</span>
      </button>
      <button
        type="button"
        onClick={onOpenScaleModal}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <Scaling className="w-3 h-3 text-slate-400" />
        <span>{t('hud.scale_dialog', 'Scale Selection...')}</span>
      </button>
    </div>
  );
};

export const AlignDistributePopover: React.FC<{
  openUpward: boolean;
  onAlign: (mode: 'left' | 'center_x' | 'right' | 'top' | 'center_y' | 'bottom') => void;
  onDistribute: (dir: 'horizontal' | 'vertical') => void;
  onCenterPage: () => void;
  onBringFront: () => void;
  onSendBack: () => void;
}> = ({ openUpward, onAlign, onDistribute, onCenterPage, onBringFront, onSendBack }) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-48`}>
      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {t('hud.align_distribute', 'Align & Distribute')}
      </div>
      <div className="grid grid-cols-3 gap-1 p-0.5">
        <button
          type="button"
          onClick={() => onAlign('left')}
          title={t('hud.align_left', 'Align Left')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignLeft className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onAlign('center_x')}
          title={t('hud.align_center_x', 'Align Horizontal Center')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignCenterHorizontal className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onAlign('right')}
          title={t('hud.align_right', 'Align Right')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onAlign('top')}
          title={t('hud.align_top', 'Align Top')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignStartVertical className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onAlign('center_y')}
          title={t('hud.align_center_y', 'Align Vertical Middle')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignCenterVertical className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onAlign('bottom')}
          title={t('hud.align_bottom', 'Align Bottom')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignEndVertical className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-1 p-0.5 pt-1 border-t border-slate-100 mt-1">
        <button
          type="button"
          onClick={() => onDistribute('horizontal')}
          title={t('hud.distribute_h', 'Distribute Horizontally')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignHorizontalSpaceAround className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDistribute('vertical')}
          title={t('hud.distribute_v', 'Distribute Vertically')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <AlignVerticalSpaceAround className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onCenterPage}
          title={t('hud.center_page', 'Center on Page')}
          className="h-7 rounded-md flex items-center justify-center hover:bg-sky-50 hover:text-sky-700 transition-colors cursor-pointer"
        >
          <Crosshair className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1 p-0.5 pt-1 border-t border-slate-100 mt-1">
        <button
          type="button"
          onClick={onBringFront}
          className="flex items-center justify-center gap-1 py-1 px-1.5 rounded-md text-[11px] hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowUpToLine className="w-3 h-3 text-slate-500" />
          <span>{t('hud.bring_front', 'Front')}</span>
        </button>
        <button
          type="button"
          onClick={onSendBack}
          className="flex items-center justify-center gap-1 py-1 px-1.5 rounded-md text-[11px] hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowDownToLine className="w-3 h-3 text-slate-500" />
          <span>{t('hud.send_back', 'Back')}</span>
        </button>
      </div>
    </div>
  );
};

export const QuickColorPopover: React.FC<{
  openUpward: boolean;
  currentColor: string;
  onSelectColor: (hex: string) => void;
  onOpenPaletteModal: () => void;
}> = ({ openUpward, currentColor, onSelectColor, onOpenPaletteModal }) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-36`}>
      <div className="grid grid-cols-4 gap-1.5 p-1">
        {QUICK_SWATCHES.map((hex) => {
          const active = currentColor.toLowerCase() === hex.toLowerCase();
          return (
            <button
              key={hex}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelectColor(hex)}
              className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                active ? 'ring-2 ring-sky-500 ring-offset-1 border-white' : 'border-slate-300/80'
              }`}
              style={{ backgroundColor: hex }}
              title={hex}
            >
              {active && <Check className="w-3 h-3 text-white" />}
            </button>
          );
        })}
      </div>
      <div className="my-1 border-t border-slate-100" />
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={onOpenPaletteModal}
        className="w-full px-2 py-1 rounded-md text-[11px] text-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        {t('hud.more_colors', 'Color Palette...')}
      </button>
    </div>
  );
};

export const FontSizePopover: React.FC<{
  openUpward: boolean;
  currentSize: number;
  onSelectSize: (pt: number) => void;
}> = ({ openUpward, currentSize, onSelectSize }) => {
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-28`}>
      <div className="grid grid-cols-3 gap-1 p-0.5">
        {FONT_SIZE_PRESETS.map((pt) => {
          const active = Math.round(currentSize) === pt;
          return (
            <button
              key={pt}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelectSize(pt)}
              className={`px-1.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                active
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              {pt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const SnapOptionsPopover: React.FC<{
  openUpward: boolean;
  snapToGrid: boolean;
  snapToGuide: boolean;
  onToggleSnapGrid: () => void;
  onToggleSnapGuide: () => void;
}> = ({
  openUpward,
  snapToGrid,
  snapToGuide,
  onToggleSnapGrid,
  onToggleSnapGuide,
}) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward)} min-w-44`}>
      <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {t('hud.snap_options_title', 'Magnetic Snapping')}
      </div>
      <button
        type="button"
        onClick={onToggleSnapGrid}
        className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-[11px] hover:bg-slate-100 transition-colors cursor-pointer"
      >
        <span className="text-slate-700 font-medium">
          {t('hud.snap_to_grid_short', 'Snap to Grid')}
        </span>
        {snapToGrid && <Check className="w-3.5 h-3.5 text-indigo-600 font-bold" />}
      </button>
      <button
        type="button"
        onClick={onToggleSnapGuide}
        className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-[11px] hover:bg-slate-100 transition-colors cursor-pointer"
      >
        <span className="text-slate-700 font-medium">
          {t('hud.snap_to_guide_short', 'Snap to Guides')}
        </span>
        {snapToGuide && <Check className="w-3.5 h-3.5 text-indigo-600 font-bold" />}
      </button>
    </div>
  );
};

export const ZoomPresetPopover: React.FC<{
  openUpward: boolean;
  currentZoomPercent: number;
  onSelectZoomPercent: (pct: number) => void;
  onFitContent: () => void;
  onOpenCustomZoom: () => void;
}> = ({
  openUpward,
  currentZoomPercent,
  onSelectZoomPercent,
  onFitContent,
  onOpenCustomZoom,
}) => {
  const { t } = useTranslation();
  return (
    <div className={`${popoverPosClass(openUpward, true)} min-w-40`}>
      <div className="grid grid-cols-2 gap-1 p-0.5">
        {ZOOM_PRESETS.map((pct) => {
          const active = Math.abs(currentZoomPercent - pct) <= 2;
          return (
            <button
              key={pct}
              type="button"
              onClick={() => onSelectZoomPercent(pct)}
              className={`px-2 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                active
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              {pct}%
            </button>
          );
        })}
      </div>
      <div className="my-1 border-t border-slate-100" />
      <button
        type="button"
        onClick={() => onSelectZoomPercent(100)}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3 h-3 text-slate-400" />
        <span>{t('hud.actual_size_100', 'Actual Size 1:1 (⌘0)')}</span>
      </button>
      <button
        type="button"
        onClick={onFitContent}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <Maximize className="w-3 h-3 text-slate-400" />
        <span>{t('hud.fit_content', 'Fit to Window (⌘9)')}</span>
      </button>
      <button
        type="button"
        onClick={onOpenCustomZoom}
        className="w-full flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <Sliders className="w-3 h-3 text-slate-400" />
        <span>{t('hud.custom_zoom_btn', 'Custom Zoom...')}</span>
      </button>
    </div>
  );
};
