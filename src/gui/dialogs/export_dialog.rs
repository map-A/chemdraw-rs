use crate::chem::molecule::Molecule;
use crate::chem::style::ChemicalStyle;
use crate::features::page_setup::PageSetup;
use eframe::egui::{self, Color32, Context, RichText};
use std::fs::File;
use std::io::Write;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ExportFormat {
    Svg,
    Png,
    Pdf,
    Cdxml,
    Cdx,
    Xcdx,
    Molfile,
    Smiles,
}

impl ExportFormat {
    pub fn name(&self) -> &'static str {
        match self {
            ExportFormat::Svg => "SVG 矢量图像 (.svg) - 适用于学术论文 / Illustrator / LaTeX",
            ExportFormat::Png => "PNG 高清位图 (.png) - 适用于幻灯片 / 演示报告 / 网页",
            ExportFormat::Pdf => "PDF 出版级文档 (.pdf) - 适用于直接打印 / 期刊投稿附件",
            ExportFormat::Cdxml => "ChemDraw XML (.cdxml) - ChemDraw 现代标准结构交换",
            ExportFormat::Cdx => "ChemDraw 二进制 (.cdx) - ChemDraw 传统原生文档",
            ExportFormat::Xcdx => "Next-Gen XCDX (.xcdx) - 自研科学工程包 (推荐)",
            ExportFormat::Molfile => "MDL Molfile (.mol) - 国际通用化学信息学格式",
            ExportFormat::Smiles => "SMILES 字符串 (.smi) - 一维线性分子字符串",
        }
    }

    pub fn extension(&self) -> &'static str {
        match self {
            ExportFormat::Svg => "svg",
            ExportFormat::Png => "png",
            ExportFormat::Pdf => "pdf",
            ExportFormat::Cdxml => "cdxml",
            ExportFormat::Cdx => "cdx",
            ExportFormat::Xcdx => "xcdx",
            ExportFormat::Molfile => "mol",
            ExportFormat::Smiles => "smi",
        }
    }
}

pub struct ExportDialogState {
    pub open: bool,
    pub format: ExportFormat,
    pub filename: String,
    pub png_dpi: u32,
    pub png_transparent: bool,
    pub error_msg: Option<String>,
}

impl Default for ExportDialogState {
    fn default() -> Self {
        Self {
            open: false,
            format: ExportFormat::Svg,
            filename: "molecule_export".to_string(),
            png_dpi: 300,
            png_transparent: false,
            error_msg: None,
        }
    }
}

/// Render Export Hub Dialog
pub fn render_export_dialog(
    ctx: &Context,
    state: &mut ExportDialogState,
    mol: &Molecule,
    style: &ChemicalStyle,
    page_setup: &PageSetup,
    status_message: &mut String,
) {
    if !state.open {
        return;
    }

    egui::Window::new("导出文件与图像中心 (Export Hub)")
        .collapsible(false)
        .resizable(false)
        .default_size([560.0, 480.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("🚀 导出化学结构用于论文、幻灯片或第三方软件互通").strong().size(13.0));
            ui.add_space(8.0);

            // Format Selection
            ui.group(|ui| {
                ui.label(RichText::new("选择目标格式 (Target Format):").strong());
                let formats = [
                    ExportFormat::Svg,
                    ExportFormat::Png,
                    ExportFormat::Pdf,
                    ExportFormat::Xcdx,
                    ExportFormat::Cdxml,
                    ExportFormat::Cdx,
                    ExportFormat::Molfile,
                    ExportFormat::Smiles,
                ];

                for fmt in formats {
                    let is_sel = state.format == fmt;
                    if ui.selectable_label(is_sel, fmt.name()).clicked() {
                        state.format = fmt;
                    }
                }
            });

            ui.add_space(4.0);

            // Specific options for format
            if state.format == ExportFormat::Png {
                ui.group(|ui| {
                    ui.label(RichText::new("PNG 位图图像输出选项:").strong());
                    ui.horizontal(|ui| {
                        ui.label("分辨率 (DPI):");
                        ui.selectable_value(&mut state.png_dpi, 150, "150 DPI (普通屏幕)");
                        ui.selectable_value(&mut state.png_dpi, 300, "300 DPI (期刊出版)");
                        ui.selectable_value(&mut state.png_dpi, 600, "600 DPI (高清海报)");
                    });
                    ui.checkbox(&mut state.png_transparent, "使用透明背景 (Transparent Background)");
                });
            } else if state.format == ExportFormat::Pdf {
                ui.group(|ui| {
                    ui.label(RichText::new("PDF 出版级页面布局:").strong());
                    let [w, h] = page_setup.dimensions_mm();
                    ui.label(format!("当前页面规格: {} {:.1}×{:.1} mm (缩放 {:.0}%)", page_setup.paper_size.name(), w, h, page_setup.scale_percent));
                });
            }

            ui.add_space(4.0);

            // Filename input
            ui.group(|ui| {
                ui.label(RichText::new("保存文件路径或名称:").strong());
                ui.horizontal(|ui| {
                    ui.label("文件名:");
                    ui.text_edit_singleline(&mut state.filename);
                    ui.label(format!(".{}", state.format.extension()));
                });
                let full_path = format!("test/{}.{}", state.filename, state.format.extension());
                ui.label(RichText::new(format!("保存完整路径: {}", full_path)).size(11.0).color(Color32::from_rgb(140, 150, 160)));
            });

            if let Some(err) = &state.error_msg {
                ui.label(RichText::new(format!("⚠️ {}", err)).color(Color32::from_rgb(230, 80, 80)));
            }

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("💾 开始导出并保存 (Export)").strong()).clicked() {
                    let path = format!("test/{}.{}", state.filename, state.format.extension());
                    let res: Result<(), String> = match state.format {
                        ExportFormat::Svg => {
                            let svg = crate::features::export_to_svg(mol, style);
                            File::create(&path)
                                .and_then(|mut f| f.write_all(svg.as_bytes()))
                                .map_err(|e| format!("保存 SVG 失败: {}", e))
                        }
                        ExportFormat::Png => {
                            match crate::features::export_to_png(mol, style, state.png_dpi, state.png_transparent) {
                                Ok(bytes) => {
                                    File::create(&path)
                                        .and_then(|mut f| f.write_all(&bytes))
                                        .map_err(|e| format!("保存 PNG 失败: {}", e))
                                }
                                Err(e) => Err(e),
                            }
                        }
                        ExportFormat::Pdf => {
                            match crate::features::export_to_pdf(mol, style, page_setup) {
                                Ok(bytes) => {
                                    File::create(&path)
                                        .and_then(|mut f| f.write_all(&bytes))
                                        .map_err(|e| format!("保存 PDF 失败: {}", e))
                                }
                                Err(e) => Err(e),
                            }
                        }
                        ExportFormat::Xcdx => {
                            let pkg = crate::features::XcdxPackage::from_molecule(mol.clone());
                            match crate::features::write_xcdx_package(&pkg) {
                                Ok(bytes) => {
                                    File::create(&path)
                                        .and_then(|mut f| f.write_all(&bytes))
                                        .map_err(|e| format!("保存 XCDX 失败: {}", e))
                                }
                                Err(e) => Err(e),
                            }
                        }
                        ExportFormat::Cdxml => {
                            let cdxml = crate::features::molecule_to_cdxml(mol);
                            File::create(&path)
                                .and_then(|mut f| f.write_all(cdxml.as_bytes()))
                                .map_err(|e| format!("保存 CDXML 失败: {}", e))
                        }
                        ExportFormat::Cdx => {
                            let bytes = crate::features::molecule_to_cdx(mol);
                            File::create(&path)
                                .and_then(|mut f| f.write_all(&bytes))
                                .map_err(|e| format!("保存 CDX 失败: {}", e))
                        }
                        ExportFormat::Molfile => {
                            let molfile = crate::features::export_molfile_v2000(mol, "ChemDraw-RS");
                            File::create(&path)
                                .and_then(|mut f| f.write_all(molfile.as_bytes()))
                                .map_err(|e| format!("保存 Molfile 失败: {}", e))
                        }
                        ExportFormat::Smiles => {
                            let smiles = crate::chem::molecule_to_smiles(mol);
                            File::create(&path)
                                .and_then(|mut f| f.write_all(smiles.as_bytes()))
                                .map_err(|e| format!("保存 SMILES 失败: {}", e))
                        }
                    };

                    match res {
                        Ok(()) => {
                            *status_message = format!("已成功导出至文件: {}", path);
                            state.error_msg = None;
                            state.open = false;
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
