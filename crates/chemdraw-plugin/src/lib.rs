//! ChemDraw-RS Extensible Plugin Architecture & Package Engine
//!
//! Provides streamlined plugin manifest validation, .cdxpkg secure archive unpacking/packing,
//! lifecycle registry, and extension slots routing for menus, toolbars, and dock panels.

pub mod error;
pub mod manifest;
pub mod package;
pub mod registry;

pub use error::PluginError;
pub use manifest::{
    PluginCategory, PluginCommandContribution, PluginContributes, PluginLanguageContribution,
    PluginManifest, PluginMenuContribution, PluginPanelContribution, PluginThemeContribution,
    PluginToolbarContribution, ToolbarSubCategory,
};
pub use package::{pack_cdxpkg, unpack_cdxpkg, UnpackedPlugin};
pub use registry::{InstalledPlugin, PluginRegistry};

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashMap;

    fn sample_manifest(id: &str, name: &str, cat: PluginCategory) -> PluginManifest {
        PluginManifest {
            id: id.to_string(),
            name: name.to_string(),
            version: "1.0.0".to_string(),
            description: "Sample plugin for unit testing".to_string(),
            author: Some("ChemDraw-RS".to_string()),
            category: cat,
            entry_wasm: Some("plugin.wasm".to_string()),
            contributes: PluginContributes {
                menus: vec![PluginMenuContribution {
                    menu_path: vec!["View".to_string(), "Toolbars".to_string()],
                    command_id: format!("{}.toggle", id),
                    label: name.to_string(),
                    shortcut: Some("Alt+Cmd+P".to_string()),
                    order: 10,
                    is_separator: false,
                }],
                toolbars: vec![PluginToolbarContribution {
                    id: id.to_string(),
                    title: name.to_string(),
                    icon: None,
                    default_width: Some(240.0),
                    categories: vec![
                        ToolbarSubCategory {
                            id: "sub_1".to_string(),
                            name: "Category 1".to_string(),
                            count: Some(10),
                            template_file: None,
                        },
                        ToolbarSubCategory {
                            id: "sub_2".to_string(),
                            name: "Category 2".to_string(),
                            count: Some(20),
                            template_file: None,
                        },
                    ],
                }],
                panels: vec![PluginPanelContribution {
                    id: format!("{}_panel", id),
                    title: format!("{} Panel", name),
                    slot: "sidebar-right".to_string(),
                    icon: None,
                }],
                commands: vec![PluginCommandContribution {
                    id: format!("{}.calculate", id),
                    title: "Calculate properties".to_string(),
                    description: None,
                    handler: Some("calculate".to_string()),
                }],
                ..Default::default()
            },
        }
    }

    #[test]
    fn test_manifest_serialization_roundtrip() {
        let manifest = sample_manifest("chemdraw.plugin.biodraw", "BioDraw", PluginCategory::Toolbar);
        let json_str = serde_json::to_string_pretty(&manifest).expect("serialize");
        let parsed: PluginManifest = serde_json::from_str(&json_str).expect("deserialize");
        assert_eq!(manifest, parsed);
        assert_eq!(parsed.contributes.menus.len(), 1);
        assert_eq!(parsed.contributes.toolbars[0].categories.len(), 2);
    }

    #[test]
    fn test_language_pack_manifest_roundtrip() {
        let mut translations = HashMap::new();
        translations.insert("menu.file".to_string(), "文件".to_string());
        translations.insert("menu.edit".to_string(), "编辑".to_string());

        let manifest = PluginManifest {
            id: "chemdraw.lang.zh-cn".to_string(),
            name: "Chinese (Simplified) Language Pack".to_string(),
            version: "1.0.0".to_string(),
            description: "Language pack for Chinese (Simplified)".to_string(),
            author: Some("ChemDraw Team".to_string()),
            category: PluginCategory::LanguagePack,
            entry_wasm: None,
            contributes: PluginContributes {
                menus: vec![],
                toolbars: vec![],
                panels: vec![],
                commands: vec![],
                language: Some(PluginLanguageContribution {
                    locale: "zh-CN".to_string(),
                    label: "简体中文 (Simplified Chinese)".to_string(),
                    translations,
                }),
                themes: vec![],
            },
        };

        let json_str = serde_json::to_string_pretty(&manifest).expect("serialize");
        let parsed: PluginManifest = serde_json::from_str(&json_str).expect("deserialize");
        assert_eq!(manifest, parsed);
        assert_eq!(parsed.category, PluginCategory::LanguagePack);
        let lang = parsed.contributes.language.expect("has language contribution");
        assert_eq!(lang.locale, "zh-CN");
        assert_eq!(lang.translations.get("menu.file").unwrap(), "文件");
    }

    #[test]
    fn test_package_pack_and_unpack_roundtrip() {
        let manifest = sample_manifest("chemdraw.plugin.accessories", "Accessories", PluginCategory::Toolbar);
        let mut extra_files = HashMap::new();
        extra_files.insert(
            "assets/solvents.json".to_string(),
            b"{\"solvents\": [\"acetone\", \"benzene\"]}".to_vec(),
        );
        extra_files.insert(
            "plugin.wasm".to_string(),
            b"\x00asm\x01\x00\x00\x00".to_vec(),
        );

        let cdxpkg_bytes = pack_cdxpkg(&manifest, &extra_files).expect("pack cdxpkg");
        assert!(!cdxpkg_bytes.is_empty());

        let unpacked = unpack_cdxpkg(&cdxpkg_bytes).expect("unpack cdxpkg");
        assert_eq!(unpacked.manifest.id, "chemdraw.plugin.accessories");
        assert_eq!(unpacked.manifest.name, "Accessories");
        assert!(unpacked.files.contains_key("plugin.json"));
        assert!(unpacked.files.contains_key("assets/solvents.json"));
        assert!(unpacked.files.contains_key("plugin.wasm"));
    }

    #[test]
    fn test_zip_slip_security_prevention() {
        use std::io::{Cursor, Write};
        use zip::write::SimpleFileOptions;
        use zip::ZipWriter;

        // Construct malicious zip with directory traversal
        let mut evil_zip = Vec::new();
        {
            let mut zip = ZipWriter::new(Cursor::new(&mut evil_zip));
            let options = SimpleFileOptions::default();
            // Valid manifest
            zip.start_file("plugin.json", options).unwrap();
            zip.write_all(b"{\"id\":\"evil\",\"name\":\"Evil\",\"version\":\"1.0.0\",\"description\":\"x\",\"category\":\"general\",\"contributes\":{}}").unwrap();
            // Evil path traversal entry
            zip.start_file("../../etc/passwd", options).unwrap();
            zip.write_all(b"root:x:0:0").unwrap();
            zip.finish().unwrap();
        }

        let result = unpack_cdxpkg(&evil_zip);
        assert!(result.is_err(), "Should detect and reject path traversal");
        match result.unwrap_err() {
            PluginError::SecurityViolation(msg) => {
                assert!(msg.contains("Path traversal") || msg.contains("Illegal path"));
            }
            other => panic!("Expected SecurityViolation, got {:?}", other),
        }
    }

    #[test]
    fn test_plugin_registry_lifecycle_and_hot_toggle() {
        let temp_dir = tempfile::tempdir().expect("tempdir");
        let user_dir = temp_dir.path().join("user_plugins");
        let builtin_dir = temp_dir.path().join("builtin_plugins");
        std::fs::create_dir_all(&user_dir).unwrap();
        std::fs::create_dir_all(&builtin_dir).unwrap();

        let mut registry = PluginRegistry::new(user_dir.clone(), vec![builtin_dir]);

        // 1. Pack and install a plugin
        let manifest = sample_manifest("chemdraw.plugin.nmr", "NMR Spectroscopy", PluginCategory::Algorithm);
        let pkg = pack_cdxpkg(&manifest, &HashMap::new()).expect("pack");
        let installed = registry.install_package(&pkg).expect("install");
        assert_eq!(installed.id, "chemdraw.plugin.nmr");

        // Verify it was written to user_dir
        assert!(user_dir.join("chemdraw.plugin.nmr").join("plugin.json").exists());

        // 2. Query registry
        assert_eq!(registry.all_plugins().len(), 1);
        assert_eq!(registry.enabled_plugins().len(), 1);
        assert_eq!(registry.active_menu_contributions().len(), 1);
        assert_eq!(registry.active_toolbar_contributions().len(), 1);

        // 3. Hot Disable
        registry.set_enabled("chemdraw.plugin.nmr", false).expect("disable");
        assert_eq!(registry.all_plugins().len(), 1);
        assert_eq!(registry.enabled_plugins().len(), 0);
        assert_eq!(registry.active_menu_contributions().len(), 0);
        assert_eq!(registry.active_toolbar_contributions().len(), 0);

        // 4. Reload from disk and verify persistence
        let mut reloaded = PluginRegistry::new(user_dir.clone(), vec![]);
        reloaded.scan_all().expect("scan");
        assert_eq!(reloaded.all_plugins().len(), 1);
        assert_eq!(reloaded.enabled_plugins().len(), 0); // Preserved disabled state!

        // 5. Re-enable
        reloaded.set_enabled("chemdraw.plugin.nmr", true).expect("re-enable");
        assert_eq!(reloaded.enabled_plugins().len(), 1);
        assert_eq!(reloaded.active_menu_contributions().len(), 1);

        // 6. Uninstall
        reloaded.uninstall("chemdraw.plugin.nmr").expect("uninstall");
        assert_eq!(reloaded.all_plugins().len(), 0);
        assert!(!user_dir.join("chemdraw.plugin.nmr").exists());
    }
}

