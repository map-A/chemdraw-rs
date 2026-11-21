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
  'object.flatten': async () => {
    const { documentStore } = await import('../store/documentStore');
    const mol = documentStore.getMolecule();
    const targetAtomIds = documentStore.selectedAtomIds.size > 0
      ? Array.from(documentStore.selectedAtomIds)
      : mol.atoms.map((a) => a.id);

    const atomsToFlatten = mol.atoms
      .filter((a) => targetAtomIds.includes(a.id) && a.pos_z !== undefined && a.pos_z !== null)
      .map((a) => ({
        id: a.id,
        prevPos3d: [a.pos[0], a.pos[1], a.pos_z ?? 0] as [number, number, number],
        nextPos2d: [a.pos[0], a.pos[1]] as [number, number],
      }));

    if (atomsToFlatten.length > 0) {
      documentStore.applyTransaction({
        type: 'flatten_atoms',
        atoms: atomsToFlatten,
      });
    }
  },
  'object.toggle_perspective': async () => {
    const { documentStore } = await import('../store/documentStore');
    const mol = documentStore.getMolecule();
    const targetAtomIds = documentStore.selectedAtomIds.size > 0
      ? Array.from(documentStore.selectedAtomIds)
      : mol.atoms.map((a) => a.id);
    const targetBondIds = documentStore.selectedBondIds.size > 0
      ? Array.from(documentStore.selectedBondIds)
      : mol.bonds.map((b) => b.id);

    const anyActive = mol.atoms.some((a) => targetAtomIds.includes(a.id) && a.showPerspective === true);
    const nextShow = !anyActive;

    documentStore.applyTransaction({
      type: 'set_perspective',
      atomIds: targetAtomIds,
      bondIds: targetBondIds,
      prevShow: anyActive,
      nextShow,
    });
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
