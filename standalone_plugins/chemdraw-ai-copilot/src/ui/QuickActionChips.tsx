import React from 'react';
import { HelpCircle, RotateCw, Sparkles, Activity, Plus } from 'lucide-react';

interface QuickActionChipsProps {
  onSelectAction: (text: string) => void;
  disabled?: boolean;
}

export const QuickActionChips: React.FC<QuickActionChipsProps> = ({ onSelectAction, disabled }) => {
  const CHIPS = [
    { label: '🔍 选中的是什么？', text: '请帮我分析一下我当前在画布上选中的结构是什么？包含哪些原子和官能团？', icon: HelpCircle },
    { label: '🔄 旋转 50°', text: '请帮我把当前选中的苯环顺时针旋转50度。', icon: RotateCw },
    { label: '🔄 逆时针 45°', text: '请帮我把当前选中的基团逆时针旋转45度。', icon: RotateCw },
    { label: '✨ 2D 美化', text: '请调用力导向力场帮我美化当前画布上的分子结构，标准化键长和键角。', icon: Sparkles },
    { label: '📊 理化分析', text: '请分析当前画面的化学分子式、分子量和组成特征。', icon: Activity },
    { label: '➕ 置入对甲苯磺酸', text: '请在画布空白处帮我置入一个对甲苯磺酸 (TsOH) 分子。', icon: Plus },
  ];

  return (
    <div className="flex flex-wrap gap-1 p-1 bg-slate-50 border-t border-slate-100 shrink-0">
      {CHIPS.map((chip, idx) => (
        <button
          key={idx}
          disabled={disabled}
          onClick={() => onSelectAction(chip.text)}
          className="px-2 py-0.5 rounded-full bg-white hover:bg-sky-50 active:bg-sky-100 border border-slate-200 hover:border-sky-300 text-[10px] text-slate-700 transition-all shadow-2xs flex items-center gap-1 disabled:opacity-40"
        >
          <span>{chip.label}</span>
        </button>
      ))}
    </div>
  );
};
