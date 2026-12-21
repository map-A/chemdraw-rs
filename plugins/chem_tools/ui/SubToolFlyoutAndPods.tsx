import React from 'react';
import { GripVertical, Pin, PinOff, X } from 'lucide-react';
import { ChemIcon } from '@/components/ui/ChemIcon';
import { useDocumentStore, useToolboxStore } from '@/store';
import { useTranslation } from '@/i18n';
import {
  MODERN_CHEM_TOOL_SLOTS,
  isVariantCurrentlyActive,
  setRememberedSlotVariant,
  type MasterToolSlotDef,
  type SubToolVariantDef,
} from './chemToolsCatalog';

interface GroupedSection {
  key: string;
  label: string;
  items: SubToolVariantDef[];
}

function groupSlotVariants(
  variants: SubToolVariantDef[],
  t: (k: string, fb: string) => string
): GroupedSection[] {
  const groups: GroupedSection[] = [];
  for (const v of variants) {
    const key = v.categoryKey || '__default__';
    const label = v.categoryKey ? t(v.categoryKey, v.categoryFallback ?? '') : '';
    let existing = groups.find((g) => g.key === key);
    if (!existing) {
      existing = { key, label, items: [] };
      groups.push(existing);
    }
    existing.items.push(v);
  }
  return groups;
}

export interface SubToolFlyoutCardProps {
  slot: MasterToolSlotDef;
  isPinned: boolean;
  onSelectVariant: (variant: SubToolVariantDef) => void;
  onTogglePin: () => void;
  onClose: () => void;
  isDragSlideMode: boolean;
}

export const SubToolFlyoutCard: React.FC<SubToolFlyoutCardProps> = ({
  slot,
  isPinned,
  onSelectVariant,
  onTogglePin,
  onClose,
  isDragSlideMode,
}) => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const variants = slot.variants ?? [];
  const groups = groupSlotVariants(variants, t);

  return (
    <div className="min-w-52 max-w-64 bg-white/97 backdrop-blur-md border border-slate-200/95 rounded-xl shadow-2xl overflow-hidden select-none flex flex-col">
      {/* Flyout Header with Title, Hotkey Pill, and Pin-to-Canvas Toggle */}
      <div className="h-8 px-2.5 bg-slate-50/90 border-b border-slate-100 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[11px] font-semibold text-slate-800 truncate">
            {t(slot.titleKey, slot.titleFallback)}
          </span>
          {slot.hotkey && (
            <kbd className="px-1 py-0.2 rounded bg-slate-200/80 text-slate-600 font-mono text-[9px] font-semibold shrink-0">
              {slot.hotkey}
            </kbd>
          )}
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin();
            }}
            title={
              isPinned
                ? t('chem_dock.unpin_pod', 'Unpin floating sub-toolbar')
                : t('chem_dock.pin_pod', 'Pin as floating mini capsule on canvas')
            }
            className={`h-6 px-1.5 rounded-md flex items-center gap-1 text-[10px] font-medium transition-colors cursor-pointer ${
              isPinned
                ? 'bg-sky-100 text-sky-700 hover:bg-sky-200/80'
                : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-800'
            }`}
          >
            {isPinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
            <span>{isPinned ? t('chem_dock.pinned', 'Pinned') : t('chem_dock.pin', 'Pin')}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-6 h-6 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            title={t('common.close', 'Close')}
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Categorized Sub-Tool List */}
      <div className="p-1.5 space-y-1.5 max-h-80 overflow-y-auto">
        {groups.map((grp) => (
          <div key={grp.key} className="space-y-0.5">
            {grp.label && (
              <div className="px-1.5 pt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {grp.label}
              </div>
            )}
            <div className="grid grid-cols-1 gap-0.5">
              {grp.items.map((v) => {
                const active = isVariantCurrentlyActive(v, store);
                return (
                  <button
                    key={v.variantKey}
                    type="button"
                    onClick={() => onSelectVariant(v)}
                    onMouseUp={() => {
                      if (isDragSlideMode) {
                        onSelectVariant(v);
                      }
                    }}
                    className={`w-full px-2 py-1 rounded-lg flex items-center justify-between gap-2 text-left text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-50 text-sky-800 font-semibold border border-sky-200/80 shadow-2xs'
                        : 'border border-transparent text-slate-700 hover:bg-slate-100/90 hover:text-slate-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-white/90 border border-slate-200/70 flex items-center justify-center shrink-0">
                        <ChemIcon name={v.graphic} size={16} />
                      </span>
                      <span className="truncate">{t(v.labelKey, v.labelFallback)}</span>
                    </div>
                    {v.hotkeyHint && (
                      <kbd className="px-1 py-0.2 rounded bg-slate-100 text-slate-400 font-mono text-[9px] shrink-0">
                        {v.hotkeyHint}
                      </kbd>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Renders any user-pinned sub-tool groups as sleek borderless mini floating capsules inside `#layout-slot-central`.
 */
export const PinnedSubToolPodsOverlay: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();

  const activeDoc = store.activeDoc;
  const isCanvasActive = Boolean(activeDoc && store.isActiveCanvasEditable());
  if (!isCanvasActive || toolbox.pinnedSubToolPods.length === 0) {
    return null;
  }

  const handlePodGripDown = (
    e: React.MouseEvent<HTMLDivElement>,
    groupId: string,
    startX: number,
    startY: number
  ) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const podEl = e.currentTarget.parentElement;
    const hostEl = podEl?.parentElement;
    if (!podEl || !hostEl) return;

    const hostRect = hostEl.getBoundingClientRect();
    const podRect = podEl.getBoundingClientRect();
    const originClientX = e.clientX;
    const originClientY = e.clientY;

    const onMove = (ev: MouseEvent) => {
      const maxX = Math.max(8, hostRect.width - podRect.width - 8);
      const maxY = Math.max(36, hostRect.height - podRect.height - 8);
      const nx = Math.min(Math.max(8, startX + (ev.clientX - originClientX)), maxX);
      const ny = Math.min(Math.max(36, startY + (ev.clientY - originClientY)), maxY);
      toolbox.movePinnedSubToolPod(groupId, { x: nx, y: ny });
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      document.body.style.userSelect = '';
    };

    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  return (
    <>
      {toolbox.pinnedSubToolPods.map((pod) => {
        const slot = MODERN_CHEM_TOOL_SLOTS.find((s) => s.slotId === pod.groupId);
        if (!slot || !slot.variants || slot.variants.length === 0) return null;

        return (
          <div
            key={pod.groupId}
            role="toolbar"
            aria-label={t(slot.titleKey, slot.titleFallback)}
            style={{
              transform: `translate3d(${Math.round(pod.x)}px, ${Math.round(pod.y)}px, 0)`,
            }}
            className="absolute left-0 top-0 z-20 flex items-center gap-0.5 px-1.5 py-1 rounded-xl bg-white/93 backdrop-blur-md border border-slate-200/95 shadow-md pointer-events-auto select-none animate-in fade-in zoom-in-95 duration-100"
          >
            <div
              onMouseDown={(e) => handlePodGripDown(e, pod.groupId, pod.x, pod.y)}
              title={t(slot.titleKey, slot.titleFallback)}
              className="h-6 w-3.5 flex items-center justify-center text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0"
            >
              <GripVertical className="w-3 h-3" />
            </div>

            <div className="flex flex-wrap items-center gap-0.5 max-w-64">
              {slot.variants.map((v) => {
                const active = isVariantCurrentlyActive(v, store);
                return (
                  <button
                    key={v.variantKey}
                    type="button"
                    onClick={() => {
                      setRememberedSlotVariant(slot.slotId, v);
                      store.setActiveToolWithPreset(v.tool, v.preset);
                    }}
                    title={t(v.labelKey, v.labelFallback)}
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                      active
                        ? 'bg-sky-50 text-sky-800 border-sky-200 shadow-2xs'
                        : 'border-transparent text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <ChemIcon name={v.graphic} size={16} />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => toolbox.unpinSubToolGroup(pod.groupId)}
              title={t('chem_dock.unpin_pod', 'Unpin floating sub-toolbar')}
              className="w-5 h-6 ml-0.5 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        );
      })}
    </>
  );
};
