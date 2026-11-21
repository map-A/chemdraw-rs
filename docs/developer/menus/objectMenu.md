# Object Menu (对象菜单)

> **Slot**: `Object`  
> **Source**: [`objectMenu.json`](../../frontend/src/menus/data/objectMenu.json)  
> **Total Items**: 49

| Order | ID | Command ID | Label / i18n Key | Shortcut | Submenu Path | Type |
| :---: | :--- | :--- | :--- | :---: | :--- | :---: |
| 10 | `object.settings` | `object.settings` | menu.object.settings | - | - | normal |
| 20 | `object.apply_settings_other` | `object.apply_settings_other` | menu.object.apply_settings_other | - | menu.submenu.apply_settings_from | normal |
| 21 | `object.apply_settings_doc` | `object.apply_settings_doc` | menu.object.apply_settings_doc | - | menu.submenu.apply_settings_from | normal |
| 22 | `object.apply_settings_sep_1` | - | *Separator* | - | menu.submenu.apply_settings_from | `separator` |
| 23 | `object.apply_style_acs` | `object.apply_style_acs` | ACS Document 1996 | - | menu.submenu.apply_settings_from | normal |
| 24 | `object.apply_style_nature` | `object.apply_style_nature` | Nature Publishing Group | - | menu.submenu.apply_settings_from | normal |
| 25 | `object.apply_style_rsc` | `object.apply_style_rsc` | RSC Royal Society of Chemistry | - | menu.submenu.apply_settings_from | normal |
| 26 | `object.apply_style_wiley` | `object.apply_style_wiley` | Wiley Standard | - | menu.submenu.apply_settings_from | normal |
| 30 | `object.fixed_parameters_dialog` | `object.fixed_parameters_dialog` | menu.object.fixed_parameters_dialog | - | - | normal |
| 32 | `object.show_stereochemistry` | `object.show_stereochemistry` | menu.object.show_stereochemistry | - | - | normal |
| 35 | `object_sep_1` | - | *Separator* | - | - | `separator` |
| 40 | `object.attach_data` | `object.attach_data` | menu.object.attach_data | - | - | normal |
| 41 | `object.annotate` | `object.annotate` | menu.object.annotate | - | - | normal |
| 45 | `object_sep_2` | - | *Separator* | - | - | `separator` |
| 50 | `object.center_page` | `object.center_page` | menu.object.center_page | - | - | normal |
| 60 | `object.align_left` | `object.align_left` | menu.object.align_left | `Alt+Shift+CmdOrCtrl+L` | menu.submenu.align | normal |
| 61 | `object.align_center_x` | `object.align_center_x` | menu.object.align_center_x | `Alt+Shift+CmdOrCtrl+C` | menu.submenu.align | normal |
| 62 | `object.align_right` | `object.align_right` | menu.object.align_right | `Alt+Shift+CmdOrCtrl+R` | menu.submenu.align | normal |
| 63 | `object.align_sep_1` | - | *Separator* | - | menu.submenu.align | `separator` |
| 64 | `object.align_top` | `object.align_top` | menu.object.align_top | `Alt+Shift+CmdOrCtrl+T` | menu.submenu.align | normal |
| 65 | `object.align_center_y` | `object.align_center_y` | menu.object.align_center_y | `Alt+Shift+CmdOrCtrl+M` | menu.submenu.align | normal |
| 66 | `object.align_bottom` | `object.align_bottom` | menu.object.align_bottom | `Alt+Shift+CmdOrCtrl+B` | menu.submenu.align | normal |
| 70 | `object.distribute_h` | `object.distribute_h` | menu.object.distribute_h | `Alt+Shift+CmdOrCtrl+H` | menu.submenu.distribute | normal |
| 71 | `object.distribute_v` | `object.distribute_v` | menu.object.distribute_v | `Alt+Shift+CmdOrCtrl+V` | menu.submenu.distribute | normal |
| 80 | `object.frame_brackets` | `object.frame_brackets` | menu.object.frame_brackets | - | menu.submenu.add_frame | normal |
| 81 | `object.frame_parentheses` | `object.frame_parentheses` | menu.object.frame_parentheses | - | menu.submenu.add_frame | normal |
| 82 | `object.frame_braces` | `object.frame_braces` | menu.object.frame_braces | - | menu.submenu.add_frame | normal |
| 83 | `object.frame_rect` | `object.frame_rect` | menu.object.frame_rect | - | menu.submenu.add_frame | normal |
| 84 | `object.frame_round_rect` | `object.frame_round_rect` | menu.object.frame_round_rect | - | menu.submenu.add_frame | normal |
| 85 | `object.frame_rect_shadow` | `object.frame_rect_shadow` | menu.object.frame_rect_shadow | - | menu.submenu.add_frame | normal |
| 86 | `object.frame_round_rect_shadow` | `object.frame_round_rect_shadow` | menu.object.frame_round_rect_shadow | - | menu.submenu.add_frame | normal |
| 89 | `object_sep_3` | - | *Separator* | - | - | `separator` |
| 90 | `object.group` | `object.group` | menu.object.group | `CmdOrCtrl+G` | - | normal |
| 91 | `object.ungroup` | `object.ungroup` | menu.object.ungroup | `Shift+CmdOrCtrl+G` | - | normal |
| 92 | `object.join` | `object.join` | menu.object.join | `CmdOrCtrl+J` | - | normal |
| 95 | `object_sep_4` | - | *Separator* | - | - | `separator` |
| 100 | `object.bring_front` | `object.bring_front` | menu.object.bring_front | `CmdOrCtrl+[` | - | normal |
| 101 | `object.send_back` | `object.send_back` | menu.object.send_back | `CmdOrCtrl+]` | - | normal |
| 102 | `object.flatten` | `object.flatten` | menu.object.flatten | - | - | normal |
| 105 | `object_sep_5` | - | *Separator* | - | - | `separator` |
| 110 | `object.flip_h` | `object.flip_h` | menu.object.flip_h | - | menu.submenu.flip | normal |
| 111 | `object.flip_v` | `object.flip_v` | menu.object.flip_v | - | menu.submenu.flip | normal |
| 112 | `object.flip_sep_1` | - | *Separator* | - | menu.submenu.flip | `separator` |
| 113 | `object.rotate_180_h` | `object.rotate_180_h` | menu.object.rotate_180_h | `Shift+CmdOrCtrl+H` | menu.submenu.flip | normal |
| 114 | `object.rotate_180_v` | `object.rotate_180_v` | menu.object.rotate_180_v | `Shift+CmdOrCtrl+V` | menu.submenu.flip | normal |
| 120 | `object.rotate_dialog` | `object.rotate_dialog` | menu.object.rotate_dialog | `CmdOrCtrl+R` | - | normal |
| 121 | `object.scale_dialog` | `object.scale_dialog` | menu.object.scale_dialog | - | - | normal |
| 125 | `object.flatten` | `object.flatten` | menu.object.flatten | - | - | `flatten_atoms` |
| 126 | `object.toggle_perspective` | `object.toggle_perspective` | menu.object.toggle_perspective | - | - | `set_perspective` |

---
*Auto-generated by `npm run docs:menus`. Do not edit manually; update `objectMenu.json` instead.*
