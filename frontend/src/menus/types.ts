export type RootMenuSlot = 'File' | 'Edit' | 'View' | 'Help';

export interface MenuSlotItemDef {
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
}

export interface MenuSlotContribution extends MenuSlotItemDef {
  action?: () => void | Promise<void>;
}
