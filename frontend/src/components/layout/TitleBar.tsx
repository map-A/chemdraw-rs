import React, { useState, useRef, useEffect } from 'react';
import {
  FileText,
  PanelLeft,
  PanelRight,
  PanelBottom,
  LayoutGrid,
  Check,
  RotateCcw,
  Sparkles,
  Paintbrush,
  Activity,
  Maximize2,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useMoleculeStore } from '../../store/moleculeStore';
import { useToolboxStore, type LayoutPreset } from '../../store/toolboxStore';

export const TitleBar: React.FC = () => {
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();

  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const layoutMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (layoutMenuRef.current && !layoutMenuRef.current.contains(e.target as Node)) {
        setLayoutMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLayoutMenuOpen(false);
    };

    if (layoutMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [layoutMenuOpen]);

  const isLeft = toolbox.activityBarLocation === 'left';

  const presets = [
    {
      id: 'default' as LayoutPreset,
      name: '默认工作区布局',
      desc: '主侧边栏开启，标准CAD工具栏',
      icon: Sparkles,
    },
    {
      id: 'drawing' as LayoutPreset,
      name: '绘图优先模式',
      desc: '侧边栏折叠，最大化画布空间',
      icon: Paintbrush,
    },
    {
      id: 'analysis' as LayoutPreset,
      name: '分析与核磁模式',
      desc: '展开底部核磁谱图与属性检查器',
      icon: Activity,
    },
    {
      id: 'zen' as LayoutPreset,
      name: '纯净专注模式',
      desc: '隐藏所有侧栏与状态栏，全屏画布',
      icon: Maximize2,
    },
  ];

  return (
    <header
      aria-label="窗口标题栏"
      className="h-10 bg-slate-100 border-b border-slate-200 flex items-center justify-between px-3 select-none text-xs text-slate-700 shadow-xs shrink-0 z-30"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* Left side: Window Traffic Lights spacing + App Brand */}
      <div className="flex items-center gap-2" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
        {/* macOS native traffic lights reserve area */}
        <div className="w-[72px] h-full shrink-0" />

        <div className="flex items-center gap-1.5 font-bold text-sky-600 mr-2">
          <img src="/golden-logo.svg" alt="ChemDraw-RS" className="w-4 h-4 object-contain shrink-0" />
          <span className="tracking-tight text-slate-800">ChemDraw</span>
          <span className="text-[10px] bg-sky-100 text-sky-700 px-1 py-0.2 rounded font-mono font-semibold">rs</span>
        </div>
      </div>

      {/* Middle: Document Title / Breadcrumb (macOS style document title with proxy icon) */}
      <div className="flex items-center gap-1.5 text-slate-600 font-medium truncate max-w-sm">
        <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="text-slate-800 font-semibold truncate">{store.currentFileName}</span>
        {store.activeDoc?.isDirty && (
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title="未保存更改" />
        )}
      </div>

      {/* Right side: Window Metadata + VS Code Style Layout Controls */}
      <div
        className="flex items-center gap-2"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        {/* Metadata Badges */}
        <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono hidden sm:flex">
          <span className="bg-slate-200/70 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-semibold">
            UTF-8
          </span>
          <span className="bg-slate-200/70 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-semibold">
            CDXML 2D
          </span>
        </div>

        <div className="h-4 w-px bg-slate-200/80 mx-0.5" />

        {/* VS Code Top-Right Layout Control Buttons */}
        <div className="flex items-center gap-0.5">
          {/* 1. Toggle Primary Side Bar (⌘B) */}
          <button
            onClick={() => toolbox.toggleSidebar()}
            className={`p-1.5 rounded transition-colors ${
              toolbox.sidebarVisible
                ? 'text-sky-600 bg-white shadow-2xs'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
            }`}
            title={`切换主侧边栏 (Toggle Primary Side Bar, ⌘B)`}
          >
            {isLeft ? <PanelLeft className="w-4 h-4" /> : <PanelRight className="w-4 h-4" />}
          </button>

          {/* 2. Toggle Bottom Panel (⌘J) */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'panel' }))}
            className="p-1.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title="切换底部面板 (Toggle Panel, ⌘J)"
          >
            <PanelBottom className="w-4 h-4" />
          </button>

          {/* 3. Toggle Secondary Side Bar (⌥⌘B) */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'inspector' }))}
            className="p-1.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title="切换辅助侧边栏 (Toggle Secondary Side Bar, ⌥⌘B)"
          >
            {isLeft ? <PanelRight className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
          </button>

          {/* 4. Customize Layout / Presets Dropdown */}
          <div className="relative" ref={layoutMenuRef}>
            <button
              onClick={() => setLayoutMenuOpen(!layoutMenuOpen)}
              className={`p-1.5 rounded transition-colors ${
                layoutMenuOpen
                  ? 'text-sky-600 bg-white shadow-2xs'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200/60'
              }`}
              title="界面默认布局切换 (Customize Layout)"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            {/* Presets Dropdown Menu */}
            {layoutMenuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 z-50 text-xs text-slate-700 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  界面预设布局
                </div>

                {presets.map((preset) => {
                  const isCurrent = toolbox.layoutPreset === preset.id;
                  const Icon = preset.icon;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        toolbox.applyLayoutPreset(preset.id);
                        setLayoutMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <div>
                          <div className="font-medium text-slate-800">{preset.name}</div>
                          <div className="text-[10px] text-slate-400 leading-tight">
                            {preset.desc}
                          </div>
                        </div>
                      </div>
                      {isCurrent && <Check className="w-3.5 h-3.5 text-sky-600 font-bold shrink-0" />}
                    </button>
                  );
                })}

                <div className="my-1.5 border-t border-slate-100" />

                {/* Activity Bar Position Toggle (左、上、下、右) */}
                <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  活动栏位置 (左、上、下、右)
                </div>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('left');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <PanelLeft className="w-3.5 h-3.5 text-slate-500" />
                    靠左侧停靠 (Left)
                  </span>
                  {toolbox.activityBarPosition === 'left' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('top');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
                    靠顶部停靠 (Top)
                  </span>
                  {toolbox.activityBarPosition === 'top' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('bottom');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
                    靠底部停靠 (Bottom)
                  </span>
                  {toolbox.activityBarPosition === 'bottom' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>
                <button
                  onClick={() => {
                    toolbox.setActivityBarPosition('right');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <PanelRight className="w-3.5 h-3.5 text-slate-500" />
                    靠右侧停靠 (Right)
                  </span>
                  {toolbox.activityBarPosition === 'right' && (
                    <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />
                  )}
                </button>

                <div className="my-1.5 border-t border-slate-100" />

                {/* Reset Layout */}
                <button
                  onClick={() => {
                    toolbox.applyLayoutPreset('default');
                    setLayoutMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                  重置为默认布局 (Reset Layout)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
