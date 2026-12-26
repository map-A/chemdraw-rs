pub mod clipboard;
pub mod commands;
pub mod menu;
pub mod python_runtime;
pub mod rdkit_bridge;
pub mod storage;
pub mod wasm_host;

pub use commands::document::ApplyStructureResultDto;
pub use commands::workspace::{
    LoadedChemicalFile, SampleSummary, WorkspaceFilePreview, WorkspaceFsChangedPayload,
    WorkspaceNode, WorkspaceSearchMatch,
};
pub use menu::FrontendMenuItemNode;

use commands::*;
use menu::*;
use storage::*;
use tauri::Emitter;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }

            // Menu Slot Architecture: Load bundled full menu nodes at startup to guarantee complete native menu
            use tauri::menu::{MenuBuilder, MenuItemBuilder, SubmenuBuilder};
            let handle = app.handle();
            let mut used_ids = std::collections::HashSet::new();
            let mut menu_builder = MenuBuilder::new(handle);

            #[cfg(target_os = "macos")]
            {
                used_ids.insert("about".to_string());
                used_ids.insert("settings".to_string());
                if let Ok(app_sub) = SubmenuBuilder::new(handle, "ChemDraw-RS")
                    .item(
                        &MenuItemBuilder::with_id("about", "关于 ChemDraw-RS (About)...")
                            .build(handle)?,
                    )
                    .separator()
                    .item(
                        &MenuItemBuilder::with_id("settings", "首选项与设置 (Settings)...")
                            .accelerator("CmdOrCtrl+,")
                            .build(handle)?,
                    )
                    .separator()
                    .services()
                    .separator()
                    .hide()
                    .hide_others()
                    .show_all()
                    .separator()
                    .quit()
                    .build()
                {
                    menu_builder = menu_builder.item(&app_sub);
                }
            }

            let initial_nodes = menu::load_bundled_menu_nodes();
            for root_node in &initial_nodes {
                if let Ok(sub) = menu::build_submenu_recursive(handle, root_node, &mut used_ids) {
                    menu_builder = menu_builder.item(&sub);
                }
            }

            let initial_menu = menu_builder.build()?;
            app.set_menu(initial_menu)?;

            Ok(())
        })
        .on_menu_event(|app, event| {
            let id = event.id().0.clone();
            let _ = app.emit("menu-event", &id);
        })
        .invoke_handler(tauri::generate_handler![
            // Workspace & Native File System
            open_folder_dialog,
            open_file_dialog,
            open_stationery_dialog,
            scan_stationery_directories,
            load_stationery_file,
            open_stationery_folder,
            scan_sample_files,
            open_samples_folder,
            save_file_dialog,
            read_workspace_directory,
            read_workspace_children,
            read_chemical_file,
            save_chemical_file,
            save_text_file,
            create_workspace_item,
            delete_workspace_item,
            delete_workspace_items,
            rename_workspace_item,
            copy_or_move_workspace_items,
            duplicate_workspace_items,
            search_workspace_files,
            preview_workspace_file,
            reveal_in_file_manager,
            open_with_system_app,
            watch_workspace_directory,
            unwatch_workspace_directory,
            sync_menu_item_checked,
            // Storage Subsystem (SQLite & LanceDB Vector Store)
            db_search_documents,
            db_list_recent_documents,
            db_delete_document,
            db_clear_recent_documents,
            db_save_session_draft,
            db_list_session_drafts,
            db_remove_session_draft,
            db_save_custom_template,
            db_list_custom_templates,
            db_delete_custom_template,
            vector_upsert_molecule,
            vector_search_similar,
            vector_delete,
            compute_molecule_embedding,
            // Binary Container & Plugin Packaging
            export_binary_format,
            import_binary_format,
            convert_format_to_xcdx,
            convert_xcdx_to_format,
            unpack_plugin_zip,
            import_plugin_zip_dialog,
            generate_sample_peptide_plugin_zip,
            // Wasm Microkernel Plugin Sandbox
            list_wasm_plugins,
            get_wasm_plugin_menus,
            dispatch_wasm_plugin_command,
            reload_wasm_plugins,
            // Unified XCDX CommandCenter Gateway
            cmd_open,
            cmd_dispatch,
            cmd_preview,
            cmd_undo,
            cmd_redo,
            cmd_repeat,
            cmd_check_save_fidelity,
            cmd_save,
            cmd_export,
            cmd_select_at_point,
            cmd_select_in_rect,
            cmd_select_in_polygon,
            cmd_recover_drafts,
            db_search_document_fragments,
            // Core Transaction Engine (Converged onto CommandCenter)
            doc_open,
            doc_set_page_setup,
            doc_promote_to_cad,
            doc_close,
            doc_get,
            doc_render_raster,
            doc_apply_op,
            doc_set_molecule,
            doc_undo_session,
            doc_redo_session,
            doc_select_at_point,
            doc_select_in_rect,
            doc_select_in_polygon,
            doc_translate_selection,
            doc_transform_selection,
            doc_stamp_cdxml_template,
            doc_clean_up,
            doc_align_selected,
            doc_distribute_selected,
            doc_center_on_page,
            doc_clear_document,
            doc_add_frame,
            doc_flatten_entities,
            doc_calculate_properties,
            doc_calculate_physical_props,
            doc_validate_structure,
            doc_generate_3d,
            doc_get_structure_preview,
            doc_apply_structure_tool,
            doc_apply_ring_tool,
            doc_apply_chem_tool,
            doc_extract_selected_fragment,
            elements_list_all,
            elements_list_favorites,
            elements_toggle_favorite,
            nickname_list_all,
            nickname_query_page,
            nickname_list_categories,
            nickname_save,
            nickname_delete,
            nickname_get_preview,
            doc_export_selection_clipboard,
            doc_copy_selected,
            doc_copy_as_format,
            doc_cut_selected,
            doc_paste_text,
            doc_paste_clipboard,
            doc_paste_special,
            inspect_system_clipboard,
            clear_system_clipboard,
            write_system_clipboard_text,
            smiles_to_molecule,
            molecule_to_smiles,
            doc_commit_snapshot,
            doc_undo,
            doc_redo,
            doc_can_undo_redo,
            doc_calculate_chem_stats,
            doc_calculate_geometry,
            doc_fit_viewport,
            doc_hit_test,
            doc_select_connected_component,
            doc_snap_bond_cursor,
            doc_preview_chain,
            doc_rotate_3d_atoms,
            doc_batch_ops,
            doc_delete_selection,
            doc_group_selection,
            doc_ungroup_selection,
            doc_reorder_shapes,
            doc_join_selected_atoms,
            doc_sprout_or_connect_bond,
            doc_merge_molecule_subgraph,
            doc_apply_style_patch,
            doc_scale_coordinates,
            doc_apply_structure_action,
            doc_diagnose_structure,
            doc_measure_3d_geometry,
            doc_search_entities,
            doc_analyze_structure_props,
            doc_structure_to_name,
            doc_get_document_extra,
            doc_predict_nmr,
            doc_calculate_stoichiometry,
            bio_analyze_sequence,
            doc_stamp_helm_sequence,
            crystal_calculate_cell,
            doc_generate_dft_deck,
            doc_analyze_retrosynthesis,
            markush_enumerate_library,
            resolve_chemical_name,
            preview_clipboard_chemical,
            doc_stamp_tlc_plate,
            doc_stamp_orbital,
            get_system_fonts,
            sync_native_menu,
            // Embedded Python & Jupyter Kernel Subsystem
            py_get_runtime_info,
            py_exec_code,
            py_exec_cell,
            py_reset_session,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
