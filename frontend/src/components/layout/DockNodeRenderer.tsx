import React, { useRef, useState } from 'react';
import {
  type DockNode,
  type DockSlot,
  workbenchLayoutStore,
  SASH_THICKNESS,
} from '../../store/workbenchLayoutStore';
import { DockPaneRenderer } from './DockPaneRenderer';
import { useTranslation } from '../../i18n';

interface DockNodeRendererProps {
  node: DockNode;
  slot: DockSlot;
}

export const DockNodeRenderer: React.FC<DockNodeRendererProps> = ({ node, slot }) => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSashActive, setIsSashActive] = useState(false);

  if (node.type === 'leaf') {
    return <DockPaneRenderer pane={node.pane} slot={slot} />;
  }

  const { id: splitId, direction, ratio, first, second } = node;
  const isVertical = direction === 'vertical';

  const handleSashMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const startCoord = isVertical ? e.clientX : e.clientY;
    const totalSpan = isVertical ? rect.width : rect.height;
    const startRatio = ratio;

    setIsSashActive(true);
    document.body.style.cursor = isVertical ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (ev: MouseEvent) => {
      const curCoord = isVertical ? ev.clientX : ev.clientY;
      const delta = curCoord - startCoord;
      const deltaRatio = delta / (totalSpan || 1);
      const newRatio = Math.max(0.05, Math.min(0.95, startRatio + deltaRatio));
      workbenchLayoutStore.setSplitRatio(splitId, newRatio);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsSashActive(false);
      workbenchLayoutStore.flushSaveState();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleSashDoubleClick = () => {
    workbenchLayoutStore.setSplitRatio(splitId, 0.5);
  };

  const firstPercent = `${ratio * 100}%`;
  const secondPercent = `${(1 - ratio) * 100}%`;
  const halfSash = SASH_THICKNESS / 2;

  if (isVertical) {
    return (
      <div
        ref={containerRef}
        className="size-full flex flex-row overflow-hidden relative"
      >
        {/* First Child Pane */}
        <div
          style={{ width: `calc(${firstPercent} - ${halfSash}px)` }}
          className="h-full overflow-hidden shrink-0 flex flex-col"
        >
          <DockNodeRenderer node={first} slot={slot} />
        </div>

        {/* 3px Hairline Vertical Splitter Sash */}
        <div
          onMouseDown={handleSashMouseDown}
          onDoubleClick={handleSashDoubleClick}
          style={{ width: SASH_THICKNESS }}
          className={`h-full cursor-col-resize transition-colors flex items-center justify-center shrink-0 z-10 ${
            isSashActive
              ? 'bg-sky-500 ring-1 ring-sky-300'
              : 'bg-slate-200/90 hover:bg-sky-400'
          }`}
          title={t('dock.reset_split', 'Double-click to reset 1:1 split')}
        >
          <div className="w-0.5 h-6 bg-slate-400/80 rounded-full" />
        </div>

        {/* Second Child Pane */}
        <div
          style={{ width: `calc(${secondPercent} - ${halfSash}px)` }}
          className="h-full overflow-hidden shrink-0 flex flex-col flex-1"
        >
          <DockNodeRenderer node={second} slot={slot} />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="size-full flex flex-col overflow-hidden relative"
    >
      {/* First Child Pane */}
      <div
        style={{ height: `calc(${firstPercent} - ${halfSash}px)` }}
        className="w-full overflow-hidden shrink-0 flex flex-col"
      >
        <DockNodeRenderer node={first} slot={slot} />
      </div>

      {/* 3px Hairline Horizontal Splitter Sash */}
      <div
        onMouseDown={handleSashMouseDown}
        onDoubleClick={handleSashDoubleClick}
        style={{ height: SASH_THICKNESS }}
        className={`w-full cursor-row-resize transition-colors flex items-center justify-center shrink-0 z-10 ${
          isSashActive
            ? 'bg-sky-500 ring-1 ring-sky-300'
            : 'bg-slate-200/90 hover:bg-sky-400'
        }`}
        title={t('dock.reset_split', 'Double-click to reset 1:1 split')}
      >
        <div className="h-0.5 w-6 bg-slate-400/80 rounded-full" />
      </div>

      {/* Second Child Pane */}
      <div
        style={{ height: `calc(${secondPercent} - ${halfSash}px)` }}
        className="w-full overflow-hidden shrink-0 flex flex-col flex-1"
      >
        <DockNodeRenderer node={second} slot={slot} />
      </div>
    </div>
  );
};
