use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use crate::backend::page_setup::PageSetup;
use crate::backend::pdf_export::export_to_pdf;
use std::fs::File;
use std::io::Write;
#[cfg(not(target_arch = "wasm32"))] use std::process::Command;

/// Print service supporting operating system print queues and preview spools
pub struct PrintService;

impl PrintService {
    /// Generates print PDF and triggers system print or spool
    pub fn execute_print(
        mol: &Molecule,
        style: &ChemicalStyle,
        page: &PageSetup,
        job_title: &str,
    ) -> Result<String, String> {
        let pdf_data = export_to_pdf(mol, style, page)?;

        // Write to temporary spool file
        let spool_path = format!("test/spool_{}.pdf", job_title.replace(' ', "_"));
        let mut file = File::create(&spool_path)
            .map_err(|e| format!("无法创建打印缓冲文件 '{}': {}", spool_path, e))?;
        file.write_all(&pdf_data)
            .map_err(|e| format!("写入打印缓冲文件失败: {}", e))?;

        // On macOS: attempt lpr or open Preview
        #[cfg(target_os = "macos")]
        {
            if let Ok(status) = Command::new("lpr").arg(&spool_path).status()
                && status.success() {
                    return Ok(format!("已成功提交打印任务至默认系统打印机 (Spool: {})", spool_path));
                }
            // Fallback to launching Preview app for print dialog
            let _ = Command::new("open").arg("-a").arg("Preview").arg(&spool_path).spawn();
            return Ok(format!("已生成打印排版文件并在系统预览中打开准备打印: {}", spool_path));
        }

        #[cfg(target_os = "linux")]
        {
            if let Ok(status) = Command::new("lpr").arg(&spool_path).status() {
                if status.success() {
                    return Ok(format!("已提交打印作业至 CUPS 打印系统: {}", spool_path));
                }
            }
            let _ = Command::new("xdg-open").arg(&spool_path).spawn();
            return Ok(format!("已生成打印排版 PDF: {}", spool_path));
        }

        #[cfg(target_os = "windows")]
        {
            return Ok(format!("已生成符合页面布局的出版打印文件: {}", spool_path));
        }

        #[allow(unreachable_code)]
        Ok(format!("打印文件已输出: {}", spool_path))
    }
}
