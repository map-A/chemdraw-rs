//! Plugin Registry and Lifecycle Management Engine

use crate::error::PluginError;
use crate::manifest::{PluginManifest, PluginMenuContribution, PluginToolbarContribution};
use crate::package::unpack_cdxpkg;
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap};
use std::fs;
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InstalledPlugin {
    pub manifest: PluginManifest,
    pub dir_path: PathBuf,
    pub enabled: bool,
    pub installed_at: u64,
    pub is_builtin: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
struct SavedRegistryState {
    pub plugins: HashMap<String, bool>, // plugin_id -> enabled
}

pub struct PluginRegistry {
    plugins: BTreeMap<String, InstalledPlugin>,
    user_dir: PathBuf,
    builtin_dirs: Vec<PathBuf>,
}

impl PluginRegistry {
    pub fn new(user_dir: PathBuf, builtin_dirs: Vec<PathBuf>) -> Self {
        Self {
            plugins: BTreeMap::new(),
            user_dir,
            builtin_dirs,
        }
    }

    /// Standard default constructor pointing to ~/.chemdraw/plugins
    pub fn default_user_setup() -> Self {
        let home = std::env::var("HOME").unwrap_or_else(|_| ".".to_string());
        let user_dir = PathBuf::from(home).join(".chemdraw").join("plugins");
        let builtin_dirs = vec![
            PathBuf::from("plugins"),
            PathBuf::from("../plugins"),
            PathBuf::from("../../plugins"),
        ];
        Self::new(user_dir, builtin_dirs)
    }

    /// Scans both builtin directories and user installed directory
    pub fn scan_all(&mut self) -> Result<usize, PluginError> {
        self.plugins.clear();
        let saved_states = self.load_state().unwrap_or_default();

        // 1. Scan builtin directories
        let builtin_dirs = self.builtin_dirs.clone();
        for b_dir in &builtin_dirs {
            if b_dir.exists() && b_dir.is_dir() {
                self.scan_directory(b_dir, true, &saved_states);
            }
        }

        // 2. Scan user directory
        if self.user_dir.exists() && self.user_dir.is_dir() {
            self.scan_directory(&self.user_dir.clone(), false, &saved_states);
        }

        Ok(self.plugins.len())
    }

    fn scan_directory(&mut self, dir: &Path, is_builtin: bool, saved_states: &HashMap<String, bool>) {
        let entries = match fs::read_dir(dir) {
            Ok(e) => e,
            Err(_) => return,
        };

        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_dir() {
                let manifest_path = path.join("plugin.json");
                if manifest_path.exists() {
                    if let Ok(manifest_str) = fs::read_to_string(&manifest_path) {
                        if let Ok(manifest) = serde_json::from_str::<PluginManifest>(&manifest_str) {
                            let id = manifest.id.clone();
                            let enabled = saved_states.get(&id).copied().unwrap_or(true);
                            self.plugins.insert(
                                id,
                                InstalledPlugin {
                                    manifest,
                                    dir_path: path,
                                    enabled,
                                    installed_at: 0,
                                    is_builtin,
                                },
                            );
                        }
                    }
                }
            }
        }
    }

    /// Installs a .cdxpkg archive into user_dir and enables it
    pub fn install_package(&mut self, package_bytes: &[u8]) -> Result<PluginManifest, PluginError> {
        let unpacked = unpack_cdxpkg(package_bytes)?;
        let manifest = unpacked.manifest;
        let plugin_id = manifest.id.clone();

        let target_dir = self.user_dir.join(&plugin_id);
        if target_dir.exists() {
            fs::remove_dir_all(&target_dir)?;
        }
        fs::create_dir_all(&target_dir)?;

        // Write all unpacked files
        for (rel_path, data) in unpacked.files {
            let out_file = target_dir.join(rel_path);
            if let Some(parent) = out_file.parent() {
                fs::create_dir_all(parent)?;
            }
            fs::write(out_file, data)?;
        }

        // Record timestamp
        let now = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        self.plugins.insert(
            plugin_id.clone(),
            InstalledPlugin {
                manifest: manifest.clone(),
                dir_path: target_dir,
                enabled: true,
                installed_at: now,
                is_builtin: false,
            },
        );

        self.save_state()?;
        Ok(manifest)
    }

    /// Uninstalls a user plugin
    pub fn uninstall(&mut self, plugin_id: &str) -> Result<(), PluginError> {
        let plugin = self
            .plugins
            .get(plugin_id)
            .ok_or_else(|| PluginError::NotFound(plugin_id.to_string()))?;

        if plugin.is_builtin {
            return Err(PluginError::InstallFailed(
                "Cannot uninstall builtin system plugin".to_string(),
            ));
        }

        let dir = plugin.dir_path.clone();
        if dir.exists() {
            fs::remove_dir_all(&dir)?;
        }

        self.plugins.remove(plugin_id);
        self.save_state()?;
        Ok(())
    }

    /// Toggle plugin enabled status
    pub fn set_enabled(&mut self, plugin_id: &str, enabled: bool) -> Result<(), PluginError> {
        let plugin = self
            .plugins
            .get_mut(plugin_id)
            .ok_or_else(|| PluginError::NotFound(plugin_id.to_string()))?;

        plugin.enabled = enabled;
        let _ = self.save_state();
        Ok(())
    }

    pub fn set_user_dir(&mut self, dir: PathBuf) {
        self.user_dir = dir;
    }

    fn state_file_path(&self) -> PathBuf {
        self.user_dir.join("installed_plugins.json")
    }

    pub fn save_state(&self) -> Result<(), PluginError> {
        if let Err(e) = fs::create_dir_all(&self.user_dir) {
            tracing::warn!("Failed to create user plugins directory {:?}: {}", self.user_dir, e);
            return Ok(());
        }

        let mut map = HashMap::new();
        for (id, p) in &self.plugins {
            map.insert(id.clone(), p.enabled);
        }

        let state = SavedRegistryState { plugins: map };
        let json_str = serde_json::to_string_pretty(&state)?;
        if let Err(e) = fs::write(self.state_file_path(), json_str) {
            tracing::warn!("Failed to save installed plugins state to {:?}: {}", self.state_file_path(), e);
        }
        Ok(())
    }

    pub fn load_state(&self) -> Result<HashMap<String, bool>, PluginError> {
        let path = self.state_file_path();
        if !path.exists() {
            return Ok(HashMap::new());
        }

        let content = fs::read_to_string(path)?;
        let state: SavedRegistryState = serde_json::from_str(&content)?;
        Ok(state.plugins)
    }

    // Query Methods
    pub fn all_plugins(&self) -> Vec<&InstalledPlugin> {
        self.plugins.values().collect()
    }

    pub fn enabled_plugins(&self) -> Vec<&InstalledPlugin> {
        self.plugins.values().filter(|p| p.enabled).collect()
    }

    pub fn get_plugin(&self, id: &str) -> Option<&InstalledPlugin> {
        self.plugins.get(id)
    }

    /// Directly registers or updates an in-memory plugin entry
    pub fn register_plugin(&mut self, plugin: InstalledPlugin) {
        self.plugins.insert(plugin.manifest.id.clone(), plugin);
    }

    /// Aggregates all menu contributions from all currently enabled plugins
    pub fn active_menu_contributions(&self) -> Vec<PluginMenuContribution> {
        let mut result = Vec::new();
        for p in self.enabled_plugins() {
            result.extend(p.manifest.contributes.menus.clone());
        }
        result.sort_by_key(|m| m.order);
        result
    }

    /// Aggregates all toolbar contributions from all currently enabled plugins
    pub fn active_toolbar_contributions(&self) -> Vec<PluginToolbarContribution> {
        let mut result = Vec::new();
        for p in self.enabled_plugins() {
            result.extend(p.manifest.contributes.toolbars.clone());
        }
        result
    }
}
