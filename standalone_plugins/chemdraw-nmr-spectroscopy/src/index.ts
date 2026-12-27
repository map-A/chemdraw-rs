import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { NmrSpectroscopyToolbar } from './ui/NmrSpectroscopyToolbar';

export { NmrSpectroscopyToolbar };

export const toolbars = {
  nmr_spectroscopy: NmrSpectroscopyToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('nmr_spectroscopy.open_window', () => {
    toolboxStore.setToolbarVisible('nmr_spectroscopy', true);
  });
}

export default {
  id: 'chemdraw.plugin.nmr_spectroscopy',
  toolbars,
  activate,
};
