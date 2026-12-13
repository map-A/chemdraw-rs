import React, { useState, useRef, useEffect } from 'react';
import { useDocumentStore } from '../../store';
import { createWorkspaceItem } from '../../api';
import { loadPreset, loadBenchmark } from '@plugins/template_library/ui';
import { useToolboxStore } from '../../store/toolboxStore';
import { useTranslation } from '../../i18n';
import {
  FileCode,
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  FolderPlus,
  FilePlus,
  Check,
  ChevronsDownUp,
  Trash2,
  Edit3,
  X,
  RotateCcw,
  Save,
} from 'lucide-react';


export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId: string | null;
  path?: string;
  format?: 'cdxml' | 'mol' | 'cdx' | 'xcdx' | 'json' | 'svg' | 'png' | string;
  presetKey?: string;
  size?: number;
  children?: FileNode[];
}

interface WorkspaceRawNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parent_id?: string | null;
  path?: string;
  format?: string;
  size?: number;
  children?: WorkspaceRawNode[];
}

function convertWorkspaceNodeToFileNode(node: WorkspaceRawNode): FileNode {
  return {
    id: node.id,
    name: node.name,
    type: node.type,
    parentId: node.parent_id ?? null,
    path: node.path,
    format: node.format,
    size: node.size,
    children: node.children ? node.children.map(convertWorkspaceNodeToFileNode) : undefined,
  };
}

export const ExplorerPanel: React.FC = () => {
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const { t } = useTranslation();
  const sections = toolbox.explorerSections;

  // Root folder path name (like VS Code workspace root, empty by default)
  const [workspaceName, setWorkspaceName] = useState<string>(() => store.workspaceName || '');

  // File tree state (empty by default, loaded only when folder is opened)
  const [fileTree, setFileTree] = useState<FileNode[]>(() => {
    if (store.workspaceNode?.children) {
      return store.workspaceNode.children.map(convertWorkspaceNodeToFileNode);
    }
    return [];
  });

  // Collapsible section states
  const [collapsed, setCollapsed] = useState({
    openEditors: false,
    projectFiles: false,
  });

  // Folder expanded states
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});

  const [activeFileId, setActiveFileId] = useState<string | null>(null);

  // Inline rename & creation state
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const renameInputRef = useRef<HTMLInputElement>(null);
  const [creatingItem, setCreatingItem] = useState<{
    type: 'file' | 'folder';
    parentId: string | null;
    parentPath?: string;
    value: string;
  } | null>(null);
  const createInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop file moving state
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);

  // File/Folder Context Menu state
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    node: FileNode;
  } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);

  // Primary Side Bar Section Visibility Context Menu state (VS Code right-click sidebar header/background)
  const [sidebarContextMenu, setSidebarContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const sidebarContextMenuRef = useRef<HTMLDivElement>(null);

  // Save tree to localStorage
  const saveTree = (newTree: FileNode[]) => {
    setFileTree(newTree);
    localStorage.setItem('chemdraw_explorer_tree', JSON.stringify(newTree));
  };

  // Close context menus on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
      if (sidebarContextMenuRef.current && !sidebarContextMenuRef.current.contains(e.target as Node)) {
        setSidebarContextMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  // Listen for global expand all / collapse all events
  useEffect(() => {
    const handleExpandAll = () => {
      setCollapsed({
        openEditors: false,
        projectFiles: false,
      });
    };

    const handleCollapseAll = () => {
      setCollapsed({
        openEditors: true,
        projectFiles: true,
      });
    };

    window.addEventListener('chemdraw-explorer-expand-all', handleExpandAll);
    window.addEventListener('chemdraw-explorer-collapse-all', handleCollapseAll);
    return () => {
      window.removeEventListener('chemdraw-explorer-expand-all', handleExpandAll);
      window.removeEventListener('chemdraw-explorer-collapse-all', handleCollapseAll);
    };
  }, []);

  // Listen for workspace loaded events from Rust
  useEffect(() => {
    const handleWorkspaceLoaded = (e: Event) => {
      const root = (e as CustomEvent<WorkspaceRawNode | null>).detail;
      if (root) {
        setWorkspaceName(store.workspaceName);
        const converted = root.children ? root.children.map(convertWorkspaceNodeToFileNode) : [];
        saveTree(converted);
        if (root.children && root.children.length > 0) {
          const exp: Record<string, boolean> = {};
          for (const c of root.children) {
            if (c.type === 'folder') exp[c.id] = true;
          }
          setExpandedFolders(prev => ({ ...prev, ...exp }));
        }
      }
    };
    window.addEventListener('chemdraw-workspace-loaded', handleWorkspaceLoaded);
    return () => {
      window.removeEventListener('chemdraw-workspace-loaded', handleWorkspaceLoaded);
    };
  }, []);

  // Focus rename input when editing starts
  useEffect(() => {
    if (renamingId && renameInputRef.current) {
      renameInputRef.current.focus();
      renameInputRef.current.select();
    }
  }, [renamingId]);

  useEffect(() => {
    if (creatingItem && createInputRef.current) {
      createInputRef.current.focus();
      createInputRef.current.select();
    }
  }, [creatingItem]);

  // Recursive helpers for tree operations
  const findNode = (nodes: FileNode[], id: string): FileNode | null => {
    for (const n of nodes) {
      if (n.id === id) return n;
      if (n.children) {
        const found = findNode(n.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const removeNodeFromTree = (nodes: FileNode[], id: string): [FileNode[], FileNode | null] => {
    let removed: FileNode | null = null;
    const filtered: FileNode[] = [];

    for (const n of nodes) {
      if (n.id === id) {
        removed = n;
        continue;
      }
      if (n.children) {
        const [updatedChildren, childRemoved] = removeNodeFromTree(n.children, id);
        if (childRemoved) removed = childRemoved;
        filtered.push({ ...n, children: updatedChildren });
      } else {
        filtered.push(n);
      }
    }

    return [filtered, removed];
  };

  const insertNodeIntoFolder = (
    nodes: FileNode[],
    targetFolderId: string | null,
    nodeToInsert: FileNode
  ): FileNode[] => {
    if (targetFolderId === null) {
      return [...nodes, { ...nodeToInsert, parentId: null }];
    }

    return nodes.map(n => {
      if (n.id === targetFolderId && n.type === 'folder') {
        const children = n.children ? [...n.children] : [];
        return {
          ...n,
          children: [...children, { ...nodeToInsert, parentId: targetFolderId }],
        };
      }
      if (n.children) {
        return {
          ...n,
          children: insertNodeIntoFolder(n.children, targetFolderId, nodeToInsert),
        };
      }
      return n;
    });
  };

  const updateNodeInTree = (
    nodes: FileNode[],
    id: string,
    updater: (n: FileNode) => FileNode
  ): FileNode[] => {
    return nodes.map(n => {
      if (n.id === id) {
        return updater(n);
      }
      if (n.children) {
        return {
          ...n,
          children: updateNodeInTree(n.children, id, updater),
        };
      }
      return n;
    });
  };

  // 1. Open Folder / Change Workspace
  const handleOpenFolder = async () => {
    await store.openFolderDialog();
  };

  // 2. New File (inline input + disk creation when workspace path is available)
  const handleNewFile = (parentFolderId?: string) => {
    const parentNode = parentFolderId ? findNode(fileTree, parentFolderId) : null;
    const parentPath = parentNode?.path || store.workspaceNode?.path;
    if (parentFolderId) {
      setExpandedFolders(prev => ({ ...prev, [parentFolderId]: true }));
    }
    setCreatingItem({
      type: 'file',
      parentId: parentFolderId ?? null,
      parentPath,
      value: 'new_molecule.cdxml',
    });
  };

  // 3. New Folder (inline input + disk creation when workspace path is available)
  const handleNewFolder = (parentFolderId?: string) => {
    const parentNode = parentFolderId ? findNode(fileTree, parentFolderId) : null;
    const parentPath = parentNode?.path || store.workspaceNode?.path;
    if (parentFolderId) {
      setExpandedFolders(prev => ({ ...prev, [parentFolderId]: true }));
    }
    setCreatingItem({
      type: 'folder',
      parentId: parentFolderId ?? null,
      parentPath,
      value: 'new_folder',
    });
  };

  const handleCommitCreate = async () => {
    const pending = creatingItem;
    setCreatingItem(null);
    if (!pending) return;
    const trimmed = pending.value.trim();
    if (!trimmed) return;

    if (pending.parentPath) {
      try {
        const created = await createWorkspaceItem(
          pending.parentPath,
          trimmed,
          pending.type === 'folder'
        );
        if (store.workspaceNode?.path) {
          await store.loadWorkspace(store.workspaceNode.path);
        } else {
          const newNode = convertWorkspaceNodeToFileNode(created);
          const updated = insertNodeIntoFolder(fileTree, pending.parentId, newNode);
          saveTree(updated);
        }
        if (pending.type === 'file') {
          setActiveFileId(created.id);
        }
        return;
      } catch (err) {
        console.warn('Failed to create workspace item on disk:', err);
      }
    }

    const newId = `${pending.type}_${Date.now()}`;
    const newNode: FileNode =
      pending.type === 'file'
        ? {
            id: newId,
            name: trimmed,
            type: 'file',
            parentId: pending.parentId,
            format: trimmed.endsWith('.mol') ? 'mol' : 'cdxml',
          }
        : {
            id: newId,
            name: trimmed,
            type: 'folder',
            parentId: pending.parentId,
            children: [],
          };
    const updated = insertNodeIntoFolder(fileTree, pending.parentId, newNode);
    saveTree(updated);
    if (pending.type === 'file') {
      setActiveFileId(newId);
    }
  };

  // 4. Rename Node
  const handleStartRename = (node: FileNode) => {
    setRenamingId(node.id);
    setRenameValue(node.name);
    setContextMenu(null);
  };

  const handleCommitRename = () => {
    if (!renamingId || !renameValue.trim()) {
      setRenamingId(null);
      return;
    }

    const updated = updateNodeInTree(fileTree, renamingId, n => ({
      ...n,
      name: renameValue.trim(),
    }));
    saveTree(updated);
    setRenamingId(null);
  };

  // 5. Delete Node
  const handleDeleteNode = (node: FileNode) => {
    setContextMenu(null);
    const confirmed = window.confirm(t('explorer.confirm_delete', 'Permanently delete "{name}"? This action cannot be undone.', { name: node.name }));
    if (!confirmed) return;

    const [updated] = removeNodeFromTree(fileTree, node.id);
    saveTree(updated);
    if (activeFileId === node.id) {
      setActiveFileId('file_active_untitled');
    }
  };

  // 6. Move Node (Drag and Drop)
  const handleDragStart = (e: React.DragEvent, node: FileNode) => {
    e.stopPropagation();
    setDraggedNodeId(node.id);
    e.dataTransfer.setData('text/plain', node.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOverFolder = (e: React.DragEvent, folderId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggedNodeId !== folderId) {
      setDragOverFolderId(folderId);
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDropOnFolder = (e: React.DragEvent, targetFolderId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverFolderId(null);

    const sourceId = draggedNodeId || e.dataTransfer.getData('text/plain');
    if (!sourceId || sourceId === targetFolderId) return;

    // Check circular drop
    const sourceNode = findNode(fileTree, sourceId);
    if (!sourceNode) return;

    const [treeWithoutSource, removed] = removeNodeFromTree(fileTree, sourceId);
    if (!removed) return;

    const updated = insertNodeIntoFolder(treeWithoutSource, targetFolderId, removed);
    saveTree(updated);
    setExpandedFolders(prev => ({ ...prev, [targetFolderId]: true }));
    setDraggedNodeId(null);
  };

  // 7. Click File -> Load on Canvas
  const handleFileClick = async (item: FileNode) => {
    setActiveFileId(item.id);
    if (item.path) {
      await store.loadChemicalFile(item.path);
      return;
    }
    if (item.presetKey) {
      if (item.presetKey === 'graphene' || item.presetKey === 'nanolattice') {
        await loadBenchmark(item.presetKey);
      } else {
        await loadPreset(item.presetKey);
      }
    }
  };

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const toggleSection = (section: keyof typeof collapsed) => {
    setCollapsed(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Render hierarchical tree
  const renderTreeNodes = (items: FileNode[], depth = 0) => {
    return items.map(item => {
      const isRenaming = renamingId === item.id;

      if (item.type === 'folder') {
        const isExpanded = !!expandedFolders[item.id];
        const isDragTarget = dragOverFolderId === item.id;

        return (
          <div
            key={item.id}
            className="w-full"
            onDragOver={e => handleDragOverFolder(e, item.id)}
            onDragLeave={() => setDragOverFolderId(null)}
            onDrop={e => handleDropOnFolder(e, item.id)}
          >
            <div
              draggable={!isRenaming}
              onDragStart={e => handleDragStart(e, item)}
              onContextMenu={e => {
                e.preventDefault();
                setContextMenu({ x: e.clientX, y: e.clientY, node: item });
              }}
              className={`group flex items-center justify-between py-1 px-1.5 rounded cursor-pointer transition-colors text-xs font-semibold ${
                isDragTarget
                  ? 'bg-sky-100 ring-2 ring-sky-500 text-sky-900'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
              style={{ paddingLeft: `${depth * 12 + 6}px` }}
              onClick={() => toggleFolder(item.id)}
            >
              <div className="flex items-center gap-1.5 min-w-0 flex-1">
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
                    onClick={e => e.stopPropagation()}
                    onChange={e => setRenameValue(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleCommitRename();
                      if (e.key === 'Escape') setRenamingId(null);
                    }}
                    onBlur={handleCommitRename}
                    className="px-1 py-0.5 text-xs bg-white border border-sky-500 rounded focus:outline-none w-32 font-normal"
                  />
                ) : (
                  <span className="truncate">{item.name}</span>
                )}
              </div>

              {/* Action shortcuts on hover */}
              <div className="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 shrink-0">
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleNewFile(item.id);
                  }}
                  className="p-0.5 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-800"
          title={t('explorer.new_file_here', 'New File Here')}
                >
                  <FilePlus className="w-3 h-3" />
                </button>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleNewFolder(item.id);
                  }}
                  className="p-0.5 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-800"
          title={t('explorer.new_folder_here', 'New Folder Here')}
                >
                  <FolderPlus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {isExpanded && item.children && (
              <div className="w-full">
                {renderTreeNodes(item.children, depth + 1)}
              </div>
            )}
          </div>
        );
      }

      // File item
      const isActive = activeFileId === item.id;

      return (
        <div
          key={item.id}
          draggable={!isRenaming}
          onDragStart={e => handleDragStart(e, item)}
          onContextMenu={e => {
            e.preventDefault();
            setContextMenu({ x: e.clientX, y: e.clientY, node: item });
          }}
          onClick={() => handleFileClick(item)}
          className={`group flex items-center justify-between py-1 px-1.5 rounded text-xs cursor-pointer transition-colors ${
            isActive
              ? 'bg-sky-50 text-sky-800 font-semibold border-l-2 border-sky-600'
              : 'hover:bg-slate-100/80 text-slate-600'
          }`}
          style={{ paddingLeft: `${depth * 12 + 18}px` }}
                title={t('explorer.item_hint', 'Click to load {name} / right-click for menu', { name: item.name })}
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <FileCode className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />

            {isRenaming ? (
              <input
                ref={renameInputRef}
                type="text"
                value={renameValue}
                onClick={e => e.stopPropagation()}
                onChange={e => setRenameValue(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleCommitRename();
                  if (e.key === 'Escape') setRenamingId(null);
                }}
                onBlur={handleCommitRename}
                className="px-1 py-0.5 text-xs bg-white border border-sky-500 rounded focus:outline-none w-36 font-normal"
              />
            ) : (
              <span className="truncate">{item.name}</span>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isActive && <Check className="w-3 h-3 text-sky-600 shrink-0" />}
            <button
              onClick={e => {
                e.stopPropagation();
                handleStartRename(item);
              }}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-800"
          title={t('explorer.rename_f2', 'Rename (F2)')}
            >
              <Edit3 className="w-3 h-3" />
            </button>
            <button
              onClick={e => {
                e.stopPropagation();
                handleDeleteNode(item);
              }}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-red-100 rounded text-slate-400 hover:text-red-600"
          title={t('action.delete', 'Delete')}
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      );
    });
  };

  return (
    <div
      onContextMenu={(e) => {
        if (!(e.target as HTMLElement).closest('.file-tree-node')) {
          e.preventDefault();
          setSidebarContextMenu({ x: e.clientX, y: e.clientY });
        }
      }}
      className="h-full w-full bg-white flex flex-col select-none text-xs text-slate-700 overflow-hidden relative"
    >
      {/* Scrollable Sections */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {/* Section 1: OPEN EDITORS (打开的文档) */}
        {sections.openEditors && (
          <div className="py-1">
          <button
            onClick={() => toggleSection('openEditors')}
            className="w-full flex items-center justify-between px-2.5 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:bg-slate-50 transition-colors text-left"
          >
            <span className="flex items-center gap-1">
              {collapsed.openEditors ? (
                <ChevronRight className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
                  {t('explorer.open_editors', 'Open Editors')}
            </span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-mono font-semibold">
              {store.getAllDocuments().length}
            </span>
          </button>

          {!collapsed.openEditors && (
            <div className="px-2 py-1 space-y-0.5">
              {store.getAllDocuments().map((doc) => {
                const isActive = doc.id === store.activeDocId;
                return (
                  <div
                    key={doc.id}
                    onClick={() => {
                      store.setActiveDocument(doc.id);
                      window.dispatchEvent(new CustomEvent('chemdraw-focus-tab', { detail: doc.id }));
                    }}
                    className={`group flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 font-semibold shadow-2xs'
                        : 'hover:bg-slate-100 text-slate-700 border border-transparent'
                    }`}
                  >
                    <FileCode className={`w-4 h-4 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="truncate text-xs flex items-center gap-1">
                        {doc.fileName}
                        {doc.isDirty && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 inline-block" title="Unsaved changes" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal truncate">
                  {doc.filePath || t('explorer.unsaved', 'Unsaved Document')}
                      </div>
                    </div>
                    {/* Save dirty document button */}
                    {doc.isDirty && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          store.setActiveDocument(doc.id);
                          store.saveCurrentFile(doc.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200 text-sky-600 hover:text-sky-800 transition-opacity"
                      title={t('menu.file.save', 'Save (⌘S)')}
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {/* Close document button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(new CustomEvent('chemdraw-close-tab', { detail: doc.id }));
                      }}
                      className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-opacity"
                      title={t('action.close', 'Close')}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    {!doc.isDirty ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 group-hover:hidden" title="Synchronized" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 group-hover:hidden" title="Unsaved" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        )}

        {/* Section 2: PROJECT & MOLECULE LIBRARIES (工程目录与分子库) */}
        {sections.projectFiles && (
        <div className="py-1">
          <button
            onClick={() => toggleSection('projectFiles')}
            className="w-full flex items-center justify-between px-2.5 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:bg-slate-50 transition-colors text-left"
          >
            <span className="flex items-center gap-1">
              {collapsed.projectFiles ? (
                <ChevronRight className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
                  {workspaceName ? workspaceName : t('explorer.no_folder', 'NO FOLDER OPENED')}
            </span>
            {workspaceName ? (
              <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => handleNewFile()}
                  className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
                title={t('explorer.new_file', 'New File')}
                >
                  <FilePlus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleNewFolder()}
                  className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
                title={t('explorer.new_folder', 'New Folder')}
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleOpenFolder}
                  className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
                title={t('menu.file.open_folder', 'Open Folder...')}
                >
                  <Folder className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setCollapsed({
                      openEditors: true,
                      projectFiles: true,
                    });
                    setExpandedFolders({});
                  }}
                  className="p-1 rounded hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
                title={t('explorer.collapse_all', 'Collapse All')}
                >
                  <ChevronsDownUp className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
                    <span className="text-[10px] text-amber-600 bg-amber-50 px-1 rounded font-normal">{t('explorer.none_selected', 'None')}</span>
            )}
          </button>

          {!collapsed.projectFiles && (
            <div>
              {workspaceName && (fileTree.length > 0 || creatingItem) ? (
                <div className="px-1 py-1 space-y-0.5">
                  {creatingItem && (
                    <div className="flex items-center gap-1.5 py-1 px-2 rounded bg-sky-50 border border-sky-200">
                      {creatingItem.type === 'folder' ? (
                        <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <FileCode className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      )}
                      <input
                        ref={createInputRef}
                        type="text"
                        value={creatingItem.value}
                        onChange={(e) =>
                          setCreatingItem((prev) => (prev ? { ...prev, value: e.target.value } : null))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') void handleCommitCreate();
                          if (e.key === 'Escape') setCreatingItem(null);
                        }}
                        onBlur={() => void handleCommitCreate()}
                        className="flex-1 min-w-0 px-1 py-0.5 text-xs bg-white border border-sky-400 rounded focus:outline-none"
                      />
                    </div>
                  )}
                  {renderTreeNodes(fileTree)}
                </div>
              ) : (
                <div className="p-3 mx-2 my-1.5 flex flex-col items-start gap-2 bg-slate-50 rounded border border-dashed border-slate-200">
                  <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                    {t('explorer.empty_desc', 'No folder opened yet. Open a local folder to browse and manage chemical structures, reactions and libraries.')}
                  </p>
                  <button
                    onClick={handleOpenFolder}
                    className="w-full py-1.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded shadow-xs text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
              <span>{t('menu.file.open_folder', 'Open Folder')}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        )}
      </div>

      {/* Explorer Side Bar Sections Context Menu */}
      {sidebarContextMenu && (
        <div
          ref={sidebarContextMenuRef}
          style={{ top: `${sidebarContextMenu.y}px`, left: `${sidebarContextMenu.x}px` }}
          className="fixed z-50 bg-white border border-slate-200 rounded-lg shadow-xl py-1.5 w-56 text-xs text-slate-700 font-normal animate-in fade-in zoom-in-95 duration-100"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">{t('explorer.sections_title', 'Explorer Sections')}</div>
          </div>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('openEditors');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
              <span>{t('explorer.open_editors', 'Open Editors')}</span>
            {sections.openEditors && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('projectFiles');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
              <span>{t('explorer.project_files', 'Project Files')}</span>
            {sections.projectFiles && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>
          <div className="my-1 border-t border-slate-100" />
          <button
            onClick={() => {
              toolbox.resetExplorerSections();
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              {t('explorer.reset_sections', 'Reset All Sections')}
          </button>
        </div>
      )}

      {/* Right-click Context Menu */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          className="fixed z-50 bg-white border border-slate-200 rounded-lg shadow-xl py-1 w-44 text-xs text-slate-700 font-medium animate-in fade-in zoom-in-95 duration-100"
        >
          {contextMenu.node.type === 'file' ? (
            <button
              onClick={() => {
                handleFileClick(contextMenu.node);
                setContextMenu(null);
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
            >
              <FileCode className="w-3.5 h-3.5 text-sky-600" />
            {t('action.open', 'Open')}
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  handleNewFile(contextMenu.node.id);
                  setContextMenu(null);
                }}
                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <FilePlus className="w-3.5 h-3.5 text-slate-500" />
            {t('explorer.new_file', 'New File')}
              </button>
              <button
                onClick={() => {
                  handleNewFolder(contextMenu.node.id);
                  setContextMenu(null);
                }}
                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <FolderPlus className="w-3.5 h-3.5 text-slate-500" />
            {t('explorer.new_folder', 'New Folder')}
              </button>
            </>
          )}

          <div className="my-1 border-t border-slate-100" />

          <button
            onClick={() => handleStartRename(contextMenu.node)}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-500" />
            {t('explorer.rename_f2', 'Rename (F2)')}
          </button>

          <button
            onClick={() => handleDeleteNode(contextMenu.node)}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-50 text-red-600 text-left"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
            {t('action.delete', 'Delete')}
          </button>
        </div>
      )}
    </div>
  );
};