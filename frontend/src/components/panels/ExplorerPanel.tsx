import React, { useState, useRef, useEffect } from 'react';
import { useMoleculeStore } from '../../store/moleculeStore';
import { useToolboxStore } from '../../store/toolboxStore';
import {
  FileCode,
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronRight,
  FolderPlus,
  FilePlus,
  Layers,
  CircleDot,
  Minus,
  MoveRight,
  Brackets,
  Sparkles,
  Check,
  ChevronsDownUp,
  Trash2,
  Edit3,
  X,
  RotateCcw,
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

function convertWorkspaceNodeToFileNode(node: any): FileNode {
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
  const store = useMoleculeStore();
  const toolbox = useToolboxStore();
  const sections = toolbox.explorerSections;
  const mol = store.getMolecule();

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
    primitivesTree: false,
    overview: false,
  });

  // Primitive sub-accordions
  const [expandAtoms, setExpandAtoms] = useState(false);
  const [expandBonds, setExpandBonds] = useState(false);

  // Folder expanded states
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});

  const [activeFileId, setActiveFileId] = useState<string | null>(null);

  // Inline rename & creation state
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const renameInputRef = useRef<HTMLInputElement>(null);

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
        primitivesTree: false,
        overview: false,
      });
      setExpandAtoms(true);
      setExpandBonds(true);
    };

    const handleCollapseAll = () => {
      setCollapsed({
        openEditors: true,
        projectFiles: true,
        primitivesTree: true,
        overview: true,
      });
      setExpandAtoms(false);
      setExpandBonds(false);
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
    const handleWorkspaceLoaded = (e: any) => {
      const root = e.detail;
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

  // Backend Chemical Stats (Computed purely in Rust)
  const stats = store.chemStats;
  const elementCounts = stats.element_counts;
  const bondCounts = stats.bond_type_counts;

  const atomCount = stats.atom_count || mol.atoms.length;
  const bondCount = stats.bond_count || mol.bonds.length;
  const arrowCount = mol.arrows?.length || 0;
  const bracketCount = mol.brackets?.length || 0;
  const heteroatoms = mol.atoms.filter(a => a.element !== 'C' && a.element !== 'H');
  const chargedAtoms = mol.atoms.filter(a => a.charge !== 0);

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

  // 2. New File
  const handleNewFile = (parentFolderId?: string) => {
    const targetFolder = parentFolderId || 'folder_workspace';
    const fileName = window.prompt('新建化学文件名称 (.cdxml / .mol):', 'new_molecule.cdxml');
    if (!fileName || !fileName.trim()) return;

    const trimmed = fileName.trim();
    const newId = `file_${Date.now()}`;
    const newNode: FileNode = {
      id: newId,
      name: trimmed,
      type: 'file',
      parentId: targetFolder,
      format: trimmed.endsWith('.mol') ? 'mol' : 'cdxml',
    };

    const updated = insertNodeIntoFolder(fileTree, targetFolder, newNode);
    saveTree(updated);
    setExpandedFolders(prev => ({ ...prev, [targetFolder]: true }));
    setActiveFileId(newId);
  };

  // 3. New Folder
  const handleNewFolder = (parentFolderId?: string) => {
    const targetFolder = parentFolderId || null;
    const folderName = window.prompt('新建文件夹名称:', 'new_folder');
    if (!folderName || !folderName.trim()) return;

    const newId = `folder_${Date.now()}`;
    const newNode: FileNode = {
      id: newId,
      name: folderName.trim(),
      type: 'folder',
      parentId: targetFolder,
      children: [],
    };

    const updated = insertNodeIntoFolder(fileTree, targetFolder, newNode);
    saveTree(updated);
    if (targetFolder) {
      setExpandedFolders(prev => ({ ...prev, [targetFolder]: true }));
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
    const confirmed = window.confirm(`确定要永久删除 "${node.name}" 吗？此操作无法撤销。`);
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
        await store.loadBenchmark(item.presetKey);
      } else {
        await store.loadPreset(item.presetKey);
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
                  title="在此新建文件"
                >
                  <FilePlus className="w-3 h-3" />
                </button>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleNewFolder(item.id);
                  }}
                  className="p-0.5 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-800"
                  title="在此新建文件夹"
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
          title={`${item.name} (单击载入 / 右键菜单管理)`}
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
              title="重命名 (F2)"
            >
              <Edit3 className="w-3 h-3" />
            </button>
            <button
              onClick={e => {
                e.stopPropagation();
                handleDeleteNode(item);
              }}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-red-100 rounded text-slate-400 hover:text-red-600"
              title="删除文件"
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
      {/* 1. Global Explorer Header */}
      <div className="p-2 border-b border-slate-200/80 bg-slate-50/70 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <FolderOpen className="w-4 h-4 text-sky-600 shrink-0" />
            <span
              onClick={handleOpenFolder}
              className="text-[11px] font-bold text-slate-800 tracking-wider truncate cursor-pointer hover:text-sky-600"
              title={workspaceName ? `工作区: ${workspaceName}` : '点击打开本地文件夹 (Open Folder)'}
            >
              {workspaceName || '资源管理器 (EXPLORER)'}
            </span>
          </div>

          {/* Action icons bar */}
          <div className="flex items-center gap-0.5 shrink-0">
            {workspaceName ? (
              <>
                <button
                  onClick={() => handleNewFile()}
                  className="p-1 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
                  title="新建文件 (New File)"
                >
                  <FilePlus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleNewFolder()}
                  className="p-1 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
                  title="新建文件夹 (New Folder)"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                </button>
              </>
            ) : null}
            <button
              onClick={handleOpenFolder}
              className="p-1 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
              title="打开本地文件夹 (Open Folder...)"
            >
              <Folder className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setCollapsed({
                  openEditors: true,
                  projectFiles: true,
                  primitivesTree: true,
                  overview: true,
                });
                setExpandedFolders({});
              }}
              className="p-1 rounded hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
              title="折叠所有板块 (Collapse All)"
            >
              <ChevronsDownUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Scrollable Sections */}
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
              已打开文档 (Open Editors)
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
                        {doc.filePath || '未保存画稿 (Unsaved)'}
                      </div>
                    </div>
                    {/* Close document button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.dispatchEvent(new CustomEvent('chemdraw-close-tab', { detail: doc.id }));
                      }}
                      className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-opacity"
                      title="关闭文档 (Close)"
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
              {workspaceName ? workspaceName : '未打开文件夹 (NO FOLDER OPENED)'}
            </span>
            {workspaceName ? (
              <span className="text-[10px] text-slate-400 font-normal">工作区</span>
            ) : (
              <span className="text-[10px] text-amber-600 bg-amber-50 px-1 rounded font-normal">未选择</span>
            )}
          </button>

          {!collapsed.projectFiles && (
            <div>
              {workspaceName && fileTree.length > 0 ? (
                <div className="px-1 py-1 space-y-0.5">
                  {renderTreeNodes(fileTree)}
                </div>
              ) : (
                <div className="p-3 mx-2 my-1.5 flex flex-col items-start gap-2 bg-slate-50 rounded border border-dashed border-slate-200">
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    尚未打开任何工作区文件夹。打开本地文件夹后即可在此浏览与管理化学图纸、反应机理及分子库。
                  </p>
                  <button
                    onClick={handleOpenFolder}
                    className="w-full py-1.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded shadow-xs text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>打开文件夹 (Open Folder)</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        )}

        {/* Section 3: STRUCTURE PRIMITIVES TREE (结构图元树 - 保留并支持折叠) */}
        {sections.primitivesTree && (
        <div className="py-1">
          <button
            onClick={() => toggleSection('primitivesTree')}
            className="w-full flex items-center justify-between px-2.5 py-1 text-[11px] font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors text-left"
          >
            <span className="flex items-center gap-1 font-bold">
              {collapsed.primitivesTree ? (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              )}
              <Layers className="w-3.5 h-3.5 text-sky-600" />
              结构图元树 (Primitive Entities)
            </span>
            <span className="font-mono text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-semibold">
              {atomCount + bondCount + arrowCount + bracketCount}
            </span>
          </button>

          {!collapsed.primitivesTree && (
            <div className="px-2 py-1 space-y-1">
              {/* Atoms Node */}
              <div className="rounded border border-slate-100 overflow-hidden">
                <button
                  onClick={() => setExpandAtoms(!expandAtoms)}
                  className="w-full flex items-center justify-between px-2 py-1.5 bg-slate-50/70 hover:bg-slate-100 text-slate-700 transition-colors text-left font-medium"
                >
                  <div className="flex items-center gap-1.5">
                    {expandAtoms ? (
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-3 h-3 text-slate-400" />
                    )}
                    <CircleDot className="w-3.5 h-3.5 text-sky-600" />
                    <span>Atoms (原子节点)</span>
                  </div>
                  <span className="font-mono text-[11px] bg-white border border-slate-200 px-1.5 py-0.2 rounded text-slate-700 font-semibold">
                    {atomCount}
                  </span>
                </button>

                {expandAtoms && (
                  <div className="px-3 py-1 bg-white divide-y divide-slate-50 text-[11px]">
                    {elementCounts.length > 0 ? (
                      elementCounts.map(([elem, count]) => (
                        <div key={elem} className="flex justify-between items-center py-1 text-slate-600">
                          <span className="font-mono font-bold text-slate-800">{elem} 元素</span>
                          <span className="font-mono text-slate-500">× {count}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-slate-400 py-1 text-center">暂无原子</div>
                    )}
                  </div>
                )}
              </div>

              {/* Bonds Node */}
              <div className="rounded border border-slate-100 overflow-hidden">
                <button
                  onClick={() => setExpandBonds(!expandBonds)}
                  className="w-full flex items-center justify-between px-2 py-1.5 bg-slate-50/70 hover:bg-slate-100 text-slate-700 transition-colors text-left font-medium"
                >
                  <div className="flex items-center gap-1.5">
                    {expandBonds ? (
                      <ChevronDown className="w-3 h-3 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-3 h-3 text-slate-400" />
                    )}
                    <Minus className="w-3.5 h-3.5 text-amber-600" />
                    <span>Bonds (化学键)</span>
                  </div>
                  <span className="font-mono text-[11px] bg-white border border-slate-200 px-1.5 py-0.2 rounded text-slate-700 font-semibold">
                    {bondCount}
                  </span>
                </button>

                {expandBonds && (
                  <div className="px-3 py-1 bg-white divide-y divide-slate-50 text-[11px]">
                    {bondCounts.length > 0 ? (
                      bondCounts.map(([type, count]) => (
                        <div key={type} className="flex justify-between items-center py-1 text-slate-600">
                          <span className="text-slate-700">{type} 键</span>
                          <span className="font-mono text-slate-500">× {count}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-slate-400 py-1 text-center">暂无化学键</div>
                    )}
                  </div>
                )}
              </div>

              {/* Reaction Arrows */}
              <div className="flex items-center justify-between px-2 py-1.5 bg-slate-50/70 rounded border border-slate-100">
                <div className="flex items-center gap-1.5 font-medium">
                  <MoveRight className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Reaction Arrows (反应箭头)</span>
                </div>
                <span className="font-mono text-[11px] bg-white border border-slate-200 px-1.5 py-0.2 rounded text-slate-700 font-semibold">
                  {arrowCount}
                </span>
              </div>

              {/* Brackets */}
              <div className="flex items-center justify-between px-2 py-1.5 bg-slate-50/70 rounded border border-slate-100">
                <div className="flex items-center gap-1.5 font-medium">
                  <Brackets className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Brackets (聚合物括弧)</span>
                </div>
                <span className="font-mono text-[11px] bg-white border border-slate-200 px-1.5 py-0.2 rounded text-slate-700 font-semibold">
                  {bracketCount}
                </span>
              </div>
            </div>
          )}
        </div>
        )}

        {/* Section 4: STRUCTURE OVERVIEW (结构概述 - 保留并支持折叠) */}
        {sections.overview && (
        <div className="py-1">
          <button
            onClick={() => toggleSection('overview')}
            className="w-full flex items-center justify-between px-2.5 py-1 text-[11px] font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50 transition-colors text-left"
          >
            <span className="flex items-center gap-1 font-bold">
              {collapsed.overview ? (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              )}
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              结构概述 (Structure Overview)
            </span>
          </button>

          {!collapsed.overview && (
            <div className="px-2 py-1">
              <div className="bg-slate-50 border border-slate-200 rounded-md p-2 space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between items-center text-slate-600">
                  <span className="font-sans text-slate-500">化学式:</span>
                  <strong className="text-slate-900 font-mono">{stats.subscript_formula}</strong>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="font-sans text-slate-500">相对分子量:</span>
                  <span className="font-semibold text-slate-800">{stats.formatted_mw}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="font-sans text-slate-500">杂原子总数:</span>
                  <span className="text-slate-700 font-semibold">{heteroatoms.length}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600">
                  <span className="font-sans text-slate-500">形式净电荷:</span>
                  <span className="text-slate-700 font-semibold">
                    {chargedAtoms.reduce((acc, a) => acc + a.charge, 0)}
                  </span>
                </div>
              </div>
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
            资源管理面板板块
          </div>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('openEditors');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>已打开文档 (Open Editors)</span>
            {sections.openEditors && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('projectFiles');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>工程文件与工作区 (Project Files)</span>
            {sections.projectFiles && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('primitivesTree');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>结构图元树 (Primitives Tree)</span>
            {sections.primitivesTree && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
          </button>
          <button
            onClick={() => {
              toolbox.toggleExplorerSection('overview');
              setSidebarContextMenu(null);
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <span>结构概述 (Overview)</span>
            {sections.overview && <Check className="w-3.5 h-3.5 text-sky-600 font-bold" />}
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
            重置所有板块 (Reset Sections)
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
              打开文件 (Open)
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
                新建文件 (New File)
              </button>
              <button
                onClick={() => {
                  handleNewFolder(contextMenu.node.id);
                  setContextMenu(null);
                }}
                className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
              >
                <FolderPlus className="w-3.5 h-3.5 text-slate-500" />
                新建文件夹 (New Folder)
              </button>
            </>
          )}

          <div className="my-1 border-t border-slate-100" />

          <button
            onClick={() => handleStartRename(contextMenu.node)}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 text-left"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-500" />
            重命名 (Rename, F2)
          </button>

          <button
            onClick={() => handleDeleteNode(contextMenu.node)}
            className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-50 text-red-600 text-left"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-500" />
            删除 (Delete)
          </button>
        </div>
      )}
    </div>
  );
};
