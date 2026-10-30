import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useToolboxStore, type DockPosition } from '@/store/toolboxStore';
import { DockableToolbarFrame } from './DockableToolbarFrame';

export type ToolbarFlowMode = 'single-col' | 'two-col' | 'multi-col' | 'single-row';

interface ToolbarOrientationContextValue {
  flowMode: ToolbarFlowMode;
  isSingleCol: boolean;
  isVertical: boolean;
  dock: DockPosition;
  columnCount: number;
}

const ToolbarOrientationContext = createContext<ToolbarOrientationContextValue>({
  flowMode: 'single-row',
  isSingleCol: false,
  isVertical: false,
  dock: 'top',
  columnCount: 12,
});

export const useToolbarOrientation = () => useContext(ToolbarOrientationContext);

export interface AdaptiveToolbarContainerProps {
  toolbarId: string;
  title: string;
  children: React.ReactNode;
  defaultWidth?: number;
  minWidth?: number;
  minHeight?: number;
  className?: string;
  contentClassName?: string;
}

/**
 * AdaptiveToolbarContainer
 * 
 * Framework-level CAD toolbar container that:
 * 1. Wraps DockableToolbarFrame.
 * 2. Uses ResizeObserver on its inner body to calculate natural button columns:
 *    - Width < 56px: 'single-col' (1-column, ultra-compact)
 *    - 56px <= Width < 96px: 'two-col' (2-columns, classic ChemDraw palette)
 *    - 96px <= Width < 220px: 'multi-col' (3-4 columns)
 *    - Width >= 220px: 'single-row' / wrap
 * 3. Works seamlessly both when docked (Left/Right/Top/Bottom) and freely floating!
 */
export const AdaptiveToolbarContainer: React.FC<AdaptiveToolbarContainerProps> = ({
  toolbarId,
  title,
  children,
  defaultWidth,
  minWidth,
  minHeight,
  className = '',
  contentClassName = '',
}) => {
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar(toolbarId);
  const dock = toolbarConfig?.dock || 'top';
  const isDockEdgeVertical = dock === 'left' || dock === 'right';

  const containerRef = useRef<HTMLDivElement>(null);
  const [currentWidth, setCurrentWidth] = useState<number>(() => {
    if (toolbarConfig?.size?.width) return toolbarConfig.size.width;
    return isDockEdgeVertical ? 72 : 520;
  });

  useEffect(() => {
    const elem = containerRef.current;
    if (!elem) return;

    const updateWidth = (w: number) => {
      if (w > 0) setCurrentWidth(w);
    };

    updateWidth(elem.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateWidth(entry.contentRect.width);
      }
    });

    observer.observe(elem);
    return () => observer.disconnect();
  }, [dock, toolbarConfig?.size?.width]);

  // Determine flowMode based on measured body width:
  // single-col: ~34px - 54px (1 button per row)
  // two-col: ~55px - 94px (2 buttons per row)
  // multi-col: ~95px - 210px (3~5 buttons per row)
  // single-row: >= 210px (horizontal toolbar)
  let flowMode: ToolbarFlowMode = 'single-row';
  let columnCount = 12;

  if (currentWidth < 56) {
    flowMode = 'single-col';
    columnCount = 1;
  } else if (currentWidth < 96) {
    flowMode = 'two-col';
    columnCount = 2;
  } else if (currentWidth < 220) {
    flowMode = 'multi-col';
    columnCount = Math.max(2, Math.floor(currentWidth / 32));
  } else {
    flowMode = isDockEdgeVertical ? 'two-col' : 'single-row';
    columnCount = isDockEdgeVertical ? 2 : 12;
  }

  const isSingleCol = flowMode === 'single-col';
  const isVertical = isDockEdgeVertical || flowMode === 'single-col' || flowMode === 'two-col';

  return (
    <ToolbarOrientationContext.Provider
      value={{
        flowMode,
        isSingleCol,
        isVertical,
        dock,
        columnCount,
      }}
    >
      <DockableToolbarFrame
        toolbarId={toolbarId}
        title={title}
        defaultWidth={defaultWidth}
        minWidth={minWidth ?? (isDockEdgeVertical ? 36 : 36)}
        minHeight={minHeight}
        className={className}
        contentClassName={contentClassName}
      >
        <div
          ref={containerRef}
          className={`flex select-none transition-all ${
            isVertical
              ? 'flex-col items-center w-full gap-1'
              : 'flex-row items-center flex-wrap gap-1 w-fit'
          }`}
        >
          {children}
        </div>
      </DockableToolbarFrame>
    </ToolbarOrientationContext.Provider>
  );
};

export interface ToolbarGroupProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * ToolbarGroup
 * 
 * Continuous Flex-Wrap flow container that dynamically reflows from:
 * - 1-column stack when width is tight (36px);
 * - 2-columns when width allows (72px);
 * - 3~n columns when wider;
 * - Single horizontal pill row when wide!
 */
export const ToolbarGroup: React.FC<ToolbarGroupProps> = ({ id, className = '', children }) => {
  const { flowMode, isSingleCol } = useToolbarOrientation();

  // If single-column: force flex-col 1 item per row
  // If two-column: grid-cols-2
  // If multi-column or single-row: flex flex-wrap
  const layoutClass =
    flowMode === 'single-col'
      ? 'flex flex-col items-center w-full'
      : flowMode === 'two-col'
      ? 'grid grid-cols-2 justify-items-center w-full gap-0.5'
      : 'flex flex-row flex-wrap items-center gap-0.5';

  return (
    <div
      data-group-id={id}
      className={`bg-slate-50/90 border border-slate-200/80 rounded-md p-0.5 shadow-2xs shrink-0 transition-all ${layoutClass} ${className}`}
    >
      {children}
    </div>
  );
};

export interface ToolbarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  fullSpanOnVertical?: boolean;
}

/**
 * ToolbarButton
 * 
 * ChemDraw 28x28 tool icon button with automatic hover, active, and disabled states.
 */
export const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  active = false,
  fullSpanOnVertical = false,
  disabled = false,
  className = '',
  children,
  ...props
}) => {
  const { flowMode } = useToolbarOrientation();

  // When in two-col mode and fullSpanOnVertical is true, span 2 columns
  const spanClass = flowMode === 'two-col' && fullSpanOnVertical ? 'col-span-2 w-full' : '';

  return (
    <button
      type="button"
      disabled={disabled}
      className={`w-7 h-7 rounded flex items-center justify-center transition-colors cursor-pointer shrink-0 ${spanClass} ${
        disabled
          ? 'text-slate-300 cursor-not-allowed'
          : active
          ? 'bg-sky-500 text-white shadow-inner'
          : 'text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 active:bg-slate-300/80'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export interface ToolbarSeparatorProps {
  className?: string;
}

/**
 * ToolbarSeparator
 * 
 * Automatically switches between vertical separator and horizontal line based on flow mode.
 */
export const ToolbarSeparator: React.FC<ToolbarSeparatorProps> = ({ className = '' }) => {
  const { isVertical } = useToolbarOrientation();

  if (isVertical) {
    return <div className={`w-full h-px bg-slate-200 my-0.5 shrink-0 ${className}`} />;
  }

  return <span className={`w-px h-5 bg-slate-300 mx-0.5 shrink-0 ${className}`} />;
};

export interface ToolbarSelectOption {
  label: string;
  value: string | number;
}

export interface ToolbarAdaptiveSelectProps {
  options: ToolbarSelectOption[];
  value: string | number;
  onChange: (val: any) => void;
  icon?: React.ReactNode;
  title?: string;
  className?: string;
}

/**
 * ToolbarAdaptiveSelect
 * 
 * Select Dropdown that automatically collapses in 1-column mode to a compact button
 * with a popup menu, and expands to full select bar in 2-column or horizontal mode!
 */
export const ToolbarAdaptiveSelect: React.FC<ToolbarAdaptiveSelectProps> = ({
  options,
  value,
  onChange,
  icon,
  title,
  className = '',
}) => {
  const { flowMode, isSingleCol } = useToolbarOrientation();
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  // 1. Single Column mode: Render as a compact 28x28 button with badge / popup
  if (isSingleCol) {
    const currentOption = options.find(o => o.value === value);
    const displayShort = currentOption?.label?.replace(/pt|%/g, '').trim() || String(value);

    return (
      <div ref={selectRef} className="relative inline-block">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          title={title}
          className="w-7 h-7 rounded bg-white border border-slate-200 hover:border-sky-500 hover:bg-sky-50/50 flex flex-col items-center justify-center p-0.5 text-slate-700 transition-colors cursor-pointer text-[9px] font-semibold font-mono"
        >
          {icon || <span className="truncate max-w-[24px] leading-tight">{displayShort}</span>}
        </button>

        {isOpen && (
          <div className="absolute left-full top-0 ml-1 z-50 bg-white border border-slate-200 rounded-md shadow-xl py-1 min-w-[100px] max-h-56 overflow-y-auto">
            {options.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-2.5 py-1 text-xs hover:bg-sky-50 transition-colors flex items-center justify-between ${
                  opt.value === value ? 'text-sky-600 font-bold bg-sky-50/50' : 'text-slate-700'
                }`}
              >
                <span>{opt.label}</span>
                {opt.value === value && <span className="text-[10px] text-sky-500">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 2. Normal mode: Regular select element, spanning 2 columns when in two-col mode
  const spanClass = flowMode === 'two-col' ? 'col-span-2 w-full max-w-[62px] text-center truncate' : 'max-w-[120px] truncate';

  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      title={title}
      className={`h-6 text-[10px] bg-white border border-slate-200 rounded px-1 text-slate-700 hover:border-sky-500 focus:outline-hidden cursor-pointer ${spanClass} ${className}`}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};
