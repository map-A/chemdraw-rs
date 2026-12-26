use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::io::{Cursor, Read, Write};
use zip::write::SimpleFileOptions;
use zip::{ZipArchive, ZipWriter};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PluginPackage {
    pub manifest_json: String,
    pub files: HashMap<String, String>,
}

/// Unpack a plugin package archive (.zip / .cdxpkg)
pub fn unpack_plugin_package(bytes: &[u8]) -> Result<PluginPackage, String> {
    let cursor = Cursor::new(bytes);
    let mut archive =
        ZipArchive::new(cursor).map_err(|e| format!("无法解压插件包 (无效 ZIP 容器): {}", e))?;

    let mut manifest_candidate: Option<(usize, String)> = None; // (depth, content)
    let mut files = HashMap::new();

    for i in 0..archive.len() {
        let mut file = archive
            .by_index(i)
            .map_err(|e| format!("解压插件包条目失败: {}", e))?;
        let raw_name = file.name().map_err(|e| e.to_string())?.replace('\\', "/");

        // Skip directories and macOS metadata
        if file.is_dir()
            || raw_name.starts_with("__MACOSX/")
            || raw_name.contains("/.")
            || raw_name.starts_with('.')
        {
            continue;
        }

        let mut buffer = Vec::new();
        file.read_to_end(&mut buffer)
            .map_err(|e| format!("读取插件条目 {} 失败: {}", raw_name, e))?;

        let is_manifest = raw_name == "plugin.json"
            || raw_name == "manifest.json"
            || raw_name.ends_with("/plugin.json")
            || raw_name.ends_with("/manifest.json");

        if let Ok(text) = String::from_utf8(buffer.clone()) {
            if is_manifest {
                let depth = raw_name.matches('/').count();
                if manifest_candidate
                    .as_ref()
                    .map_or(true, |(d, _)| depth < *d)
                {
                    manifest_candidate = Some((depth, text.clone()));
                }
            }

            // Also insert stripped path if inside a root subfolder
            if let Some(pos) = raw_name.find('/') {
                let stripped = &raw_name[pos + 1..];
                if !stripped.is_empty() {
                    files.insert(stripped.to_string(), text.clone());
                }
            }
            files.insert(raw_name, text);
        }
    }

    let manifest = manifest_candidate
        .map(|(_, text)| text)
        .ok_or_else(|| "插件包缺失核心 plugin.json 清单文件".to_string())?;

    Ok(PluginPackage {
        manifest_json: manifest,
        files,
    })
}

/// Pack a plugin manifest and files into a standard .zip archive byte array
pub fn pack_plugin_package(
    manifest_json: &str,
    files: &HashMap<String, String>,
) -> Result<Vec<u8>, String> {
    let mut buffer = Vec::new();
    {
        let mut writer = ZipWriter::new(Cursor::new(&mut buffer));
        let options =
            SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);

        writer
            .start_file("plugin.json", options)
            .map_err(|e| format!("写入 plugin.json 失败: {}", e))?;
        writer
            .write_all(manifest_json.as_bytes())
            .map_err(|e| format!("写入 plugin.json 数据失败: {}", e))?;

        for (name, content) in files {
            if name == "plugin.json" {
                continue;
            }
            writer
                .start_file(name, options)
                .map_err(|e| format!("写入文件 {} 失败: {}", name, e))?;
            writer
                .write_all(content.as_bytes())
                .map_err(|e| format!("写入数据 {} 失败: {}", name, e))?;
        }

        writer
            .finish()
            .map_err(|e| format!("完成 ZIP 打包失败: {}", e))?;
    }
    Ok(buffer)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_pack_and_unpack_plugin() {
        let manifest = r#"{"id":"test.plugin","name":"Test Plugin","version":"1.0.0"}"#;
        let mut files = HashMap::new();
        files.insert("README.md".to_string(), "# Test Plugin".to_string());

        let zip_bytes = pack_plugin_package(manifest, &files).expect("pack failed");
        assert!(!zip_bytes.is_empty());

        let package = unpack_plugin_package(&zip_bytes).expect("unpack failed");
        assert_eq!(package.manifest_json, manifest);
        assert_eq!(
            package.files.get("README.md").map(|s| s.as_str()),
            Some("# Test Plugin")
        );
    }
}
