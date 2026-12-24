import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { MarkushQueryToolbar } from './ui/MarkushQueryToolbar';

export { MarkushQueryToolbar };

export const toolbars = {
  markush_query: MarkushQueryToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('markush.open_toolbar', () => {
    toolboxStore.setToolbarVisible('markush_query', true);
  });
}

export default {
  id: 'chemdraw.plugin.markush_query',
  toolbars,
  activate,
};
