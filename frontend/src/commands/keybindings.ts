/**
 * ChemDraw-RS Keybindings & Shortcut Matcher
 * Aligned with GPUI commands architecture (chem-bridge/chemdraw-gpui/src/commands/keybindings.rs).
 */

export interface KeybindingRule {
  key: string;
  metaOrCtrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  commandId: string;
}

export function matchesKeybinding(e: KeyboardEvent, rule: KeybindingRule): boolean {
  const isMetaOrCtrl = e.metaKey || e.ctrlKey;
  if (Boolean(rule.metaOrCtrl) !== isMetaOrCtrl) return false;
  if (Boolean(rule.shift) !== e.shiftKey) return false;
  if (Boolean(rule.alt) !== e.altKey) return false;
  return e.key.toLowerCase() === rule.key.toLowerCase();
}

export const DEFAULT_KEYBINDINGS: KeybindingRule[] = [
  { key: 's', metaOrCtrl: true, commandId: 'file.save' },
  { key: 's', metaOrCtrl: true, shift: true, commandId: 'file.saveAs' },
  { key: 'n', metaOrCtrl: true, commandId: 'file.new' },
  { key: 'o', metaOrCtrl: true, commandId: 'file.open' },
  { key: 'z', metaOrCtrl: true, commandId: 'edit.undo' },
  { key: 'z', metaOrCtrl: true, shift: true, commandId: 'edit.redo' },
  { key: 'b', metaOrCtrl: true, commandId: 'view.toggleSidebar' },
  { key: 'b', metaOrCtrl: true, alt: true, commandId: 'view.toggleSecondarySidebar' },
  { key: 'j', metaOrCtrl: true, commandId: 'view.toggleBottomPanel' },
  { key: '/', metaOrCtrl: true, commandId: 'help.shortcuts' },
];
