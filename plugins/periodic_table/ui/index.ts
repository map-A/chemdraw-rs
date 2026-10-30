import { PeriodicTableModal } from './PeriodicTableModal';
import { PeriodicTableWindow } from './PeriodicTableWindow';

export { PeriodicTableModal, PeriodicTableWindow };

export const toolbars = {
  periodic_table_window: PeriodicTableWindow,
};

export const modals = {
  periodic_table: PeriodicTableModal,
};

export default {
  toolbars,
  modals,
};

export * from './periodicTableData';
export * from './PeriodicTableModal';
export * from './PeriodicTableWindow';
