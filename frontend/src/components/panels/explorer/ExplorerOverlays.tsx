import React, { useEffect, useRef } from 'react';
import {
  Atom,
  FlaskConical,
  Dna,
  Sparkles,
  FileText,
  FileCode,
  FileJson,
  FileSpreadsheet,
  FileImage,
  FileArchive,
  File as GenericFileIcon,
  FilePlus,
  FolderPlus,
  FolderOpen,
  SplitSquareHorizontal,
  Scissors,
  Copy,
  ClipboardPaste,
  Files,
  Edit3,
  Trash2,
  AlertTriangle,
  Search,
  RefreshCw,
  Check,
  ArrowUpAZ,
  ArrowDownZA,
} from 'lucide-react';
import { useTranslation } from '../../../i18n';
import {
  getFileIconDescriptor,
  type ExplorerSortMode,
  type FileNode,
} from './explorerUtils';

export const FileSemanticIcon: React.FC<{
  name: string;
  format?: string;
  className?: string;
}> = ({ name, format, className = 'w-3.5 h-3.5 shrink-0' }) => {
  const { kind, colorClass } = getFileIconDescriptor(name, format);
  const cls = `${className} ${colorClass}`;

  switch (kind) {
    case 'xcdx':
      return <Atom className={cls} />;
    case 'chem':
      return <FlaskConical className={cls} />;
    case 'mol':
      return <Dna className={cls} />;
    case 'stationery':
      return <Sparkles className={cls} />;
    case 'markdown':
      return <FileText className={cls} />;
    case 'python':
    case 'code':
      return <FileCode className={cls} />;
    case 'json':
      return <FileJson className={cls} />;
    case 'table':
      return <FileSpreadsheet className={cls} />;
    case 'image':
      return <FileImage className={cls} />;
    case 'pdf':
      return <FileText className={cls} />;
    case 'archive':
      return <FileArchive className={cls} />;
    case 'generic':
    default:
      return <GenericFileIcon className={cls} />;
  }
};

export interface ContextMenuTarget {
  x: number;
  y: number;
  /** null means right-clicked empty workspace root background */
  node: FileNode | null;
  selectedCount: number;
}

interface ExplorerNodeContextMenuProps {
  menu: ContextMenuTarget;
  hasClipboard: boolean;
  onClose: () => void;
  onOpen: (node: FileNode) => void;
  onOpenToSide: (node: FileNode) => void;
  onOpenRawText: (node: FileNode) => void;
  onNewFile: (folderPath?: string) => void;
  onNewFolder: (folderPath?: string) => void;
  onFindInFolder: (folderNode: FileNode) => void;
  onRevealInFinder: (targetPath?: string) => void;
  onCut: () => void;
  onCopy: () => void;
  onPaste: (targetFolderPath?: string) => void;
  onDuplicate: () => void;
  onCopyPath: (relative: boolean, targetPath?: string) => void;
  onStartRename: (node: FileNode) => void;
  onDelete: (permanent: boolean) => void;
  onRefresh: () => void;
}

export const ExplorerNodeContextMenu: React.FC<ExplorerNodeContextMenuProps> = ({
  menu,
  hasClipboard,
  onClose,
  onOpen,
  onOpenToSide,
  onOpenRawText,
  onNewFile,
  onNewFolder,
  onFindInFolder,
  onRevealInFinder,
  onCut,
  onCopy,
  onPaste,
  onDuplicate,
  onCopyPath,
  onStartRename,
  onDelete,
  onRefresh,
}) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const menuW = 228;
  const menuH = menu.node ? 390 : 210;
  const clampedX =
    typeof window !== 'undefined' ? Math.max(8, Math.min(menu.x, window.innerWidth - menuW - 8)) : menu.x;
  const clampedY =
    typeof window !== 'undefined' ? Math.max(8, Math.min(menu.y, window.innerHeight - menuH - 8)) : menu.y;

  const node = menu.node;
  const isMulti = menu.selectedCount > 1;
  const canInspectRawText =
    node?.type === 'file' &&
    ['cdxml', 'mol', 'sdf', 'smi', 'smiles', 'md', 'markdown', 'cds'].includes(
      (node.format || node.name.split('.').pop() || '').toLowerCase()
    );

  return (
    <div
      ref={ref}
      style={{ top: `${clampedY}px`, left: `${clampedX}px` }}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-50 w-56 bg-white border border-slate-200/90 rounded-lg shadow-xl py-1 text-xs text-slate-700 select-none animate-in fade-in zoom-in-95 duration-75"
    >
      {!node ? (
        <>
          <button
            type="button"
            onClick={() => {
              onNewFile();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <FilePlus className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.new_file', 'New File')}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              onNewFolder();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <FolderPlus className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.new_folder', 'New Folder')}</span>
            </span>
          </button>
          {hasClipboard && (
            <>
              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                onClick={() => {
                  onPaste();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span className="flex items-center gap-2">
                  <ClipboardPaste className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('action.paste', 'Paste')}</span>
                </span>
                <kbd className="text-[10px] text-slate-400 font-mono">⌘V</kbd>
              </button>
            </>
          )}
          <div className="my-1 border-t border-slate-100" />
          <button
            type="button"
            onClick={() => {
              onRefresh();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.refresh', 'Refresh Explorer')}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              onRevealInFinder();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <FolderOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.reveal_in_finder', 'Reveal in Finder')}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              onCopyPath(false);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.copy_path', 'Copy Path')}</span>
            </span>
          </button>
        </>
      ) : (
        <>
          {node.type === 'file' && !isMulti && (
            <>
              <button
                type="button"
                onClick={() => {
                  onOpen(node);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left font-medium"
              >
                <span className="flex items-center gap-2">
                  <FileSemanticIcon name={node.name} format={node.format} />
                  <span>{t('action.open', 'Open')}</span>
                </span>
                <kbd className="text-[10px] text-slate-400 font-mono">⌘↓</kbd>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenToSide(node);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span className="flex items-center gap-2">
                  <SplitSquareHorizontal className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('explorer.open_to_side', 'Open to the Side')}</span>
                </span>
              </button>
              {canInspectRawText && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenRawText(node);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
                >
                  <span className="flex items-center gap-2">
                    <FileCode className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t('explorer.open_raw_text', 'Open as Raw Text')}</span>
                  </span>
                </button>
              )}
              <div className="my-1 border-t border-slate-100" />
            </>
          )}

          {node.type === 'folder' && !isMulti && (
            <>
              <button
                type="button"
                onClick={() => {
                  onNewFile(node.path);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span className="flex items-center gap-2">
                  <FilePlus className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('explorer.new_file', 'New File')}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNewFolder(node.path);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span className="flex items-center gap-2">
                  <FolderPlus className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('explorer.new_folder', 'New Folder')}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onFindInFolder(node);
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('explorer.find_in_folder', 'Find in Folder...')}</span>
                </span>
              </button>
              <div className="my-1 border-t border-slate-100" />
            </>
          )}

          <button
            type="button"
            onClick={() => {
              onRevealInFinder(node.path);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <FolderOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.reveal_in_finder', 'Reveal in Finder')}</span>
            </span>
          </button>

          <div className="my-1 border-t border-slate-100" />

          <button
            type="button"
            onClick={() => {
              onCut();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Scissors className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('action.cut', 'Cut')}</span>
            </span>
            <kbd className="text-[10px] text-slate-400 font-mono">⌘X</kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              onCopy();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Copy className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('action.copy', 'Copy')}</span>
            </span>
            <kbd className="text-[10px] text-slate-400 font-mono">⌘C</kbd>
          </button>

          {hasClipboard && (
            <button
              type="button"
              onClick={() => {
                onPaste(node.type === 'folder' ? node.path : undefined);
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <ClipboardPaste className="w-3.5 h-3.5 text-slate-500" />
                <span>{t('action.paste', 'Paste')}</span>
              </span>
              <kbd className="text-[10px] text-slate-400 font-mono">⌘V</kbd>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onDuplicate();
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span className="flex items-center gap-2">
              <Files className="w-3.5 h-3.5 text-slate-500" />
              <span>{t('explorer.duplicate', 'Duplicate')}</span>
            </span>
            <kbd className="text-[10px] text-slate-400 font-mono">⌘D</kbd>
          </button>

          <div className="my-1 border-t border-slate-100" />

          <button
            type="button"
            onClick={() => {
              onCopyPath(false, node.path);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>{t('explorer.copy_path', 'Copy Path')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onCopyPath(true, node.path);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>{t('explorer.copy_relative_path', 'Copy Relative Path')}</span>
          </button>

          <div className="my-1 border-t border-slate-100" />

          {!isMulti && (
            <button
              type="button"
              onClick={() => {
                onStartRename(node);
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <span className="flex items-center gap-2">
                <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                <span>{t('explorer.rename', 'Rename')}</span>
              </span>
              <kbd className="text-[10px] text-slate-400 font-mono">↵</kbd>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onDelete(false);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-red-50 text-red-600 text-left"
          >
            <span className="flex items-center gap-2">
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
              <span>
                {isMulti
                  ? t('explorer.move_selected_to_trash', 'Move {count} Items to Trash', {
                      count: menu.selectedCount,
                    })
                  : t('explorer.move_to_trash', 'Move to Trash')}
              </span>
            </span>
            <kbd className="text-[10px] text-red-400 font-mono">⌘⌫</kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              onDelete(true);
              onClose();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-red-50 text-red-700 text-left"
          >
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              <span>{t('explorer.delete_permanently', 'Delete Permanently...')}</span>
            </span>
            <kbd className="text-[10px] text-red-400 font-mono">⇧⌘⌫</kbd>
          </button>
        </>
      )}
    </div>
  );
};

interface ExplorerViewOptionsPopoverProps {
  x: number;
  y: number;
  sortMode: ExplorerSortMode;
  sortAsc: boolean;
  compactFolders: boolean;
  showHidden: boolean;
  openEditorsVisible: boolean;
  projectFilesVisible: boolean;
  onChangeSort: (mode: ExplorerSortMode) => void;
  onToggleSortDirection: () => void;
  onToggleCompactFolders: () => void;
  onToggleShowHidden: () => void;
  onToggleSection: (section: 'openEditors' | 'projectFiles') => void;
  onClose: () => void;
}

export const ExplorerViewOptionsPopover: React.FC<ExplorerViewOptionsPopoverProps> = ({
  x,
  y,
  sortMode,
  sortAsc,
  compactFolders,
  showHidden,
  openEditorsVisible,
  projectFilesVisible,
  onChangeSort,
  onToggleSortDirection,
  onToggleCompactFolders,
  onToggleShowHidden,
  onToggleSection,
  onClose,
}) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const clampedX =
    typeof window !== 'undefined' ? Math.max(8, Math.min(x, window.innerWidth - 232)) : x;
  const clampedY =
    typeof window !== 'undefined' ? Math.max(8, Math.min(y, window.innerHeight - 340)) : y;

  const sortOptions: Array<{ id: ExplorerSortMode; label: string }> = [
    { id: 'name', label: t('explorer.sort_name', 'Name') },
    { id: 'modified', label: t('explorer.sort_modified', 'Date Modified') },
    { id: 'type', label: t('explorer.sort_type', 'Type / Extension') },
    { id: 'size', label: t('explorer.sort_size', 'Size') },
  ];

  return (
    <div
      ref={ref}
      style={{ top: `${clampedY}px`, left: `${clampedX}px` }}
      onClick={(e) => e.stopPropagation()}
      className="fixed z-50 w-56 bg-white border border-slate-200/90 rounded-lg shadow-xl py-1.5 text-xs text-slate-700 select-none animate-in fade-in zoom-in-95 duration-75"
    >
      <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        {t('explorer.sort_by_title', 'Sort Order')}
      </div>
      {sortOptions.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChangeSort(opt.id)}
          className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
        >
          <span>{opt.label}</span>
          {sortMode === opt.id && <Check className="w-3.5 h-3.5 text-sky-600" />}
        </button>
      ))}

      <button
        type="button"
        onClick={onToggleSortDirection}
        className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
      >
        <span className="flex items-center gap-1.5">
          {sortAsc ? (
            <ArrowUpAZ className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ArrowDownZA className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span>
            {sortAsc
              ? t('explorer.sort_ascending', 'Ascending')
              : t('explorer.sort_descending', 'Descending')}
          </span>
        </span>
      </button>

      <div className="my-1 border-t border-slate-100" />
      <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        {t('explorer.view_options_title', 'Tree Options')}
      </div>

      <button
        type="button"
        onClick={onToggleCompactFolders}
        className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
      >
        <span>{t('explorer.compact_folders', 'Compact Folders (a/b/c)')}</span>
        {compactFolders && <Check className="w-3.5 h-3.5 text-sky-600" />}
      </button>

      <button
        type="button"
        onClick={onToggleShowHidden}
        className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
      >
        <span>{t('explorer.show_hidden', 'Show Hidden Files')}</span>
        {showHidden && <Check className="w-3.5 h-3.5 text-sky-600" />}
      </button>

      <div className="my-1 border-t border-slate-100" />
      <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
        {t('explorer.sections_title', 'Explorer Sections')}
      </div>

      <button
        type="button"
        onClick={() => onToggleSection('openEditors')}
        className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
      >
        <span>{t('explorer.open_editors', 'Open Editors')}</span>
        {openEditorsVisible && <Check className="w-3.5 h-3.5 text-sky-600" />}
      </button>

      <button
        type="button"
        onClick={() => onToggleSection('projectFiles')}
        className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
      >
        <span>{t('explorer.project_files', 'Project Files')}</span>
        {projectFilesVisible && <Check className="w-3.5 h-3.5 text-sky-600" />}
      </button>
    </div>
  );
};

interface PermanentDeleteModalProps {
  paths: string[];
  onCancel: () => void;
  onConfirm: () => void;
}

export const PermanentDeleteModal: React.FC<PermanentDeleteModalProps> = ({
  paths,
  onCancel,
  onConfirm,
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onConfirm();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onCancel, onConfirm]);

  const singleName =
    paths.length === 1 ? paths[0]?.split(/[/\\]/).pop() || paths[0] || '' : '';

  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-2xs flex items-center justify-center p-4 select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-sm w-full bg-white rounded-xl border border-slate-200 shadow-2xl p-5 space-y-4 text-xs"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-200/80 flex items-center justify-center text-red-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">
              {t('explorer.permanent_delete_title', 'Delete Permanently')}
            </h3>
            <p className="text-slate-600 leading-relaxed break-all">
              {paths.length === 1
                ? t(
                    'explorer.confirm_delete',
                    'Permanently delete "{name}"? This action cannot be undone.',
                    { name: singleName }
                  )
                : t(
                    'explorer.confirm_delete_multi',
                    'Permanently delete {count} selected items? This action cannot be undone.',
                    { count: paths.length }
                  )}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium transition-colors cursor-pointer"
          >
            {t('action.cancel', 'Cancel')}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium shadow-2xs transition-colors cursor-pointer"
          >
            {t('action.delete', 'Delete')}
          </button>
        </div>
      </div>
    </div>
  );
};
