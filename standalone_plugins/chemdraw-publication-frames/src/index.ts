import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { PublicationFramesToolbar } from './ui/PublicationFramesToolbar';

export { PublicationFramesToolbar };

export const toolbars = {
  publication_frames: PublicationFramesToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('publication_frames.open_toolbar', () => {
    toolboxStore.setToolbarVisible('publication_frames', true);
  });
}

export default {
  id: 'chemdraw.plugin.publication_frames',
  toolbars,
  activate,
};
