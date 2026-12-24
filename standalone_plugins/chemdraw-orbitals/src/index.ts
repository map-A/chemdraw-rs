import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { OrbitalsToolbar } from './ui/OrbitalsToolbar';

export { OrbitalsToolbar };

export const toolbars = {
  orbitals: OrbitalsToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('orbitals.open_palette', () => {
    toolboxStore.setToolbarVisible('orbitals', true);
  });
}

export default {
  id: 'chemdraw.plugin.orbitals',
  toolbars,
  activate,
};
