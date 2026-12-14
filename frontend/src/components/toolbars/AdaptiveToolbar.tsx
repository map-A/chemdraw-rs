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
  flowMode: 'multi-col',
  isSingleCol: false,
  isVertical: false,
  dock: 'floating',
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
 * Free-floating CAD toolbar container aligned with ChemDraw-GPUI:
 * 1. Wraps DockableToolbarFrame.
 * 2. Unlocks free-form flex-wrap continuous reflow: tools physically flow into
 *    rows and columns strictly based on the user-resized palette dimensions.
 * 3. 0 hard borders between tools, ultra-compact gap and padding.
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentWidth, setCurrentWidth] = useState<number>(() => {
    return toolbarConfig?.size?.width ?? defaultWidth ?? 180;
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
  }, [toolbarConfig?.size?.width, defaultWidth]);

  let flowMode: ToolbarFlowMode = 'multi-col';
  let columnCount = 4;

  if (currentWidth < 50) {
    flowMode = 'single-col';
    columnCount = 1;
  } else if (currentWidth < 80) {
    flowMode = 'two-col';
    columnCount = 2;
  } else if (currentWidth < 220) {
    flowMode = 'multi-col';
    columnCount = Math.max(2, Math.floor(currentWidth / 32));
  } else {
    flowMode = 'single-row';
    columnCount = 12;
  }

  const isSingleCol = flowMode === 'single-col';
  const isVertical = flowMode === 'single-col' || flowMode === 'two-col';

  return (
    <ToolbarOrientationContext.Provider
      value={{
        flowMode,
        isSingleCol,
        isVertical,
        dock: 'floating',
        columnCount,
      }}
    >
      <DockableToolbarFrame
        toolbarId={toolbarId}
        title={title}
        defaultWidth={defaultWidth}
        minWidth={minWidth ?? 36}
        minHeight={minHeight}
        className={className}
        contentClassName={contentClassName}
      >
        <div
          ref={containerRef}
          className="w-full flex flex-wrap items-start content-start gap-1 p-[3px] select-none"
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
 * Seamless Flat Flex-Wrap container matching GPUI:
 * No hard borders or individual background cards separating tools!
 * Tools tile freely and continuously based on current container width.
 */
export const ToolbarGroup: React.FC<ToolbarGroupProps> = ({ id, className = '', children }) => {
  return (
    <div
      data-group-id={id}
      className={`flex flex-wrap items-center gap-1 shrink-0 ${className}`}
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
 * ChemDraw 28x28 CAD tool icon button strictly aligned with GPUI:
 * - Borderless in inactive state
 * - Classic CAD Gray Box active selection style: subtle neutral gray shadow + border
 * - 0 hard outer borders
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
  const spanClass = flowMode === 'two-col' && fullSpanOnVertical ? 'col-span-2 w-full' : '';

  return (
    <button
      type="button"
      disabled={disabled}
      className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer shrink-0 ${spanClass} ${
        disabled
          ? 'border-transparent text-slate-300 cursor-not-allowed'
          : active
          ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
          : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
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
 * Minimalist flat divider between logical tool sections.
 */
export const ToolbarSeparator: React.FC<ToolbarSeparatorProps> = ({ className = '' }) => {
  return <span className={`w-px h-5 bg-slate-200/90 mx-0.5 shrink-0 ${className}`} />;
};

export interface ToolbarSelectOption {
  label: string;
  value: string | number;
}

export interface ToolbarAdaptiveSelectProps<T extends string | number = string | number> {
  options: ToolbarSelectOption[];
  value: T;
  onChange: (val: T) => void;
  icon?: React.ReactNode;
  title?: string;
  className?: string;
  dataTypographyControl?: boolean;
}

/**
 * ToolbarAdaptiveSelect
 * 
 * Minimalist CAD select component matching GPUI flat theme.
 */
export const ToolbarAdaptiveSelect = <T extends string | number = string | number>({
  options,
  value,
  onChange,
  icon,
  title,
  className = '',
  dataTypographyControl = false,
}: ToolbarAdaptiveSelectProps<T>) => {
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

  // Single-col mode: compact icon button with dropdown
  if (isSingleCol) {
    const currentOption = options.find(o => o.value === value);
    const displayShort = currentOption?.label?.replace(/pt|%/g, '').trim() || String(value);

    return (
      <div
        ref={selectRef}
        className="relative inline-block"
        data-typography-control={dataTypographyControl ? 'true' : undefined}
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          title={title}
          className="w-7 h-7 rounded-md border border-slate-200 hover:bg-slate-100 flex flex-col items-center justify-center p-0.5 text-slate-700 transition-colors cursor-pointer text-[9px] font-semibold font-mono"
        >
          {icon || <span className="truncate max-w-[24px] leading-tight">{displayShort}</span>}
        </button>

        {isOpen && (
          <div
            data-floating-select-menu="true"
            data-typography-control={dataTypographyControl ? 'true' : undefined}
            className="absolute left-full top-0 ml-1 z-50 bg-white border border-slate-200 rounded-lg shadow-lg py-1 min-w-[100px] max-h-56 overflow-y-auto"
          >
            {options.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value as T);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-2.5 py-1 text-xs hover:bg-slate-100 transition-colors flex items-center justify-between ${
                  opt.value === value ? 'text-slate-900 font-bold bg-slate-100' : 'text-slate-700'
                }`}
              >
                <span>{opt.label}</span>
                {opt.value === value && <span className="text-[10px] text-slate-600">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const spanClass = flowMode === 'two-col' ? 'col-span-2 w-full max-w-[62px] text-center truncate' : 'max-w-[120px] truncate';

  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value as unknown as T)}
      title={title}
      data-typography-control={dataTypographyControl ? 'true' : undefined}
      className={`h-6 text-[10px] bg-slate-50 border border-slate-200 rounded-md px-1 text-slate-700 hover:border-slate-300 focus:outline-hidden cursor-pointer ${spanClass} ${className}`}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};
