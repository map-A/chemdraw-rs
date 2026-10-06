use crate::chem::Molecule;
use crate::gui::tab::CanvasTab;
use eframe::egui::{self, Color32, Context, RichText};
use std::fs::File;
use std::io::Write;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SaveFormat {
    Xcdx,
    Cdx,
    Cdxml,
    Molfile,
    Json,
}

impl SaveFormat {
    pub fn name(&self) -> &'static str {
        match self {
            SaveFormat::Xcdx => "Next-Gen XCDX 科学工程包 (*.xcdx) [推荐]",
            SaveFormat::Cdx => "ChemDraw 原生二进制 (*.cdx)",
            SaveFormat::Cdxml => "ChemDraw XML 文档 (*.cdxml)",
            SaveFormat::Molfile => "MDL Molfile (*.mol)",
            SaveFormat::Json => "ChemDraw-RS JSON 结构 (*.json)",
        }
    }

    pub fn extension(&self) -> &'static str {
        match self {
            SaveFormat::Xcdx => "xcdx",
            SaveFormat::Cdx => "cdx",
            SaveFormat::Cdxml => "cdxml",
            SaveFormat::Molfile => "mol",
            SaveFormat::Json => "json",
        }
    }
}

pub struct SaveAsDialogState {
    pub open: bool,
    pub format: SaveFormat,
    pub filename: String,
    pub error_msg: Option<String>,
}

impl Default for SaveAsDialogState {
    fn default() -> Self {
        Self {
            open: false,
            format: SaveFormat::Xcdx,
            filename: "untitled_molecule".to_string(),
            error_msg: None,
        }
    }
}

/// Save molecule to given path and format
pub fn save_molecule_to_disk(mol: &Molecule, path: &str, format: SaveFormat) -> Result<(), String> {
    match format {
        SaveFormat::Xcdx => {
            let pkg = crate::features::XcdxPackage::from_molecule(mol.clone());
            let bytes = crate::features::write_xcdx_package(&pkg)
                .map_err(|e| format!("XCDX 编码错误: {}", e))?;
            let mut f = File::create(path).map_err(|e| format!("创建文件失败: {}", e))?;
            f.write_all(&bytes).map_err(|e| format!("写入文件失败: {}", e))?;
        }
        SaveFormat::Cdx => {
            let bytes = crate::features::molecule_to_cdx(mol);
            let mut f = File::create(path).map_err(|e| format!("创建文件失败: {}", e))?;
            f.write_all(&bytes).map_err(|e| format!("写入文件失败: {}", e))?;
        }
        SaveFormat::Cdxml => {
            let cdxml = crate::features::molecule_to_cdxml(mol);
            let mut f = File::create(path).map_err(|e| format!("创建文件失败: {}", e))?;
            f.write_all(cdxml.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
        }
        SaveFormat::Molfile => {
            let molfile = crate::features::export_molfile_v2000(mol, "ChemDraw-RS");
            let mut f = File::create(path).map_err(|e| format!("创建文件失败: {}", e))?;
            f.write_all(molfile.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
        }
        SaveFormat::Json => {
            let json_str = serde_json::to_string_pretty(mol).map_err(|e| format!("JSON 序列化失败: {}", e))?;
            let mut f = File::create(path).map_err(|e| format!("创建文件失败: {}", e))?;
            f.write_all(json_str.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
        }
    }
    Ok(())
}

/// Render Save As Dialog
pub fn render_save_as_dialog(
    ctx: &Context,
    state: &mut SaveAsDialogState,
    tab: &mut CanvasTab,
    status_message: &mut String,
) {
    if !state.open {
        return;
    }

    egui::Window::new("另存为 (Save As...)")
        .collapsible(false)
        .resizable(false)
        .default_size([480.0, 320.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("💾 另存当前化学文档为不同版本或格式").strong());
            ui.add_space(8.0);

            ui.group(|ui| {
                ui.label(RichText::new("文件格式 (File Format):").strong());
                let formats = [
                    SaveFormat::Xcdx,
                    SaveFormat::Cdx,
                    SaveFormat::Cdxml,
                    SaveFormat::Molfile,
                    SaveFormat::Json,
                ];
                for f in formats {
                    ui.radio_value(&mut state.format, f, f.name());
                }
            });

            ui.add_space(4.0);

            ui.group(|ui| {
                ui.label(RichText::new("保存文件名:").strong());
                ui.horizontal(|ui| {
                    ui.text_edit_singleline(&mut state.filename);
                    ui.label(format!(".{}", state.format.extension()));
                });
                let full_path = format!("test/{}.{}", state.filename, state.format.extension());
                ui.label(RichText::new(format!("输出路径: {}", full_path)).size(11.0).color(Color32::from_rgb(140, 150, 160)));
            });

            if let Some(err) = &state.error_msg {
                ui.label(RichText::new(format!("⚠️ {}", err)).color(Color32::from_rgb(230, 80, 80)));
            }

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("保存 (Save)").strong()).clicked() {
                    let full_path = format!("test/{}.{}", state.filename, state.format.extension());
                    match save_molecule_to_disk(&tab.molecule, &full_path, state.format) {
                        Ok(()) => {
                            let title = format!("{}.{}", state.filename, state.format.extension());
                            tab.title = title;
                            tab.file_path = Some(full_path.clone());
                            tab.is_dirty = false;
                            *status_message = format!("已成功另存为: {}", full_path);
                            state.open = false;
                            state.error_msg = None;
                        }
                        Err(e) => {
                            state.error_msg = Some(e);
                        }
                    }
                }

                if ui.button("取消").clicked() {
                    state.open = false;
                    state.error_msg = None;
                }
            });
        });
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::chem::{BondType, Element};

    #[test]
    fn test_save_all_supported_formats() {
        let mut mol = Molecule::new();
        let a = mol.add_atom(Element::C, [0.0, 0.0]);
        let b = mol.add_atom(Element::O, [15.0, 0.0]);
        mol.add_bond(a, b, BondType::Single);

        std::fs::create_dir_all("test").unwrap();

        // 1. XCDX
        assert!(save_molecule_to_disk(&mol, "test/test_save.xcdx", SaveFormat::Xcdx).is_ok());
        assert!(std::path::Path::new("test/test_save.xcdx").exists());

        // 2. CDXML
        assert!(save_molecule_to_disk(&mol, "test/test_save.cdxml", SaveFormat::Cdxml).is_ok());
        assert!(std::path::Path::new("test/test_save.cdxml").exists());

        // 3. CDX
        assert!(save_molecule_to_disk(&mol, "test/test_save.cdx", SaveFormat::Cdx).is_ok());
        assert!(std::path::Path::new("test/test_save.cdx").exists());

        // 4. MOL
        assert!(save_molecule_to_disk(&mol, "test/test_save.mol", SaveFormat::Molfile).is_ok());
        assert!(std::path::Path::new("test/test_save.mol").exists());

        // 5. JSON
        assert!(save_molecule_to_disk(&mol, "test/test_save.json", SaveFormat::Json).is_ok());
        assert!(std::path::Path::new("test/test_save.json").exists());
    }
}
