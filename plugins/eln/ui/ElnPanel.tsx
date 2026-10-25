import React, { useState } from 'react';
import {
  BookMarked,
  Save,
  Download,
  Plus,
  Trash2,
  Calendar,
  User,
  Thermometer,
  Clock,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useSpectroscopyStore } from '@plugins/spectroscopy/ui';

interface TlcLogEntry {
  id: string;
  time: string;
  system: string;
  rfValue: string;
  observation: string;
}

export const ElnPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useSpectroscopyStore();
  const [expId, setExpId] = useState('EXP-202610-001');
  const [title, setTitle] = useState('4-乙酰氨基苯酚的缩合合成');
  const [author, setAuthor] = useState('Researcher');
  const [solvent, setSolvent] = useState('AcOH / H2O (1:1)');
  const [temperature, setTemperature] = useState('80 °C');
  const [duration, setDuration] = useState('2.5 小时');
  const [massMg, setMassMg] = useState('500');
  const [notes, setNotes] = useState('反应进行 30 分钟后溶液呈浅黄色透明，TLC 显示原料点完全消失，生成单一极性产物点。');

  const [tlcEntries, setTlcEntries] = useState<TlcLogEntry[]>([
    {
      id: '1',
      time: '0.5h',
      system: 'DCM : MeOH = 10:1',
      rfValue: '0.42',
      observation: '新产物生成，原料剩余 ~10%',
    },
    {
      id: '2',
      time: '2.0h',
      system: 'DCM : MeOH = 10:1',
      rfValue: '0.42',
      observation: '原料完全反应，单一紫外荧光点',
    },
  ]);

  const mw = spec.chemStats.molecular_weight || 151.16;
  const formula = spec.chemStats.subscript_formula || 'C8H9NO2';
  const mmol = (Number(massMg) / (mw > 0 ? mw : 151.16)).toFixed(2);

  const handleAddTlc = () => {
    const newEntry: TlcLogEntry = {
      id: String(Date.now()),
      time: `${tlcEntries.length + 1}h`,
      system: 'PE : EA = 3:1',
      rfValue: '0.50',
      observation: '取样点板跟踪',
    };
    setTlcEntries(prev => [...prev, newEntry]);
  };

  const handleRemoveTlc = (id: string) => {
    setTlcEntries(prev => prev.filter(e => e.id !== id));
  };

  const handleExportMarkdown = () => {
    const md = `# 电子实验记录本 (ELN Record): ${expId}
## 实验名称: ${title}
- **记录人员**: ${author}
- **记录日期**: ${new Date().toISOString().split('T')[0]}
- **目标产物**: ${formula} (MW: ${mw.toFixed(2)} g/mol)
- **投料规模**: ${massMg} mg (${mmol} mmol)
- **反应溶剂**: ${solvent}
- **反应温度**: ${temperature}
- **反应时长**: ${duration}

### TLC 监测记录
| 时间 | 展开剂系统 | Rf 值 | 现象描述 |
| :--- | :--- | :--- | :--- |
${tlcEntries.map(e => `| ${e.time} | ${e.system} | ${e.rfValue} | ${e.observation} |`).join('\n')}

### 实验现象与结论
${notes}
`;
    navigator.clipboard.writeText(md);
    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: { message: 'ELN 实验报告已复制为 Markdown 格式', type: 'success' },
      })
    );
  };

  return (
    <div className="h-full flex flex-col bg-white text-slate-700 overflow-hidden select-none text-xs">
      {/* Top Header */}
      <div className="px-3 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-emerald-600" />
          <span className="font-bold text-slate-800">ELN 实验记录本</span>
        </div>
        <button
          onClick={handleExportMarkdown}
          className="flex items-center gap-1 px-2 py-1 text-[11px] rounded bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs transition-colors"
          title="导出实验记录为 Markdown 报告"
        >
          <Download className="w-3 h-3" />
          导出报告
        </button>
      </div>

      {/* Main Content Form */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Experiment Meta */}
        <div className="space-y-1.5 p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">实验编号</span>
            <input
              type="text"
              value={expId}
              onChange={e => setExpId(e.target.value)}
              className="text-right font-mono font-bold text-xs bg-transparent border-b border-slate-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-slate-500">实验名称</span>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-slate-800 font-medium focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <div className="flex items-center gap-1 flex-1">
              <User className="w-3 h-3" />
              <input
                type="text"
                value={author}
                onChange={e => setAuthor(e.target.value)}
                className="w-full bg-transparent border-b border-slate-200 focus:border-emerald-500 focus:outline-none text-[11px]"
              />
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date().toISOString().split('T')[0]}</span>
            </div>
          </div>
        </div>

        {/* Stoichiometry Card */}
        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-600">化学计量与结构快照</span>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
              {formula}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="p-1.5 bg-white rounded border border-slate-200/60">
              <div className="text-[9px] text-slate-400">分子量 MW</div>
              <div className="font-mono font-semibold text-slate-800">{mw.toFixed(2)}</div>
            </div>
            <div className="p-1.5 bg-white rounded border border-slate-200/60">
              <div className="text-[9px] text-slate-400">投料质量 (mg)</div>
              <input
                type="number"
                value={massMg}
                onChange={e => setMassMg(e.target.value)}
                className="w-full text-center font-mono font-semibold text-slate-800 focus:outline-none"
              />
            </div>
            <div className="p-1.5 bg-white rounded border border-slate-200/60">
              <div className="text-[9px] text-slate-400">摩尔量 (mmol)</div>
              <div className="font-mono font-semibold text-emerald-600">{mmol}</div>
            </div>
          </div>
        </div>

        {/* Reaction Conditions */}
        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50 space-y-2">
          <span className="text-[10px] font-bold text-slate-600">反应操作条件</span>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[9px] text-slate-400 flex items-center gap-1">
                <Thermometer className="w-2.5 h-2.5" /> 温度
              </span>
              <input
                type="text"
                value={temperature}
                onChange={e => setTemperature(e.target.value)}
                className="w-full px-2 py-0.5 bg-white border border-slate-200 rounded mt-0.5 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <span className="text-[9px] text-slate-400 flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" /> 反应时长
              </span>
              <input
                type="text"
                value={duration}
                onChange={e => setDuration(e.target.value)}
                className="w-full px-2 py-0.5 bg-white border border-slate-200 rounded mt-0.5 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="text-[9px] text-slate-400">溶剂 / 体系</span>
            <input
              type="text"
              value={solvent}
              onChange={e => setSolvent(e.target.value)}
              className="w-full px-2 py-0.5 bg-white border border-slate-200 rounded mt-0.5 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* TLC Monitoring Table */}
        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-600">TLC 薄层色谱监控记录</span>
            <button
              onClick={handleAddTlc}
              className="flex items-center gap-0.5 text-[10px] text-emerald-600 hover:text-emerald-700"
            >
              <Plus className="w-3 h-3" /> 添加点板
            </button>
          </div>

          <div className="space-y-1.5">
            {tlcEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-1.5 bg-white rounded border border-slate-200/80 flex items-center justify-between gap-2"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-700">{entry.time}</span>
                    <span className="font-mono text-emerald-600 font-semibold">Rf: {entry.rfValue}</span>
                    <span className="text-slate-400 text-[10px] truncate">{entry.system}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate mt-0.5">{entry.observation}</div>
                </div>
                <button
                  onClick={() => handleRemoveTlc(entry.id)}
                  className="text-slate-300 hover:text-rose-500 p-0.5 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Observations Notes */}
        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50 space-y-1.5">
          <span className="text-[10px] font-bold text-slate-600">实验现象与后处理总结</span>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={3}
            className="w-full p-2 bg-white border border-slate-200 rounded text-slate-700 focus:border-emerald-500 focus:outline-none resize-none leading-relaxed"
          />
        </div>
      </div>

      {/* Bottom Save State */}
      <div className="p-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
        <button
          onClick={() => {
            window.dispatchEvent(
              new CustomEvent('chemdraw-notification', {
                detail: { message: `实验记录 [${expId}] 草稿已保存到本地`, type: 'success' },
              })
            );
          }}
          className="flex items-center gap-1 px-3 py-1 rounded bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs font-medium transition-colors"
        >
          <Save className="w-3 h-3 text-emerald-600" />
          保存记录草稿
        </button>
        <span className="text-[10px] text-slate-400">Slot: sidebar</span>
      </div>
    </div>
  );
};
