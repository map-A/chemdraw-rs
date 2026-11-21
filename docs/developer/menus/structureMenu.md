# Structure Menu (结构菜单)

> **Slot**: `Structure`  
> **Source**: [`structureMenu.json`](../../frontend/src/menus/data/structureMenu.json)  
> **Total Items**: 41

| Order | ID | Command ID | Label / i18n Key | Shortcut | Submenu Path | Type |
| :---: | :--- | :--- | :--- | :---: | :--- | :---: |
| 1 | `struct.check_structure` | `struct.check_structure` | menu.struct.check_structure | `Shift+CmdOrCtrl+K` | - | normal |
| 2 | `struct.clean_up` | `struct.clean_up` | menu.struct.clean_up | `CmdOrCtrl+K` | - | normal |
| 3 | `struct.clean_up_biopolymer` | `struct.clean_up_biopolymer` | menu.struct.clean_up_biopolymer | - | - | normal |
| 4 | `struct.cleanup_3d` | `struct.cleanup_3d` | menu.struct.cleanup_3d | `Shift+CmdOrCtrl+D` | - | normal |
| 5 | `struct_sep_1` | - | *Separator* | - | - | `separator` |
| 10 | `struct.atom_properties` | `struct.atom_properties` | menu.struct.atom_properties | `/` | - | normal |
| 11 | `struct.bond_properties` | `struct.bond_properties` | menu.struct.bond_properties | - | - | normal |
| 12 | `struct.bracket_properties` | `struct.bracket_properties` | menu.struct.bracket_properties | - | - | normal |
| 15 | `struct_sep_2` | - | *Separator* | - | - | `separator` |
| 20 | `struct.expand_label` | `struct.expand_label` | menu.struct.expand_label | - | - | normal |
| 21 | `struct.contract_label` | `struct.contract_label` | menu.struct.contract_label | - | - | normal |
| 22 | `struct.toggle_aromatic` | `struct.toggle_aromatic` | menu.struct.toggle_aromatic | `Alt+CmdOrCtrl+K` | - | normal |
| 23 | `struct.toggle_hydrogens` | `struct.toggle_hydrogens` | menu.struct.toggle_hydrogens | - | - | normal |
| 24 | `struct.structure_perspective` | `struct.structure_perspective` | menu.struct.structure_perspective | `Alt+CmdOrCtrl+S` | - | normal |
| 25 | `struct.color_by_element` | `struct.color_by_element` | menu.struct.color_by_element | - | - | normal |
| 29 | `struct_sep_3` | - | *Separator* | - | - | `separator` |
| 30 | `struct.expand_generic` | `struct.expand_generic` | menu.struct.expand_generic | - | menu.submenu.markush | normal |
| 31 | `struct.expand_generic_to_sd` | `struct.expand_generic_to_sd` | menu.struct.expand_generic_to_sd | - | menu.submenu.markush | normal |
| 32 | `struct.add_multicenter` | `struct.add_multicenter` | menu.struct.add_multicenter | - | menu.submenu.markush | normal |
| 33 | `struct.add_variable` | `struct.add_variable` | menu.struct.add_variable | - | menu.submenu.markush | normal |
| 34 | `struct.r_logic_query` | `struct.r_logic_query` | menu.struct.r_logic_query | - | menu.submenu.markush | normal |
| 40 | `struct.3d_prop_angle` | `struct.3d_prop_angle` | menu.struct.3d_prop_angle | - | menu.submenu.add_3d_property | normal |
| 41 | `struct.3d_prop_dihedral` | `struct.3d_prop_dihedral` | menu.struct.3d_prop_dihedral | - | menu.submenu.add_3d_property | normal |
| 42 | `struct.3d_prop_distance` | `struct.3d_prop_distance` | menu.struct.3d_prop_distance | - | menu.submenu.add_3d_property | normal |
| 43 | `struct.3d_prop_line` | `struct.3d_prop_line` | menu.struct.3d_prop_line | - | menu.submenu.add_3d_property | normal |
| 44 | `struct.3d_prop_plane` | `struct.3d_prop_plane` | menu.struct.3d_prop_plane | - | menu.submenu.add_3d_property | normal |
| 45 | `struct.3d_prop_centroid` | `struct.3d_prop_centroid` | menu.struct.3d_prop_centroid | - | menu.submenu.add_3d_property | normal |
| 50 | `struct.stereo_clear_all` | `struct.stereo_clear_all` | menu.struct.stereo_clear_all | - | menu.submenu.enhanced_stereo | normal |
| 51 | `struct.stereo_mark_absolute` | `struct.stereo_mark_absolute` | menu.struct.stereo_mark_absolute | - | menu.submenu.enhanced_stereo | normal |
| 52 | `struct.stereo_create_or` | `struct.stereo_create_or` | menu.struct.stereo_create_or | - | menu.submenu.enhanced_stereo | normal |
| 53 | `struct.stereo_create_and` | `struct.stereo_create_and` | menu.struct.stereo_create_and | - | menu.submenu.enhanced_stereo | normal |
| 60 | `struct.cleanup_reaction` | `struct.cleanup_reaction` | menu.struct.cleanup_reaction | `Shift+CmdOrCtrl+X` | menu.submenu.reaction | normal |
| 61 | `struct.augmented_cleanup_reaction` | `struct.augmented_cleanup_reaction` | menu.struct.augmented_cleanup_reaction | - | menu.submenu.reaction | normal |
| 62 | `struct.map_reaction_atoms` | `struct.map_reaction_atoms` | menu.struct.map_reaction_atoms | - | menu.submenu.reaction | normal |
| 63 | `struct.clear_reaction_map` | `struct.clear_reaction_map` | menu.struct.clear_reaction_map | - | menu.submenu.reaction | normal |
| 64 | `struct.autonumber_reaction` | `struct.autonumber_reaction` | menu.struct.autonumber_reaction | - | menu.submenu.reaction | normal |
| 65 | `struct.clear_reaction_numbers` | `struct.clear_reaction_numbers` | menu.struct.clear_reaction_numbers | - | menu.submenu.reaction | normal |
| 70 | `struct.name_to_struct` | `struct.name_to_struct` | menu.struct.name_to_struct | `Shift+CmdOrCtrl+N` | menu.submenu.name_and_structure | normal |
| 71 | `struct.struct_to_name` | `struct.struct_to_name` | menu.struct.struct_to_name | `Alt+CmdOrCtrl+N` | menu.submenu.name_and_structure | normal |
| 72 | `struct.define_nickname` | `struct.define_nickname` | menu.struct.define_nickname | - | menu.submenu.name_and_structure | normal |
| 73 | `struct.add_to_dictionary` | `struct.add_to_dictionary` | menu.struct.add_to_dictionary | - | menu.submenu.name_and_structure | normal |

---
*Auto-generated by `npm run docs:menus`. Do not edit manually; update `structureMenu.json` instead.*
