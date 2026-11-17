//! Package Reader & Packer for .cdxpkg / .zip Plugin Bundles

use crate::error::PluginError;
use crate::manifest::PluginManifest;
use std::collections::HashMap;
use std::io::{Cursor, Read, Write};
use zip::write::SimpleFileOptions;
use zip::{ZipArchive, ZipWriter};

#[derive(Debug, Clone)]
pub struct UnpackedPlugin {
    pub manifest: PluginManifest,
    pub files: HashMap<String, Vec<u8>>,
}

/// Unpacks a .cdxpkg / .zip plugin package archive into memory
pub fn unpack_cdxpkg(bytes: &[u8]) -> Result<UnpackedPlugin, PluginError> {
    let cursor = Cursor::new(bytes);
    let mut archive = ZipArchive::new(cursor)
        .map_err(|e| PluginError::Zip(format!("Invalid zip archive: {}", e)))?;

    let mut manifest_content: Option<String> = None;
    let mut files = HashMap::new();

    for i in 0..archive.len() {
        let mut file = archive
            .by_index(i)
            .map_err(|e| PluginError::Zip(format!("Failed to read zip entry #{}: {}", i, e)))?;

        let raw_name = file
            .enclosed_name()
            .ok_or_else(|| {
                PluginError::SecurityViolation(format!(
                    "Path traversal detected in archive entry: {:?}",
                    file.name()
                ))
            })?
            .to_string_lossy()
            .replace('\\', "/");

        // Skip directories and macOS metadata
        if file.is_dir()
            || raw_name.starts_with("__MACOSX/")
            || raw_name.contains("/.")
            || raw_name.starts_with('.')
        {
            continue;
        }

        // Additional path traversal check
        if raw_name.contains("..") || raw_name.starts_with('/') || raw_name.starts_with('\\') {
            return Err(PluginError::SecurityViolation(format!(
                "Illegal path entry: {}",
                raw_name
            )));
        }

        let mut buf = Vec::new();
        file.read_to_end(&mut buf)?;

        let is_manifest = raw_name == "plugin.json"
            || raw_name == "manifest.json"
            || raw_name.ends_with("/plugin.json")
            || raw_name.ends_with("/manifest.json");

        if is_manifest {
            if let Ok(text) = String::from_utf8(buf.clone()) {
                manifest_content = Some(text);
            }
        }

        files.insert(raw_name, buf);
    }

    let manifest_str = manifest_content.ok_or_else(|| {
        PluginError::InvalidManifest("No plugin.json or manifest.json found in archive".to_string())
    })?;

    let manifest: PluginManifest = serde_json::from_str(&manifest_str)
        .map_err(|e| PluginError::InvalidManifest(format!("JSON parse error: {}", e)))?;

    Ok(UnpackedPlugin { manifest, files })
}

/// Packs a PluginManifest and asset files into a .cdxpkg byte buffer
pub fn pack_cdxpkg(
    manifest: &PluginManifest,
    extra_files: &HashMap<String, Vec<u8>>,
) -> Result<Vec<u8>, PluginError> {
    let mut buffer = Vec::new();
    {
        let mut zip = ZipWriter::new(Cursor::new(&mut buffer));
        let options = SimpleFileOptions::default()
            .compression_method(zip::CompressionMethod::Deflated);

        // 1. Write plugin.json
        zip.start_file("plugin.json", options)
            .map_err(|e| PluginError::Zip(e.to_string()))?;
        let json_bytes = serde_json::to_vec_pretty(manifest)?;
        zip.write_all(&json_bytes)?;

        // 2. Write extra files
        for (rel_path, data) in extra_files {
            let clean_path = rel_path.trim_start_matches('/').trim_start_matches('\\');
            if clean_path == "plugin.json" || clean_path == "manifest.json" {
                continue;
            }
            zip.start_file(clean_path, options)
                .map_err(|e| PluginError::Zip(e.to_string()))?;
            zip.write_all(data)?;
        }

        zip.finish().map_err(|e| PluginError::Zip(e.to_string()))?;
    }

    Ok(buffer)
}

