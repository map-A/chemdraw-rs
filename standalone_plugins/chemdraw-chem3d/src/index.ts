import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { Chem3DHotLinkWindow } from './ui/Chem3DHotLinkWindow';

export { Chem3DHotLinkWindow };

export const toolbars = {
  chem3d_window: Chem3DHotLinkWindow,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('chem3d.open_window', () => {
    toolboxStore.setToolbarVisible('chem3d_window', true);
  });
}

export default {
  id: 'chemdraw.plugin.chem3d',
  toolbars,
  activate,
};
