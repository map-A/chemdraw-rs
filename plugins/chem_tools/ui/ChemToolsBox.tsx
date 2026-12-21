import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GripHorizontal, GripVertical } from 'lucide-react';
import { useDocumentStore, useToolboxStore, type MainToolsDockAnchor } from '@/store';
import type { ChemTool, ElementSymbol } from '@/types/chem';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { useTranslation } from '@/i18n';
import { TemplateThreeLevelMenu } from './TemplateThreeLevelMenu';
import {
  MODERN_CHEM_TOOL_SLOTS,
  getRememberedSlotVariant,
  isMasterSlotActive,
  setRememberedSlotVariant,
  subscribeSlotVariantMemory,
  type MasterToolSlotDef,
  type SemanticToolSectionId,
  type SubToolVariantDef,
} from './chemToolsCatalog';
import { PinnedSubToolPodsOverlay, SubToolFlyoutCard } from './SubToolFlyoutAndPods';

const SECTION_ORDER: SemanticToolSectionId[] = [
  'select_edit',
  'bonds_chains',
  'rings_templates',
  'reactions_graphics',
  'orbitals_lab',
];

export const ChemToolsBox: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const [, setVariantMemoryTick] = useState(0);
  const [openFlyoutSlotId, setOpenFlyoutSlotId] = useState<string | null>(null);
  const [flyoutCoords, setFlyoutCoords] = useState<{ top: number; left: number } | null>(null);
  const [isDragSlideMode, setIsDragSlideMode] = useState(false);
  const [dragPreview, setDragPreview] = useState<{
    x: number;
    y: number;
    snapCandidate: MainToolsDockAnchor;
  } | null>(null);

  const dockRef = useRef<HTMLDivElement>(null);
  const flyoutRef = useRef<HTMLDivElement>(null);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressOpenedRef = useRef(false);

  useEffect(() => {
    return subscribeSlotVariantMemory(() => {
      setVariantMemoryTick((n) => n + 1);
    });
  }, []);

  // Dismiss flyout on outside click, Escape, or mouseup after press-drag-release
  useEffect(() => {
    if (!openFlyoutSlotId) return;
    const onDown = (e: MouseEvent) => {
      if (flyoutRef.current && flyoutRef.current.contains(e.target as Node)) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-chem-slot-btn="true"]')) return;
      setOpenFlyoutSlotId(null);
      setIsDragSlideMode(false);
    };
    const onUp = () => {
      if (isDragSlideMode) {
        setTimeout(() => setIsDragSlideMode(false), 30);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenFlyoutSlotId(null);
        setIsDragSlideMode(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('keydown', onKey);
    };
  }, [isDragSlideMode, openFlyoutSlotId]);

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    };
  }, []);

  const mainVisible = toolbox.getToolbar('main')?.visible ?? toolbox.chemToolsVisible;
  const activeDoc = store.activeDoc;
  const isCanvasActive = Boolean(activeDoc && store.isActiveCanvasEditable());

  if (!mainVisible || !activeDoc || !isCanvasActive) {
    return <PinnedSubToolPodsOverlay />;
  }

  const effectiveAnchor = dragPreview ? dragPreview.snapCandidate : toolbox.mainToolsAnchor;
  const isHorizontalBottom = effectiveAnchor === 'bottom-center' && !dragPreview;

  const openFlyoutForButton = (slot: MasterToolSlotDef, btnEl: HTMLElement, slideMode = false) => {
    const rect = btnEl.getBoundingClientRect();
    const estWidth = slot.isTemplateLibrary ? 660 : 236;
    const estHeight = slot.isTemplateLibrary ? 410 : Math.min(340, 64 + (slot.variants?.length ?? 4) * 30);

    let left: number;
    let top: number;

    if (isHorizontalBottom) {
      left = Math.max(8, Math.min(rect.left, window.innerWidth - estWidth - 12));
      top = Math.max(8, rect.top - estHeight - 10);
    } else if (toolbox.mainToolsAnchor === 'right-center') {
      left = Math.max(8, rect.left - estWidth - 8);
      top = Math.max(8, Math.min(rect.top, window.innerHeight - estHeight - 12));
    } else {
      const fitsRight = rect.right + 8 + estWidth <= window.innerWidth;
      left = fitsRight ? rect.right + 8 : Math.max(8, rect.left - estWidth - 8);
      top = Math.max(8, Math.min(rect.top, window.innerHeight - estHeight - 12));
    }

    setFlyoutCoords({ top, left });
    setOpenFlyoutSlotId(slot.slotId);
    setIsDragSlideMode(slideMode);
  };

  const handleActivateToolOrVariant = async (
    slot: MasterToolSlotDef,
    variant: SubToolVariantDef | null,
    isDoubleClick = false
  ) => {
    const chosenTool: ChemTool = variant ? variant.tool : slot.defaultTool;
    if (variant) {
      setRememberedSlotVariant(slot.slotId, variant);
      store.setActiveToolWithPreset(variant.tool, variant.preset);
    } else {
      store.setActiveTool(slot.defaultTool);
    }

    if (isDoubleClick) {
      const curDoc = store.activeDoc;
      if (!curDoc || curDoc.molecule.atoms.length > 0) return;
      const targetDocId = store.activeDocId;
      if (chosenTool.startsWith('ring_') || chosenTool.startsWith('chain_')) {
        await store.applyStructureTool(
          chosenTool,
          { type: 'BlankSpace', id: [400, 300] },
          0,
          1.0,
          targetDocId
        );
      } else if (chosenTool.startsWith('atom_')) {
        const handled = await store.applyToolActionWithBackend(
          chosenTool,
          [400, 300],
          undefined,
          undefined,
          undefined,
          targetDocId
        );
        if (!handled) {
          const elem = chosenTool.replace('atom_', '').toUpperCase() as ElementSymbol;
          store.addAtom(elem, [400, 300], targetDocId);
        }
      } else if (chosenTool === 'text') {
        const pan = curDoc.pan || [0, 0];
        const zoom = curDoc.zoom || 1.0;
        const centerX = Math.round((450 - pan[0]) / zoom);
        const centerY = Math.round((300 - pan[1]) / zoom);
        window.dispatchEvent(
          new CustomEvent('chemdraw-open-inline-editor', {
            detail: { wx: centerX, wy: centerY, initialText: '' },
          })
        );
      }
    }
  };

  // Magnetic Drag inside #layout-slot-central
  const handleGripMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    setOpenFlyoutSlotId(null);

    const dockEl = dockRef.current;
    const hostEl = dockEl?.parentElement;
    if (!dockEl || !hostEl) return;

    const hostRect = hostEl.getBoundingClientRect();
    const dockRect = dockEl.getBoundingClientRect();
    const grabOffsetX = e.clientX - dockRect.left;
    const grabOffsetY = e.clientY - dockRect.top;

    let latestX = dockRect.left - hostRect.left;
    let latestY = dockRect.top - hostRect.top;
    let latestSnap: MainToolsDockAnchor = toolbox.mainToolsAnchor;
    let moved = false;

    const leftClearance = toolbox.showRuler ? 28 : 12;
    const topClearance = toolbox.showRuler ? 50 : 38;

    const onMove = (ev: MouseEvent) => {
      if (!moved && Math.abs(ev.clientX - e.clientX) < 3 && Math.abs(ev.clientY - e.clientY) < 3) {
        return;
      }
      moved = true;

      const maxLeft = Math.max(leftClearance, hostRect.width - dockRect.width - 10);
      const maxTop = Math.max(topClearance, hostRect.height - dockRect.height - 10);
      const nextX = Math.min(
        Math.max(leftClearance, ev.clientX - hostRect.left - grabOffsetX),
        maxLeft
      );
      const nextY = Math.min(
        Math.max(topClearance, ev.clientY - hostRect.top - grabOffsetY),
        maxTop
      );

      const centerY = (hostRect.height - dockRect.height) * 0.5;
      const rightEdgeX = hostRect.width - dockRect.width - 12;
      const pointerRelY = ev.clientY - hostRect.top;
      const pointerRelX = ev.clientX - hostRect.left;

      let snap: MainToolsDockAnchor = 'free';
      if (nextX - leftClearance < 34 && Math.abs(nextY - centerY) < 90) {
        snap = 'left-center';
      } else if (Math.abs(nextX - rightEdgeX) < 36 && Math.abs(nextY - centerY) < 90) {
        snap = 'right-center';
      } else if (
        hostRect.height - pointerRelY < 64 &&
        Math.abs(pointerRelX - hostRect.width * 0.5) < 160
      ) {
        snap = 'bottom-center';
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
        toolbox.setMainToolsPlacement(latestSnap, { x: latestX, y: latestY });
      }
      setDragPreview(null);
    };

    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  let posClass = '';
  let inlinePosStyle: React.CSSProperties | undefined;

  if (dragPreview) {
    posClass = 'left-0 top-0';
    inlinePosStyle = {
      transform: `translate3d(${Math.round(dragPreview.x)}px, ${Math.round(dragPreview.y)}px, 0)`,
    };
  } else if (toolbox.mainToolsAnchor === 'right-center') {
    posClass = 'right-3 top-1/2 -translate-y-1/2';
  } else if (toolbox.mainToolsAnchor === 'bottom-center') {
    posClass =
      toolbox.quickHudAnchor === 'bottom-center'
        ? 'bottom-15 left-1/2 -translate-x-1/2'
        : 'bottom-3.5 left-1/2 -translate-x-1/2';
  } else if (toolbox.mainToolsAnchor === 'free') {
    posClass = 'left-0 top-0';
    inlinePosStyle = {
      transform: `translate3d(${Math.round(toolbox.mainToolsFreeOffset.x)}px, ${Math.round(
        toolbox.mainToolsFreeOffset.y
      )}px, 0)`,
    };
  } else {
    // Default: 'left-center' — 12px from left edge (shifts cleanly if CAD Ruler is open)
    posClass = toolbox.showRuler
      ? 'left-7 top-1/2 -translate-y-1/2'
      : 'left-3 top-1/2 -translate-y-1/2';
  }

  const activeFlyoutSlot = openFlyoutSlotId
    ? MODERN_CHEM_TOOL_SLOTS.find((s) => s.slotId === openFlyoutSlotId) ?? null
    : null;

  const renderSlotButton = (slot: MasterToolSlotDef) => {
    const remembered = getRememberedSlotVariant(slot);
    const displayGraphic = remembered ? remembered.graphic : slot.defaultGraphic;
    const hasFlyout = Boolean((slot.variants && slot.variants.length > 0) || slot.isTemplateLibrary);
    const isSlotActive = isMasterSlotActive(slot, store);
    const isFlyoutOpen = openFlyoutSlotId === slot.slotId;

    const slotTitle = remembered
      ? `${t(remembered.labelKey, remembered.labelFallback)}${slot.hotkey ? ` (${slot.hotkey})` : ''}`
      : `${t(slot.titleKey, slot.titleFallback)}${slot.hotkey ? ` (${slot.hotkey})` : ''}`;

    return (
      <button
        key={slot.slotId}
        type="button"
        data-chem-slot-btn="true"
        onMouseDown={(e) => {
          if (e.button !== 0 || !hasFlyout || slot.isTemplateLibrary) return;
          longPressOpenedRef.current = false;
          const btnEl = e.currentTarget;
          if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
          longPressTimerRef.current = setTimeout(() => {
            longPressOpenedRef.current = true;
            openFlyoutForButton(slot, btnEl, true);
          }, 210);
        }}
        onMouseUp={() => {
          if (longPressTimerRef.current) {
            clearTimeout(longPressTimerRef.current);
            longPressTimerRef.current = null;
          }
        }}
        onMouseLeave={() => {
          if (longPressTimerRef.current) {
            clearTimeout(longPressTimerRef.current);
            longPressTimerRef.current = null;
          }
        }}
        onClick={(e) => {
          if (longPressOpenedRef.current) {
            longPressOpenedRef.current = false;
            return;
          }
          if (slot.isTemplateLibrary) {
            if (isFlyoutOpen) {
              setOpenFlyoutSlotId(null);
            } else {
              openFlyoutForButton(slot, e.currentTarget, false);
              store.setActiveTool('template');
            }
            return;
          }
          // Modern CAD gesture: if this slot is ALREADY active and has sub-tools, clicking toggles its flyout!
          if (isSlotActive && hasFlyout) {
            if (isFlyoutOpen) {
              setOpenFlyoutSlotId(null);
            } else {
              openFlyoutForButton(slot, e.currentTarget, false);
            }
            return;
          }
          setOpenFlyoutSlotId(null);
          void handleActivateToolOrVariant(slot, remembered, false);
        }}
        onDoubleClick={() => {
          setOpenFlyoutSlotId(null);
          void handleActivateToolOrVariant(slot, remembered, true);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          if (!hasFlyout) return;
          if (isFlyoutOpen) {
            setOpenFlyoutSlotId(null);
          } else {
            openFlyoutForButton(slot, e.currentTarget, false);
          }
        }}
        title={
          hasFlyout
            ? `${slotTitle} • ${t('chem_dock.subtool_hint', 'Click again, hold, or right-click for sub-tools')}`
            : slotTitle
        }
        className={`w-8 h-8 relative rounded-lg border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
          isSlotActive
            ? 'bg-sky-50 text-sky-900 border-sky-300/90 shadow-2xs ring-1 ring-sky-200/60'
            : isFlyoutOpen
              ? 'bg-slate-100 text-slate-900 border-slate-300'
              : 'border-transparent text-slate-700 hover:bg-slate-100/90 hover:text-slate-950 active:bg-slate-200/70'
        }`}
      >
        <ChemIcon name={displayGraphic} size={18} />

        {/* Crisp Corner Sub-Tool Indicator (Direct click opens flyout without accidental hover triggers) */}
        {hasFlyout && (
          <span
            onClick={(e) => {
              e.stopPropagation();
              const btnEl = (e.currentTarget as HTMLElement).closest('button');
              if (!btnEl) return;
              if (isFlyoutOpen) {
                setOpenFlyoutSlotId(null);
              } else {
                openFlyoutForButton(slot, btnEl, false);
              }
            }}
            className={`absolute bottom-0.5 right-0.5 w-2 h-2 flex items-end justify-end rounded-br ${
              isSlotActive ? 'text-sky-600' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <svg viewBox="0 0 6 6" className="w-1.5 h-1.5 fill-current">
              <polygon points="6,0 6,6 0,6" />
            </svg>
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      <div
        ref={dockRef}
        role="toolbar"
        aria-label={t('toolbar.main_tools', 'Main Drawing Toolbox')}
        style={inlinePosStyle}
        className={`absolute ${posClass} z-20 max-h-[calc(100%-3.5rem)] max-w-[calc(100%-1.5rem)] pointer-events-auto select-none`}
      >
        {/* Live Magnetic Edge Hint during Drag */}
        {dragPreview && dragPreview.snapCandidate !== 'free' && (
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-semibold shadow-sm whitespace-nowrap pointer-events-none">
            {dragPreview.snapCandidate === 'left-center'
              ? t('chem_dock.snap_left', 'Snap: Left Rail')
              : dragPreview.snapCandidate === 'right-center'
                ? t('chem_dock.snap_right', 'Snap: Right Rail')
                : t('chem_dock.snap_bottom', 'Snap: Bottom Dock')}
          </div>
        )}

        <div
          className={`bg-white/94 backdrop-blur-md border rounded-2xl shadow-lg p-1.5 flex ${
            isHorizontalBottom ? 'flex-row items-center gap-1' : 'flex-col items-center gap-1'
          } ${
            dragPreview
              ? 'border-sky-400 ring-2 ring-sky-200/70 shadow-xl'
              : 'border-slate-200/95 shadow-slate-900/8'
          }`}
        >
          {/* Minimal Magnetic Grip Handle (Double-click resets to Left-Center) */}
          <div
            onMouseDown={handleGripMouseDown}
            onDoubleClick={() => toolbox.resetMainToolsPlacement()}
            title={t(
              'chem_dock.drag_hint',
              'Drag to snap Left / Right / Bottom • Double-click to reset Left Rail'
            )}
            className={`${
              isHorizontalBottom ? 'w-4 h-12' : 'w-full h-3.5'
            } flex items-center justify-center text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing rounded-md shrink-0`}
          >
            {isHorizontalBottom ? (
              <GripVertical className="w-3.5 h-3.5" />
            ) : (
              <GripHorizontal className="w-3.5 h-3.5" />
            )}
          </div>

          {/* 5 Semantic Tool Groups with Hairline Dividers */}
          {SECTION_ORDER.map((secId, secIdx) => {
            const secSlots = MODERN_CHEM_TOOL_SLOTS.filter((s) => s.section === secId);
            return (
              <React.Fragment key={secId}>
                {secIdx > 0 && (
                  <div
                    className={
                      isHorizontalBottom
                        ? 'w-px h-12 bg-slate-200/90 mx-0.5 shrink-0'
                        : 'h-px w-14 bg-slate-200/90 my-0.5 shrink-0'
                    }
                    aria-hidden="true"
                  />
                )}
                <div
                  className={
                    isHorizontalBottom
                      ? 'grid grid-rows-2 grid-flow-col gap-1'
                      : 'grid grid-cols-2 gap-1'
                  }
                >
                  {secSlots.map((slot) => renderSlotButton(slot))}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Pinned Sub-Tool Mini Capsules on Canvas */}
      <PinnedSubToolPodsOverlay />

      {/* Active Sub-Tool Categorized Flyout or Templates Library Portal */}
      {activeFlyoutSlot &&
        flyoutCoords &&
        createPortal(
          <div
            ref={flyoutRef}
            style={{
              position: 'fixed',
              top: `${Math.round(flyoutCoords.top)}px`,
              left: `${Math.round(flyoutCoords.left)}px`,
            }}
            className="z-50 animate-in fade-in zoom-in-95 duration-100"
          >
            {activeFlyoutSlot.isTemplateLibrary ? (
              <div className="bg-white/97 backdrop-blur-md border border-slate-300 rounded-xl shadow-2xl overflow-hidden select-none">
                <TemplateThreeLevelMenu
                  onSelectTemplate={(item) => {
                    store.setActiveTemplate(item.molecule, item.name, item.category, {
                      id: item.id,
                      cdxml: item.cdxml,
                      previewSvg: item.previewSvg,
                      isFigure: item.isFigure,
                    });
                    setOpenFlyoutSlotId(null);
                  }}
                  onDoubleClickTemplate={(item) => {
                    store.stampTemplateItem(item);
                    setOpenFlyoutSlotId(null);
                  }}
                  onClose={() => setOpenFlyoutSlotId(null)}
                />
              </div>
            ) : (
              <SubToolFlyoutCard
                slot={activeFlyoutSlot}
                isPinned={toolbox.isSubToolGroupPinned(activeFlyoutSlot.slotId)}
                isDragSlideMode={isDragSlideMode}
                onSelectVariant={(variant) => {
                  void handleActivateToolOrVariant(activeFlyoutSlot, variant, false);
                  setOpenFlyoutSlotId(null);
                  setIsDragSlideMode(false);
                }}
                onTogglePin={() => {
                  toolbox.togglePinSubToolGroup(activeFlyoutSlot.slotId);
                  setOpenFlyoutSlotId(null);
                }}
                onClose={() => {
                  setOpenFlyoutSlotId(null);
                  setIsDragSlideMode(false);
                }}
              />
            )}
          </div>,
          document.body
        )}
    </>
  );
};
