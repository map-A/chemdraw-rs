import type { PluginContext } from '@/plugin/pluginTypes';
import { toolboxStore } from '@/store/toolboxStore';
import { NicknamesDictionaryToolbar } from './ui/NicknamesDictionaryToolbar';

export { NicknamesDictionaryToolbar };

export const toolbars = {
  nicknames_dictionary: NicknamesDictionaryToolbar,
};

export function activate(ctx: PluginContext) {
  ctx.registerCommand('nicknames_dictionary.open_toolbar', () => {
    toolboxStore.setToolbarVisible('nicknames_dictionary', true);
  });
}

export default {
  id: 'chemdraw.plugin.nicknames_dictionary',
  toolbars,
  activate,
};
