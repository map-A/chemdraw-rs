import type { PluginContext } from '@/plugin/pluginTypes';
import { PeriodicTableModal } from './ui/PeriodicTableModal';
import { PeriodicTableWindow } from './ui/PeriodicTableWindow';

export { PeriodicTableModal, PeriodicTableWindow };
export * from './ui/periodicTableData';

export const toolbars = {
  periodic_table_window: PeriodicTableWindow,
};

export const modals = {
  periodic_table: PeriodicTableModal,
};

export function activate(ctx: PluginContext) {
  const openModal = () => {
    window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
  };
  ctx.registerCommand('open_periodic_table', openModal);
  ctx.registerCommand('view.periodic_table', openModal);
  ctx.registerCommand('view.window_periodic_table', openModal);
}

export default {
  id: 'chemdraw.plugin.periodic_table',
  toolbars,
  modals,
  activate,
};
