//! Streamlined ChemDraw-GPUI Plugin Manifest Schema

use std::collections::HashMap;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginManifest {
    /// Unique identifier (e.g. "chemdraw.plugin.biodraw")
    pub id: String,
    /// Human readable display name
    pub name: String,
    /// Semantic version (e.g. "1.0.0")
    pub version: String,
    /// Brief description
    pub description: String,
    /// Author / Team
    #[serde(default)]
    pub author: Option<String>,
    /// Classification category
    #[serde(default)]
    pub category: PluginCategory,
    /// Optional Wasm sandbox entry point file (e.g. "plugin.wasm")
    #[serde(default)]
    pub entry_wasm: Option<String>,
    /// Declarative extension points
    #[serde(default)]
    pub contributes: PluginContributes,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
#[serde(rename_all = "lowercase")]
pub enum PluginCategory {
    #[default]
    General,
    Toolbar,
    Algorithm,
    Window,
    #[serde(rename = "languagepack", alias = "language_pack", alias = "language")]
    LanguagePack,
    #[serde(rename = "theme")]
    Theme,
}

impl PluginCategory {
    pub fn display_label(&self) -> &'static str {
        match self {
            Self::General => "常规扩展 (General)",
            Self::Toolbar => "绘图工具箱 (Toolbars)",
            Self::Algorithm => "计算算法 (Algorithms)",
            Self::Window => "辅助视窗 (Windows)",
            Self::LanguagePack => "语言包 (Language Pack)",
            Self::Theme => "主题包 (Theme)",
        }
    }
}

#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginContributes {
    #[serde(default)]
    pub menus: Vec<PluginMenuContribution>,
    #[serde(default)]
    pub toolbars: Vec<PluginToolbarContribution>,
    #[serde(default)]
    pub panels: Vec<PluginPanelContribution>,
    #[serde(default)]
    pub commands: Vec<PluginCommandContribution>,
    /// Optional language contribution for language pack plugins
    #[serde(default)]
    pub language: Option<PluginLanguageContribution>,
    /// Optional themes contribution for theme plugins
    #[serde(default)]
    pub themes: Vec<PluginThemeContribution>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginLanguageContribution {
    /// Locale identifier (e.g. "zh-CN", "ja-JP", "de-DE")
    pub locale: String,
    /// Human readable language name (e.g. "简体中文 (Simplified Chinese)")
    pub label: String,
    /// Key-value dictionary of localized translation strings
    #[serde(default)]
    pub translations: HashMap<String, String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginThemeContribution {
    /// Unique theme identifier (e.g. "chemdraw-dark", "chemdraw-light", "monokai")
    pub id: String,
    /// Theme display label (e.g. "ChemDraw Dark", "ChemDraw Light")
    pub label: String,
    /// UI base theme variant: "dark" or "light"
    #[serde(default = "default_ui_theme")]
    pub ui_theme: String,
}

fn default_ui_theme() -> String {
    "dark".to_string()
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginMenuContribution {
    /// Menu path hierarchy, e.g. `["View", "Toolbars"]`
    pub menu_path: Vec<String>,
    /// Unique command identifier triggered by this menu item
    pub command_id: String,
    /// Menu item display label
    pub label: String,
    /// Optional keyboard shortcut, e.g. "Cmd+Shift+K"
    #[serde(default)]
    pub shortcut: Option<String>,
    /// Sort order (smaller numbers appear earlier)
    #[serde(default)]
    pub order: i32,
    /// Whether this item is a visual separator
    #[serde(default)]
    pub is_separator: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct PluginToolbarContribution {
    /// Unique toolbar identifier, e.g. "biodraw"
    pub id: String,
    /// Toolbar display title, e.g. "BioDraw 生物绘制"
    pub title: String,
    /// Optional icon asset or name
    #[serde(default)]
    pub icon: Option<String>,
    /// Default floating width in pixels
    #[serde(default)]
    pub default_width: Option<f32>,
    /// Sub-categories for tertiary flyout menus
    #[serde(default)]
    pub categories: Vec<ToolbarSubCategory>,
}

impl Eq for PluginToolbarContribution {}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct ToolbarSubCategory {
    pub id: String,
    pub name: String,
    #[serde(default)]
    pub count: Option<usize>,
    #[serde(default)]
    pub template_file: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginPanelContribution {
    pub id: String,
    pub title: String,
    /// Dock target: "sidebar-left" | "bottom" | "sidebar-right"
    pub slot: String,
    #[serde(default)]
    pub icon: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct PluginCommandContribution {
    pub id: String,
    pub title: String,
    #[serde(default)]
    pub description: Option<String>,
    #[serde(default)]
    pub handler: Option<String>,
}

