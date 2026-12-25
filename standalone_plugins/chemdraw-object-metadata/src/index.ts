import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { ObjectMetadataToolbar } from './ui/ObjectMetadataToolbar';

export { ObjectMetadataToolbar };

export const toolbars = {
  object_metadata: ObjectMetadataToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('object_metadata.open_toolbar', () => {
    toolboxStore.setToolbarVisible('object_metadata', true);
  });
}

export default {
  id: 'chemdraw.plugin.object_metadata',
  toolbars,
  activate,
};
