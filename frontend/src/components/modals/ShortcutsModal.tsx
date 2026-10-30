import React, { useState } from 'react';
import { useDocumentStore } from '../../store';
import { Keyboard, X, Search, Sparkles } from 'lucide-react';

interface ShortcutItem {
  keys: string[];
  action: string;
  category: 'hotkeys' | 'shortcuts' | 'mouse';
  description: string;
}

const ALL_SHORTCUTS: ShortcutItem[] = [
  // ChemDraw Hotkeys (Atomic & Bond hover hotkeys)
  { keys: ['C'], action: '碳原子 (Carbon)', category: 'hotkeys', description: '鼠标悬停在原子上时按键，将其转为碳原子' },
  { keys: ['N'], action: '氮原子 (Nitrogen)', category: 'hotkeys', description: '快速将选定或悬停原子改为氮 (N)' },
  { keys: ['O'], action: '氧原子 (Oxygen)', category: 'hotkeys', description: '快速将选定或悬停原子改为氧 (O)' },
  { keys: ['S'], action: '硫原子 (Sulfur)', category: 'hotkeys', description: '快速将选定或悬停原子改为硫 (S)' },
  { keys: ['P'], action: '磷原子 (Phosphorus)', category: 'hotkeys', description: '快速将选定或悬停原子改为磷 (P)' },
  { keys: ['F'], action: '氟原子 (Fluorine)', category: 'hotkeys', description: '快速将选定或悬停原子改为氟 (F)' },
  { keys: ['Cl'], action: '氯原子 (Chlorine)', category: 'hotkeys', description: '快速将选定或悬停原子改为氯 (Cl)' },
  { keys: ['Br'], action: '溴原子 (Bromine)', category: 'hotkeys', description: '快速将选定或悬停原子改为溴 (Br)' },
  { keys: ['I'], action: '碘原子 (Iodine)', category: 'hotkeys', description: '快速将选定或悬停原子改为碘 (I)' },
  { keys: ['H'], action: '氢原子 / 隐式氢', category: 'hotkeys', description: '切换显式/隐式氢原子' },
  { keys: ['1'], action: '单键 (Single Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为单键' },
  { keys: ['2'], action: '双键 (Double Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为双键' },
  { keys: ['3'], action: '三键 (Triple Bond)', category: 'hotkeys', description: '悬停在化学键上时切换为三键' },
  { keys: ['W'], action: '楔形键 (Wedge Bond)', category: 'hotkeys', description: '立体化学前向实心楔形键' },
  { keys: ['H'], action: '虚线键 (Hash Bond)', category: 'hotkeys', description: '立体化学后向虚线楔形键' },
  { keys: ['+'], action: '正电荷 (Positive Charge)', category: 'hotkeys', description: '在悬停原子上增加一个形式正电荷' },
  { keys: ['-'], action: '负电荷 (Negative Charge)', category: 'hotkeys', description: '在悬停原子上增加一个形式负电荷' },

  // System & Application Shortcuts
  { keys: ['⌘', 'N'], action: '新建画稿 (New Document)', category: 'shortcuts', description: '创建全新的空白化学画稿' },
  { keys: ['⌘', 'O'], action: '打开文件 (Open File)', category: 'shortcuts', description: '打开 CDXML, CDX, MOL 或 SMILES' },
  { keys: ['⌘', 'S'], action: '保存画稿 (Save)', category: 'shortcuts', description: '快速保存当前文档' },
  { keys: ['⇧', '⌘', 'S'], action: '另存为 (Save As)', category: 'shortcuts', description: '另存为不同文件路径或格式' },
  { keys: ['⌘', 'Z'], action: '撤销 (Undo)', category: 'shortcuts', description: '回退一步编辑操作' },
  { keys: ['⇧', '⌘', 'Z'], action: '重做 (Redo)', category: 'shortcuts', description: '重做一步编辑操作' },
  { keys: ['⌘', 'K'], action: '美化结构 (Clean Up)', category: 'shortcuts', description: '力导向 2D 坐标标准化与几何键角美化' },
  { keys: ['⌘', 'J'], action: 'Join 原子熔合 (Join)', category: 'shortcuts', description: '将选区中两个重叠/接近的原子熔合成一个' },
  { keys: ['⌘', 'B'], action: '主侧边栏显隐 (Primary Sidebar)', category: 'shortcuts', description: '快速切换左侧主工作栏显示状态' },
  { keys: ['⌥', '⌘', 'B'], action: '辅助侧边栏显隐 (Secondary)', category: 'shortcuts', description: '快速切换右侧属性检查器显示状态' },
  { keys: ['⇧', '⌘', 'F'], action: '分子式智能格式化', category: 'shortcuts', description: '智能将文本中的化学化学计量数转为下标' },
  { keys: ['⌘', '/'], action: '热键速查表 (Cheat Sheet)', category: 'shortcuts', description: '呼出此快捷键与热键速查窗口' },
  { keys: ['Esc'], action: '退出当前工具 / 取消选择 (Exit Tool / Deselect)', category: 'shortcuts', description: '退出图元置入模式或绘图工具，回到默认选择状态；在选择状态下取消选中' },

  // Mouse & Canvas Tricks
  { keys: ['Space', '+', '拖拽'], action: '平移画布 (Pan)', category: 'mouse', description: '按住空格键拖动鼠标平移观察整个分子体系' },
  { keys: ['滚轮'], action: '画布缩放 (Zoom)', category: 'mouse', description: '平滑缩放视口比例 (25% ~ 800%)' },
  { keys: ['双击原子'], action: '编辑原子标签 (Edit Label)', category: 'mouse', description: '打开文本输入框直接键入原子或缩写基团' },
  { keys: ['双击化学键'], action: '轮换键型 (Cycle Bond Type)', category: 'mouse', description: '在单键、双键、三键之间快速循环切换' },
];

export const ShortcutsModal: React.FC = () => {
  const store = useDocumentStore();
  const [tab, setTab] = useState<'all' | 'hotkeys' | 'shortcuts' | 'mouse'>('all');
  const [search, setSearch] = useState('');

  if (!store.isShortcutsOpen) return null;

  const filtered = ALL_SHORTCUTS.filter(s => {
    if (tab !== 'all' && s.category !== tab) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      s.action.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.keys.some(k => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[540px] max-h-[85vh] flex flex-col overflow-hidden text-slate-700 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">快捷键与化学热键速查表 (Cheat Sheet)</h2>
              <p className="text-[11px] text-slate-500">ChemDraw 经典单键热键 & ChemDraw-RS 原生全局快捷键</p>
            </div>
          </div>
          <button
            onClick={() => store.setShortcutsOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar: Search & Filter Tabs */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2 bg-white">
          <div className="flex-1 relative flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5" />
            <input
              type="text"
              placeholder="搜索快捷键或功能名称 (如: 氧, C, 撤销)..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-2 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[10px]">
            <button
              onClick={() => setTab('all')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'all' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => setTab('hotkeys')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'hotkeys' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              原子/键热键
            </button>
            <button
              onClick={() => setTab('shortcuts')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'shortcuts' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              系统菜单
            </button>
            <button
              onClick={() => setTab('mouse')}
              className={`px-2 py-0.5 rounded-md transition-colors ${
                tab === 'mouse' ? 'bg-white text-slate-800 font-bold shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              鼠标交互
            </button>
          </div>
        </div>

        {/* Shortcuts List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 divide-y divide-slate-100">
          {filtered.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-2 px-2 hover:bg-slate-50/80 rounded-lg transition-colors">
              <div className="flex-1 pr-3">
                <div className="text-xs font-semibold text-slate-800">{item.action}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{item.description}</div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {item.keys.map((k, kidx) => (
                  <kbd
                    key={kidx}
                    className="px-1.5 py-0.5 text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-300 rounded shadow-2xs min-w-[22px] text-center"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-400">
              未找到匹配的快捷键
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>提示: 绘图时直接悬停鼠标在原子上即可键入热键</span>
          </span>
          <button
            onClick={() => store.setShortcutsOpen(false)}
            className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium transition-colors"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};
