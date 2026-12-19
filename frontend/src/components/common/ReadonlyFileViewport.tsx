import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  FolderOpen,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  Image as ImageIcon,
  FileArchive,
  AlertTriangle,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { openWithSystemApp, revealInFileManager } from '../../api';

interface ReadonlyFileViewportProps {
  docId: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const ReadonlyFileViewport: React.FC<ReadonlyFileViewportProps> = ({ docId }) => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const doc = store.getDocument(docId);
  const preview = doc?.readonlyPreview;

  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => {
    if (preview?.kind !== 'text' || preview.text_content === undefined) return [];
    return preview.text_content.split('\n');
  }, [preview?.kind, preview?.text_content]);

  if (!doc || !preview) {
    return (
      <div className="size-full flex items-center justify-center bg-slate-50 text-slate-400 text-xs">
        {t('explorer.preview_unavailable', 'Preview unavailable')}
      </div>
    );
  }

  const handleCopyText = async () => {
    if (!preview.text_content) return;
    try {
      await navigator.clipboard.writeText(preview.text_content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  };

  const handleReveal = () => {
    void revealInFileManager(preview.file_path);
  };

  const handleOpenExternal = () => {
    void openWithSystemApp(preview.file_path);
  };

  return (
    <div className="size-full flex flex-col bg-slate-50 text-slate-700 text-xs overflow-hidden select-none">
      {/* Top Info & Action Bar */}
      <div className="h-9 px-3 bg-white border-b border-slate-200/90 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          {preview.kind === 'image' ? (
            <ImageIcon className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : preview.kind === 'text' ? (
            <FileText className="w-4 h-4 text-sky-600 shrink-0" />
          ) : (
            <FileArchive className="w-4 h-4 text-amber-600 shrink-0" />
          )}
          <span className="font-semibold text-slate-800 truncate">{preview.file_name}</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-mono text-[10px] uppercase shrink-0">
            {preview.language || preview.mime_type}
          </span>
          <span className="text-[11px] text-slate-400 font-mono shrink-0">
            {formatBytes(preview.size)}
          </span>
          {preview.kind === 'text' && preview.line_count !== undefined && (
            <span className="text-[11px] text-slate-400 font-mono shrink-0">
              · {t('explorer.preview_lines', '{count} lines', { count: preview.line_count })}
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200/80 text-[10px] font-medium shrink-0">
            {t('explorer.readonly_badge', 'Read-Only')}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {preview.kind === 'image' && (
            <div className="flex items-center gap-0.5 mr-1.5 pr-1.5 border-r border-slate-200">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.1, Number((z - 0.25).toFixed(2))))}
                className="p-1 rounded hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                title={t('explorer.zoom_out', 'Zoom Out')}
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 font-mono text-[11px] text-slate-600">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(8, Number((z + 0.25).toFixed(2))))}
                className="p-1 rounded hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                title={t('explorer.zoom_in', 'Zoom In')}
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="p-1 rounded hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                title={t('explorer.zoom_reset', 'Reset Zoom')}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {preview.kind === 'text' && (
            <button
              type="button"
              onClick={() => void handleCopyText()}
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title={t('action.copy', 'Copy')}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? t('explorer.copied', 'Copied') : t('action.copy', 'Copy')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReveal}
            className="flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            title={t('explorer.reveal_in_finder', 'Reveal in Finder')}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>{t('explorer.reveal_short', 'Reveal')}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenExternal}
            className="flex items-center gap-1 px-2 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200/80 font-medium transition-colors cursor-pointer"
            title={t('explorer.open_external', 'Open with Default App')}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{t('explorer.open_external', 'Open with Default App')}</span>
          </button>
        </div>
      </div>

      {preview.truncated && preview.kind === 'text' && (
        <div className="px-3 py-1.5 bg-amber-50 border-b border-amber-200/80 text-amber-800 flex items-center gap-1.5 text-[11px] shrink-0">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>
            {t(
              'explorer.preview_truncated_notice',
              'Large file truncated for fast preview (showing first 256 KB). Open externally to view full file.'
            )}
          </span>
        </div>
      )}

      {/* Viewport Body */}
      {preview.kind === 'image' && preview.data_base64 ? (
        <div
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              const delta = e.deltaY < 0 ? 0.15 : -0.15;
              setZoom((z) => Math.max(0.1, Math.min(8, Number((z + delta).toFixed(2)))));
            }
          }}
          className="flex-1 overflow-auto flex items-center justify-center p-6 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"
        >
          <img
            src={`data:${preview.mime_type};base64,${preview.data_base64}`}
            alt={preview.file_name}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="max-w-full max-h-full object-contain rounded shadow-sm bg-white transition-transform duration-75"
            draggable={false}
          />
        </div>
      ) : preview.kind === 'text' ? (
        <div className="flex-1 overflow-auto bg-white font-mono text-xs leading-5 select-text">
          <div className="min-w-full inline-block py-2">
            {lines.map((line, idx) => (
              <div key={idx} className="flex hover:bg-slate-50/90 px-2">
                <span className="w-12 pr-3 text-right text-slate-400 select-none shrink-0 border-r border-slate-100 mr-3">
                  {idx + 1}
                </span>
                <span className="whitespace-pre text-slate-800">{line || ' '}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-sm w-full bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-600">
              <FileArchive className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800 break-all">{preview.file_name}</div>
              <div className="text-[11px] text-slate-400 mt-1">
                {preview.mime_type} · {formatBytes(preview.size)}
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t(
                'explorer.binary_preview_desc',
                'This binary or document format cannot be rendered inline. You can open it with your system default application or reveal it in Finder.'
              )}
            </p>
            <div className="flex items-center gap-2 pt-1 w-full">
              <button
                type="button"
                onClick={handleReveal}
                className="flex-1 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>{t('explorer.reveal_in_finder', 'Reveal in Finder')}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenExternal}
                className="flex-1 py-2 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-medium flex items-center justify-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t('explorer.open_external_short', 'Open Externally')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
