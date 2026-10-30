import React, { useState, useEffect } from 'react';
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
  Check,
  FileSpreadsheet,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useStructureAnalysisStore } from '@plugins/structure_analysis/ui';

interface TlcLogEntry {
  id: string;
  time: string;
  system: string;
  rfValue: string;
  observation: string;
}

interface ElnExperimentRecord {
  id: string;
  title: string;
  author: string;
  date: string;
  solvent: string;
  temperature: string;
  duration: string;
  massMg: string;
  notes: string;
  formula: string;
  mw: number;
  tlcEntries: TlcLogEntry[];
}

const LOCAL_STORAGE_KEY = 'chemdraw_eln_records_v1';

export const ElnPanel: React.FC = () => {
  const store = useDocumentStore();
  const spec = useStructureAnalysisStore();

  const [records, setRecords] = useState<ElnExperimentRecord[]>([]);
  const [selectedExpId, setSelectedExpId] = useState<string>('');

  const [expId, setExpId] = useState('EXP-202610-001');
  const [title, setTitle] = useState('目标化合物缩合反应记录');
  const [author, setAuthor] = useState('Researcher');
  const [solvent, setSolvent] = useState('DCM / MeOH (10:1)');
  const [temperature, setTemperature] = useState('25 °C');
  const [duration, setDuration] = useState('2.0 小时');
  const [massMg, setMassMg] = useState('500');
  const [notes, setNotes] = useState('室温搅拌下反应逐渐澄清，TLC 显示原料点完全转化，析出白色结晶性固体。');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [tlcEntries, setTlcEntries] = useState<TlcLogEntry[]>([
    {
      id: '1',
      time: '0.5h',
      system: 'PE : EA = 3:1',
      rfValue: '0.35',
      observation: '原料点剩余 ~20%，新产物点生成',
    },
    {
      id: '2',
      time: '2.0h',
      system: 'PE : EA = 3:1',
      rfValue: '0.35',
      observation: '原料完全消失，单一产物荧光斑点',
    },
  ]);

  const mw = spec.chemStats.molecular_weight || 151.16;
  const formula = spec.chemStats.subscript_formula || 'C8H9NO2';
  const mmol = (Number(massMg) / (mw > 0 ? mw : 151.16)).toFixed(2);

  // Load saved experiments from storage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ElnExperimentRecord[];
        if (parsed.length > 0) {
          setRecords(parsed);
          setSelectedExpId(parsed[0].id);
          loadRecordIntoForm(parsed[0]);
        }
      }
    } catch {
      // fallback
    }
  }, []);

  const loadRecordIntoForm = (rec: ElnExperimentRecord) => {
    setExpId(rec.id);
    setTitle(rec.title);
    setAuthor(rec.author);
    setSolvent(rec.solvent);
    setTemperature(rec.temperature);
    setDuration(rec.duration);
    setMassMg(rec.massMg);
    setNotes(rec.notes);
    setTlcEntries(rec.tlcEntries || []);
  };

  const handleSaveExperiment = () => {
    const currentRec: ElnExperimentRecord = {
      id: expId,
      title,
      author,
      date: new Date().toLocaleDateString(),
      solvent,
      temperature,
      duration,
      massMg,
      notes,
      formula,
      mw,
      tlcEntries,
    };

    const exists = records.some(r => r.id === expId);
    let updated: ElnExperimentRecord[];
    if (exists) {
      updated = records.map(r => (r.id === expId ? currentRec : r));
    } else {
      updated = [currentRec, ...records];
    }

    setRecords(updated);
    setSelectedExpId(expId);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `电子实验记录 [${expId}: ${title}] 已持久化保存`,
          type: 'success',
        },
      })
    );
  };

  const handleCreateNew = () => {
    const newId = `EXP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(records.length + 1).padStart(3, '0')}`;
    setExpId(newId);
    setTitle('新有机反应批次');
    setNotes('在此输入反应操作步骤、现象观察与后处理纯化记录...');
    setTlcEntries([]);
  };

  const handleDeleteRecord = (id: string) => {
    const updated = records.filter(r => r.id !== id);
    setRecords(updated);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleAddTlc = () => {
    const newEntry: TlcLogEntry = {
      id: String(Date.now()),
      time: `${tlcEntries.length + 1}h`,
      system: solvent,
      rfValue: '0.45',
      observation: '监测点位正常',
    };
    setTlcEntries(prev => [...prev, newEntry]);
  };

  const handleExportReport = () => {
    const text = [
      `# 电子实验记录本 (ELN) - ${expId}`,
      `**实验名称**: ${title}`,
      `**实验人员**: ${author} | **日期**: ${new Date().toLocaleDateString()}`,
      `----------------------------------------------------`,
      `### 目标化学品理化数据`,
      `- 分子式: ${formula}`,
      `- 分子量 (MW): ${mw.toFixed(3)} g/mol`,
      `- 投料质量: ${massMg} mg (${mmol} mmol)`,
      ``,
      `### 反应工艺参数`,
      `- 溶剂体系: ${solvent}`,
      `- 反应温度: ${temperature}`,
      `- 反应时长: ${duration}`,
      ``,
      `### 实验步骤与现象记录`,
      `${notes}`,
      ``,
      `### 反应过程监测 (TLC 跟踪表)`,
      `| 取样时间 | 展开剂体系 | Rf 值 | 现象观察 |`,
      `| :--- | :--- | :--- | :--- |`,
      ...tlcEntries.map(t => `| ${t.time} | ${t.system} | ${t.rfValue} | ${t.observation} |`),
    ].join('\n');

    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${expId}_experiment_report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white select-none text-xs overflow-hidden">
      {/* Top Header */}
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">电子实验记录本 (ELN)</span>
          <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono">
            {records.length} 篇存档
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCreateNew}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 flex items-center gap-1 text-[11px] font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-sky-600" />
            <span>新建实验</span>
          </button>
          <button
            onClick={handleSaveExperiment}
            className="px-2.5 py-1 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded font-semibold flex items-center gap-1 text-[11px] transition-colors shadow-2xs"
          >
            {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{savedSuccess ? '已持久化保存' : '保存记录'}</span>
          </button>
          <button
            onClick={handleExportReport}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 flex items-center gap-1 text-[11px] font-medium transition-colors"
            title="导出为 Markdown 实验报告"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>导出 MD</span>
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar list of saved records */}
        {records.length > 0 && (
          <div className="w-48 border-r border-slate-200 bg-slate-50/70 p-1.5 overflow-y-auto space-y-1 shrink-0">
            <div className="text-[10px] font-bold text-slate-400 px-1 mb-1">历史实验归档:</div>
            {records.map(r => (
              <div
                key={r.id}
                onClick={() => {
                  setSelectedExpId(r.id);
                  loadRecordIntoForm(r);
                }}
                className={`p-1.5 rounded border text-left cursor-pointer transition-colors group flex items-center justify-between ${
                  selectedExpId === r.id
                    ? 'bg-sky-50 border-sky-300 text-sky-800 font-semibold'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <div className="truncate flex-1 min-w-0 pr-1">
                  <div className="text-[11px] truncate">{r.title}</div>
                  <div className="text-[9px] text-slate-400 font-mono">{r.id} · {r.date}</div>
                </div>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleDeleteRecord(r.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-rose-600 rounded"
                  title="删除此记录"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Form Editor */}
        <div className="flex-1 p-3 overflow-y-auto space-y-3">
          {/* Row 1: ID, Title, Author */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">实验编号 (Exp ID):</label>
              <input
                type="text"
                value={expId}
                onChange={e => setExpId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-800 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">实验名称 (Title):</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 font-medium text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>

          {/* Molecule Live Binding Banner */}
          <div className="p-2 bg-sky-50/70 border border-sky-200 rounded-lg flex items-center justify-between text-sky-900">
            <div className="flex items-center gap-3">
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">目标化学式: </span>
                <span className="font-bold font-mono">{formula}</span>
              </div>
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">分子量 (MW): </span>
                <span className="font-bold font-mono">{mw.toFixed(3)}</span>
              </div>
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">投料量: </span>
                <span className="font-bold font-mono">{massMg} mg ({mmol} mmol)</span>
              </div>
            </div>
            <span className="text-[9px] bg-sky-200/70 text-sky-800 px-1.5 py-0.5 rounded font-medium">
              实时画布联动
            </span>
          </div>

          {/* Reaction Parameters */}
          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">溶剂体系 (Solvent):</label>
              <input
                type="text"
                value={solvent}
                onChange={e => setSolvent(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">反应温度 (Temp):</label>
              <input
                type="text"
                value={temperature}
                onChange={e => setTemperature(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">反应时长 (Duration):</label>
              <input
                type="text"
                value={duration}
                onChange={e => setDuration(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">投料质量 (mg):</label>
              <input
                type="text"
                value={massMg}
                onChange={e => setMassMg(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>

          {/* Notes Textarea */}
          <div className="space-y-0.5">
            <label className="text-[10px] text-slate-500 font-semibold">实验过程记录与后处理现象 (Procedure & Notes):</label>
            <textarea
              rows={4}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400 leading-relaxed"
            />
          </div>

          {/* TLC Tracking Table */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-600">反应过程监测跟踪表 (TLC Tracking):</span>
              <button
                onClick={handleAddTlc}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] flex items-center gap-1 font-medium"
              >
                <Plus className="w-3 h-3 text-sky-600" />
                <span>添加取样点</span>
              </button>
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-[11px] text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                  <tr>
                    <th className="p-1.5 w-20">取样时间</th>
                    <th className="p-1.5 w-36">展开体系</th>
                    <th className="p-1.5 w-20">Rf 迁移率</th>
                    <th className="p-1.5">现象观察</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tlcEntries.map((t, idx) => (
                    <tr key={t.id} className="hover:bg-slate-50/50">
                      <td className="p-1 font-mono text-slate-700">
                        <input
                          type="text"
                          value={t.time}
                          onChange={e => {
                            const val = e.target.value;
                            setTlcEntries(prev => prev.map((item, i) => (i === idx ? { ...item, time: val } : item)));
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 text-slate-700">
                        <input
                          type="text"
                          value={t.system}
                          onChange={e => {
                            const val = e.target.value;
                            setTlcEntries(prev => prev.map((item, i) => (i === idx ? { ...item, system: val } : item)));
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 font-mono text-slate-700 font-bold">
                        <input
                          type="text"
                          value={t.rfValue}
                          onChange={e => {
                            const val = e.target.value;
                            setTlcEntries(prev => prev.map((item, i) => (i === idx ? { ...item, rfValue: val } : item)));
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 text-slate-600">
                        <input
                          type="text"
                          value={t.observation}
                          onChange={e => {
                            const val = e.target.value;
                            setTlcEntries(prev => prev.map((item, i) => (i === idx ? { ...item, observation: val } : item)));
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
