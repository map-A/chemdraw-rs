import React, { useEffect, useRef, useState } from 'react';
import {
  AlignCenterHorizontal,
  Bold,
  ChevronDown,
  Compass,
  Crosshair,
  FlipHorizontal2,
  FlipVertical2,
  Grid3x3,
  GripVertical,
  Group,
  Italic,
  Link2,
  Magnet,
  Maximize2,
  Minus,
  Plus,
  Redo2,
  RotateCw,
  Ruler,
  Sparkles,
  Subscript,
  Superscript,
  Undo2,
  Ungroup,
} from 'lucide-react';
import { useDocumentStore, useToolboxStore, type QuickHudAnchor } from '@/store';
import { useTranslation } from '@/i18n';
import { formatLocalizedCommandActionLabel } from '@/menus/editFocusRouter';
import { focusInspectorSection } from '@/components/inspector';
import {
  AlignDistributePopover,
  AnglePresetPopover,
  FontSizePopover,
  LengthPresetPopover,
  QuickColorPopover,
  RotateScalePopover,
  SnapOptionsPopover,
  ZoomPresetPopover,
  type ActiveHudPopover,
} from './QuickCadPopovers';

const HudDivider: React.FC = () => (
  <div className="w-px h-4 bg-slate-200/90 mx-0.5 shrink-0" aria-hidden="true" />
);

interface HudIconBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  accent?: 'sky' | 'indigo' | 'emerald';
}

const HudIconBtn: React.FC<HudIconBtnProps> = ({
  active = false,
  accent = 'sky',
  disabled = false,
  className = '',
  children,
  ...props
}) => {
  const activeStyles =
    accent === 'indigo'
      ? 'bg-indigo-50 text-indigo-700 border-indigo-200/90 shadow-2xs'
      : accent === 'emerald'
        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/90 shadow-2xs'
        : 'bg-sky-50 text-sky-700 border-sky-200/90 shadow-2xs';

  return (
    <button
      type="button"
      disabled={disabled}
      className={`h-7 min-w-7 px-1.5 rounded-lg border flex items-center justify-center gap-1 text-[11px] font-medium transition-all shrink-0 ${
        disabled
          ? 'border-transparent text-slate-300 cursor-not-allowed'
          : active
            ? `${activeStyles} cursor-pointer`
            : 'border-transparent text-slate-600 hover:bg-slate-100/90 hover:text-slate-900 active:bg-slate-200/70 cursor-pointer'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const QuickCadHud: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const [openPopover, setOpenPopover] = useState<ActiveHudPopover>(null);
  const [dragPreview, setDragPreview] = useState<{
    x: number;
    y: number;
    snapCandidate: QuickHudAnchor;
  } | null>(null);

  const hudRef = useRef<HTMLDivElement>(null);

  // Dismiss inline popovers on outside click or Escape
  useEffect(() => {
    if (!openPopover) return;
    const onDown = (ev: MouseEvent) => {
      if (hudRef.current && !hudRef.current.contains(ev.target as Node)) {
        setOpenPopover(null);
      }
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openPopover]);

  const quickVisible = toolbox.getToolbar('quick')?.visible ?? toolbox.quickToolbarVisible;
  const activeDoc = store.activeDoc;
  const isCanvasActive = Boolean(activeDoc && store.isActiveCanvasEditable());

  if (!quickVisible || !activeDoc || !isCanvasActive) {
    return null;
  }

  const canUndo = activeDoc.canUndo;
  const canRedo = activeDoc.canRedo;
  const undoActionText = canUndo ? formatLocalizedCommandActionLabel(activeDoc.undoLabel) : null;
  const redoActionText = canRedo ? formatLocalizedCommandActionLabel(activeDoc.redoLabel) : null;

  const undoTitle = undoActionText
    ? `${t('menu.edit.undo_with_action', 'Undo {action}', { action: undoActionText })} (⌘Z)`
    : `${t('menu.edit.undo', 'Undo')} (⌘Z)`;
  const redoTitle = redoActionText
    ? `${t('menu.edit.redo_with_action', 'Redo {action}', { action: redoActionText })} (⇧⌘Z)`
    : `${t('menu.edit.redo', 'Redo')} (⇧⌘Z)`;

  const angleVal = store.fixed_angle;
  const angleOn = angleVal > 0;
  const lengthVal = store.fixed_length;
  const lengthOn = lengthVal > 0;

  const hasAnySelection = store.hasSelection(activeDoc);
  const hasEntities = store.hasCanvasEntities(activeDoc);
  const selectedAtomCount = activeDoc.selectedAtomIds.size;
  const isPureTextSelection =
    activeDoc.selectedTextIds.size > 0 &&
    activeDoc.selectedAtomIds.size === 0 &&
    activeDoc.selectedBondIds.size === 0 &&
    activeDoc.selectedShapeIds.size === 0 &&
    activeDoc.selectedArrowIds.size === 0 &&
    activeDoc.selectedBracketIds.size === 0;

  const currentZoomPercent = Math.round((activeDoc.zoom || 1.0) * 100);
  const font = store.currentFont || {
    family: 'Arial',
    size: 12,
    bold: false,
    italic: false,
    underline: false,
    subscript: false,
    superscript: false,
    formula: false,
  };
  const currentColor = store.currentColor || '#0f172a';

  const anchor = dragPreview ? dragPreview.snapCandidate : toolbox.quickHudAnchor;
  const openUpward =
    anchor === 'bottom-center' ||
    (toolbox.quickHudAnchor === 'free' && toolbox.quickHudFreeOffset.y > 260);

  const togglePopover = (target: ActiveHudPopover) => {
    setOpenPopover((prev) => (prev === target ? null : target));
  };

  // Magnetic Drag inside #layout-slot-central
  const handleGripMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    setOpenPopover(null);

    const hudEl = hudRef.current;
    const hostEl = hudEl?.parentElement;
    if (!hudEl || !hostEl) return;

    const hostRect = hostEl.getBoundingClientRect();
    const hudRect = hudEl.getBoundingClientRect();
    const grabOffsetX = e.clientX - hudRect.left;
    const grabOffsetY = e.clientY - hudRect.top;

    let latestX = hudRect.left - hostRect.left;
    let latestY = hudRect.top - hostRect.top;
    let latestSnap: QuickHudAnchor = toolbox.quickHudAnchor;
    let moved = false;

    const topClearance = toolbox.showRuler ? 52 : 40;

    const onMove = (ev: MouseEvent) => {
      const dx = Math.abs(ev.clientX - e.clientX);
      const dy = Math.abs(ev.clientY - e.clientY);
      if (!moved && dx < 3 && dy < 3) return;
      moved = true;

      const maxLeft = Math.max(8, hostRect.width - hudRect.width - 8);
      const maxTop = Math.max(topClearance, hostRect.height - hudRect.height - 10);

      const nextX = Math.min(Math.max(8, ev.clientX - hostRect.left - grabOffsetX), maxLeft);
      const nextY = Math.min(
        Math.max(topClearance, ev.clientY - hostRect.top - grabOffsetY),
        maxTop
      );

      const centerTargetX = (hostRect.width - hudRect.width) * 0.5;
      const rightTargetX = hostRect.width - hudRect.width - 14;
      const bottomTargetY = hostRect.height - hudRect.height - 14;

      let snap: QuickHudAnchor = 'free';
      if (Math.abs(nextX - centerTargetX) < 56 && Math.abs(nextY - topClearance) < 32) {
        snap = 'top-center';
      } else if (Math.abs(nextX - centerTargetX) < 56 && Math.abs(nextY - bottomTargetY) < 36) {
        snap = 'bottom-center';
      } else if (Math.abs(nextX - rightTargetX) < 48 && Math.abs(nextY - topClearance) < 32) {
        snap = 'top-right';
      }

      latestX = nextX;
      latestY = nextY;
      latestSnap = snap;
      setDragPreview({ x: nextX, y: nextY, snapCandidate: snap });
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = '';
      if (moved) {
        toolbox.setQuickHudPlacement(latestSnap, { x: latestX, y: latestY });
      }
      setDragPreview(null);
    };

    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  // Compute container positioning class & dynamic style
  let posClass = '';
  let inlinePosStyle: React.CSSProperties | undefined;

  if (dragPreview) {
    posClass = 'left-0 top-0';
    inlinePosStyle = {
      transform: `translate3d(${Math.round(dragPreview.x)}px, ${Math.round(dragPreview.y)}px, 0)`,
    };
  } else if (toolbox.quickHudAnchor === 'bottom-center') {
    posClass = 'bottom-3.5 left-1/2 -translate-x-1/2';
  } else if (toolbox.quickHudAnchor === 'top-right') {
    posClass = toolbox.showRuler ? 'top-13 right-3.5' : 'top-10 right-3.5';
  } else if (toolbox.quickHudAnchor === 'free') {
    posClass = 'left-0 top-0';
    inlinePosStyle = {
      transform: `translate3d(${Math.round(toolbox.quickHudFreeOffset.x)}px, ${Math.round(
        toolbox.quickHudFreeOffset.y
      )}px, 0)`,
    };
  } else {
    // Default: 'top-center' — 12px below the 28px central TabStrip (shifts cleanly if CAD Ruler is open)
    posClass = toolbox.showRuler
      ? 'top-13 left-1/2 -translate-x-1/2'
      : 'top-10 left-1/2 -translate-x-1/2';
  }

  const handleStepZoom = (factor: number) => {
    const cur = activeDoc.zoom || 1.0;
    const next = Math.max(0.2, Math.min(5.0, Number((cur * factor).toFixed(2))));
    store.setPanZoom(activeDoc.pan || [0, 0], next, activeDoc.id);
  };

  return (
    <div
      ref={hudRef}
      role="toolbar"
      aria-label={t('toolbar.quick_bar', 'Quick CAD Bar')}
      style={inlinePosStyle}
      className={`absolute ${posClass} z-20 max-w-[calc(100%-1.25rem)] pointer-events-auto select-none`}
    >
      {/* Magnetic Snap Zone Hint Pill during Drag */}
      {dragPreview && dragPreview.snapCandidate !== 'free' && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-semibold shadow-sm whitespace-nowrap pointer-events-none">
          {dragPreview.snapCandidate === 'top-center'
            ? t('hud.snap_top_center', 'Snap: Top Center')
            : dragPreview.snapCandidate === 'bottom-center'
              ? t('hud.snap_bottom_center', 'Snap: Bottom Center')
              : t('hud.snap_top_right', 'Snap: Top Right')}
        </div>
      )}

      <div
        className={`flex items-center gap-0.5 px-1.5 py-1 rounded-2xl bg-white/93 backdrop-blur-md border shadow-lg transition-shadow ${
          dragPreview
            ? 'border-sky-400 ring-2 ring-sky-200/70 shadow-xl'
            : 'border-slate-200/95 shadow-slate-900/8'
        }`}
      >
        {/* 0. Minimal Magnetic Drag Handle (Double-click resets to Top-Center) */}
        <div
          onMouseDown={handleGripMouseDown}
          onDoubleClick={() => toolbox.resetQuickHudPlacement()}
          title={t(
            'hud.drag_hint',
            'Drag to reposition or snap • Double-click to reset Top Center'
          )}
          className="h-7 w-4 flex items-center justify-center text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing rounded-md shrink-0"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </div>

        {/* 1. History Cluster (Undo / Redo with Dynamic Action Tooltips) */}
        <div className="flex items-center gap-0.5">
          <HudIconBtn
            onClick={() => void store.undo(activeDoc.id)}
            disabled={!canUndo}
            title={undoTitle}
          >
            <Undo2 className="w-3.5 h-3.5" />
          </HudIconBtn>
          <HudIconBtn
            onClick={() => void store.redo(activeDoc.id)}
            disabled={!canRedo}
            title={redoTitle}
          >
            <Redo2 className="w-3.5 h-3.5" />
          </HudIconBtn>
        </div>

        <HudDivider />

        {/* 2. CAD Drafting Precision Split-Pills (Fixed Angle + Fixed Length) */}
        <div className="flex items-center gap-1">
          {/* Fixed Angle Split Pill */}
          <div className="relative flex items-center">
            <div
              className={`flex items-center h-7 rounded-lg border transition-colors ${
                angleOn
                  ? 'bg-sky-50/90 border-sky-200 text-sky-700'
                  : 'border-transparent text-slate-500 hover:bg-slate-100/90'
              }`}
            >
              <button
                type="button"
                onClick={() => store.toggleFixedAngles()}
                title={t('hud.toggle_fixed_angle', 'Toggle Fixed Angle Snap')}
                className="h-full pl-1.5 pr-1 flex items-center gap-1 text-[11px] font-mono font-medium cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>{angleOn ? `${Math.round(angleVal)}°` : t('hud.off_short', 'Ang')}</span>
              </button>
              <button
                type="button"
                onClick={() => togglePopover('angle')}
                title={t('hud.angle_presets', 'Angle Snap Presets')}
                className="h-full px-1 border-l border-slate-200/70 hover:bg-sky-100/60 rounded-r-lg flex items-center cursor-pointer"
              >
                <ChevronDown className="w-2.5 h-2.5" />
              </button>
            </div>
            {openPopover === 'angle' && (
              <AnglePresetPopover
                openUpward={openUpward}
                currentAngle={angleVal}
                onSelectAngle={(deg) => {
                  store.setFixedAngle(deg);
                  setOpenPopover(null);
                }}
                onToggleOff={() => {
                  store.setFixedAngle(-1);
                  setOpenPopover(null);
                }}
                onOpenAdvanced={() => {
                  setOpenPopover(null);
                  window.dispatchEvent(new CustomEvent('chemdraw-open-fixed-parameters-dialog'));
                }}
              />
            )}
          </div>

          {/* Fixed Bond Length Split Pill */}
          <div className="relative flex items-center">
            <div
              className={`flex items-center h-7 rounded-lg border transition-colors ${
                lengthOn
                  ? 'bg-sky-50/90 border-sky-200 text-sky-700'
                  : 'border-transparent text-slate-500 hover:bg-slate-100/90'
              }`}
            >
              <button
                type="button"
                onClick={() => store.toggleFixedLengths()}
                title={t('hud.toggle_fixed_length', 'Toggle Fixed Bond Length')}
                className="h-full pl-1.5 pr-1 flex items-center gap-1 text-[11px] font-mono font-medium cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5 shrink-0" />
                <span>{lengthOn ? `${lengthVal}×` : t('hud.len_short', 'Len')}</span>
              </button>
              <button
                type="button"
                onClick={() => togglePopover('length')}
                title={t('hud.length_presets', 'Bond Length Presets')}
                className="h-full px-1 border-l border-slate-200/70 hover:bg-sky-100/60 rounded-r-lg flex items-center cursor-pointer"
              >
                <ChevronDown className="w-2.5 h-2.5" />
              </button>
            </div>
            {openPopover === 'length' && (
              <LengthPresetPopover
                openUpward={openUpward}
                currentLength={lengthVal}
                onSelectLength={(mul) => {
                  store.setFixedLength(mul);
                  setOpenPopover(null);
                }}
                onToggleOff={() => {
                  store.setFixedLength(-1);
                  setOpenPopover(null);
                }}
                onOpenAdvanced={() => {
                  setOpenPopover(null);
                  window.dispatchEvent(new CustomEvent('chemdraw-open-fixed-parameters-dialog'));
                }}
              />
            )}
          </div>
        </div>

        <HudDivider />

        {/* 3. CAD Guides & Magnetic Snapping Pod */}
        <div className="flex items-center gap-0.5">
          <HudIconBtn
            active={toolbox.showGrid}
            onClick={() => toolbox.toggleGrid()}
            title={t('hud.toggle_grid', "Toggle CAD Grid (⌘')")}
          >
            <Grid3x3 className="w-3.5 h-3.5" />
          </HudIconBtn>

          <div className="relative flex items-center">
            <div
              className={`flex items-center h-7 rounded-lg border transition-colors ${
                toolbox.snapToGrid || toolbox.snapToGuide
                  ? 'bg-indigo-50/90 border-indigo-200 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:bg-slate-100/90'
              }`}
            >
              <button
                type="button"
                onClick={() => toolbox.toggleSnapToGrid()}
                title={t('hud.snap_to_grid', 'Snap to Grid (Hold ⌥ to bypass)')}
                className="h-full pl-1.5 pr-1 flex items-center cursor-pointer"
              >
                <Magnet className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => togglePopover('snap')}
                title={t('hud.snap_options_title', 'Magnetic Snapping')}
                className="h-full px-0.5 border-l border-slate-200/70 hover:bg-indigo-100/60 rounded-r-lg flex items-center cursor-pointer"
              >
                <ChevronDown className="w-2.5 h-2.5" />
              </button>
            </div>
            {openPopover === 'snap' && (
              <SnapOptionsPopover
                openUpward={openUpward}
                snapToGrid={toolbox.snapToGrid}
                snapToGuide={toolbox.snapToGuide}
                onToggleSnapGrid={() => toolbox.toggleSnapToGrid()}
                onToggleSnapGuide={() => toolbox.toggleSnapToGuide()}
              />
            )}
          </div>

          <HudIconBtn
            active={toolbox.showRuler}
            onClick={() => toolbox.toggleRuler()}
            title={t('hud.toggle_rulers', 'Toggle Rulers (⌥⌘R)')}
          >
            <span className="font-mono text-[10px] font-bold leading-none">pt</span>
          </HudIconBtn>
          <HudIconBtn
            active={toolbox.showCrosshair}
            onClick={() => toolbox.toggleCrosshair()}
            title={t('hud.toggle_crosshair', 'Toggle Crosshair (⌥⌘X)')}
          >
            <Crosshair className="w-3.5 h-3.5" />
          </HudIconBtn>
        </div>

        <HudDivider />

        {/* 4. Contextual Multi-Modal Selection Cockpit */}
        {isPureTextSelection ? (
          /* 4A. Pure Text Box Selection -> Inline Typography & Chemical Sub/Superscript Strip */
          <div className="flex items-center gap-0.5 animate-in fade-in duration-100">
            <div className="relative">
              <HudIconBtn
                data-typography-control="true"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => togglePopover('font_size')}
                title={t('plugin.style.font_size', 'Font Size')}
                className="font-mono"
              >
                <span>{Math.round(font.size || 12)}</span>
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </HudIconBtn>
              {openPopover === 'font_size' && (
                <FontSizePopover
                  openUpward={openUpward}
                  currentSize={font.size || 12}
                  onSelectSize={(pt) => {
                    store.setCurrentFont({ size: pt });
                    setOpenPopover(null);
                  }}
                />
              )}
            </div>

            <HudIconBtn
              data-typography-control="true"
              onMouseDown={(e) => e.preventDefault()}
              active={Boolean(font.bold)}
              onClick={() => store.setCurrentFont({ bold: !font.bold })}
              title={t('plugin.style.bold', 'Bold (⌘B)')}
            >
              <Bold className="w-3.5 h-3.5" />
            </HudIconBtn>

            <HudIconBtn
              data-typography-control="true"
              onMouseDown={(e) => e.preventDefault()}
              active={Boolean(font.italic)}
              onClick={() => store.setCurrentFont({ italic: !font.italic })}
              title={t('plugin.style.italic', 'Italic (⌘I)')}
            >
              <Italic className="w-3.5 h-3.5" />
            </HudIconBtn>

            <HudIconBtn
              data-typography-control="true"
              onMouseDown={(e) => e.preventDefault()}
              active={Boolean(font.subscript)}
              onClick={() =>
                store.setCurrentFont({
                  subscript: !font.subscript,
                  superscript: false,
                })
              }
              title={t('hud.subscript', 'Subscript (X₂)')}
            >
              <Subscript className="w-3.5 h-3.5" />
            </HudIconBtn>

            <HudIconBtn
              data-typography-control="true"
              onMouseDown={(e) => e.preventDefault()}
              active={Boolean(font.superscript)}
              onClick={() =>
                store.setCurrentFont({
                  superscript: !font.superscript,
                  subscript: false,
                })
              }
              title={t('hud.superscript', 'Superscript (X²)')}
            >
              <Superscript className="w-3.5 h-3.5" />
            </HudIconBtn>

            <HudIconBtn
              data-typography-control="true"
              onMouseDown={(e) => e.preventDefault()}
              active={Boolean(font.formula)}
              accent="emerald"
              onClick={() => store.setCurrentFont({ formula: !font.formula })}
              title={t('hud.formula_format', 'Chemical Formula Auto-Subscript (CH₄)')}
            >
              <span className="font-mono text-[10px] font-bold">CH₄</span>
            </HudIconBtn>

            <div className="relative">
              <HudIconBtn
                data-typography-control="true"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => togglePopover('color')}
                title={t('hud.text_color', 'Text Color')}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs"
                  style={{ backgroundColor: currentColor }}
                />
              </HudIconBtn>
              {openPopover === 'color' && (
                <QuickColorPopover
                  openUpward={openUpward}
                  currentColor={currentColor}
                  onSelectColor={(hex) => {
                    store.setCurrentColor(hex);
                    setOpenPopover(null);
                  }}
                  onOpenPaletteModal={() => {
                    setOpenPopover(null);
                    focusInspectorSection('color');
                  }}
                />
              )}
            </div>
          </div>
        ) : hasAnySelection ? (
          /* 4B. Molecule / Graphic Selection -> Spatial CAD Transform, Align, Group, Join & Color */
          <div className="flex items-center gap-0.5 animate-in fade-in duration-100">
            <HudIconBtn
              onClick={() => void store.flipSelected(true)}
              title={t('hud.flip_h', 'Flip Horizontal')}
            >
              <FlipHorizontal2 className="w-3.5 h-3.5" />
            </HudIconBtn>
            <HudIconBtn
              onClick={() => void store.flipSelected(false)}
              title={t('hud.flip_v', 'Flip Vertical')}
            >
              <FlipVertical2 className="w-3.5 h-3.5" />
            </HudIconBtn>

            {/* Rotate 90° Split Button + Presets/Scale Popover */}
            <div className="relative flex items-center">
              <div className="flex items-center h-7 rounded-lg hover:bg-slate-100/90 text-slate-600">
                <button
                  type="button"
                  onClick={() => void store.rotateSelected(Math.PI / 2)}
                  title={t('hud.rotate_90', 'Rotate 90°')}
                  className="h-full pl-1.5 pr-1 flex items-center cursor-pointer hover:text-slate-900"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => togglePopover('rotate')}
                  title={t('hud.rotate_scale_options', 'Rotate & Scale Presets')}
                  className="h-full px-1 border-l border-slate-200/70 rounded-r-lg flex items-center cursor-pointer hover:bg-slate-200/60"
                >
                  <ChevronDown className="w-2.5 h-2.5" />
                </button>
              </div>
              {openPopover === 'rotate' && (
                <RotateScalePopover
                  openUpward={openUpward}
                  onRotateRad={(rad) => {
                    void store.rotateSelected(rad);
                    setOpenPopover(null);
                  }}
                  onOpenRotateModal={() => {
                    setOpenPopover(null);
                    window.dispatchEvent(new CustomEvent('chemdraw-open-rotate-dialog'));
                  }}
                  onOpenScaleModal={() => {
                    setOpenPopover(null);
                    window.dispatchEvent(new CustomEvent('chemdraw-open-scale-dialog'));
                  }}
                />
              )}
            </div>

            {/* Align, Distribute & Z-Order Popover */}
            <div className="relative">
              <HudIconBtn
                active={openPopover === 'align'}
                onClick={() => togglePopover('align')}
                title={t('hud.align_distribute', 'Align, Distribute & Layer Order')}
              >
                <AlignCenterHorizontal className="w-3.5 h-3.5" />
                <ChevronDown className="w-2.5 h-2.5 text-slate-400" />
              </HudIconBtn>
              {openPopover === 'align' && (
                <AlignDistributePopover
                  openUpward={openUpward}
                  onAlign={(mode) => {
                    void store.alignSelected(mode);
                    setOpenPopover(null);
                  }}
                  onDistribute={(dir) => {
                    void store.distributeSelected(dir);
                    setOpenPopover(null);
                  }}
                  onCenterPage={() => {
                    void store.centerSelectedOnPage();
                    setOpenPopover(null);
                  }}
                  onBringFront={() => {
                    store.bringToFront(activeDoc.id);
                    setOpenPopover(null);
                  }}
                  onSendBack={() => {
                    store.sendToBack(activeDoc.id);
                    setOpenPopover(null);
                  }}
                />
              )}
            </div>

            {/* Group / Ungroup */}
            <HudIconBtn
              onClick={() => store.groupSelected(activeDoc.id)}
              title={t('hud.group', 'Group Selection (⌘G)')}
            >
              <Group className="w-3.5 h-3.5" />
            </HudIconBtn>
            <HudIconBtn
              onClick={() => store.ungroupSelected(activeDoc.id)}
              title={t('hud.ungroup', 'Ungroup Selection (⇧⌘G)')}
            >
              <Ungroup className="w-3.5 h-3.5" />
            </HudIconBtn>

            {/* Join Atoms (Illuminates automatically when >= 2 atoms are selected!) */}
            {selectedAtomCount >= 2 && (
              <HudIconBtn
                active
                accent="emerald"
                onClick={() => void store.joinSelected()}
                title={t('hud.join_atoms', 'Join Selected Atoms (⌘J)')}
              >
                <Link2 className="w-3.5 h-3.5" />
              </HudIconBtn>
            )}

            {/* Quick Color Swatch Dot */}
            <div className="relative">
              <HudIconBtn
                onClick={() => togglePopover('color')}
                title={t('hud.selection_color', 'Color Selection')}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs"
                  style={{ backgroundColor: currentColor }}
                />
              </HudIconBtn>
              {openPopover === 'color' && (
                <QuickColorPopover
                  openUpward={openUpward}
                  currentColor={currentColor}
                  onSelectColor={(hex) => {
                    store.setCurrentColor(hex);
                    setOpenPopover(null);
                  }}
                  onOpenPaletteModal={() => {
                    setOpenPopover(null);
                    focusInspectorSection('color');
                  }}
                />
              )}
            </div>

            {/* Selection 2D Clean Up */}
            <HudIconBtn
              active
              accent="emerald"
              onClick={() => void store.cleanUpStructure(activeDoc.id)}
              title={t('hud.cleanup_selection', 'Clean Up Selected Structure (⌘K)')}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </HudIconBtn>
          </div>
        ) : (
          /* 4C. Idle Drafting Mode -> Global 2D Clean Up */
          <HudIconBtn
            disabled={!hasEntities}
            onClick={() => void store.cleanUpStructure(activeDoc.id)}
            title={t('hud.cleanup_2d', 'Clean Up 2D Structure (⌘K)')}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          </HudIconBtn>
        )}

        <HudDivider />

        {/* 5. Viewport Navigation & Zoom Pod */}
        <div className="flex items-center gap-0.5">
          <HudIconBtn
            onClick={() => handleStepZoom(0.85)}
            title={t('plugin.general.zoom_out', 'Zoom Out (⌘-)')}
          >
            <Minus className="w-3.5 h-3.5" />
          </HudIconBtn>

          <div className="relative">
            <button
              type="button"
              onClick={() => togglePopover('zoom')}
              onDoubleClick={() => store.setPanZoom(activeDoc.pan || [0, 0], 1.0, activeDoc.id)}
              title={t('hud.zoom_preset_hint', 'Zoom Presets • Double-click for 100%')}
              className="h-7 px-1.5 rounded-lg hover:bg-slate-100/90 text-[11px] font-mono font-semibold text-slate-700 flex items-center gap-0.5 cursor-pointer"
            >
              <span>{currentZoomPercent}%</span>
            </button>
            {openPopover === 'zoom' && (
              <ZoomPresetPopover
                openUpward={openUpward}
                currentZoomPercent={currentZoomPercent}
                onSelectZoomPercent={(pct) => {
                  store.setPanZoom(activeDoc.pan || [0, 0], pct / 100, activeDoc.id);
                  setOpenPopover(null);
                }}
                onFitContent={() => {
                  void store.fitToScreen(activeDoc.id);
                  setOpenPopover(null);
                }}
                onOpenCustomZoom={() => {
                  setOpenPopover(null);
                  window.dispatchEvent(new CustomEvent('chemdraw-open-custom-zoom'));
                }}
              />
            )}
          </div>

          <HudIconBtn
            onClick={() => handleStepZoom(1.18)}
            title={t('plugin.general.zoom_in', 'Zoom In (⌘+)')}
          >
            <Plus className="w-3.5 h-3.5" />
          </HudIconBtn>

          <HudIconBtn
            disabled={!hasEntities}
            onClick={() => void store.fitToScreen(activeDoc.id)}
            title={t('hud.fit_content', 'Fit Document to Window (⌘9)')}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </HudIconBtn>
        </div>
      </div>
    </div>
  );
};

export const GeneralToolbar = QuickCadHud;
export const GeneralToolbarContent = QuickCadHud;
