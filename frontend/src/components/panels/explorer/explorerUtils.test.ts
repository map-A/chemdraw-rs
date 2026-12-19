import { describe, expect, it } from 'vitest';
import {
  buildVisibleTreeRows,
  deduplicateTopLevelPaths,
  normalizeNewItemName,
  sortFileNodes,
  type FileNode,
} from './explorerUtils';

describe('explorerUtils', () => {
  it('normalizes VS Code blank file creation input cleanly', () => {
    expect(normalizeNewItemName('aspirin', false)).toBe('aspirin.xcdx');
    expect(normalizeNewItemName('synthesis/step1', false)).toBe('synthesis/step1.xcdx');
    expect(normalizeNewItemName('notes.md', false)).toBe('notes.md');
    expect(normalizeNewItemName('bench.cdxml', false)).toBe('bench.cdxml');
    expect(normalizeNewItemName('.gitignore', false)).toBe('.gitignore');
    expect(normalizeNewItemName('new_folder', true)).toBe('new_folder');
  });

  it('sorts folders first and supports name, size, modified, and type sorting', () => {
    const items: FileNode[] = [
      { id: '1', name: 'zeta.md', type: 'file', parentId: null, path: '/ws/zeta.md', size: 100, modifiedMs: 50, format: 'markdown' },
      { id: '2', name: 'alpha.xcdx', type: 'file', parentId: null, path: '/ws/alpha.xcdx', size: 500, modifiedMs: 10, format: 'xcdx' },
      { id: '3', name: 'docs', type: 'folder', parentId: null, path: '/ws/docs', modifiedMs: 5 },
    ];

    const byName = sortFileNodes(items, 'name', true);
    expect(byName.map((n) => n.name)).toEqual(['docs', 'alpha.xcdx', 'zeta.md']);

    const bySizeDesc = sortFileNodes(items, 'size', false);
    expect(bySizeDesc.map((n) => n.name)).toEqual(['docs', 'alpha.xcdx', 'zeta.md']);

    const byModifiedDesc = sortFileNodes(items, 'modified', false);
    expect(byModifiedDesc.map((n) => n.name)).toEqual(['docs', 'zeta.md', 'alpha.xcdx']);
  });

  it('compacts single-child directory chains a/b/c and unpacks when creating inside an intermediate folder', () => {
    const leafFile: FileNode = {
      id: 'f1',
      name: 'mol.xcdx',
      type: 'file',
      parentId: 'c',
      path: '/ws/a/b/c/mol.xcdx',
    };
    const folderC: FileNode = {
      id: 'c',
      name: 'c',
      type: 'folder',
      parentId: 'b',
      path: '/ws/a/b/c',
      children: [leafFile],
    };
    const folderB: FileNode = {
      id: 'b',
      name: 'b',
      type: 'folder',
      parentId: 'a',
      path: '/ws/a/b',
      children: [folderC],
    };
    const folderA: FileNode = {
      id: 'a',
      name: 'a',
      type: 'folder',
      parentId: null,
      path: '/ws/a',
      children: [folderB],
    };

    const compacted = buildVisibleTreeRows({
      nodes: [folderA],
      rootPath: '/ws',
      expandedPaths: new Set(['/ws/a', '/ws/a/b', '/ws/a/b/c']),
      compactFolders: true,
      creatingParentPath: null,
      renamingPath: null,
    });

    expect(compacted).toHaveLength(2);
    expect(compacted[0]?.segments?.map((s) => s.name)).toEqual(['a', 'b', 'c']);
    expect(compacted[1]?.node?.name).toBe('mol.xcdx');
    expect(compacted[1]?.depth).toBe(1);

    // Unpacks at /ws/a/b when creating a file directly inside /ws/a/b
    const unpackedForCreate = buildVisibleTreeRows({
      nodes: [folderA],
      rootPath: '/ws',
      expandedPaths: new Set(['/ws/a', '/ws/a/b', '/ws/a/b/c']),
      compactFolders: true,
      creatingParentPath: '/ws/a/b',
      renamingPath: null,
    });

    expect(unpackedForCreate[0]?.segments?.map((s) => s.name)).toEqual(['a', 'b']);
    expect(unpackedForCreate[1]?.kind).toBe('create_input');
    expect(unpackedForCreate[1]?.parentPath).toBe('/ws/a/b');
  });

  it('deduplicates nested paths when parent and child are both selected', () => {
    expect(
      deduplicateTopLevelPaths(['/ws/a/b/file.xcdx', '/ws/a', '/ws/other.md'])
    ).toEqual(['/ws/a', '/ws/other.md']);
  });
});
