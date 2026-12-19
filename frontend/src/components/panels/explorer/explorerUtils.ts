import type { WorkspaceNode } from '../../../api';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId: string | null;
  path: string;
  format?: string;
  size?: number;
  modifiedMs?: number;
  isHidden?: boolean;
  hasChildren?: boolean;
  /** undefined = lazy directory not yet loaded; FileNode[] = loaded children */
  children?: FileNode[];
}

export type ExplorerSortMode = 'name' | 'modified' | 'type' | 'size';

export interface CompactSegment {
  name: string;
  path: string;
  node: FileNode;
}

export interface VisibleTreeRow {
  kind: 'node' | 'create_input';
  key: string;
  depth: number;
  node?: FileNode;
  segments?: CompactSegment[];
  isExpanded?: boolean;
  parentPath: string;
}

export type FileIconKind =
  | 'xcdx'
  | 'chem'
  | 'mol'
  | 'stationery'
  | 'markdown'
  | 'python'
  | 'json'
  | 'table'
  | 'image'
  | 'pdf'
  | 'archive'
  | 'code'
  | 'generic';

export function convertWorkspaceNodeToFileNode(node: WorkspaceNode): FileNode {
  return {
    id: node.id,
    name: node.name,
    type: node.type,
    parentId: node.parent_id ?? null,
    path: node.path,
    format: node.format,
    size: node.size,
    modifiedMs: node.modified_ms,
    isHidden: Boolean(node.is_hidden || node.name.startsWith('.')),
    hasChildren: node.has_children,
    children: node.children ? node.children.map(convertWorkspaceNodeToFileNode) : undefined,
  };
}

export function detectPathSeparator(samplePath: string): '/' | '\\' {
  return samplePath.includes('\\') && !samplePath.includes('/') ? '\\' : '/';
}

export function joinFsPath(dirPath: string, childName: string): string {
  const sep = detectPathSeparator(dirPath);
  const cleanDir = dirPath.replace(/[\\/]+$/, '');
  const cleanChild = childName.replace(/^[\\/]+/, '');
  return `${cleanDir}${sep}${cleanChild}`;
}

export function getParentDirPath(targetPath: string): string {
  const clean = targetPath.replace(/[\\/]+$/, '');
  const lastSlash = Math.max(clean.lastIndexOf('/'), clean.lastIndexOf('\\'));
  if (lastSlash <= 0) {
    return clean.startsWith('/') ? '/' : clean;
  }
  return clean.slice(0, lastSlash);
}

export function getRelativePath(rootPath: string, targetPath: string): string {
  const cleanRoot = rootPath.replace(/[\\/]+$/, '');
  if (targetPath === cleanRoot) return '.';
  if (targetPath.startsWith(`${cleanRoot}/`) || targetPath.startsWith(`${cleanRoot}\\`)) {
    return targetPath.slice(cleanRoot.length + 1).replace(/\\/g, '/');
  }
  return targetPath;
}

/**
 * Pure VS Code blank input normalizer:
 * - Folders keep trimmed name as-is.
 * - Files without an extension in their final path segment (excluding dotfiles like `.gitignore`)
 *   automatically receive `.xcdx`.
 */
export function normalizeNewItemName(rawInput: string, isFolder: boolean): string {
  const trimmed = rawInput.trim().replace(/^[\\/]+|[\\/]+$/g, '');
  if (!trimmed || isFolder) return trimmed;

  const parts = trimmed.split(/[/\\]/);
  const last = parts[parts.length - 1] ?? '';
  if (!last) return trimmed;

  // Dotfile (e.g. ".gitignore", ".env") or already has extension (e.g. "notes.md", "mol.cdxml")
  if (last.startsWith('.') || last.includes('.')) {
    return trimmed;
  }
  parts[parts.length - 1] = `${last}.xcdx`;
  return parts.join('/');
}

export function getExtensionKey(node: FileNode): string {
  if (node.type === 'folder') return '';
  if (node.format) return node.format.toLowerCase();
  const idx = node.name.lastIndexOf('.');
  return idx > 0 ? node.name.slice(idx + 1).toLowerCase() : '';
}

export function getFileIconDescriptor(
  name: string,
  format?: string
): { kind: FileIconKind; colorClass: string } {
  const lower = name.toLowerCase();
  const ext = (format || (lower.includes('.') && !lower.startsWith('.') ? lower.split('.').pop() : '') || '').toLowerCase();

  switch (ext) {
    case 'xcdx':
      return { kind: 'xcdx', colorClass: 'text-sky-600' };
    case 'cdxml':
    case 'cdx':
      return { kind: 'chem', colorClass: 'text-indigo-600' };
    case 'mol':
    case 'sdf':
    case 'smi':
    case 'smiles':
      return { kind: 'mol', colorClass: 'text-emerald-600' };
    case 'cds':
      return { kind: 'stationery', colorClass: 'text-purple-600' };
    case 'md':
    case 'markdown':
      return { kind: 'markdown', colorClass: 'text-teal-600' };
    case 'py':
    case 'ipynb':
      return { kind: 'python', colorClass: 'text-amber-600' };
    case 'json':
    case 'toml':
    case 'yaml':
    case 'yml':
      return { kind: 'json', colorClass: 'text-orange-500' };
    case 'csv':
    case 'tsv':
      return { kind: 'table', colorClass: 'text-green-600' };
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
    case 'webp':
    case 'svg':
    case 'bmp':
    case 'ico':
      return { kind: 'image', colorClass: 'text-rose-500' };
    case 'pdf':
      return { kind: 'pdf', colorClass: 'text-red-500' };
    case 'zip':
    case 'gz':
    case 'tar':
    case '7z':
      return { kind: 'archive', colorClass: 'text-slate-500' };
    case 'rs':
    case 'ts':
    case 'tsx':
    case 'js':
    case 'jsx':
    case 'css':
    case 'html':
    case 'xml':
    case 'sh':
      return { kind: 'code', colorClass: 'text-blue-500' };
    default:
      return { kind: 'generic', colorClass: 'text-slate-400' };
  }
}

export function sortFileNodes(
  nodes: FileNode[],
  mode: ExplorerSortMode,
  ascending = true
): FileNode[] {
  const dirFactor = ascending ? 1 : -1;
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  const sorted = [...nodes].sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === 'folder' ? -1 : 1;
    }

    let cmp = 0;
    switch (mode) {
      case 'modified': {
        const am = a.modifiedMs ?? 0;
        const bm = b.modifiedMs ?? 0;
        cmp = am === bm ? 0 : am < bm ? -1 : 1;
        break;
      }
      case 'size': {
        const asz = a.size ?? 0;
        const bsz = b.size ?? 0;
        cmp = asz === bsz ? 0 : asz < bsz ? -1 : 1;
        break;
      }
      case 'type': {
        const ae = getExtensionKey(a);
        const be = getExtensionKey(b);
        cmp = collator.compare(ae, be);
        break;
      }
      case 'name':
      default:
        cmp = collator.compare(a.name, b.name);
        break;
    }

    if (cmp === 0) {
      cmp = collator.compare(a.name, b.name);
    }
    return cmp * dirFactor;
  });

  return sorted.map((n) =>
    n.children ? { ...n, children: sortFileNodes(n.children, mode, ascending) } : n
  );
}

export function findNodeByPath(nodes: FileNode[], targetPath: string): FileNode | null {
  for (const n of nodes) {
    if (n.path === targetPath) return n;
    if (n.children) {
      const found = findNodeByPath(n.children, targetPath);
      if (found) return found;
    }
  }
  return null;
}

export function replaceFolderChildrenInTree(
  nodes: FileNode[],
  folderPath: string,
  newChildren: FileNode[]
): FileNode[] {
  return nodes.map((n) => {
    if (n.path === folderPath && n.type === 'folder') {
      return {
        ...n,
        hasChildren: newChildren.length > 0,
        children: newChildren,
      };
    }
    if (n.children) {
      return {
        ...n,
        children: replaceFolderChildrenInTree(n.children, folderPath, newChildren),
      };
    }
    return n;
  });
}

export function buildVisibleTreeRows(params: {
  nodes: FileNode[];
  rootPath: string;
  expandedPaths: ReadonlySet<string>;
  compactFolders: boolean;
  creatingParentPath: string | null;
  renamingPath: string | null;
}): VisibleTreeRow[] {
  const {
    nodes,
    rootPath,
    expandedPaths,
    compactFolders,
    creatingParentPath,
    renamingPath,
  } = params;

  const rows: VisibleTreeRow[] = [];

  if (creatingParentPath === rootPath) {
    rows.push({
      kind: 'create_input',
      key: '__create_root__',
      depth: 0,
      parentPath: rootPath,
    });
  }

  const walk = (items: FileNode[], depth: number, parentPath: string) => {
    for (const item of items) {
      if (item.type === 'folder') {
        const segments: CompactSegment[] = [{ name: item.name, path: item.path, node: item }];
        let tail = item;

        if (compactFolders) {
          while (
            creatingParentPath !== tail.path &&
            renamingPath !== tail.path &&
            tail.children &&
            tail.children.length === 1 &&
            tail.children[0]?.type === 'folder' &&
            renamingPath !== tail.children[0].path
          ) {
            const nextFolder = tail.children[0];
            segments.push({
              name: nextFolder.name,
              path: nextFolder.path,
              node: nextFolder,
            });
            tail = nextFolder;
          }
        }

        const isExpanded = expandedPaths.has(tail.path);
        rows.push({
          kind: 'node',
          key: tail.path,
          depth,
          node: tail,
          segments,
          isExpanded,
          parentPath,
        });

        if (isExpanded) {
          if (creatingParentPath === tail.path) {
            rows.push({
              kind: 'create_input',
              key: `__create_${tail.path}__`,
              depth: depth + 1,
              parentPath: tail.path,
            });
          }
          if (tail.children && tail.children.length > 0) {
            walk(tail.children, depth + 1, tail.path);
          }
        } else if (creatingParentPath === tail.path) {
          rows.push({
            kind: 'create_input',
            key: `__create_${tail.path}__`,
            depth: depth + 1,
            parentPath: tail.path,
          });
        }
      } else {
        rows.push({
          kind: 'node',
          key: item.path,
          depth,
          node: item,
          parentPath,
        });
      }
    }
  };

  walk(nodes, 0, rootPath);
  return rows;
}

/**
 * Filter out redundant descendant paths when moving/copying/deleting a parent folder and its child simultaneously.
 */
export function deduplicateTopLevelPaths(paths: string[]): string[] {
  const sorted = [...paths].sort((a, b) => a.length - b.length);
  const kept: string[] = [];
  for (const p of sorted) {
    const clean = p.replace(/[\\/]+$/, '');
    const isUnderExisting = kept.some(
      (k) => clean === k || clean.startsWith(`${k}/`) || clean.startsWith(`${k}\\`)
    );
    if (!isUnderExisting) {
      kept.push(clean);
    }
  }
  return kept;
}
