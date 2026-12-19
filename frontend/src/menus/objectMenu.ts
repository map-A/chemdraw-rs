import type { MenuSlotContribution, MenuSlotItemDef } from './types';
import { executeWasmAction } from '../plugin/wasmDispatcher';
import objectMenuData from './data/objectMenu.json';

const OBJECT_WASM_MAP: Record<string, string> = {
  'object.settings': 'obj.settings',
  'object.apply_settings_other': 'obj.apply_settings_other',
  'object.apply_settings_doc': 'obj.apply_settings_doc',
  'object.apply_style_acs': 'file.apply_style_acs',
  'object.apply_style_nature': 'file.apply_style_nature',
  'object.apply_style_rsc': 'file.apply_style_rsc',
  'object.apply_style_wiley': 'file.apply_style_wiley',
  'object.fixed_parameters_dialog': 'obj.fixed_parameters_dialog',
  'object.show_stereochemistry': 'obj.show_stereochemistry',
  'object.attach_data': 'obj.attach_data',
  'object.annotate': 'obj.annotate',
  'object.center_page': 'obj.center_page',
  'object.align_left': 'obj.align_left',
  'object.align_center_x': 'obj.align_center_x',
  'object.align_right': 'obj.align_right',
  'object.align_top': 'obj.align_top',
  'object.align_center_y': 'obj.align_center_y',
  'object.align_bottom': 'obj.align_bottom',
  'object.distribute_h': 'obj.distribute_h',
  'object.distribute_v': 'obj.distribute_v',
  'object.frame_brackets': 'obj.frame_brackets',
  'object.frame_parentheses': 'obj.frame_parentheses',
  'object.frame_braces': 'obj.frame_braces',
  'object.frame_rect': 'obj.frame_rect',
  'object.frame_round_rect': 'obj.frame_round_rect',
  'object.frame_rect_shadow': 'obj.frame_rect_shadow',
  'object.frame_round_rect_shadow': 'obj.frame_round_rect_shadow',
  'object.group': 'obj.group',
  'object.ungroup': 'obj.ungroup',
  'object.join': 'obj.join',
  'object.bring_front': 'obj.bring_to_front',
  'object.send_back': 'obj.send_to_back',
  'object.flip_h': 'obj.flip_h',
  'object.flip_v': 'obj.flip_v',
  'object.rotate_180_h': 'obj.rotate_180_h',
  'object.rotate_180_v': 'obj.rotate_180_v',
  'object.rotate_dialog': 'obj.rotate_dialog',
  'object.scale_dialog': 'obj.scale_dialog',
};

const OBJECT_ACTIONS: Record<string, () => void | Promise<void>> = {
  'object.clear_annotations': async () => {
    const { documentStore } = await import('../store/documentStore');
    documentStore.clearAnnotations();
  },
  'object.flatten': async () => {
    const { documentStore } = await import('../store/documentStore');
    const { docApplyStructureAction } = await import('../api/modules/domainCalculations');
    const doc = documentStore.activeDoc;
    if (!doc) return;
    const atomIds = Array.from(doc.selectedAtomIds);
    const res = await docApplyStructureAction(doc.id, 'flatten_3d', atomIds, [], null);
    if (res?.document_state) {
      await documentStore.syncBackendState(doc.id, res.document_state);
    }
  },
  'object.toggle_perspective': async () => {
    const { documentStore } = await import('../store/documentStore');
    const { docApplyStructureAction } = await import('../api/modules/domainCalculations');
    const doc = documentStore.activeDoc;
    if (!doc) return;
    const atomIds = Array.from(doc.selectedAtomIds);
    const bondIds = Array.from(doc.selectedBondIds);
    const res = await docApplyStructureAction(doc.id, 'toggle_perspective', atomIds, bondIds, null);
    if (res?.document_state) {
      await documentStore.syncBackendState(doc.id, res.document_state);
    }
  },
};

export const OBJECT_MENU_SLOT_ITEMS: MenuSlotContribution[] = (objectMenuData as MenuSlotItemDef[]).map((item) => {
  const cid = item.commandId || item.id;
  let action: (() => void | Promise<void>) | undefined = OBJECT_ACTIONS[cid];
  if (!action && OBJECT_WASM_MAP[cid]) {
    const wasmCmd = OBJECT_WASM_MAP[cid];
    action = async () => {
      await executeWasmAction(wasmCmd);
    };
  }
  return {
    ...item,
    action,
  };
});
