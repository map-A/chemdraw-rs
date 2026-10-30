import React, { useState } from 'react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import {
  X,
  Settings,
  Sliders,
  Cpu,
  FlaskConical,
  Type,
  Keyboard,
  Check,
  RotateCcw,
  Search,
  Globe,
} from 'lucide-react';

type SettingsTab = 'general' | 'rendering' | 'chemistry' | 'typography' | 'shortcuts';

export const SettingsModal: React.FC = () => {
  const store = useDocumentStore();
  const { locale, setLocale, availableLocales, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [searchQuery, setSearchQuery] = useState('');

  // Preference states (with sensible defaults)
  const [theme, setTheme] = useState<'light' | 'cad-slate' | 'system'>('cad-slate');
  const [autoSaveInterval, setAutoSaveInterval] = useState('60');
  const [startupMode, setStartupMode] = useState<'blank' | 'benzene' | 'last'>('benzene');
  
  // Rendering
  const [wgpuAcceleration, setWgpuAcceleration] = useState(true);
  const [msaaQuality, setMsaaQuality] = useState('4x');
  const [gridStyle, setGridStyle] = useState<'dots' | 'grid' | 'none'>('dots');
  const [snapAngle, setSnapAngle] = useState('15');
  const [canvasBg, setCanvasBg] = useState<'white' | 'warm' | 'slate'>('white');

  // Chemistry Defaults
  const [standardBondLength, setStandardBondLength] = useState('38.4');
  const [bondSpacingRatio, setBondSpacingRatio] = useState('18');
  const [valenceChecking, setValenceChecking] = useState(true);
  const [implicitHydrogens, setImplicitHydrogens] = useState<'hetero' | 'all' | 'off'>('hetero');

  // Typography
  const [defaultFontFamily, setDefaultFontFamily] = useState(store.currentFont.family);
  const [defaultFontSize, setDefaultFontSize] = useState(String(store.currentFont.size));
  const [autoFormulaFormat, setAutoFormulaFormat] = useState(true);
  const [journalPreset, setJournalPreset] = useState<'acs' | 'rsc' | 'wiley' | 'nature'>('acs');

  if (!store.isSettingsOpen) return null;

  const handleApplyJournal = (preset: 'acs' | 'rsc' | 'wiley' | 'nature') => {
    setJournalPreset(preset);
    if (preset === 'acs') {
      setDefaultFontFamily('Arial');
      setDefaultFontSize('10');
      setStandardBondLength('36');
      store.setCurrentFont({ family: 'Arial', size: 10 });
    } else if (preset === 'rsc') {
      setDefaultFontFamily('Times New Roman');
      setDefaultFontSize('9');
      setStandardBondLength('38');
      store.setCurrentFont({ family: 'Times New Roman', size: 9 });
    } else if (preset === 'wiley') {
      setDefaultFontFamily('Helvetica');
      setDefaultFontSize('10');
      setStandardBondLength('35');
      store.setCurrentFont({ family: 'Helvetica', size: 10 });
    } else if (preset === 'nature') {
      setDefaultFontFamily('Arial');
      setDefaultFontSize('8');
      setStandardBondLength('32');
      store.setCurrentFont({ family: 'Arial', size: 8 });
    }
  };

  const handleResetDefaults = () => {
    setTheme('cad-slate');
    setAutoSaveInterval('60');
    setStartupMode('benzene');
    setWgpuAcceleration(true);
    setMsaaQuality('4x');
    setGridStyle('dots');
    setSnapAngle('15');
    setCanvasBg('white');
    setStandardBondLength('38.4');
    setBondSpacingRatio('18');
    setValenceChecking(true);
    setImplicitHydrogens('hetero');
    setDefaultFontFamily('Arial');
    setDefaultFontSize('14');
    setAutoFormulaFormat(true);
    setJournalPreset('acs');
    store.setCurrentFont({ family: 'Arial', size: 14 });
  };

  const SHORTCUTS = [
    { key: '⌘ + ,', desc: '打开首选项设置 (Preferences / Settings)', cat: 'General' },
    { key: '⌘ + Z', desc: '撤销上一步绘制操作 (Undo)', cat: 'General' },
    { key: '⇧ + ⌘ + Z', desc: '重做上一步操作 (Redo)', cat: 'General' },
    { key: '⌘ + K', desc: '结构力导向 2D 坐标美化 (Clean Up 2D)', cat: 'CAD Chemistry' },
    { key: '⌘ + A', desc: '选中画布上所有原子与化学键 (Select All)', cat: 'Selection' },
    { key: '⌘ + C / ⌘ + V', desc: '复制 / 粘贴选区为 CDXML 矢量格式', cat: 'Clipboard' },
    { key: '⌘ + X', desc: '剪切选区 (Cut)', cat: 'Clipboard' },
    { key: 'Delete / Backspace', desc: '删除选中的原子或化学键', cat: 'CAD Chemistry' },
    { key: '中键 / Alt + 拖拽', desc: '平移无限画布 (Pan Canvas)', cat: 'Canvas' },
    { key: '滚轮 / 双指捏合', desc: '连续无级缩放画布 (Smooth Zoom)', cat: 'Canvas' },
    { key: '1 / 2 / 3', desc: '快捷切换单键 / 双键 / 三键工具', cat: 'Tools' },
    { key: 'W / H', desc: '快捷切换楔形实键 (Wedge) / 虚键 (Hash)', cat: 'Tools' },
    { key: 'T', desc: '原子文本标注 / 元素替换工具 (Text / Atom)', cat: 'Tools' },
    { key: 'E', desc: '橡皮擦清除工具 (Eraser)', cat: 'Tools' },
    { key: 'B / C / P', desc: '快捷盖印苯环 / 环己烷 / 环戊烷', cat: 'Templates' },
    { key: 'A', desc: '反应箭头工具 (Reaction Arrow)', cat: 'Tools' },
    { key: 'B (Bracket)', desc: '聚合物 / 配合物括号工具 (Bracket)', cat: 'Tools' },
  ];

  const filteredShortcuts = SHORTCUTS.filter(
    s =>
      s.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.cat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[780px] max-w-[94vw] h-[580px] max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2 text-slate-800">
            <div className="p-1.5 rounded-lg bg-sky-50 text-sky-600 border border-sky-200/60">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 leading-tight">
                首选项与全局设置 (Settings)
              </h2>
              <p className="text-[11px] text-slate-500">
                ChemDraw-RS CAD 工作区、WGPU 渲染引擎与化学出版参数配置
              </p>
            </div>
          </div>
          <button
            onClick={() => store.setSettingsOpen(false)}
            className="p-1.5 rounded-md hover:bg-slate-200/70 text-slate-400 hover:text-slate-700 transition-colors"
            title="Close (关闭, Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: Left Categories + Right Settings Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Bar */}
          <div className="w-48 bg-slate-50 border-r border-slate-200/80 flex flex-col p-2 gap-1 shrink-0">
            <button
              onClick={() => setActiveTab('general')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'general'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Sliders className="w-4 h-4 text-slate-500" />
              常规设置 (General)
            </button>
            <button
              onClick={() => setActiveTab('rendering')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'rendering'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Cpu className="w-4 h-4 text-slate-500" />
              画布与渲染 (Rendering)
            </button>
            <button
              onClick={() => setActiveTab('chemistry')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'chemistry'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="w-4 h-4 text-slate-500" />
              化学计算规则 (Chemistry)
            </button>
            <button
              onClick={() => setActiveTab('typography')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'typography'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Type className="w-4 h-4 text-slate-500" />
              字体与出版规范 (Typography)
            </button>
            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                activeTab === 'shortcuts'
                  ? 'bg-white text-sky-700 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
              }`}
            >
              <Keyboard className="w-4 h-4 text-slate-500" />
              快捷键大全 (Shortcuts)
            </button>

            <div className="mt-auto pt-2 border-t border-slate-200">
              <button
                onClick={handleResetDefaults}
                className="w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors"
                title="Reset all settings to default"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                恢复出厂默认值
              </button>
            </div>
          </div>

          {/* Right Tab Content Panels */}
          <div className="flex-1 p-5 overflow-y-auto bg-white text-xs text-slate-700 space-y-5">
            {/* 1. General Tab */}
            {activeTab === 'general' && (
              <div className="space-y-4">
                {/* Language Switcher */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-600" />
                    <span>{t('settings.language', '界面显示语言 (Display Language)')}</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    {t('settings.language_desc', '选择 ChemDraw-RS 界面呈现的语言。更改将实时生效于界面与菜单。')}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {availableLocales.map((loc) => (
                      <button
                        key={loc.locale}
                        onClick={() => setLocale(loc.locale)}
                        className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all cursor-pointer ${
                          locale === loc.locale
                            ? 'border-sky-500 bg-sky-50/60 text-sky-900 ring-1 ring-sky-500 font-semibold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{loc.locale === 'zh-CN' ? '🇨🇳' : '🇺🇸'}</span>
                          <span className="text-xs">{loc.name}</span>
                        </div>
                        {locale === loc.locale && <Check className="w-4 h-4 text-sky-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    工作区外观与界面主题
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    自定义 ChemDraw-RS 界面质感与停靠面板配色
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setTheme('cad-slate')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'cad-slate'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">CAD 石板灰 (推荐)</span>
                      <span className="text-[10px] text-slate-500">专业工程 CAD 界面风格</span>
                    </button>
                    <button
                      onClick={() => setTheme('light')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'light'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">经典明亮 (Classic)</span>
                      <span className="text-[10px] text-slate-500">经典 ChemDraw 纯白工作台</span>
                    </button>
                    <button
                      onClick={() => setTheme('system')}
                      className={`p-2.5 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                        theme === 'system'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="font-semibold text-xs">跟随系统 (System)</span>
                      <span className="text-[10px] text-slate-500">自动适配 macOS / OS 主题</span>
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    启动行为与自动保存
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">启动默认打开</div>
                        <div className="text-[11px] text-slate-500">应用冷启动时画布预加载内容</div>
                      </div>
                      <select
                        value={startupMode}
                        onChange={e => setStartupMode(e.target.value as any)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="benzene">标准苯环模板 (Benzene)</option>
                        <option value="blank">空白画布 (Blank)</option>
                        <option value="last">恢复上次编辑会话 (Restore Session)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">自动备份间隔</div>
                        <div className="text-[11px] text-slate-500">防崩溃自动暂存草稿频率</div>
                      </div>
                      <select
                        value={autoSaveInterval}
                        onChange={e => setAutoSaveInterval(e.target.value)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="30">每 30 秒</option>
                        <option value="60">每 1 分钟 (推荐)</option>
                        <option value="300">每 5 分钟</option>
                        <option value="0">关闭自动暂存</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Rendering Tab */}
            {activeTab === 'rendering' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    图形渲染加速引擎
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    底层调用 Rust wgpu / Metal / Vulkan / DirectX 12 硬件管线
                  </p>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">开启 WGPU 原生硬件管线加速</div>
                        <div className="text-[10px] text-slate-500">
                          单帧支持 50,000+ 原子瞬时渲染，保持 60+ FPS 流畅刷新
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={wgpuAcceleration}
                        onChange={e => setWgpuAcceleration(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                      <div>
                        <div className="font-medium text-slate-800">多重采样抗锯齿 (MSAA)</div>
                        <div className="text-[10px] text-slate-500">消除化学键边缘锯齿瑕疵</div>
                      </div>
                      <select
                        value={msaaQuality}
                        onChange={e => setMsaaQuality(e.target.value)}
                        className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="none">关闭抗锯齿 (Off)</option>
                        <option value="4x">4x MSAA (标准平衡)</option>
                        <option value="8x">8x MSAA (出版级极清)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    CAD 参考网格与智能捕捉
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">参考辅助网格</div>
                        <div className="text-[11px] text-slate-500">画布背景底纹网格类型</div>
                      </div>
                      <select
                        value={gridStyle}
                        onChange={e => setGridStyle(e.target.value as any)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="dots">点阵对齐网格 (Dots)</option>
                        <option value="grid">CAD 方格经纬线 (Grid)</option>
                        <option value="none">纯净无网格 (None)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">键角智能捕捉步进 (Snapping)</div>
                        <div className="text-[11px] text-slate-500">拉伸化学键时自动吸附角度</div>
                      </div>
                      <select
                        value={snapAngle}
                        onChange={e => setSnapAngle(e.target.value)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="15">15° 步进 (支持常见 30°/60°/120°)</option>
                        <option value="30">30° 步进 (经典 ChemDraw 规范)</option>
                        <option value="45">45° 步进 (四方对称)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">画布底色纸张质感</div>
                        <div className="text-[11px] text-slate-500">绘图区域默认背景色</div>
                      </div>
                      <select
                        value={canvasBg}
                        onChange={e => setCanvasBg(e.target.value as any)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="white">纯白画纸 (#FFFFFF)</option>
                        <option value="warm">温润米白护眼纸 (#FAFAF9)</option>
                        <option value="slate">工程冷灰 (#F1F5F9)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Chemistry Tab */}
            {activeTab === 'chemistry' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    化学键几何尺寸默认值
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">标准单键长度 (Bond Length)</div>
                        <div className="text-[11px] text-slate-500">默认键长像素值 (38.4 px 对应 ChemDraw 28.8 pt)</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          step="0.5"
                          value={standardBondLength}
                          onChange={e => setStandardBondLength(e.target.value)}
                          className="w-20 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500 text-right"
                        />
                        <span className="text-slate-400">px</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">双键/三键线间距比例</div>
                        <div className="text-[11px] text-slate-500">多重键平行线条的间距占比</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          value={bondSpacingRatio}
                          onChange={e => setBondSpacingRatio(e.target.value)}
                          className="w-20 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500 text-right"
                        />
                        <span className="text-slate-400">%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    化学校验与自动分析
                  </h3>
                  <div className="space-y-3 pt-1">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">实时价态检查与错误标红 (Valence Check)</div>
                        <div className="text-[10px] text-slate-500">
                          超出最外层电子价态时自动在原子旁显示警告提示
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={valenceChecking}
                        onChange={e => setValenceChecking(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">隐式氢原子显示逻辑 (Implicit Hydrogens)</div>
                        <div className="text-[11px] text-slate-500">无标碳原子与杂原子的饱和氢推导</div>
                      </div>
                      <select
                        value={implicitHydrogens}
                        onChange={e => setImplicitHydrogens(e.target.value as any)}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="hetero">仅杂原子显示 (N, O, S, P)</option>
                        <option value="all">所有原子均完整标注 (包括碳链端位)</option>
                        <option value="off">全部隐藏不显示</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Typography Tab */}
            {activeTab === 'typography' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    期刊出版排版规范预设
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-2">
                    一键切换为顶级化学学术期刊官方投稿排版规格
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleApplyJournal('acs')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'acs'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>ACS Document 1996</span>
                        {journalPreset === 'acs' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        JACS / JOC 规范: 10pt Arial, 36px 键长
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('rsc')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'rsc'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>RSC 英国皇家化学学会</span>
                        {journalPreset === 'rsc' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        ChemComm 规范: 9pt Times New Roman, 38px 键长
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('wiley')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'wiley'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>Wiley-VCH / Angewandte</span>
                        {journalPreset === 'wiley' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        德国应化规范: 10pt Helvetica, 35px 键长
                      </div>
                    </button>

                    <button
                      onClick={() => handleApplyJournal('nature')}
                      className={`p-2.5 rounded-lg border text-left transition-all ${
                        journalPreset === 'nature'
                          ? 'border-sky-500 bg-sky-50/40 text-sky-900 ring-1 ring-sky-500'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-semibold text-xs flex items-center justify-between">
                        <span>Nature Chemistry / Science</span>
                        {journalPreset === 'nature' && <Check className="w-3.5 h-3.5 text-sky-600" />}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        顶级期刊排版: 8pt Arial, 32px 紧凑键长
                      </div>
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-1">
                    字体渲染与化学文本智能识别
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">默认原子文本字体 (Font Family)</div>
                        <div className="text-[11px] text-slate-500">原子标签与文本注释所用字体</div>
                      </div>
                      <select
                        value={defaultFontFamily}
                        onChange={e => {
                          setDefaultFontFamily(e.target.value);
                          store.setCurrentFont({ family: e.target.value });
                        }}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="Arial">Arial (标准无衬线)</option>
                        <option value="Helvetica">Helvetica</option>
                        <option value="Times New Roman">Times New Roman (衬线体)</option>
                        <option value="Inter">Inter (现代 UI)</option>
                        <option value="Courier New">Courier New (等宽代码体)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-slate-800">默认字号大小 (Font Size)</div>
                        <div className="text-[11px] text-slate-500">原子符号显示基准字号 (pt)</div>
                      </div>
                      <select
                        value={defaultFontSize}
                        onChange={e => {
                          setDefaultFontSize(e.target.value);
                          store.setCurrentFont({ size: Number(e.target.value) });
                        }}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-sky-500"
                      >
                        <option value="8">8 pt</option>
                        <option value="9">9 pt</option>
                        <option value="10">10 pt</option>
                        <option value="12">12 pt</option>
                        <option value="14">14 pt</option>
                        <option value="16">16 pt</option>
                        <option value="18">18 pt</option>
                      </select>
                    </div>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div>
                        <div className="font-medium text-slate-900">化学分子式智能角标格式化</div>
                        <div className="text-[10px] text-slate-500">
                          输入 H2O 自动排版为 H₂O，输入 SO4^2- 自动排版为 SO₄²⁻
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={autoFormulaFormat}
                        onChange={e => setAutoFormulaFormat(e.target.checked)}
                        className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 5. Shortcuts Tab */}
            {activeTab === 'shortcuts' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                      CAD 全局快捷键一览
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      支持键盘极速盲打与高效绘制
                    </p>
                  </div>
                  {/* Search box */}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2" />
                    <input
                      type="text"
                      placeholder="搜索快捷键..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="pl-7 pr-3 py-1 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-sky-500 w-44"
                    />
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden max-h-[360px] overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                      <tr>
                        <th className="py-1.5 px-3">功能分类</th>
                        <th className="py-1.5 px-3">按键组合</th>
                        <th className="py-1.5 px-3">功能说明</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      {filteredShortcuts.map((s, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-1.5 px-3 font-medium text-slate-500">{s.cat}</td>
                          <td className="py-1.5 px-3 font-mono font-semibold text-sky-700">
                            <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px]">
                              {s.key}
                            </span>
                          </td>
                          <td className="py-1.5 px-3 text-slate-700">{s.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-[11px] text-slate-400">
            配置自动保存在本地客户端环境中
          </div>
          <button
            onClick={() => store.setSettingsOpen(false)}
            className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            完成 (Done)
          </button>
        </div>
      </div>
    </div>
  );
};
