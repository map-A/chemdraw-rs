import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { StoichiometryWindow } from './ui/StoichiometryWindow';

export { StoichiometryWindow };
export * from './ui/StoichiometryWindow';

export const toolbars = {
  stoichiometry_window: StoichiometryWindow,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('stoichiometry.open_window', () => {
    toolboxStore.setToolbarVisible('stoichiometry_window', true);
  });
}

export default {
  id: 'chemdraw.plugin.stoichiometry',
  toolbars,
  activate,
};
