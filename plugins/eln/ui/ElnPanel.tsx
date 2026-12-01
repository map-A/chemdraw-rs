import React, { useState, useEffect } from 'react';
import {
  BookMarked,
  Save,
  Download,
  Plus,
  Trash2,
  Check,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docCalculateStoichiometry } from '@/api';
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
  const { t } = useTranslation();
  const spec = useStructureAnalysisStore();

  const [records, setRecords] = useState<ElnExperimentRecord[]>([]);
  const [selectedExpId, setSelectedExpId] = useState<string>('');

  const [expId, setExpId] = useState('EXP-202610-001');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('Researcher');
  const [solvent, setSolvent] = useState('DCM / MeOH (10:1)');
  const [temperature, setTemperature] = useState('25 °C');
  const [duration, setDuration] = useState('2.0 h');
  const [massMg, setMassMg] = useState('500');
  const [mmolStr, setMmolStr] = useState('0.00');
  const [notes, setNotes] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [tlcEntries, setTlcEntries] = useState<TlcLogEntry[]>([
    {
      id: '1',
      time: '0.5h',
      system: 'PE : EA = 3:1',
      rfValue: '0.35',
      observation: 'SM ~20%',
    },
    {
      id: '2',
      time: '2.0h',
      system: 'PE : EA = 3:1',
      rfValue: '0.35',
      observation: 'Complete conversion',
    },
  ]);

  const mw = spec.chemStats.molecular_weight || 0;
  const formula = spec.chemStats.subscript_formula || '—';
  const docId = store.activeDoc?.id || '';

  useEffect(() => {
    let active = true;
    const scaleVal = parseFloat(massMg);
    if (!docId || !Number.isFinite(scaleVal) || scaleVal <= 0) {
      setMmolStr('0.00');
      return;
    }
    void docCalculateStoichiometry(docId, scaleVal, null)
      .then((rep) => {
        if (!active) return;
        const first = rep?.components[0];
        setMmolStr(first ? first.mmol.toFixed(2) : '0.00');
      })
      .catch(() => {
        if (active) setMmolStr('0.00');
      });
    return () => {
      active = false;
    };
  }, [docId, massMg, store.molecule]);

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
      // ignore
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
    const effectiveTitle = title || t('plugin_eln.default_title', 'Organic Reaction Batch');
    const currentRec: ElnExperimentRecord = {
      id: expId,
      title: effectiveTitle,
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

    const exists = records.some((r) => r.id === expId);
    const updated = exists
      ? records.map((r) => (r.id === expId ? currentRec : r))
      : [currentRec, ...records];

    setRecords(updated);
    setSelectedExpId(expId);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
    notificationService.success(
      t('plugin_eln.saved_toast', 'Saved ELN record [{id}]', { id: expId })
    );
  };

  const handleCreateNew = () => {
    const newId = `EXP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(records.length + 1).padStart(3, '0')}`;
    setExpId(newId);
    setTitle(t('plugin_eln.default_title', 'Organic Reaction Batch'));
    setNotes('');
    setTlcEntries([]);
  };

  const handleDeleteRecord = (id: string) => {
    const updated = records.filter((r) => r.id !== id);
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
      observation: '',
    };
    setTlcEntries((prev) => [...prev, newEntry]);
  };

  const handleExportReport = () => {
    const effectiveTitle = title || t('plugin_eln.default_title', 'Organic Reaction Batch');
    const text = [
      `# ELN - ${expId}`,
      `**${t('plugin_eln.exp_title', 'Title')}**: ${effectiveTitle}`,
      `**${t('plugin_eln.author', 'Author')}**: ${author} | **${t('plugin_eln.date', 'Date')}**: ${new Date().toLocaleDateString()}`,
      `---`,
      `- ${t('analysis.formula', 'Formula')}: ${formula}`,
      `- ${t('analysis.mw', 'Mol Weight')}: ${mw.toFixed(3)} g/mol`,
      `- ${t('plugin_eln.scale_mass', 'Mass')}: ${massMg} mg (${mmolStr} mmol)`,
      `- ${t('plugin_eln.solvent', 'Solvent')}: ${solvent}`,
      `- ${t('plugin_eln.temperature', 'Temperature')}: ${temperature}`,
      `- ${t('plugin_eln.duration', 'Duration')}: ${duration}`,
      ``,
      `### ${t('plugin_eln.procedure_notes', 'Procedure & Notes')}`,
      notes || '—',
      ``,
      `### ${t('plugin_eln.tlc_tracking', 'TLC Tracking')}`,
      `| ${t('plugin_eln.col_time', 'Time')} | ${t('plugin_eln.col_system', 'System')} | Rf | ${t('plugin_eln.col_obs', 'Observation')} |`,
      `| :--- | :--- | :--- | :--- |`,
      ...tlcEntries.map((item) => `| ${item.time} | ${item.system} | ${item.rfValue} | ${item.observation} |`),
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
      <div className="p-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800">
            {t('plugin_eln.title', 'Electronic Lab Notebook (ELN)')}
          </span>
          <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-mono">
            {t('plugin_eln.archive_count', '{count} saved', { count: records.length })}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCreateNew}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 flex items-center gap-1 text-[11px] font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-sky-600" />
            <span>{t('plugin_eln.new_exp', 'New')}</span>
          </button>
          <button
            onClick={handleSaveExperiment}
            className="px-2.5 py-1 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded font-semibold flex items-center gap-1 text-[11px] transition-colors shadow-2xs"
          >
            {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>
              {savedSuccess ? t('plugin_eln.saved', 'Saved') : t('common.save', 'Save')}
            </span>
          </button>
          <button
            onClick={handleExportReport}
            className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-700 flex items-center gap-1 text-[11px] font-medium transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>{t('plugin_eln.export_md', 'Export MD')}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {records.length > 0 && (
          <div className="w-48 border-r border-slate-200 bg-slate-50/70 p-1.5 overflow-y-auto space-y-1 shrink-0">
            <div className="text-[10px] font-bold text-slate-400 px-1 mb-1">
              {t('plugin_eln.archived_list', 'Archived Experiments:')}
            </div>
            {records.map((r) => (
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
                  <div className="text-[9px] text-slate-400 font-mono">
                    {r.id} · {r.date}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteRecord(r.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-rose-600 rounded"
                  title={t('common.delete', 'Delete')}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex-1 p-3 overflow-y-auto space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.exp_id', 'Experiment ID:')}
              </label>
              <input
                type="text"
                value={expId}
                onChange={(e) => setExpId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-800 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.exp_title', 'Experiment Title:')}
              </label>
              <input
                type="text"
                value={title}
                placeholder={t('plugin_eln.default_title', 'Organic Reaction Batch')}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 font-medium text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>

          <div className="p-2 bg-sky-50/70 border border-sky-200 rounded-lg flex items-center justify-between text-sky-900">
            <div className="flex items-center gap-3">
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">
                  {t('analysis.formula', 'Formula')}:{' '}
                </span>
                <span className="font-bold font-mono">{formula}</span>
              </div>
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">MW: </span>
                <span className="font-bold font-mono">{mw > 0 ? mw.toFixed(3) : '—'}</span>
              </div>
              <div>
                <span className="text-[10px] text-sky-600 font-semibold">
                  {t('plugin_eln.scale_mass', 'Scale')}:{' '}
                </span>
                <span className="font-bold font-mono">
                  {massMg} mg ({mmolStr} mmol)
                </span>
              </div>
            </div>
            <span className="text-[9px] bg-sky-200/70 text-sky-800 px-1.5 py-0.5 rounded font-medium">
              {t('plugin_eln.live_sync', 'Live Sync')}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.solvent', 'Solvent:')}
              </label>
              <input
                type="text"
                value={solvent}
                onChange={(e) => setSolvent(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.temperature', 'Temp:')}
              </label>
              <input
                type="text"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.duration', 'Duration:')}
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
                {t('plugin_eln.scale_mg', 'Mass (mg):')}
              </label>
              <input
                type="text"
                value={massMg}
                onChange={(e) => setMassMg(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
            </div>
          </div>

          <div className="space-y-0.5">
            <label className="text-[10px] text-slate-500 font-semibold">
              {t('plugin_eln.procedure_notes', 'Procedure & Observations:')}
            </label>
            <textarea
              rows={4}
              value={notes}
              placeholder={t(
                'plugin_eln.notes_placeholder',
                'Record reaction procedure, observations, and workup...'
              )}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-sky-400 leading-relaxed"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-600">
                {t('plugin_eln.tlc_tracking', 'TLC Process Tracking:')}
              </span>
              <button
                onClick={handleAddTlc}
                className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] flex items-center gap-1 font-medium"
              >
                <Plus className="w-3 h-3 text-sky-600" />
                <span>{t('plugin_eln.add_point', 'Add Point')}</span>
              </button>
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full text-[11px] text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                  <tr>
                    <th className="p-1.5 w-20">{t('plugin_eln.col_time', 'Time')}</th>
                    <th className="p-1.5 w-36">{t('plugin_eln.col_system', 'Eluent')}</th>
                    <th className="p-1.5 w-20">Rf</th>
                    <th className="p-1.5">{t('plugin_eln.col_obs', 'Observation')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tlcEntries.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/50">
                      <td className="p-1 font-mono text-slate-700">
                        <input
                          type="text"
                          value={item.time}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTlcEntries((prev) =>
                              prev.map((row, i) => (i === idx ? { ...row, time: val } : row))
                            );
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 text-slate-700">
                        <input
                          type="text"
                          value={item.system}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTlcEntries((prev) =>
                              prev.map((row, i) => (i === idx ? { ...row, system: val } : row))
                            );
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 font-mono text-slate-700 font-bold">
                        <input
                          type="text"
                          value={item.rfValue}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTlcEntries((prev) =>
                              prev.map((row, i) => (i === idx ? { ...row, rfValue: val } : row))
                            );
                          }}
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none"
                        />
                      </td>
                      <td className="p-1 text-slate-600">
                        <input
                          type="text"
                          value={item.observation}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTlcEntries((prev) =>
                              prev.map((row, i) =>
                                i === idx ? { ...row, observation: val } : row
                              )
                            );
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
