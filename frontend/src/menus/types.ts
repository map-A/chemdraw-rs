export type RootMenuSlot = 'File' | 'Edit' | 'View' | 'Object' | 'Structure' | 'Analysis' | 'Plugins' | 'Help';

export interface MenuSlotContribution {
  slot: RootMenuSlot;
  path?: string[];
  id: string;
  label: string;
  commandId?: string;
  shortcut?: string;
  order?: number;
  type?: 'normal' | 'checkbox' | 'separator';
  checked?: boolean;
  disabled?: boolean;
  icon?: string;
  action?: () => void | Promise<void>;
}
