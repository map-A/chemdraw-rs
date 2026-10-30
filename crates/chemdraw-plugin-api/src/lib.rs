use serde::{Deserialize, Serialize};
pub mod package;
pub use package::{pack_plugin_package, unpack_plugin_package, PluginPackage};

/// 插件元信息描述
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct PluginManifest {
    pub id: String,
    pub name: String,
    pub version: String,
    pub description: String,
    pub author: String,
}

/// 菜单贡献条目描述
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MenuContribution {
    /// 菜单层级路径，例如 `["File"]`, `["Edit", "Copy As"]`, `["Structure", "Validation"]`
    pub menu_path: Vec<String>,
    /// 触发的唯一命令 ID
    pub command_id: String,
    /// 显示在菜单上的文案标签
    pub label: String,
    /// 快捷键提示（例如 "CmdOrCtrl+N", "CmdOrCtrl+K"）
    pub shortcut: Option<String>,
    /// 排序权重（数值越小排越前）
    pub order: i32,
    /// 是否为分割线
    pub is_separator: bool,
}

impl MenuContribution {
    pub fn new(menu: &[&str], id: &str, label: &str, order: i32) -> Self {
        Self {
            menu_path: menu.iter().map(|s| s.to_string()).collect(),
            command_id: id.to_string(),
            label: label.to_string(),
            shortcut: None,
            order,
            is_separator: false,
        }
    }

    pub fn with_shortcut(mut self, shortcut: &str) -> Self {
        self.shortcut = Some(shortcut.to_string());
        self
    }

    pub fn separator(menu: &[&str], order: i32) -> Self {
        Self {
            menu_path: menu.iter().map(|s| s.to_string()).collect(),
            command_id: String::new(),
            label: String::new(),
            shortcut: None,
            order,
            is_separator: true,
        }
    }
}

/// 文件对话框过滤描述
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FileFilter {
    pub name: String,
    pub extensions: Vec<String>,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
pub enum FileDialogType {
    Open,
    Save,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FileDialogRequest {
    pub dialog_type: FileDialogType,
    pub title: String,
    pub filters: Vec<FileFilter>,
    pub default_name: Option<String>,
}

/// 宿主传递给 Wasm 插件的执行上下文
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct CommandContext {
    pub command_id: String,
    /// 画布当前分子的 JSON 序列化拓扑
    pub active_molecule_json: Option<String>,
    /// 当前选中的原子 ID 列表
    pub selected_atom_ids: Vec<usize>,
    /// 当前选中的化学键 ID 列表
    pub selected_bond_ids: Vec<usize>,
    /// 打开/保存时传入的文件路径
    pub file_path: Option<String>,
    /// 打开/读取时传入的文本内容
    pub file_content: Option<String>,
    /// 自定义参数（例如输入 SMILES 或缩放比例）
    pub args: Option<String>,
}

/// 插件若需在宿主弹出信息/分析窗口
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WindowData {
    pub title: String,
    pub content: String,
}

/// Wasm 插件执行后返回给宿主的指令与状态
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct CommandResult {
    pub success: bool,
    /// 提示信息（在状态栏或 Toast 气泡显示）
    pub toast_message: Option<String>,
    /// 插件若修改了分子拓扑，返回最新的分子 JSON
    pub modified_molecule_json: Option<String>,
    /// 写入系统剪贴板的内容
    pub clipboard_text: Option<String>,
    /// 插件若请求弹出打开/保存对话框
    pub request_file_dialog: Option<FileDialogRequest>,
    /// 弹出分析窗口数据（如 NMR、化学计量报告等）
    pub modal_window: Option<WindowData>,
    /// 宿主 UI 行为触发（如 "canvas_fit_screen", "toggle_grid", "toggle_3d"）
    pub host_action: Option<String>,
}

impl CommandResult {
    pub fn ok() -> Self {
        Self {
            success: true,
            ..Default::default()
        }
    }

    pub fn err(msg: &str) -> Self {
        Self {
            success: false,
            toast_message: Some(msg.to_string()),
            ..Default::default()
        }
    }

    pub fn with_toast(mut self, msg: &str) -> Self {
        self.toast_message = Some(msg.to_string());
        self
    }

    pub fn with_molecule_json(mut self, json: String) -> Self {
        self.modified_molecule_json = Some(json);
        self
    }

    pub fn with_clipboard(mut self, text: String) -> Self {
        self.clipboard_text = Some(text);
        self
    }

    pub fn with_host_action(mut self, action: &str) -> Self {
        self.host_action = Some(action.to_string());
        self
    }

    pub fn with_modal_window(mut self, title: &str, content: &str) -> Self {
        self.modal_window = Some(WindowData {
            title: title.to_string(),
            content: content.to_string(),
        });
        self
    }
}

impl CommandResult {
    pub fn with_file_dialog(mut self, req: FileDialogRequest) -> Self {
        self.request_file_dialog = Some(req);
        self
    }
}
