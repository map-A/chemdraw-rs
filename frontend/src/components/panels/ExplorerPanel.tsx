import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { listen } from '@tauri-apps/api/event';
import { getCurrentWebview } from '@tauri-apps/api/webview';
import {
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  FolderPlus,
  FilePlus,
  ChevronsDownUp,
  X,
  Save,
  Search,
  RefreshCw,
  MoreHorizontal,
  History,
  FolderX,
  Layers,
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUpToLine,
  ArrowDownToLine,
  Check,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useToolboxStore } from '../../store/toolboxStore';
import { workbenchLayoutStore, type DropTargetInfo } from '../../store/workbenchLayoutStore';
import { useTranslation } from '../../i18n';
import { notificationService } from '../../services/notificationService';
import {
  isTauri,
  readWorkspaceChildren,
  createWorkspaceItem,
  deleteWorkspaceItems,
  renameWorkspaceItem,
  copyOrMoveWorkspaceItems,
  duplicateWorkspaceItems,
  searchWorkspaceFiles,
  revealInFileManager,
  type WorkspaceNode,
  type WorkspaceSearchMatch,
  type WorkspaceFsChangedPayload,
} from '../../api';
import {
  buildVisibleTreeRows,
  convertWorkspaceNodeToFileNode,
  deduplicateTopLevelPaths,
  findNodeByPath,
  getParentDirPath,
  getRelativePath,
  joinFsPath,
  normalizeNewItemName,
  replaceFolderChildrenInTree,
  sortFileNodes,
  type ExplorerSortMode,
  type FileNode,
} from './explorer/explorerUtils';
import {
  ExplorerNodeContextMenu,
  ExplorerViewOptionsPopover,
  FileSemanticIcon,
  PermanentDeleteModal,
  type ContextMenuTarget,
} from './explorer/ExplorerOverlays';

export type { FileNode };

interface ClipboardState {
  paths: string[];
  isCut: boolean;
}

interface InternalDragPreviewState {
  paths: string[];
  primaryName: string;
  mouseX: number;
  mouseY: number;
  centralTarget: DropTargetInfo | null;
}

export const ExplorerPanel: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const { t } = useTranslation();
  const sections = toolbox.explorerSections;

  const workspacePath = store.workspacePath;
  const workspaceName = store.workspaceName;

  // Explorer persistent view preferences
  const [sortMode, setSortMode] = useState<ExplorerSortMode>(() => {
    const raw = localStorage.getItem('chemdraw_explorer_sort_mode');
    return raw === 'modified' || raw === 'type' || raw === 'size' ? raw : 'name';
  });
  const [sortAsc, setSortAsc] = useState<boolean>(() => {
    return localStorage.getItem('chemdraw_explorer_sort_asc') !== 'false';
  });
  const [compactFolders, setCompactFolders] = useState<boolean>(() => {
    return localStorage.getItem('chemdraw_explorer_compact_folders') !== 'false';
  });
  const [showHidden, setShowHidden] = useState<boolean>(() => {
    return localStorage.getItem('chemdraw_explorer_show_hidden') === 'true';
  });

  // Raw tree children under workspace root
  const [rawTree, setRawTree] = useState<FileNode[]>(() => {
    if (store.workspaceNode?.children) {
      return store.workspaceNode.children.map(convertWorkspaceNodeToFileNode);
    }
    return [];
  });

  // Collapsible top-level sections
  const [collapsed, setCollapsed] = useState({
    openEditors: false,
    projectFiles: false,
  });

  // Expanded directory paths persisted per workspace
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(() => {
    if (!store.workspacePath) return new Set();
    try {
      const saved = localStorage.getItem(`chemdraw_ws_expanded:${store.workspacePath}`);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          return new Set(parsed.filter((x): x is string => typeof x === 'string'));
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });

  // Selection, focus & clipboard
  const [selectedPaths, setSelectedPaths] = useState<Set<string>>(new Set());
  const [anchorPath, setAnchorPath] = useState<string | null>(null);
  const [focusedPath, setFocusedPath] = useState<string | null>(null);
  const [clipboard, setClipboard] = useState<ClipboardState | null>(null);
  const treeContainerRef = useRef<HTMLDivElement>(null);

  // Inline create & rename states
  const [renamingNode, setRenamingNode] = useState<FileNode | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const renameInputRef = useRef<HTMLInputElement>(null);
  const renameSubmittingRef = useRef(false);

  const [creatingItem, setCreatingItem] = useState<{
    type: 'file' | 'folder';
    parentPath: string;
    value: string;
  } | null>(null);
  const createInputRef = useRef<HTMLInputElement>(null);
  const createSubmittingRef = useRef(false);

  // Inline Filter / Full-Workspace Filename Search
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [searchMatches, setSearchMatches] = useState<WorkspaceSearchMatch[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const filterInputRef = useRef<HTMLInputElement>(null);

  // Menus & Modals
  const [contextMenu, setContextMenu] = useState<ContextMenuTarget | null>(null);
  const [viewOptionsAnchor, setViewOptionsAnchor] = useState<{ x: number; y: number } | null>(null);
  const [recentMenuOpen, setRecentMenuOpen] = useState(false);
  const recentMenuRef = useRef<HTMLDivElement>(null);
  const [pendingPermanentDelete, setPendingPermanentDelete] = useState<string[] | null>(null);

  // Drag & Drop states (internal pointer drag + external OS Finder drop)
  const [dragOverFolderPath, setDragOverFolderPath] = useState<string | null>(null);
  const [isExternalDragOver, setIsExternalDragOver] = useState(false);
  const [dragPreview, setDragPreview] = useState<InternalDragPreviewState | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const expandedPathsRef = useRef(expandedPaths);
  expandedPathsRef.current = expandedPaths;
  const showHiddenRef = useRef(showHidden);
  showHiddenRef.current = showHidden;
  const workspacePathRef = useRef(workspacePath);
  workspacePathRef.current = workspacePath;

  // Persist expanded folders per workspace
  const updateExpandedPaths = useCallback(
    (updater: (prev: Set<string>) => Set<string>) => {
      setExpandedPaths((prev) => {
        const next = updater(prev);
        const ws = workspacePathRef.current;
        if (ws) {
          try {
            localStorage.setItem(`chemdraw_ws_expanded:${ws}`, JSON.stringify(Array.from(next)));
          } catch {
            // ignore
          }
        }
        return next;
      });
    },
    []
  );

  // Sorted tree memo
  const sortedTree = useMemo(
    () => sortFileNodes(rawTree, sortMode, sortAsc),
    [rawTree, sortMode, sortAsc]
  );

  // Flattened visible tree rows (supporting Compact Folders a/b/c & inline creation placement)
  const visibleRows = useMemo(
    () =>
      buildVisibleTreeRows({
        nodes: sortedTree,
        rootPath: workspacePath,
        expandedPaths,
        compactFolders,
        creatingParentPath: creatingItem?.parentPath ?? null,
        renamingPath: renamingNode?.path ?? null,
      }),
    [sortedTree, workspacePath, expandedPaths, compactFolders, creatingItem?.parentPath, renamingNode?.path]
  );

  const visibleNodePaths = useMemo(
    () =>
      visibleRows
        .filter((r) => r.kind === 'node' && r.node)
        .map((r) => (r.node ? r.node.path : '')),
    [visibleRows]
  );

  // Open document lookup map by path for dirty dot & active highlighting
  const openDocByPath = useMemo(() => {
    const map = new Map<string, { id: string; isDirty: boolean; isActive: boolean }>();
    for (const doc of store.getAllDocuments()) {
      if (doc.filePath) {
        map.set(doc.filePath, {
          id: doc.id,
          isDirty: doc.isDirty,
          isActive: doc.id === store.activeDocId,
        });
      }
    }
    return map;
  }, [store, store.activeDocId, store.revision]);

  // Refresh workspace snapshot keeping expanded directories
  const refreshWorkspaceTree = useCallback(
    async (overrideHidden?: boolean, overrideExpanded?: Set<string>) => {
      const ws = workspacePathRef.current;
      if (!ws) return;
      setIsRefreshing(true);
      try {
        const expArr = Array.from(overrideExpanded ?? expandedPathsRef.current);
        const hiddenFlag = overrideHidden ?? showHiddenRef.current;
        const root = await store.loadWorkspace(ws, {
          includeHidden: hiddenFlag,
          expandedPaths: expArr,
          silent: true,
        });
        if (root?.children) {
          setRawTree(root.children.map(convertWorkspaceNodeToFileNode));
        }
      } finally {
        setIsRefreshing(false);
      }
    },
    [store]
  );

  // Sync when workspace changes via dialog or startup restore
  useEffect(() => {
    const handleWorkspaceLoaded = (e: Event) => {
      const root = (e as CustomEvent<WorkspaceNode | null>).detail;
      if (!root) {
        setRawTree([]);
        setSelectedPaths(new Set());
        setFocusedPath(null);
        return;
      }
      const converted = root.children ? root.children.map(convertWorkspaceNodeToFileNode) : [];
      setRawTree(converted);

      try {
        const saved = localStorage.getItem(`chemdraw_ws_expanded:${root.path}`);
        if (saved) {
          const parsed = JSON.parse(saved) as unknown;
          if (Array.isArray(parsed)) {
            const restored = new Set(parsed.filter((x): x is string => typeof x === 'string'));
            setExpandedPaths(restored);
            return;
          }
        }
      } catch {
        // ignore
      }
      setExpandedPaths(new Set());
    };

    window.addEventListener('chemdraw-workspace-loaded', handleWorkspaceLoaded);
    return () => window.removeEventListener('chemdraw-workspace-loaded', handleWorkspaceLoaded);
  }, []);

  // Also sync initial store.workspaceNode if loaded before mount
  useEffect(() => {
    if (store.workspaceNode?.children && rawTree.length === 0) {
      setRawTree(store.workspaceNode.children.map(convertWorkspaceNodeToFileNode));
    }
  }, [store.workspaceNode, rawTree.length]);

  // Listen to Rust notify real-time file system events
  useEffect(() => {
    if (!isTauri || !workspacePath) return;
    let disposed = false;
    let unlistenFn: (() => void) | null = null;

    void listen<WorkspaceFsChangedPayload>('workspace-fs-changed', (event) => {
      if (disposed) return;
      if (event.payload.root_path === workspacePathRef.current) {
        void refreshWorkspaceTree();
      }
    }).then((unlisten) => {
      if (disposed) {
        unlisten();
      } else {
        unlistenFn = unlisten;
      }
    });

    return () => {
      disposed = true;
      if (unlistenFn) unlistenFn();
    };
  }, [workspacePath, refreshWorkspaceTree]);

  // Listen for global expand/collapse events
  useEffect(() => {
    const handleExpandAll = () => {
      setCollapsed({ openEditors: false, projectFiles: false });
    };
    const handleCollapseAll = () => {
      setCollapsed({ openEditors: true, projectFiles: true });
      updateExpandedPaths(() => new Set());
    };
    window.addEventListener('chemdraw-explorer-expand-all', handleExpandAll);
    window.addEventListener('chemdraw-explorer-collapse-all', handleCollapseAll);
    return () => {
      window.removeEventListener('chemdraw-explorer-expand-all', handleExpandAll);
      window.removeEventListener('chemdraw-explorer-collapse-all', handleCollapseAll);
    };
  }, [updateExpandedPaths]);

  // Close recent workspaces dropdown on outside click
  useEffect(() => {
    if (!recentMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (recentMenuRef.current && !recentMenuRef.current.contains(e.target as Node)) {
        setRecentMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [recentMenuOpen]);

  // Smart stem selection when inline rename starts
  useEffect(() => {
    if (renamingNode && renameInputRef.current) {
      const input = renameInputRef.current;
      input.focus();
      const val = renamingNode.name;
      if (renamingNode.type === 'file' && !val.startsWith('.')) {
        const dotIdx = val.lastIndexOf('.');
        if (dotIdx > 0) {
          input.setSelectionRange(0, dotIdx);
          return;
        }
      }
      input.select();
    }
  }, [renamingNode]);

  useEffect(() => {
    if (creatingItem && createInputRef.current) {
      createInputRef.current.focus();
    }
  }, [creatingItem]);

  useEffect(() => {
    if (filterOpen && filterInputRef.current) {
      filterInputRef.current.focus();
    }
  }, [filterOpen]);

  // Debounced full-workspace filename search when filterQuery is active
  useEffect(() => {
    const q = filterQuery.trim();
    if (!filterOpen || !q || !workspacePath) {
      setSearchMatches([]);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);
    const timer = setTimeout(() => {
      void searchWorkspaceFiles(workspacePath, q, showHidden, 200)
        .then((res) => {
          if (!cancelled) {
            setSearchMatches(res);
          }
        })
        .catch(() => {
          if (!cancelled) setSearchMatches([]);
        })
        .finally(() => {
          if (!cancelled) setIsSearching(false);
        });
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [filterOpen, filterQuery, workspacePath, showHidden]);

  // Lazy-load directory children on demand
  const expandFolderPath = useCallback(
    async (folderPath: string, chainPaths?: string[]) => {
      const pathsToMark = chainPaths && chainPaths.length > 0 ? chainPaths : [folderPath];
      updateExpandedPaths((prev) => {
        const next = new Set(prev);
        for (const p of pathsToMark) next.add(p);
        return next;
      });

      const targetNode = findNodeByPath(rawTree, folderPath);
      if (!targetNode || targetNode.children === undefined) {
        try {
          const children = await readWorkspaceChildren(folderPath, showHiddenRef.current);
          const converted = children.map(convertWorkspaceNodeToFileNode);
          setRawTree((prev) => replaceFolderChildrenInTree(prev, folderPath, converted));
        } catch (err) {
          notificationService.error(String(err), { source: 'Explorer' });
        }
      }
    },
    [rawTree, updateExpandedPaths]
  );

  const toggleFolderRow = useCallback(
    (tailFolder: FileNode, chainPaths?: string[]) => {
      if (expandedPaths.has(tailFolder.path)) {
        updateExpandedPaths((prev) => {
          const next = new Set(prev);
          next.delete(tailFolder.path);
          return next;
        });
      } else {
        void expandFolderPath(tailFolder.path, chainPaths);
      }
    },
    [expandedPaths, expandFolderPath, updateExpandedPaths]
  );

  // Move or Copy helper (used by Paste, Drag-Move, and Finder External Drop)
  const performMoveOrCopy = useCallback(
    async (sources: string[], targetDir: string, isMove: boolean) => {
      const cleanSources = deduplicateTopLevelPaths(sources);
      if (cleanSources.length === 0) return;

      try {
        const resultPaths = await copyOrMoveWorkspaceItems(cleanSources, targetDir, isMove);
        if (isMove) {
          for (let i = 0; i < cleanSources.length; i++) {
            const oldP = cleanSources[i];
            const newP = resultPaths[i];
            if (oldP && newP && oldP !== newP) {
              store.handleWorkspacePathRenamed(oldP, newP);
            }
          }
          updateExpandedPaths((prev) => {
            const next = new Set(prev);
            for (let i = 0; i < cleanSources.length; i++) {
              const oldP = cleanSources[i];
              const newP = resultPaths[i];
              if (oldP && newP && oldP !== newP && next.has(oldP)) {
                next.delete(oldP);
                next.add(newP);
              }
            }
            if (targetDir !== workspacePathRef.current) {
              next.add(targetDir);
            }
            return next;
          });
        } else if (targetDir !== workspacePathRef.current) {
          updateExpandedPaths((prev) => {
            const next = new Set(prev);
            next.add(targetDir);
            return next;
          });
        }

        await refreshWorkspaceTree();
        setSelectedPaths(new Set(resultPaths));
        if (resultPaths[0]) {
          setFocusedPath(resultPaths[0]);
          setAnchorPath(resultPaths[0]);
        }
      } catch (err) {
        notificationService.error(String(err), { source: 'Explorer' });
      }
    },
    [refreshWorkspaceTree, store, updateExpandedPaths]
  );

  // Native OS Finder Drag-and-Drop listener via Tauri Webview
  useEffect(() => {
    if (!isTauri) return;
    let disposed = false;
    let unlistenDrop: (() => void) | null = null;

    const resolveHoveredExplorerFolder = (physX: number, physY: number): { insideExplorer: boolean; folderPath: string | null } => {
      const dpr = window.devicePixelRatio || 1;
      const candidates: Array<[number, number]> = [
        [physX / dpr, physY / dpr],
        [physX, physY],
      ];

      for (const [cx, cy] of candidates) {
        const el = document.elementFromPoint(cx, cy);
        if (!el) continue;
        const explorerRoot = el.closest('#explorer-panel-root');
        if (explorerRoot) {
          const folderEl = el.closest<HTMLElement>('[data-explorer-folder-path]');
          const fPath = folderEl?.getAttribute('data-explorer-folder-path') || null;
          return { insideExplorer: true, folderPath: fPath };
        }
      }
      return { insideExplorer: false, folderPath: null };
    };

    try {
      void getCurrentWebview()
        .onDragDropEvent((event) => {
          if (disposed) return;
          const payload = event.payload;
          if (payload.type === 'enter' || payload.type === 'over') {
            const { insideExplorer, folderPath } = resolveHoveredExplorerFolder(
              payload.position.x,
              payload.position.y
            );
            setIsExternalDragOver(insideExplorer);
            setDragOverFolderPath(insideExplorer ? folderPath || workspacePathRef.current || null : null);
          } else if (payload.type === 'leave') {
            setIsExternalDragOver(false);
            setDragOverFolderPath(null);
          } else if (payload.type === 'drop') {
            const { insideExplorer, folderPath } = resolveHoveredExplorerFolder(
              payload.position.x,
              payload.position.y
            );
            setIsExternalDragOver(false);
            setDragOverFolderPath(null);
            if (!insideExplorer || payload.paths.length === 0) return;

            const currentWs = workspacePathRef.current;
            if (!currentWs) {
              const firstPath = payload.paths[0];
              if (firstPath) {
                void store.loadWorkspace(firstPath).then((loaded) => {
                  if (!loaded) {
                    void store.openWorkspaceFile(firstPath, { preview: false });
                  }
                });
              }
              return;
            }

            const targetDir = folderPath || currentWs;
            void performMoveOrCopy(payload.paths, targetDir, false);
          }
        })
        .then((fn) => {
          if (disposed) {
            fn();
          } else {
            unlistenDrop = fn;
          }
        });
    } catch {
      // Non-Tauri test/browser fallback
    }

    return () => {
      disposed = true;
      if (unlistenDrop) unlistenDrop();
    };
  }, [performMoveOrCopy, store]);

  // Determine default creation directory from current selection/focus
  const resolveTargetCreationFolder = useCallback(
    (explicitFolderPath?: string): string => {
      if (explicitFolderPath) return explicitFolderPath;
      const candidatePath = focusedPath || Array.from(selectedPaths)[0] || '';
      if (candidatePath) {
        const node = findNodeByPath(rawTree, candidatePath);
        if (node?.type === 'folder') return node.path;
        if (node?.type === 'file') return getParentDirPath(node.path);
      }
      return workspacePath;
    },
    [focusedPath, rawTree, selectedPaths, workspacePath]
  );

  // Start inline creation (pure VS Code blank input)
  const handleStartNewItem = useCallback(
    (type: 'file' | 'folder', explicitFolderPath?: string) => {
      if (!workspacePath) return;
      setCollapsed((prev) => ({ ...prev, projectFiles: false }));
      const targetParent = resolveTargetCreationFolder(explicitFolderPath);
      if (targetParent !== workspacePath) {
        void expandFolderPath(targetParent);
      }
      createSubmittingRef.current = false;
      setCreatingItem({
        type,
        parentPath: targetParent,
        value: '',
      });
    },
    [expandFolderPath, resolveTargetCreationFolder, workspacePath]
  );

  const handleCommitCreate = useCallback(async () => {
    if (createSubmittingRef.current) return;
    const pending = creatingItem;
    if (!pending) return;

    const normalizedName = normalizeNewItemName(pending.value, pending.type === 'folder');
    if (!normalizedName) {
      setCreatingItem(null);
      return;
    }

    createSubmittingRef.current = true;
    setCreatingItem(null);

    try {
      const created = await createWorkspaceItem(
        pending.parentPath,
        normalizedName,
        pending.type === 'folder'
      );

      // Expand any intermediate subfolders created (e.g. "synthesis/step1/mol.xcdx")
      const createdParent = getParentDirPath(created.path);
      updateExpandedPaths((prev) => {
        const next = new Set(prev);
        if (pending.parentPath !== workspacePath) next.add(pending.parentPath);
        if (createdParent && createdParent !== workspacePath) next.add(createdParent);
        if (created.type === 'folder') next.add(created.path);
        return next;
      });

      await refreshWorkspaceTree();
      setSelectedPaths(new Set([created.path]));
      setFocusedPath(created.path);
      setAnchorPath(created.path);

      if (created.type === 'file') {
        await store.openWorkspaceFile(created.path, { preview: false });
      }
    } catch (err) {
      notificationService.error(String(err), { source: 'Explorer' });
    } finally {
      createSubmittingRef.current = false;
    }
  }, [creatingItem, refreshWorkspaceTree, store, updateExpandedPaths, workspacePath]);

  // Start & commit inline Rename
  const handleStartRename = useCallback((node: FileNode) => {
    renameSubmittingRef.current = false;
    setRenamingNode(node);
    setRenameValue(node.name);
  }, []);

  const handleCommitRename = useCallback(async () => {
    if (renameSubmittingRef.current) return;
    const target = renamingNode;
    if (!target) return;

    const trimmed = renameValue.trim();
    setRenamingNode(null);
    if (!trimmed || trimmed === target.name) return;

    if (trimmed.includes('/') || trimmed.includes('\\') || trimmed === '.' || trimmed === '..') {
      notificationService.error(
        t('explorer.invalid_name', 'Invalid file or folder name'),
        { source: 'Explorer' }
      );
      return;
    }

    renameSubmittingRef.current = true;
    const parentDir = getParentDirPath(target.path);
    const newPath = joinFsPath(parentDir, trimmed);

    try {
      await renameWorkspaceItem(target.path, newPath);
      store.handleWorkspacePathRenamed(target.path, newPath);

      updateExpandedPaths((prev) => {
        const next = new Set<string>();
        for (const p of prev) {
          if (p === target.path) {
            next.add(newPath);
          } else if (p.startsWith(`${target.path}/`) || p.startsWith(`${target.path}\\`)) {
            next.add(`${newPath}${p.slice(target.path.length)}`);
          } else {
            next.add(p);
          }
        }
        return next;
      });

      await refreshWorkspaceTree();
      setSelectedPaths(new Set([newPath]));
      setFocusedPath(newPath);
      setAnchorPath(newPath);
    } catch (err) {
      notificationService.error(String(err), { source: 'Explorer' });
    } finally {
      renameSubmittingRef.current = false;
    }
  }, [refreshWorkspaceTree, renameValue, renamingNode, store, t, updateExpandedPaths]);

  // Delete (Trash by default; Modal confirmation for Permanent Delete)
  const executeDeletePaths = useCallback(
    async (pathsToDelete: string[], permanent: boolean) => {
      const clean = deduplicateTopLevelPaths(pathsToDelete);
      if (clean.length === 0) return;

      try {
        const deleted = await deleteWorkspaceItems(clean, permanent);
        store.handleWorkspacePathsDeleted(deleted);

        updateExpandedPaths((prev) => {
          const next = new Set(prev);
          for (const dp of deleted) {
            for (const p of Array.from(next)) {
              if (p === dp || p.startsWith(`${dp}/`) || p.startsWith(`${dp}\\`)) {
                next.delete(p);
              }
            }
          }
          return next;
        });

        setSelectedPaths((prev) => {
          const next = new Set(prev);
          for (const dp of deleted) next.delete(dp);
          return next;
        });
        if (focusedPath && deleted.includes(focusedPath)) {
          setFocusedPath(null);
        }

        await refreshWorkspaceTree();
      } catch (err) {
        notificationService.error(String(err), { source: 'Explorer' });
      }
    },
    [focusedPath, refreshWorkspaceTree, store, updateExpandedPaths]
  );

  const handleRequestDelete = useCallback(
    (permanent: boolean, explicitPaths?: string[]) => {
      const targets =
        explicitPaths && explicitPaths.length > 0
          ? explicitPaths
          : selectedPaths.size > 0
            ? Array.from(selectedPaths)
            : focusedPath
              ? [focusedPath]
              : [];
      const clean = deduplicateTopLevelPaths(targets);
      if (clean.length === 0) return;

      if (permanent) {
        setPendingPermanentDelete(clean);
      } else {
        void executeDeletePaths(clean, false);
      }
    },
    [executeDeletePaths, focusedPath, selectedPaths]
  );

  // Clipboard actions: Cut, Copy, Paste, Duplicate, Copy Path
  const getActiveTargetPaths = useCallback((): string[] => {
    if (selectedPaths.size > 0) return Array.from(selectedPaths);
    if (focusedPath) return [focusedPath];
    return [];
  }, [focusedPath, selectedPaths]);

  const handleCut = useCallback(() => {
    const targets = deduplicateTopLevelPaths(getActiveTargetPaths());
    if (targets.length === 0) return;
    setClipboard({ paths: targets, isCut: true });
  }, [getActiveTargetPaths]);

  const handleCopy = useCallback(() => {
    const targets = deduplicateTopLevelPaths(getActiveTargetPaths());
    if (targets.length === 0) return;
    setClipboard({ paths: targets, isCut: false });
  }, [getActiveTargetPaths]);

  const handlePaste = useCallback(
    async (explicitFolderPath?: string) => {
      if (!clipboard || clipboard.paths.length === 0 || !workspacePath) return;
      const destFolder = resolveTargetCreationFolder(explicitFolderPath);
      const wasCut = clipboard.isCut;
      const sources = clipboard.paths;
      if (wasCut) {
        setClipboard(null);
      }
      await performMoveOrCopy(sources, destFolder, wasCut);
    },
    [clipboard, performMoveOrCopy, resolveTargetCreationFolder, workspacePath]
  );

  const handleDuplicate = useCallback(async () => {
    const targets = deduplicateTopLevelPaths(getActiveTargetPaths());
    if (targets.length === 0) return;
    try {
      const created = await duplicateWorkspaceItems(targets);
      await refreshWorkspaceTree();
      setSelectedPaths(new Set(created));
      if (created[0]) {
        setFocusedPath(created[0]);
        setAnchorPath(created[0]);
      }
    } catch (err) {
      notificationService.error(String(err), { source: 'Explorer' });
    }
  }, [getActiveTargetPaths, refreshWorkspaceTree]);

  const handleCopyPath = useCallback(
    (relative: boolean, explicitPath?: string) => {
      const target = explicitPath || focusedPath || Array.from(selectedPaths)[0] || workspacePath;
      if (!target) return;
      const value = relative && workspacePath ? getRelativePath(workspacePath, target) : target;
      void navigator.clipboard.writeText(value);
    },
    [focusedPath, selectedPaths, workspacePath]
  );

  // Open file helpers (Preview Tab vs Pinned Tab vs Split Right vs Raw Text)
  const handleOpenFilePreview = useCallback(
    (filePath: string) => {
      void store.openWorkspaceFile(filePath, { preview: true });
    },
    [store]
  );

  const handleOpenFilePinned = useCallback(
    (filePath: string) => {
      void store.openWorkspaceFile(filePath, { preview: false });
    },
    [store]
  );

  const handleOpenFileToSide = useCallback(
    async (filePath: string) => {
      const doc = await store.openWorkspaceFile(filePath, { preview: false });
      if (doc) {
        workbenchLayoutStore.openDocumentToSide(doc.id);
      }
    },
    [store]
  );

  const handleOpenFileRawText = useCallback(
    (filePath: string) => {
      void store.openWorkspaceFile(filePath, { preview: false, forceReadonlyText: true });
    },
    [store]
  );

  // Reveal a search match inside the folder tree by auto-expanding its ancestor directories
  const revealPathInTree = useCallback(
    async (targetPath: string) => {
      if (!workspacePath) return;
      const rel = getRelativePath(workspacePath, targetPath);
      const parts = rel.split('/').filter(Boolean);
      const ancestors: string[] = [];
      let accum = workspacePath;
      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (part) {
          accum = joinFsPath(accum, part);
          ancestors.push(accum);
        }
      }

      const nextExpanded = new Set(expandedPathsRef.current);
      for (const anc of ancestors) nextExpanded.add(anc);
      updateExpandedPaths(() => nextExpanded);
      await refreshWorkspaceTree(undefined, nextExpanded);

      setFilterOpen(false);
      setFilterQuery('');
      setSelectedPaths(new Set([targetPath]));
      setFocusedPath(targetPath);
      setAnchorPath(targetPath);
      treeContainerRef.current?.focus();
    },
    [refreshWorkspaceTree, updateExpandedPaths, workspacePath]
  );

  // Row selection click handler (supports Cmd/Ctrl toggle & Shift range select)
  const handleSelectRow = useCallback(
    (
      e: React.MouseEvent,
      targetNode: FileNode,
      options?: { isFolderToggle?: boolean; chainPaths?: string[] }
    ) => {
      e.stopPropagation();
      treeContainerRef.current?.focus();

      const isToggle = e.metaKey || e.ctrlKey;
      const isRange = e.shiftKey;

      if (isRange && anchorPath) {
        const startIdx = visibleNodePaths.indexOf(anchorPath);
        const endIdx = visibleNodePaths.indexOf(targetNode.path);
        if (startIdx !== -1 && endIdx !== -1) {
          const [lo, hi] = startIdx <= endIdx ? [startIdx, endIdx] : [endIdx, startIdx];
          const rangePaths = visibleNodePaths.slice(lo, hi + 1);
          setSelectedPaths(new Set(rangePaths));
          setFocusedPath(targetNode.path);
          return;
        }
      }

      if (isToggle) {
        setSelectedPaths((prev) => {
          const next = new Set(prev);
          if (next.has(targetNode.path)) {
            next.delete(targetNode.path);
          } else {
            next.add(targetNode.path);
          }
          return next;
        });
        setAnchorPath(targetNode.path);
        setFocusedPath(targetNode.path);
        return;
      }

      setSelectedPaths(new Set([targetNode.path]));
      setAnchorPath(targetNode.path);
      setFocusedPath(targetNode.path);

      if (targetNode.type === 'folder') {
        if (options?.isFolderToggle !== false) {
          toggleFolderRow(targetNode, options?.chainPaths);
        }
      } else {
        handleOpenFilePreview(targetNode.path);
      }
    },
    [anchorPath, handleOpenFilePreview, toggleFolderRow, visibleNodePaths]
  );

  // Unified pointer-based drag & drop (Tree internal move + hover auto-expand + drag-to-editor 5-way split!)
  const handleNodePointerDown = useCallback(
    (e: React.MouseEvent, node: FileNode) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (renamingNode || creatingItem) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const dragSources = selectedPaths.has(node.path)
        ? deduplicateTopLevelPaths(Array.from(selectedPaths))
        : [node.path];
      const hasFileInDrag =
        node.type === 'file' ||
        dragSources.some((p) => findNodeByPath(rawTree, p)?.type === 'file');

      let started = false;
      let currentHoverFolder: string | null = null;
      let currentCentralTarget: DropTargetInfo | null = null;
      let hoverExpandTimer: ReturnType<typeof setTimeout> | null = null;
      let pendingExpandFolder: string | null = null;

      const clearExpandTimer = () => {
        if (hoverExpandTimer) {
          clearTimeout(hoverExpandTimer);
          hoverExpandTimer = null;
        }
        pendingExpandFolder = null;
      };

      const onMouseMove = (ev: MouseEvent) => {
        if (!started) {
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) {
            return;
          }
          started = true;
          document.body.style.cursor = 'grabbing';
        }

        const hitEl = document.elementFromPoint(ev.clientX, ev.clientY);
        const insideExplorer = Boolean(hitEl?.closest('#explorer-panel-root'));

        if (insideExplorer) {
          currentCentralTarget = null;
          const folderRow = hitEl?.closest<HTMLElement>('[data-explorer-folder-path]');
          const folderPath = folderRow?.getAttribute('data-explorer-folder-path') || null;
          const treeArea = Boolean(hitEl?.closest('[data-explorer-tree-area]'));

          const candidateTarget = folderPath || (treeArea ? workspacePathRef.current : null);
          const isInvalidSelfOrChild =
            candidateTarget !== null &&
            dragSources.some(
              (src) =>
                candidateTarget === src ||
                candidateTarget.startsWith(`${src}/`) ||
                candidateTarget.startsWith(`${src}\\`)
            );

          const validFolder = isInvalidSelfOrChild ? null : candidateTarget;
          if (validFolder !== currentHoverFolder) {
            currentHoverFolder = validFolder;
            setDragOverFolderPath(validFolder);
            clearExpandTimer();

            if (
              validFolder &&
              validFolder !== workspacePathRef.current &&
              !expandedPathsRef.current.has(validFolder)
            ) {
              pendingExpandFolder = validFolder;
              hoverExpandTimer = setTimeout(() => {
                if (pendingExpandFolder) {
                  void expandFolderPath(pendingExpandFolder);
                }
              }, 450);
            }
          }

          setDragPreview({
            paths: dragSources,
            primaryName: node.name,
            mouseX: ev.clientX,
            mouseY: ev.clientY,
            centralTarget: null,
          });
        } else {
          clearExpandTimer();
          if (currentHoverFolder !== null) {
            currentHoverFolder = null;
            setDragOverFolderPath(null);
          }

          if (hasFileInDrag) {
            currentCentralTarget = workbenchLayoutStore.hitTestCentralDropTarget(
              ev.clientX,
              ev.clientY
            );
          } else {
            currentCentralTarget = null;
          }

          setDragPreview({
            paths: dragSources,
            primaryName: node.name,
            mouseX: ev.clientX,
            mouseY: ev.clientY,
            centralTarget: currentCentralTarget,
          });
        }
      };

      const onMouseUp = () => {
        clearExpandTimer();
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        if (!started) return;

        document.body.style.cursor = '';
        setDragOverFolderPath(null);
        setDragPreview(null);

        if (currentHoverFolder) {
          void performMoveOrCopy(dragSources, currentHoverFolder, true);
        } else if (currentCentralTarget && hasFileInDrag) {
          const dropTarget = currentCentralTarget;
          const fileSources = dragSources.filter(
            (p) => findNodeByPath(rawTree, p)?.type !== 'folder'
          );
          void (async () => {
            for (let i = 0; i < fileSources.length; i++) {
              const fp = fileSources[i];
              if (!fp) continue;
              const openedDoc = await store.openWorkspaceFile(fp, { preview: false });
              if (openedDoc && i === 0) {
                workbenchLayoutStore.dropView(`doc_${openedDoc.id}`, dropTarget);
              }
            }
          })();
        }
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    },
    [creatingItem, expandFolderPath, performMoveOrCopy, rawTree, renamingNode, selectedPaths, store]
  );

  // Bridge native Edit menu commands when Explorer tree holds focus
  useEffect(() => {
    const onExplorerEditCmd = (ev: Event) => {
      if (renamingNode || creatingItem) return;
      const action = (ev as CustomEvent<string>).detail;
      switch (action) {
        case 'copy':
          handleCopy();
          break;
        case 'cut':
          handleCut();
          break;
        case 'paste':
          void handlePaste();
          break;
        case 'duplicate':
          void handleDuplicate();
          break;
        case 'select_all':
          setSelectedPaths(new Set(visibleNodePaths));
          break;
        case 'delete':
          handleRequestDelete(false);
          break;
        default:
          break;
      }
    };
    window.addEventListener('chemdraw-explorer-edit-command', onExplorerEditCmd);
    return () => window.removeEventListener('chemdraw-explorer-edit-command', onExplorerEditCmd);
  }, [
    creatingItem,
    handleCopy,
    handleCut,
    handleDuplicate,
    handlePaste,
    handleRequestDelete,
    renamingNode,
    visibleNodePaths,
  ]);

  // Keyboard navigation & shortcuts inside Explorer tree (macOS native / VS Code semantics)
  const handleTreeKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (renamingNode || creatingItem) return;
      const targetTag = (e.target as HTMLElement)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

      const isMod = e.metaKey || e.ctrlKey;

      // ⌘F -> Open inline filter bar
      if (isMod && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        e.stopPropagation();
        setFilterOpen(true);
        return;
      }

      // ⌘A -> Select all visible rows
      if (isMod && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setSelectedPaths(new Set(visibleNodePaths));
        return;
      }

      // ⌘C / ⌘X / ⌘V / ⌘D
      if (isMod && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        handleCopy();
        return;
      }
      if (isMod && e.key.toLowerCase() === 'x') {
        e.preventDefault();
        handleCut();
        return;
      }
      if (isMod && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        void handlePaste();
        return;
      }
      if (isMod && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        void handleDuplicate();
        return;
      }

      // ⌘Backspace or Delete -> Move to Trash (Shift -> Permanent Delete)
      if ((isMod && e.key === 'Backspace') || e.key === 'Delete') {
        e.preventDefault();
        handleRequestDelete(e.shiftKey);
        return;
      }

      // ⌘ArrowDown -> Open file pinned / expand folder
      if (isMod && e.key === 'ArrowDown') {
        e.preventDefault();
        const activeP = focusedPath || Array.from(selectedPaths)[0];
        if (!activeP) return;
        const node = findNodeByPath(rawTree, activeP);
        if (!node) return;
        if (node.type === 'folder') {
          void expandFolderPath(node.path);
        } else {
          handleOpenFilePinned(node.path);
        }
        return;
      }

      // Space -> Preview file or toggle folder
      if (!isMod && e.key === ' ') {
        e.preventDefault();
        const activeP = focusedPath || Array.from(selectedPaths)[0];
        if (!activeP) return;
        const node = findNodeByPath(rawTree, activeP);
        if (!node) return;
        if (node.type === 'folder') {
          toggleFolderRow(node);
        } else {
          handleOpenFilePreview(node.path);
        }
        return;
      }

      // Enter or F2 -> Rename (macOS native / VS Code convention)
      if ((!isMod && e.key === 'Enter') || e.key === 'F2') {
        e.preventDefault();
        const activeP = focusedPath || Array.from(selectedPaths)[0];
        if (!activeP) return;
        const node = findNodeByPath(rawTree, activeP);
        if (node) {
          handleStartRename(node);
        }
        return;
      }

      // Escape -> Clear filter or cut state
      if (e.key === 'Escape') {
        if (filterOpen) {
          e.preventDefault();
          setFilterOpen(false);
          setFilterQuery('');
        } else if (clipboard?.isCut) {
          e.preventDefault();
          setClipboard(null);
        }
        return;
      }

      // ArrowUp / ArrowDown
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (visibleNodePaths.length === 0) return;
        const curIdx = focusedPath ? visibleNodePaths.indexOf(focusedPath) : -1;
        const nextIdx =
          e.key === 'ArrowDown'
            ? Math.min(visibleNodePaths.length - 1, curIdx + 1)
            : Math.max(0, curIdx <= 0 ? 0 : curIdx - 1);
        const nextPath = visibleNodePaths[nextIdx];
        if (!nextPath) return;

        setFocusedPath(nextPath);
        if (e.shiftKey) {
          const base = anchorPath || focusedPath || nextPath;
          const bIdx = visibleNodePaths.indexOf(base);
          if (bIdx !== -1) {
            const [lo, hi] = bIdx <= nextIdx ? [bIdx, nextIdx] : [nextIdx, bIdx];
            setSelectedPaths(new Set(visibleNodePaths.slice(lo, hi + 1)));
          }
        } else {
          setSelectedPaths(new Set([nextPath]));
          setAnchorPath(nextPath);
        }
        return;
      }

      // ArrowRight -> Expand folder or step into first child
      if (e.key === 'ArrowRight' && focusedPath) {
        e.preventDefault();
        const node = findNodeByPath(rawTree, focusedPath);
        if (node?.type === 'folder') {
          if (!expandedPaths.has(node.path)) {
            void expandFolderPath(node.path);
          } else if (node.children && node.children.length > 0 && node.children[0]) {
            const firstChild = node.children[0].path;
            setFocusedPath(firstChild);
            setSelectedPaths(new Set([firstChild]));
            setAnchorPath(firstChild);
          }
        }
        return;
      }

      // ArrowLeft -> Collapse folder or jump to parent folder
      if (e.key === 'ArrowLeft' && focusedPath) {
        e.preventDefault();
        const node = findNodeByPath(rawTree, focusedPath);
        if (node?.type === 'folder' && expandedPaths.has(node.path)) {
          updateExpandedPaths((prev) => {
            const next = new Set(prev);
            next.delete(node.path);
            return next;
          });
        } else {
          const parentDir = getParentDirPath(focusedPath);
          if (parentDir && parentDir !== workspacePath && visibleNodePaths.includes(parentDir)) {
            setFocusedPath(parentDir);
            setSelectedPaths(new Set([parentDir]));
            setAnchorPath(parentDir);
          }
        }
        return;
      }

      // Type-to-Filter: direct printable character typing opens filter bar automatically!
      if (
        !isMod &&
        !e.altKey &&
        e.key.length === 1 &&
        /[a-zA-Z0-9._-]/.test(e.key) &&
        workspacePath
      ) {
        e.preventDefault();
        setFilterOpen(true);
        setFilterQuery((prev) => `${prev}${e.key}`);
      }
    },
    [
      anchorPath,
      clipboard?.isCut,
      creatingItem,
      expandFolderPath,
      expandedPaths,
      filterOpen,
      focusedPath,
      handleCopy,
      handleCut,
      handleDuplicate,
      handleOpenFilePinned,
      handleOpenFilePreview,
      handlePaste,
      handleRequestDelete,
      handleStartRename,
      rawTree,
      renamingNode,
      selectedPaths,
      toggleFolderRow,
      updateExpandedPaths,
      visibleNodePaths,
      workspacePath,
    ]
  );

  // Preference mutators
  const handleChangeSortMode = (mode: ExplorerSortMode) => {
    setSortMode(mode);
    localStorage.setItem('chemdraw_explorer_sort_mode', mode);
  };

  const handleToggleSortAsc = () => {
    setSortAsc((prev) => {
      const next = !prev;
      localStorage.setItem('chemdraw_explorer_sort_asc', String(next));
      return next;
    });
  };

  const handleToggleCompactFolders = () => {
    setCompactFolders((prev) => {
      const next = !prev;
      localStorage.setItem('chemdraw_explorer_compact_folders', String(next));
      return next;
    });
  };

  const handleToggleShowHidden = () => {
    const next = !showHidden;
    setShowHidden(next);
    localStorage.setItem('chemdraw_explorer_show_hidden', String(next));
    void refreshWorkspaceTree(next);
  };

  const openDocs = store.getAllDocuments();
  const hasDirtyDocs = openDocs.some((d) => d.isDirty);

  const handleSaveAllOpenDocs = async () => {
    for (const d of openDocs) {
      if (d.isDirty) {
        await store.saveCurrentFile(d.id);
      }
    }
  };

  const handleCloseSavedDocs = () => {
    for (const d of [...openDocs]) {
      if (!d.isDirty) {
        store.closeDocument(d.id);
        workbenchLayoutStore.closeDocument(d.id);
      }
    }
  };

  const getCentralZoneBadge = (zone: DropTargetInfo['zone']) => {
    switch (zone) {
      case 'left':
        return { label: t('dock.drop_left', 'Split Left'), Icon: ArrowLeftToLine };
      case 'right':
        return { label: t('dock.drop_right', 'Split Right'), Icon: ArrowRightToLine };
      case 'top':
        return { label: t('dock.drop_top', 'Split Top'), Icon: ArrowUpToLine };
      case 'bottom':
        return { label: t('dock.drop_bottom', 'Split Bottom'), Icon: ArrowDownToLine };
      case 'center':
      default:
        return { label: t('dock.drop_tab', 'Add Tab'), Icon: Layers };
    }
  };

  return (
    <div
      id="explorer-panel-root"
      onContextMenu={(e) => {
        if (!(e.target as HTMLElement).closest('[data-explorer-row]')) {
          e.preventDefault();
          if (workspacePath) {
            setContextMenu({
              x: e.clientX,
              y: e.clientY,
              node: null,
              selectedCount: selectedPaths.size,
            });
          } else {
            setViewOptionsAnchor({ x: e.clientX, y: e.clientY });
          }
        }
      }}
      className={`h-full w-full bg-white flex flex-col select-none text-xs text-slate-700 overflow-hidden relative ${
        isExternalDragOver ? 'ring-2 ring-inset ring-sky-500 bg-sky-50/20' : ''
      }`}
    >
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden divide-y divide-slate-100">
        {/* Section 1: OPEN EDITORS */}
        {sections.openEditors && (
          <div className="shrink-0 max-h-48 flex flex-col">
            <div
              onClick={() => setCollapsed((p) => ({ ...p, openEditors: !p.openEditors }))}
              className="group w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
            >
              <span className="flex items-center gap-1 min-w-0">
                {collapsed.openEditors ? (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{t('explorer.open_editors', 'Open Editors')}</span>
              </span>

              <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                {hasDirtyDocs && (
                  <button
                    type="button"
                    onClick={() => void handleSaveAllOpenDocs()}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200/80 text-sky-600 hover:text-sky-800 transition-opacity cursor-pointer"
                    title={t('explorer.save_all', 'Save All')}
                  >
                    <Save className="w-3.5 h-3.5" />
                  </button>
                )}
                {openDocs.length > 1 && (
                  <button
                    type="button"
                    onClick={handleCloseSavedDocs}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-opacity cursor-pointer"
                    title={t('explorer.close_saved', 'Close Saved Editors')}
                  >
                    <FolderX className="w-3.5 h-3.5" />
                  </button>
                )}
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-mono font-semibold">
                  {openDocs.length}
                </span>
              </div>
            </div>

            {!collapsed.openEditors && (
              <div className="overflow-y-auto px-1.5 pb-1 space-y-0.5">
                {openDocs.map((doc) => {
                  const isActive = doc.id === store.activeDocId;
                  return (
                    <div
                      key={doc.id}
                      data-explorer-row="open-editor"
                      onClick={() => {
                        store.setActiveDocument(doc.id);
                        workbenchLayoutStore.focusView(`doc_${doc.id}`);
                      }}
                      onDoubleClick={() => {
                        store.pinDocument(doc.id);
                      }}
                      className={`group flex items-center gap-1.5 px-2 py-1 rounded cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-sky-50 text-sky-900 font-medium'
                          : 'hover:bg-slate-100/80 text-slate-700'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          store.closeDocument(doc.id);
                          workbenchLayoutStore.closeDocument(doc.id);
                        }}
                        className={`p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 shrink-0 cursor-pointer ${
                          doc.isDirty ? 'hidden group-hover:inline-flex' : 'opacity-0 group-hover:opacity-100'
                        }`}
                        title={t('action.close', 'Close')}
                      >
                        <X className="w-3 h-3" />
                      </button>
                      {doc.isDirty && (
                        <span
                          className="w-4 h-4 flex items-center justify-center group-hover:hidden shrink-0"
                          title={t('explorer.unsaved', 'Unsaved Document')}
                        >
                          <span className="w-2 h-2 rounded-full bg-amber-500" />
                        </span>
                      )}

                      <FileSemanticIcon name={doc.fileName} format={doc.format} />

                      <span
                        className={`truncate flex-1 ${doc.isPreview ? 'italic' : ''} ${
                          doc.isMissingOnDisk ? 'line-through text-amber-700' : ''
                        }`}
                      >
                        {doc.fileName}
                      </span>

                      {doc.filePath && workspacePath && (
                        <span className="text-[10px] text-slate-400 truncate max-w-24">
                          {getParentDirPath(getRelativePath(workspacePath, doc.filePath)) ===
                          getRelativePath(workspacePath, doc.filePath)
                            ? ''
                            : getParentDirPath(getRelativePath(workspacePath, doc.filePath))}
                        </span>
                      )}

                      {doc.isDirty && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void store.saveCurrentFile(doc.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200 text-sky-600 hover:text-sky-800 shrink-0 cursor-pointer"
                          title={t('menu.file.save', 'Save (⌘S)')}
                        >
                          <Save className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Section 2: WORKSPACE PROJECT FILES */}
        {sections.projectFiles && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            {/* Workspace Header Bar with Quick Switcher & Toolbar Actions */}
            <div className="relative shrink-0">
              <div
                onClick={() => setCollapsed((p) => ({ ...p, projectFiles: !p.projectFiles }))}
                className="group w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-600 uppercase tracking-wider hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1 min-w-0 flex-1">
                  {collapsed.projectFiles ? (
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                  )}
                  <span className="truncate" title={workspacePath || undefined}>
                    {workspaceName || t('explorer.no_folder', 'NO FOLDER OPENED')}
                  </span>

                  {/* Recent Workspaces Quick Switcher Trigger */}
                  {(workspacePath || store.recentWorkspaces.length > 0) && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRecentMenuOpen((v) => !v);
                      }}
                      className="p-0.5 rounded hover:bg-slate-200/80 text-slate-400 hover:text-slate-700 shrink-0 cursor-pointer"
                      title={t('explorer.switch_workspace', 'Switch Recent Workspace')}
                    >
                      <History className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Action Toolbar */}
                <div
                  className="flex items-center gap-0.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {workspacePath && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStartNewItem('file')}
                        className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        title={t('explorer.new_file', 'New File')}
                      >
                        <FilePlus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartNewItem('folder')}
                        className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        title={t('explorer.new_folder', 'New Folder')}
                      >
                        <FolderPlus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFilterOpen((prev) => {
                            if (prev) setFilterQuery('');
                            return !prev;
                          });
                        }}
                        className={`p-1 rounded transition-colors cursor-pointer ${
                          filterOpen
                            ? 'bg-sky-100 text-sky-700'
                            : 'hover:bg-slate-200/80 text-slate-500 hover:text-slate-800'
                        }`}
                        title={t('explorer.filter_files', 'Filter Files (⌘F)')}
                      >
                        <Search className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void refreshWorkspaceTree()}
                        className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        title={t('explorer.refresh', 'Refresh Explorer')}
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-sky-600' : ''}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateExpandedPaths(() => new Set())}
                        className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                        title={t('explorer.collapse_all', 'Collapse All')}
                      >
                        <ChevronsDownUp className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setViewOptionsAnchor({ x: rect.left, y: rect.bottom + 4 });
                    }}
                    className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    title={t('explorer.more_options', 'Sort & View Options')}
                  >
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Recent Workspaces Dropdown */}
              {recentMenuOpen && (
                <div
                  ref={recentMenuRef}
                  className="absolute left-2 right-2 top-7 z-40 bg-white border border-slate-200 rounded-lg shadow-xl py-1 text-xs font-normal normal-case"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {t('explorer.recent_workspaces', 'Recent Workspaces')}
                  </div>
                  {store.recentWorkspaces.map((wsPath) => {
                    const folderLabel = wsPath.split(/[/\\]/).pop() || wsPath;
                    const isCurrent = wsPath === workspacePath;
                    return (
                      <div
                        key={wsPath}
                        onClick={() => {
                          setRecentMenuOpen(false);
                          if (!isCurrent) {
                            void store.loadWorkspace(wsPath, { includeHidden: showHidden });
                          }
                        }}
                        className={`group/ws flex items-center justify-between px-2.5 py-1.5 cursor-pointer ${
                          isCurrent ? 'bg-sky-50 text-sky-800 font-medium' : 'hover:bg-slate-100'
                        }`}
                      >
                        <div className="min-w-0 flex-1 pr-2">
                          <div className="flex items-center gap-1.5 truncate">
                            <Folder className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                            <span className="truncate">{folderLabel}</span>
                            {isCurrent && <Check className="w-3 h-3 text-sky-600 shrink-0" />}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">{wsPath}</div>
                        </div>
                        {!isCurrent && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              store.removeRecentWorkspace(wsPath);
                            }}
                            className="opacity-0 group-hover/ws:opacity-100 p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 cursor-pointer"
                            title={t('explorer.remove_recent', 'Remove from Recent')}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => {
                      setRecentMenuOpen(false);
                      void store.openFolderDialog();
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-slate-100 text-left text-sky-700 font-medium cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>{t('menu.file.open_folder', 'Open Folder...')}</span>
                  </button>
                  {workspacePath && (
                    <button
                      type="button"
                      onClick={() => {
                        setRecentMenuOpen(false);
                        void store.closeWorkspace();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 hover:bg-slate-100 text-left text-slate-600 cursor-pointer"
                    >
                      <FolderX className="w-3.5 h-3.5 text-slate-400" />
                      <span>{t('explorer.close_workspace', 'Close Workspace')}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* On-Demand Inline Filter Bar (Penetrates Unexpanded Directories) */}
            {filterOpen && workspacePath && !collapsed.projectFiles && (
              <div className="px-2 py-1.5 bg-slate-50 border-b border-slate-200/80 flex items-center gap-1.5 shrink-0">
                <Search className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <input
                  ref={filterInputRef}
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.preventDefault();
                      setFilterOpen(false);
                      setFilterQuery('');
                      treeContainerRef.current?.focus();
                    } else if (e.key === 'Enter' && searchMatches[0]) {
                      e.preventDefault();
                      const first = searchMatches[0];
                      if (first.type === 'file') {
                        handleOpenFilePinned(first.path);
                      } else {
                        void revealPathInTree(first.path);
                      }
                    }
                  }}
                  placeholder={t('explorer.filter_placeholder', 'Filter files across workspace...')}
                  className="flex-1 min-w-0 bg-white border border-sky-300 rounded px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                {filterQuery.trim() && (
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {isSearching ? '...' : searchMatches.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setFilterOpen(false);
                    setFilterQuery('');
                    treeContainerRef.current?.focus();
                  }}
                  className="p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 shrink-0 cursor-pointer"
                  title={t('action.close', 'Close')}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Tree Body / Search Results / Empty Workspace Prompt */}
            {!collapsed.projectFiles && (
              <div
                ref={treeContainerRef}
                tabIndex={0}
                data-explorer-tree-area="true"
                onKeyDown={handleTreeKeyDown}
                onClick={() => {
                  setSelectedPaths(new Set());
                }}
                className={`flex-1 overflow-y-auto focus:outline-none ${
                  dragOverFolderPath === workspacePath && workspacePath
                    ? 'bg-sky-50/70 ring-1 ring-inset ring-sky-400'
                    : ''
                }`}
              >
                {!workspacePath ? (
                  /* Empty Workspace State + Quick Recent Workspaces */
                  <div className="p-3 m-2 flex flex-col gap-3 bg-slate-50/80 rounded-lg border border-dashed border-slate-200">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {t(
                        'explorer.empty_desc',
                        'No folder opened yet. Open a local folder to browse and manage chemical structures, reactions and libraries.'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => void store.openFolderDialog()}
                      className="w-full py-1.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-md shadow-2xs text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span>{t('menu.file.open_folder', 'Open Folder')}</span>
                    </button>

                    {store.recentWorkspaces.length > 0 && (
                      <div className="pt-2 border-t border-slate-200/80 space-y-1">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {t('explorer.recent_workspaces', 'Recent Workspaces')}
                        </div>
                        {store.recentWorkspaces.slice(0, 5).map((ws) => {
                          const label = ws.split(/[/\\]/).pop() || ws;
                          return (
                            <button
                              key={ws}
                              type="button"
                              onClick={() => void store.loadWorkspace(ws, { includeHidden: showHidden })}
                              className="w-full flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white hover:shadow-2xs text-left text-sky-700 transition-all cursor-pointer"
                              title={ws}
                            >
                              <Folder className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                              <span className="font-medium truncate">{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : filterOpen && filterQuery.trim() ? (
                  /* Full-Workspace Penetrating Filter Matches */
                  <div className="py-1 px-1 space-y-0.5">
                    {searchMatches.length === 0 && !isSearching ? (
                      <div className="py-8 text-center text-slate-400 text-xs">
                        {t('explorer.no_filter_matches', 'No matching files found')}
                      </div>
                    ) : (
                      searchMatches.map((match) => {
                        const isSelected = selectedPaths.has(match.path);
                        const parentRel = match.relative_path.includes('/')
                          ? match.relative_path.slice(0, match.relative_path.lastIndexOf('/'))
                          : '';
                        const syntheticNode: FileNode = {
                          id: match.id,
                          name: match.name,
                          path: match.path,
                          type: match.type,
                          parentId: null,
                          format: match.format,
                          size: match.size,
                          modifiedMs: match.modified_ms,
                        };

                        return (
                          <div
                            key={match.path}
                            data-explorer-row="search-match"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPaths(new Set([match.path]));
                              setFocusedPath(match.path);
                              if (match.type === 'file') {
                                handleOpenFilePreview(match.path);
                              } else {
                                void revealPathInTree(match.path);
                              }
                            }}
                            onDoubleClick={(e) => {
                              e.stopPropagation();
                              if (match.type === 'file') {
                                handleOpenFilePinned(match.path);
                              } else {
                                void revealPathInTree(match.path);
                              }
                            }}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setSelectedPaths(new Set([match.path]));
                              setFocusedPath(match.path);
                              setContextMenu({
                                x: e.clientX,
                                y: e.clientY,
                                node: syntheticNode,
                                selectedCount: 1,
                              });
                            }}
                            className={`flex items-center justify-between gap-2 px-2 py-1 rounded cursor-pointer transition-colors ${
                              isSelected ? 'bg-sky-100/90 text-sky-900' : 'hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 min-w-0 flex-1">
                              {match.type === 'folder' ? (
                                <Folder className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              ) : (
                                <FileSemanticIcon name={match.name} format={match.format} />
                              )}
                              <span className="truncate font-medium">{match.name}</span>
                              {parentRel && (
                                <span className="text-[10px] text-slate-400 truncate">
                                  {parentRel}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                ) : (
                  /* Standard Virtual/Flattened Hierarchical File Tree with Indent Guides & Compact Folders */
                  <div className="py-1">
                    {visibleRows.length === 0 && !creatingItem ? (
                      <div className="px-3 py-6 text-center text-slate-400 text-xs">
                        {t('explorer.empty_folder', 'Folder is empty')}
                      </div>
                    ) : (
                      visibleRows.map((row) => {
                        const indentPx = row.depth * 12 + 8;

                        if (row.kind === 'create_input' && creatingItem) {
                          return (
                            <div
                              key={row.key}
                              onClick={(e) => e.stopPropagation()}
                              style={{ paddingLeft: `${indentPx + 14}px` }}
                              className="relative flex items-center gap-1.5 pr-2 py-0.5 bg-sky-50/70"
                            >
                              {Array.from({ length: row.depth }).map((_, lvl) => (
                                <span
                                  key={lvl}
                                  style={{ left: `${lvl * 12 + 13}px` }}
                                  className="absolute top-0 bottom-0 w-px bg-slate-200/80 pointer-events-none"
                                />
                              ))}
                              {creatingItem.type === 'folder' ? (
                                <Folder className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              ) : (
                                <FileSemanticIcon
                                  name={creatingItem.value || 'untitled.xcdx'}
                                />
                              )}
                              <input
                                ref={createInputRef}
                                type="text"
                                value={creatingItem.value}
                                onChange={(e) =>
                                  setCreatingItem((prev) =>
                                    prev ? { ...prev, value: e.target.value } : null
                                  )
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    void handleCommitCreate();
                                  } else if (e.key === 'Escape') {
                                    e.preventDefault();
                                    setCreatingItem(null);
                                  }
                                }}
                                onBlur={() => void handleCommitCreate()}
                                placeholder={
                                  creatingItem.type === 'folder'
                                    ? t('explorer.new_folder_placeholder', 'folder name')
                                    : t('explorer.new_file_placeholder', 'name (default .xcdx) or .md')
                                }
                                className="flex-1 min-w-0 px-1.5 py-0.5 text-xs bg-white border border-sky-500 rounded focus:outline-none shadow-2xs"
                              />
                            </div>
                          );
                        }

                        const node = row.node;
                        if (!node) return null;

                        const isRenaming = renamingNode?.path === node.path;
                        const isSelected =
                          selectedPaths.has(node.path) ||
                          Boolean(row.segments?.some((s) => selectedPaths.has(s.path)));
                        const isFocused = focusedPath === node.path;
                        const isCut = Boolean(
                          clipboard?.isCut && clipboard.paths.includes(node.path)
                        );
                        const openState = openDocByPath.get(node.path);

                        if (node.type === 'folder') {
                          const isExpanded = Boolean(row.isExpanded);
                          const isDropTarget = dragOverFolderPath === node.path;
                          const segments = row.segments ?? [
                            { name: node.name, path: node.path, node },
                          ];
                          const chainPaths = segments.map((s) => s.path);

                          return (
                            <div
                              key={row.key}
                              data-explorer-row="folder"
                              data-explorer-folder-path={node.path}
                              onMouseDown={(e) => handleNodePointerDown(e, node)}
                              onClick={(e) =>
                                handleSelectRow(e, node, {
                                  isFolderToggle: true,
                                  chainPaths,
                                })
                              }
                              onContextMenu={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (!selectedPaths.has(node.path)) {
                                  setSelectedPaths(new Set([node.path]));
                                  setFocusedPath(node.path);
                                  setAnchorPath(node.path);
                                }
                                setContextMenu({
                                  x: e.clientX,
                                  y: e.clientY,
                                  node,
                                  selectedCount: selectedPaths.has(node.path)
                                    ? selectedPaths.size
                                    : 1,
                                });
                              }}
                              style={{ paddingLeft: `${indentPx}px` }}
                              className={`relative flex items-center gap-1.5 pr-2 py-1 cursor-pointer transition-colors ${
                                isDropTarget
                                  ? 'bg-sky-100 ring-1 ring-inset ring-sky-500 text-sky-950'
                                  : isSelected
                                    ? 'bg-sky-100/80 text-sky-950'
                                    : 'hover:bg-slate-100/80 text-slate-700'
                              } ${isFocused ? 'ring-1 ring-inset ring-sky-400/80' : ''} ${
                                isCut ? 'opacity-45' : ''
                              } ${node.isHidden ? 'opacity-75' : ''}`}
                            >
                              {/* Tree Vertical Indent Guide Lines */}
                              {Array.from({ length: row.depth }).map((_, lvl) => (
                                <span
                                  key={lvl}
                                  style={{ left: `${lvl * 12 + 13}px` }}
                                  className="absolute top-0 bottom-0 w-px bg-slate-200/80 pointer-events-none"
                                />
                              ))}

                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              )}
                              {isExpanded ? (
                                <FolderOpen className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              ) : (
                                <Folder className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                              )}

                              {isRenaming ? (
                                <input
                                  ref={renameInputRef}
                                  type="text"
                                  value={renameValue}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => setRenameValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      void handleCommitRename();
                                    } else if (e.key === 'Escape') {
                                      e.preventDefault();
                                      setRenamingNode(null);
                                    }
                                  }}
                                  onBlur={() => void handleCommitRename()}
                                  className="flex-1 min-w-0 px-1.5 py-0.2 text-xs bg-white border border-sky-500 rounded focus:outline-none font-normal"
                                />
                              ) : segments.length > 1 ? (
                                /* Compact Folders Chain (a / b / c) with individual segment targeting */
                                <div className="flex items-center min-w-0 flex-1 truncate font-medium">
                                  {segments.map((seg, sIdx) => (
                                    <React.Fragment key={seg.path}>
                                      {sIdx > 0 && (
                                        <span className="mx-0.5 text-slate-400 font-normal">/</span>
                                      )}
                                      <span
                                        onClick={(e) => {
                                          if (sIdx < segments.length - 1) {
                                            e.stopPropagation();
                                            setSelectedPaths(new Set([seg.path]));
                                            setFocusedPath(seg.path);
                                            setAnchorPath(seg.path);
                                          }
                                        }}
                                        onContextMenu={(e) => {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          setSelectedPaths(new Set([seg.path]));
                                          setFocusedPath(seg.path);
                                          setAnchorPath(seg.path);
                                          setContextMenu({
                                            x: e.clientX,
                                            y: e.clientY,
                                            node: seg.node,
                                            selectedCount: 1,
                                          });
                                        }}
                                        className={`truncate hover:underline ${
                                          selectedPaths.has(seg.path) ? 'text-sky-700 font-semibold' : ''
                                        }`}
                                      >
                                        {seg.name}
                                      </span>
                                    </React.Fragment>
                                  ))}
                                </div>
                              ) : (
                                <span className="truncate font-medium flex-1">{node.name}</span>
                              )}
                            </div>
                          );
                        }

                        /* File Row (Pure VS Code row — no accidental inline hover delete/rename buttons) */
                        return (
                          <div
                            key={row.key}
                            data-explorer-row="file"
                            onMouseDown={(e) => handleNodePointerDown(e, node)}
                            onClick={(e) => handleSelectRow(e, node)}
                            onDoubleClick={(e) => {
                              e.stopPropagation();
                              handleOpenFilePinned(node.path);
                            }}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              if (!selectedPaths.has(node.path)) {
                                setSelectedPaths(new Set([node.path]));
                                setFocusedPath(node.path);
                                setAnchorPath(node.path);
                              }
                              setContextMenu({
                                x: e.clientX,
                                y: e.clientY,
                                node,
                                selectedCount: selectedPaths.has(node.path)
                                  ? selectedPaths.size
                                  : 1,
                              });
                            }}
                            style={{ paddingLeft: `${indentPx + 18}px` }}
                            className={`relative flex items-center justify-between gap-1.5 pr-2.5 py-1 cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-sky-100/85 text-sky-950 font-medium'
                                : openState?.isActive
                                  ? 'bg-sky-50/70 text-sky-900 font-medium'
                                  : 'hover:bg-slate-100/80 text-slate-700'
                            } ${isFocused ? 'ring-1 ring-inset ring-sky-400/80' : ''} ${
                              isCut ? 'opacity-45' : ''
                            } ${node.isHidden ? 'opacity-70' : ''}`}
                          >
                            {/* Tree Vertical Indent Guide Lines */}
                            {Array.from({ length: row.depth }).map((_, lvl) => (
                              <span
                                key={lvl}
                                style={{ left: `${lvl * 12 + 13}px` }}
                                className="absolute top-0 bottom-0 w-px bg-slate-200/80 pointer-events-none"
                              />
                            ))}

                            <div className="flex items-center gap-1.5 min-w-0 flex-1">
                              <FileSemanticIcon name={node.name} format={node.format} />

                              {isRenaming ? (
                                <input
                                  ref={renameInputRef}
                                  type="text"
                                  value={renameValue}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => setRenameValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      void handleCommitRename();
                                    } else if (e.key === 'Escape') {
                                      e.preventDefault();
                                      setRenamingNode(null);
                                    }
                                  }}
                                  onBlur={() => void handleCommitRename()}
                                  className="flex-1 min-w-0 px-1.5 py-0.2 text-xs bg-white border border-sky-500 rounded focus:outline-none font-normal"
                                />
                              ) : (
                                <span className="truncate">{node.name}</span>
                              )}
                            </div>

                            {openState?.isDirty && !isRenaming && (
                              <span
                                className="w-2 h-2 rounded-full bg-amber-500 shrink-0"
                                title={t('explorer.unsaved', 'Unsaved Document')}
                              />
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pointer Drag Overlay: Floating Ghost Pill & 5-Way Central Editor Split Drop Zone */}
      {dragPreview && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
          {dragPreview.centralTarget && (() => {
            const { rect, zone } = dragPreview.centralTarget;
            const { label, Icon: ZoneIcon } = getCentralZoneBadge(zone);
            return (
              <div
                style={{
                  left: `${rect.x}px`,
                  top: `${rect.y}px`,
                  width: `${rect.width}px`,
                  height: `${rect.height}px`,
                }}
                className="fixed z-40 p-1 pointer-events-none transition-all duration-75"
              >
                <div className="size-full rounded-lg border-2 border-dashed border-sky-500 bg-sky-500/20 backdrop-blur-2xs flex items-center justify-center shadow-lg">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-600/95 text-white font-medium text-xs shadow-md">
                    <ZoneIcon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </div>
                </div>
              </div>
            );
          })()}

          <div
            style={{
              left: `${dragPreview.mouseX + 12}px`,
              top: `${dragPreview.mouseY + 12}px`,
            }}
            className="fixed z-50 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/90 text-white shadow-lg border border-sky-400/80 text-xs font-medium"
          >
            <FileSemanticIcon name={dragPreview.primaryName} />
            <span className="truncate max-w-44">{dragPreview.primaryName}</span>
            {dragPreview.paths.length > 1 && (
              <span className="px-1.5 py-0.2 rounded-full bg-sky-600 text-[10px] font-bold">
                +{dragPreview.paths.length - 1}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Sort & Tree View Options Popover */}
      {viewOptionsAnchor && (
        <ExplorerViewOptionsPopover
          x={viewOptionsAnchor.x}
          y={viewOptionsAnchor.y}
          sortMode={sortMode}
          sortAsc={sortAsc}
          compactFolders={compactFolders}
          showHidden={showHidden}
          openEditorsVisible={sections.openEditors}
          projectFilesVisible={sections.projectFiles}
          onChangeSort={handleChangeSortMode}
          onToggleSortDirection={handleToggleSortAsc}
          onToggleCompactFolders={handleToggleCompactFolders}
          onToggleShowHidden={handleToggleShowHidden}
          onToggleSection={(sec) => toolbox.toggleExplorerSection(sec)}
          onClose={() => setViewOptionsAnchor(null)}
        />
      )}

      {/* Right-click Node / Root Context Menu */}
      {contextMenu && (
        <ExplorerNodeContextMenu
          menu={contextMenu}
          hasClipboard={Boolean(clipboard && clipboard.paths.length > 0)}
          onClose={() => setContextMenu(null)}
          onOpen={(n) => handleOpenFilePinned(n.path)}
          onOpenToSide={(n) => void handleOpenFileToSide(n.path)}
          onOpenRawText={(n) => handleOpenFileRawText(n.path)}
          onNewFile={(folderPath) => handleStartNewItem('file', folderPath)}
          onNewFolder={(folderPath) => handleStartNewItem('folder', folderPath)}
          onFindInFolder={(folderNode) => {
            setFilterOpen(true);
            setFilterQuery(`${getRelativePath(workspacePath, folderNode.path)}/`);
          }}
          onRevealInFinder={(p) => void revealInFileManager(p || workspacePath)}
          onCut={handleCut}
          onCopy={handleCopy}
          onPaste={(targetFolder) => void handlePaste(targetFolder)}
          onDuplicate={() => void handleDuplicate()}
          onCopyPath={handleCopyPath}
          onStartRename={handleStartRename}
          onDelete={(permanent) =>
            handleRequestDelete(
              permanent,
              contextMenu.node && !selectedPaths.has(contextMenu.node.path)
                ? [contextMenu.node.path]
                : undefined
            )
          }
          onRefresh={() => void refreshWorkspaceTree()}
        />
      )}

      {/* Permanent Delete Confirmation Modal */}
      {pendingPermanentDelete && (
        <PermanentDeleteModal
          paths={pendingPermanentDelete}
          onCancel={() => setPendingPermanentDelete(null)}
          onConfirm={() => {
            const paths = pendingPermanentDelete;
            setPendingPermanentDelete(null);
            void executeDeletePaths(paths, true);
          }}
        />
      )}
    </div>
  );
};
