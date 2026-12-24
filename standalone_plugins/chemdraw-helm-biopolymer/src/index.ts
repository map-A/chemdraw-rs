import type { PluginContext } from '@/plugin/pluginTypes';
import { HelmToolbar } from './ui/HelmToolbar';
import { HelmSequenceModal } from './ui/HelmSequenceModal';

export { HelmToolbar, HelmSequenceModal };
export * from './ui/monomerLibrary';

export const toolbars = {
  helm: HelmToolbar,
};

export const modals = {
  helm_sequence_builder: HelmSequenceModal,
};

export function activate(ctx: PluginContext) {
  const openBuilder = () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-helm-sequence-builder'));
  };
  ctx.registerCommand('helm.open_sequence_builder', openBuilder);
  ctx.registerCommand('open_helm_sequence_builder', openBuilder);
}

export default {
  id: 'chemdraw.plugin.helm_monomer',
  toolbars,
  modals,
  activate,
};
