import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { ChromatographyToolbar } from './ui/ChromatographyToolbar';

export { ChromatographyToolbar };

export const toolbars = {
  chromatography: ChromatographyToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('chromatography.open_tlc', () => {
    toolboxStore.setToolbarVisible('chromatography', true);
  });
}

export default {
  id: 'chemdraw.plugin.chromatography',
  toolbars,
  activate,
};
