import {
  inspectSystemClipboard,
  isTauri,
  writeSystemClipboardText,
} from '../api';
import { t } from '../i18n';

export type EditFocusScope = 'text_input' | 'explorer_tree' | 'canvas';

export type ExplorerEditAction = 'copy' | 'cut' | 'paste' | 'duplicate' | 'select_all' | 'delete';

const NON_TEXT_INPUT_TYPES = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

let lastHandledTimestamp = 0;
let lastHandledAction = '';

export function markEditActionHandled(actionId: string) {
  lastHandledAction = actionId;
  lastHandledTimestamp = Date.now();
}

export function wasEditActionRecentlyHandled(actionId?: string, windowMs = 130): boolean {
  if (Date.now() - lastHandledTimestamp > windowMs) return false;
  if (!actionId) return true;
  return lastHandledAction === actionId;
}

export function getEditableTextElement(
  target?: EventTarget | Element | null
): HTMLInputElement | HTMLTextAreaElement | HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const el = (target instanceof Element ? target : document.activeElement) as HTMLElement | null;
  if (!el) return null;
  if (el instanceof HTMLTextAreaElement) {
    return el.readOnly || el.disabled ? null : el;
  }
  if (el instanceof HTMLInputElement) {
    if (el.readOnly || el.disabled) return null;
    if (NON_TEXT_INPUT_TYPES.has((el.type || 'text').toLowerCase())) return null;
    return el;
  }
  if (el.isContentEditable) {
    return el;
  }
  const editableAncestor = el.closest('[contenteditable="true"]') as HTMLElement | null;
  return editableAncestor ?? null;
}

export function isExplorerTreeFocused(target?: EventTarget | Element | null): boolean {
  if (typeof document === 'undefined') return false;
  const el = (target instanceof Element ? target : document.activeElement) as HTMLElement | null;
  if (!el) return false;
  if (getEditableTextElement(el)) return false;
  return Boolean(el.closest('[data-explorer-tree-area="true"]'));
}

export function getCurrentEditFocusScope(): EditFocusScope {
  if (getEditableTextElement()) return 'text_input';
  if (isExplorerTreeFocused()) return 'explorer_tree';
  return 'canvas';
}

function setNativeInputValue(
  el: HTMLInputElement | HTMLTextAreaElement,
  nextValue: string,
  selectionStart: number,
  selectionEnd: number
) {
  const proto =
    el instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (setter) {
    setter.call(el, nextValue);
  } else {
    el.value = nextValue;
  }
  el.setSelectionRange(selectionStart, selectionEnd);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

async function readPlainClipboardText(): Promise<string> {
  if (isTauri) {
    const snap = await inspectSystemClipboard().catch(() => null);
    if (snap?.raw_text) return snap.raw_text;
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard?.readText) {
    return await navigator.clipboard.readText().catch(() => '');
  }
  return '';
}

async function writePlainClipboardText(text: string): Promise<void> {
  if (isTauri) {
    await writeSystemClipboardText(text);
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
  }
}

export function dispatchExplorerEditAction(action: ExplorerEditAction) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<ExplorerEditAction>('chemdraw-explorer-edit-command', { detail: action })
  );
}

/**
 * Attempts to route standard Edit commands (`undo`, `redo`, `cut`, `copy`, `paste`, `clear`, `select_all`)
 * to a focused text control (`<input>`, `<textarea>`, `[contenteditable]`), readonly text selection,
 * or the Explorer file tree when focus is outside the chemical canvas.
 * Returns `true` if handled outside the chemical canvas.
 */
export async function tryHandleFocusedNonCanvasEdit(commandId: string): Promise<boolean> {
  const editable = getEditableTextElement();
  if (editable) {
    if (editable instanceof HTMLInputElement || editable instanceof HTMLTextAreaElement) {
      const start = editable.selectionStart ?? editable.value.length;
      const end = editable.selectionEnd ?? editable.value.length;
      const selected = editable.value.slice(start, end);

      switch (commandId) {
        case 'edit.undo':
          document.execCommand('undo');
          return true;
        case 'edit.redo':
        case 'edit.repeat':
          document.execCommand('redo');
          return true;
        case 'edit.select_all':
          editable.select();
          return true;
        case 'edit.copy':
          if (selected) {
            await writePlainClipboardText(selected);
          }
          return true;
        case 'edit.cut':
          if (selected) {
            await writePlainClipboardText(selected);
            const nextVal = editable.value.slice(0, start) + editable.value.slice(end);
            setNativeInputValue(editable, nextVal, start, start);
          }
          return true;
        case 'edit.paste': {
          const clipText = await readPlainClipboardText();
          if (clipText) {
            const nextVal =
              editable.value.slice(0, start) + clipText + editable.value.slice(end);
            const cursor = start + clipText.length;
            setNativeInputValue(editable, nextVal, cursor, cursor);
          }
          return true;
        }
        case 'edit.clear': {
          if (start !== end) {
            const nextVal = editable.value.slice(0, start) + editable.value.slice(end);
            setNativeInputValue(editable, nextVal, start, start);
          } else if (start < editable.value.length) {
            // Forward delete semantics (`Delete` accelerator)
            const nextVal = editable.value.slice(0, start) + editable.value.slice(start + 1);
            setNativeInputValue(editable, nextVal, start, start);
          } else if (start > 0) {
            const nextVal = editable.value.slice(0, start - 1) + editable.value.slice(start);
            setNativeInputValue(editable, nextVal, start - 1, start - 1);
          }
          return true;
        }
        default:
          return false;
      }
    }

    // ContentEditable element
    switch (commandId) {
      case 'edit.undo':
        document.execCommand('undo');
        return true;
      case 'edit.redo':
      case 'edit.repeat':
        document.execCommand('redo');
        return true;
      case 'edit.select_all':
        document.execCommand('selectAll');
        return true;
      case 'edit.copy': {
        const selText = window.getSelection()?.toString() ?? '';
        if (selText) await writePlainClipboardText(selText);
        return true;
      }
      case 'edit.cut': {
        const selText = window.getSelection()?.toString() ?? '';
        if (selText) await writePlainClipboardText(selText);
        document.execCommand('delete');
        return true;
      }
      case 'edit.paste': {
        const clipText = await readPlainClipboardText();
        if (clipText) document.execCommand('insertText', false, clipText);
        return true;
      }
      case 'edit.clear':
        document.execCommand('delete');
        return true;
      default:
        return false;
    }
  }

  // Explorer sidebar tree focus routing
  if (isExplorerTreeFocused()) {
    switch (commandId) {
      case 'edit.copy':
        dispatchExplorerEditAction('copy');
        return true;
      case 'edit.cut':
        dispatchExplorerEditAction('cut');
        return true;
      case 'edit.paste':
        dispatchExplorerEditAction('paste');
        return true;
      case 'edit.copy_cdxml':
        // ⌘D inside Explorer tree triggers Duplicate (matching Explorer shortcut)
        dispatchExplorerEditAction('duplicate');
        return true;
      case 'edit.select_all':
        dispatchExplorerEditAction('select_all');
        return true;
      case 'edit.clear':
        dispatchExplorerEditAction('delete');
        return true;
      default:
        return false;
    }
  }

  // Readonly text selection copy (e.g., ReadonlyFileViewport or Markdown preview pane)
  if (commandId === 'edit.copy') {
    const domSelection = typeof window !== 'undefined' ? window.getSelection()?.toString() ?? '' : '';
    if (domSelection.trim().length > 0) {
      await writePlainClipboardText(domSelection);
      return true;
    }
  }

  return false;
}

const ACTION_LABEL_KEY_MAP: Record<string, [string, string]> = {
  AddAtom: ['edit.action.add_atom', 'Add Atom'],
  SetAtomProps: ['edit.action.set_atom', 'Modify Atom'],
  SetAtom: ['edit.action.set_atom', 'Modify Atom'],
  ApplyAtomSymbol: ['edit.action.atom_symbol', 'Atom Symbol'],
  AddOrCycleBond: ['edit.action.draw_bond', 'Draw Bond'],
  ModifyBond: ['edit.action.modify_bond', 'Modify Bond'],
  SproutBond: ['edit.action.sprout_bond', 'Sprout Bond'],
  PlaceStructure: ['edit.action.place_structure', 'Place Structure'],
  GrowChain: ['edit.action.grow_chain', 'Draw Chain'],
  ApplyChemTool: ['edit.action.chem_tool', 'Chemical Tool'],
  StampCdxmlTemplate: ['edit.action.stamp_template', 'Stamp Template'],
  StampTemplate: ['edit.action.stamp_template', 'Stamp Template'],
  PasteContent: ['edit.action.paste', 'Paste'],
  JoinAtoms: ['edit.action.join_atoms', 'Join Atoms'],
  RemoveEntities: ['edit.action.delete', 'Delete'],
  AddGraphic: ['edit.action.add_graphic', 'Insert Graphic'],
  UpdateGraphic: ['edit.action.edit_graphic', 'Edit Graphic'],
  UpsertTextBox: ['edit.action.edit_text', 'Edit Text'],
  GroupEntities: ['edit.action.group', 'Group'],
  UngroupEntities: ['edit.action.ungroup', 'Ungroup'],
  ReorderZ: ['edit.action.reorder', 'Arrange Layer'],
  TranslateEntities: ['edit.action.move', 'Move'],
  Move: ['edit.action.move', 'Move'],
  TransformEntities: ['edit.action.transform', 'Transform'],
  Transform: ['edit.action.transform', 'Transform'],
  Rotate: ['edit.action.rotate', 'Rotate'],
  Scale: ['edit.action.scale', 'Scale'],
  Flip: ['edit.action.flip', 'Flip'],
  RotateAtoms3D: ['edit.action.rotate_3d', '3D Rotate'],
  Rotate3D: ['edit.action.rotate_3d', '3D Rotate'],
  AlignEntities: ['edit.action.align', 'Align'],
  Align: ['edit.action.align', 'Align'],
  DistributeEntities: ['edit.action.distribute', 'Distribute'],
  Distribute: ['edit.action.distribute', 'Distribute'],
  CenterOnPage: ['edit.action.center_page', 'Center on Page'],
  ClearDocument: ['edit.action.clear_canvas', 'Clear Canvas'],
  AddFrame: ['edit.action.add_frame', 'Add Frame'],
  FlattenEntities: ['edit.action.flatten', 'Flatten'],
  Flatten: ['edit.action.flatten', 'Flatten'],
  PatchSelectionStyle: ['edit.action.style', 'Change Style'],
  Style: ['edit.action.style', 'Change Style'],
  CleanUp2D: ['edit.action.cleanup', 'Clean Up Structure'],
  SetPageSetup: ['edit.action.page_setup', 'Page Setup'],
  SetChemicalStyle: ['edit.action.doc_style', 'Document Style'],
  ApplyStylePreset: ['edit.action.style_preset', 'Apply Style Sheet'],
};

export function formatLocalizedCommandActionLabel(rawLabel?: string): string | null {
  if (!rawLabel || !rawLabel.trim()) return null;
  const entry = ACTION_LABEL_KEY_MAP[rawLabel.trim()];
  if (entry) {
    return t(entry[0], entry[1]);
  }
  return rawLabel.trim();
}

export function subscribeEditFocusScope(onChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastScope: EditFocusScope = getCurrentEditFocusScope();
  const scheduleCheck = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      const next = getCurrentEditFocusScope();
      if (next !== lastScope) {
        lastScope = next;
        onChange();
      }
    }, 60);
  };
  document.addEventListener('focusin', scheduleCheck, true);
  document.addEventListener('focusout', scheduleCheck, true);
  return () => {
    if (timer) clearTimeout(timer);
    document.removeEventListener('focusin', scheduleCheck, true);
    document.removeEventListener('focusout', scheduleCheck, true);
  };
}
