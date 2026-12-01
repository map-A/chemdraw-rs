import React, { useState, useEffect, useCallback } from 'react';
import {
  Clipboard,
  X,
  RefreshCw,
  Copy,
  PlusCircle,
  Eye,
  FileCode,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { previewClipboardChemical, type ClipboardPreviewDto } from '@/api';

export const ClipboardModal: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'image' | 'text'>('image');
  const [rawText, setRawText] = useState('');
  const [preview, setPreview] = useState<ClipboardPreviewDto | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const inspectText = useCallback(
    async (text: string) => {
      if (!text.trim()) {
        setPreview(null);
        return;
      }
      try {
        const res = await previewClipboardChemical(text);
        setPreview(res);
      } catch {
        setPreview(null);
      }
    },
    []
  );

  const fetchClipboard = useCallback(async () => {
    try {
      if (navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        setRawText(text);
        await inspectText(text);
        setStatusMessage(t('plugin_clipboard.synced', 'Synced latest system clipboard data'));
      }
    } catch {
      setStatusMessage(
        t('plugin_clipboard.restricted', 'Direct system clipboard access restricted')
      );
    }
  }, [inspectText, t]);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      void fetchClipboard();
    };
    window.addEventListener('chemdraw-open-clipboard-modal', handleOpen);
    return () => window.removeEventListener('chemdraw-open-clipboard-modal', handleOpen);
  }, [fetchClipboard]);

  if (!isOpen) return null;

  const handleInsertToCanvas = async () => {
    if (!rawText.trim()) return;
    const ok = await store.pasteSmiles(rawText.trim());
    if (ok) {
      setStatusMessage(t('plugin_clipboard.inserted', 'Inserted clipboard structure onto canvas'));
      setTimeout(() => setIsOpen(false), 200);
    }
  };

  const handleCopySource = () => {
    if (rawText) {
      void navigator.clipboard?.writeText(rawText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    }
  };

  const mimeType = preview?.detected_format || (rawText.trim() ? 'text/plain' : 'clipboard/empty');

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200/90 w-full max-w-2xl overflow-hidden flex flex-col select-none animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <Clipboard className="w-4 h-4 text-sky-600" />
            <span>{t('plugin_clipboard.title', 'Show Clipboard')}</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2.5 bg-sky-50/50 border-b border-sky-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="font-semibold text-sky-900">
              {t('plugin_clipboard.format_label', 'Clipboard Format:')}
            </span>
            <code className="bg-sky-100/70 text-sky-800 px-2 py-0.5 rounded font-mono text-[11px] font-medium border border-sky-200">
              {mimeType}
            </code>
            <span className="text-slate-400">|</span>
            <span className="text-slate-500">
              {t('plugin_clipboard.char_count', 'Length: {count} chars', {
                count: rawText.length,
              })}
            </span>
          </div>
          <button
            onClick={fetchClipboard}
            className="flex items-center gap-1 text-sky-700 hover:text-sky-900 font-medium hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t('common.refresh', 'Refresh')}</span>
          </button>
        </div>

        <div className="flex border-b border-slate-200 px-5 bg-slate-50/40 gap-1 pt-2">
          <button
            onClick={() => setActiveTab('image')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors ${
              activeTab === 'image'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold border-b-transparent -mb-[1px]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t('plugin_clipboard.tab_preview', 'Vector Preview')}</span>
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-t-lg border-t border-x transition-colors ${
              activeTab === 'text'
                ? 'bg-white border-slate-200 text-sky-600 font-semibold border-b-transparent -mb-[1px]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>{t('plugin_clipboard.tab_source', 'Raw Source')}</span>
          </button>
        </div>

        <div className="p-5 flex-1 min-h-[260px] max-h-[380px] overflow-auto bg-white flex flex-col">
          {activeTab === 'image' ? (
            <div className="flex-1 flex flex-col items-center justify-center p-4 rounded-lg border border-dashed border-slate-200 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-[size:16px_16px] relative min-h-[200px]">
              {preview && preview.valid && preview.atom_count > 0 ? (
                <div className="flex flex-col items-center gap-2">
                  {preview.preview_svg && (
                    <div
                      className="p-4 bg-white/90 backdrop-blur-xs rounded-xl shadow-xs border border-slate-200/80 flex items-center justify-center max-w-80 max-h-48 overflow-hidden"
                      dangerouslySetInnerHTML={{ __html: preview.preview_svg }}
                    />
                  )}
                  <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {t(
                        'plugin_clipboard.detected_topology',
                        'Detected topology: {atoms} atoms, {bonds} bonds ({formula})',
                        {
                          atoms: preview.atom_count,
                          bonds: preview.bond_count,
                          formula: preview.formula || '—',
                        }
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                  <AlertCircle className="w-8 h-8 text-slate-300" />
                  <span>
                    {t(
                      'plugin_clipboard.no_vector',
                      'Clipboard does not contain renderable 2D molecular data'
                    )}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {t(
                      'plugin_clipboard.switch_source_hint',
                      'Switch to Raw Source tab to inspect plain text'
                    )}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>{t('plugin_clipboard.source_label', 'Chemical Interchange Stream:')}</span>
                <button
                  onClick={handleCopySource}
                  className="flex items-center gap-1 text-slate-600 hover:text-sky-600 font-medium px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  {isCopied ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>
                    {isCopied ? t('common.copied', 'Copied') : t('common.copy', 'Copy')}
                  </span>
                </button>
              </div>
              <textarea
                value={rawText}
                onChange={(e) => {
                  setRawText(e.target.value);
                  void inspectText(e.target.value);
                }}
                placeholder={t('plugin_clipboard.empty_placeholder', 'No clipboard text...')}
                className="flex-1 min-h-[180px] p-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden resize-none select-text"
              />
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between text-xs">
          <div className="text-slate-500 italic">
            {statusMessage || t('plugin_clipboard.ready', 'Clipboard monitor ready')}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleInsertToCanvas}
              disabled={!rawText.trim()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700 shadow-xs transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>{t('plugin_clipboard.insert_canvas', 'Insert to Canvas')}</span>
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
            >
              {t('common.close', 'Close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
