import React from 'react';
import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { pluginRegistry, MARKETPLACE_PLUGINS } from './pluginRegistry';
import { menuRegistry, type MenuItemNode } from './menuRegistry';
import { toolboxStore } from '../store/toolboxStore';
import { featureRegistry } from './featureRegistry';
import { ToolbarHost } from '../components/toolbars/ToolbarHost';
import { i18nManager } from '../i18n';

function findMenuBranch(tree: MenuItemNode[], slotId: string, subId?: string): MenuItemNode | undefined {
  const root = tree.find((n) => n.id === slotId);
  if (!root || !subId) return root;
  return root.children?.find((c) => c.id === `${slotId}.${subId}`);
}

describe('Built-in dual-core toolbars & standalone optional toolbar plugins lifecycle', () => {
  beforeEach(() => {
    i18nManager.setLocale('en-US');
    for (const installed of pluginRegistry.getInstalledUserPlugins()) {
      pluginRegistry.uninstallPlugin(installed.id);
    }
  });

  it('keeps View -> Toolbars minimal (only main & quick) when no optional plugins are installed', () => {
    const toolbarKeys = Object.keys(toolboxStore.toolbars).sort();
    expect(toolbarKeys).toEqual(['main', 'quick']);

    const tree = menuRegistry.getMenuTree();
    const viewToolbars = findMenuBranch(tree, 'View', 'Toolbars');
    expect(viewToolbars?.children?.map((c) => c.commandId)).toEqual([
      'toggle_toolbar_main',
      'toggle_toolbar_quick',
    ]);

    // Periodic Table should not appear in View -> Windows until installed
    const viewWindows = findMenuBranch(tree, 'View', 'Windows');
    expect(viewWindows?.children?.some((c) => c.commandId === 'open_periodic_table')).toBe(false);
    expect(viewWindows?.children?.some((c) => c.commandId === 'view.periodic_table')).toBe(false);
  });

  it('discovers all 7 standalone toolbar plugins in MARKETPLACE_PLUGINS and installs/uninstalls cleanly without auto-popup', async () => {
    const expectedIds = [
      'chemdraw.plugin.periodic_table',
      'chemdraw.plugin.helm_monomer',
      'chemdraw.plugin.markush_query',
      'chemdraw.plugin.orbitals',
      'chemdraw.plugin.chromatography',
      'chemdraw.plugin.chem3d',
      'chemdraw.plugin.stoichiometry',
    ];

    for (const pid of expectedIds) {
      expect(MARKETPLACE_PLUGINS.some((m) => m.id === pid)).toBe(true);
    }

    // Install Periodic Table standalone plugin
    const ptableItem = MARKETPLACE_PLUGINS.find((m) => m.id === 'chemdraw.plugin.periodic_table')!;
    await pluginRegistry.installPlugin(ptableItem.manifest);

    // Registered in toolboxStore, default visible === false (no auto-popup)
    expect(toolboxStore.getToolbar('periodic_table_window')).toBeDefined();
    expect(toolboxStore.isToolbarVisible('periodic_table_window')).toBe(false);
    expect(featureRegistry.getModal('periodic_table')).toBeDefined();

    // Dynamically injected into View -> Toolbars AND View -> Windows with shortcuts
    const treeAfterInstall = menuRegistry.getMenuTree();
    const tbItems = findMenuBranch(treeAfterInstall, 'View', 'Toolbars')?.children || [];
    const elemTbNode = tbItems.find((n) => n.commandId === 'toggle_toolbar_periodic_table_window');
    expect(elemTbNode).toBeDefined();
    expect(elemTbNode?.shortcut).toBe('Alt+Shift+E');

    const winItems = findMenuBranch(treeAfterInstall, 'View', 'Windows')?.children || [];
    const ptableWinNode = winItems.find((n) => n.commandId === 'open_periodic_table');
    expect(ptableWinNode).toBeDefined();
    expect(ptableWinNode?.shortcut).toBe('Alt+Shift+P');

    // Focus-guarded shortcut matching
    const synthEvent = new KeyboardEvent('keydown', {
      key: 'e',
      code: 'KeyE',
      altKey: true,
      shiftKey: true,
    });
    expect(pluginRegistry.matchShortcutCommand(synthEvent)).toBe(
      'toggle_toolbar_periodic_table_window'
    );

    const inputEl = document.createElement('input');
    document.body.appendChild(inputEl);
    inputEl.focus();
    expect(pluginRegistry.matchShortcutCommand(synthEvent)).toBeNull();
    inputEl.blur();
    document.body.removeChild(inputEl);

    // Uninstall removes toolbar, modal, menu items, and shortcuts immediately
    pluginRegistry.uninstallPlugin('chemdraw.plugin.periodic_table');
    expect(toolboxStore.getToolbar('periodic_table_window')).toBeUndefined();
    expect(featureRegistry.getModal('periodic_table')).toBeUndefined();
    expect(pluginRegistry.matchShortcutCommand(synthEvent)).toBeNull();
  });

  it('renders Chem3D and Stoichiometry floating windows when toggled visible (no ghost toolbarId mismatch)', async () => {
    const chem3dItem = MARKETPLACE_PLUGINS.find((m) => m.id === 'chemdraw.plugin.chem3d')!;
    const stoichItem = MARKETPLACE_PLUGINS.find((m) => m.id === 'chemdraw.plugin.stoichiometry')!;

    await pluginRegistry.installPlugin(chem3dItem.manifest);
    await pluginRegistry.installPlugin(stoichItem.manifest);

    toolboxStore.setToolbarVisible('chem3d_window', true);
    toolboxStore.setToolbarVisible('stoichiometry_window', true);

    render(<ToolbarHost dock="floating" />);
    expect(screen.getByText('Chem3D HotLink')).toBeDefined();
    expect(screen.getByText('Reaction Molar Stoichiometry')).toBeDefined();
  });
});
