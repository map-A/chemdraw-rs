use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
pub enum Language {
    #[default]
    English,
    ChineseSimplified,
}

impl Language {
    pub fn name(&self) -> &'static str {
        match self {
            Language::English => "English",
            Language::ChineseSimplified => "简体中文",
        }
    }

    // Top Menus
    pub fn menu_file(&self) -> &'static str {
        match self {
            Language::English => "File",
            Language::ChineseSimplified => "文件 (F)",
        }
    }

    pub fn menu_edit(&self) -> &'static str {
        match self {
            Language::English => "Edit",
            Language::ChineseSimplified => "编辑 (E)",
        }
    }

    pub fn menu_view(&self) -> &'static str {
        match self {
            Language::English => "View",
            Language::ChineseSimplified => "视图 (V)",
        }
    }

    pub fn menu_object(&self) -> &'static str {
        match self {
            Language::English => "Object",
            Language::ChineseSimplified => "对象 (O)",
        }
    }

    pub fn menu_structure(&self) -> &'static str {
        match self {
            Language::English => "Structure",
            Language::ChineseSimplified => "结构 (S)",
        }
    }

    pub fn menu_text(&self) -> &'static str {
        match self {
            Language::English => "Text",
            Language::ChineseSimplified => "文本 (T)",
        }
    }

    pub fn menu_curves(&self) -> &'static str {
        match self {
            Language::English => "Curves",
            Language::ChineseSimplified => "曲线与图形 (C)",
        }
    }

    pub fn menu_colors(&self) -> &'static str {
        match self {
            Language::English => "Colors",
            Language::ChineseSimplified => "颜色 (K)",
        }
    }

    pub fn menu_bio(&self) -> &'static str {
        match self {
            Language::English => "Bio",
            Language::ChineseSimplified => "生物 (B)",
        }
    }

    pub fn menu_window(&self) -> &'static str {
        match self {
            Language::English => "Window",
            Language::ChineseSimplified => "窗口 (W)",
        }
    }

    pub fn menu_help(&self) -> &'static str {
        match self {
            Language::English => "Help",
            Language::ChineseSimplified => "帮助 (H)",
        }
    }

    // Common Actions
    pub fn action_new(&self) -> &'static str {
        match self {
            Language::English => "New / Clear Canvas",
            Language::ChineseSimplified => "新建 / 清空画布",
        }
    }

    pub fn action_open(&self) -> &'static str {
        match self {
            Language::English => "Open...",
            Language::ChineseSimplified => "打开文件...",
        }
    }

    pub fn action_save(&self) -> &'static str {
        match self {
            Language::English => "Save",
            Language::ChineseSimplified => "保存",
        }
    }

    pub fn action_import_smiles(&self) -> &'static str {
        match self {
            Language::English => "Import SMILES...",
            Language::ChineseSimplified => "导入 SMILES 字符...",
        }
    }

    pub fn action_export_json(&self) -> &'static str {
        match self {
            Language::English => "Export Structure (JSON)",
            Language::ChineseSimplified => "导出分子结构 (JSON)",
        }
    }

    pub fn action_export_svg(&self) -> &'static str {
        match self {
            Language::English => "Export Vector (SVG)...",
            Language::ChineseSimplified => "导出矢量图 (SVG)...",
        }
    }

    pub fn action_undo(&self) -> &'static str {
        match self {
            Language::English => "Undo",
            Language::ChineseSimplified => "撤销",
        }
    }

    pub fn action_redo(&self) -> &'static str {
        match self {
            Language::English => "Redo",
            Language::ChineseSimplified => "重做",
        }
    }

    pub fn action_cut(&self) -> &'static str {
        match self {
            Language::English => "Cut",
            Language::ChineseSimplified => "剪切",
        }
    }

    pub fn action_copy(&self) -> &'static str {
        match self {
            Language::English => "Copy",
            Language::ChineseSimplified => "复制",
        }
    }

    pub fn action_paste(&self) -> &'static str {
        match self {
            Language::English => "Paste",
            Language::ChineseSimplified => "粘贴",
        }
    }

    pub fn action_select_all(&self) -> &'static str {
        match self {
            Language::English => "Select All",
            Language::ChineseSimplified => "全选",
        }
    }

    // Structure Menu Items
    pub fn struct_clean_up(&self) -> &'static str {
        match self {
            Language::English => "Clean Up Structure (Shift+Ctrl+K)",
            Language::ChineseSimplified => "结构自动整理美化 (Shift+Ctrl+K)",
        }
    }

    pub fn struct_check(&self) -> &'static str {
        match self {
            Language::English => "Check Structure (Ctrl+Shift+V)",
            Language::ChineseSimplified => "检查化学结构完整性 (Ctrl+Shift+V)",
        }
    }

    pub fn struct_predict_1h_nmr(&self) -> &'static str {
        match self {
            Language::English => "Predict 1H-NMR Shifts",
            Language::ChineseSimplified => "预测 1H-NMR 氢谱化学位移",
        }
    }

    pub fn struct_predict_13c_nmr(&self) -> &'static str {
        match self {
            Language::English => "Predict 13C-NMR Shifts",
            Language::ChineseSimplified => "预测 13C-NMR 碳谱化学位移",
        }
    }

    pub fn struct_name_to_struct(&self) -> &'static str {
        match self {
            Language::English => "Convert Name to Structure...",
            Language::ChineseSimplified => "名称转结构 (Name-to-Structure)...",
        }
    }

    pub fn struct_struct_to_name(&self) -> &'static str {
        match self {
            Language::English => "Convert Structure to Name",
            Language::ChineseSimplified => "结构转化学名称 (Structure-to-Name)",
        }
    }

    pub fn struct_expand_label(&self) -> &'static str {
        match self {
            Language::English => "Expand Generic Label (Ph, Et, Ac...)",
            Language::ChineseSimplified => "展开基团缩写缩略标签 (Ph, Et, Ac...)",
        }
    }

    // Object Menu Items
    pub fn obj_rotate_cw(&self) -> &'static str {
        match self {
            Language::English => "Rotate 90° Clockwise",
            Language::ChineseSimplified => "顺时针旋转 90°",
        }
    }

    pub fn obj_rotate_ccw(&self) -> &'static str {
        match self {
            Language::English => "Rotate 90° Counter-Clockwise",
            Language::ChineseSimplified => "逆时针旋转 90°",
        }
    }

    pub fn obj_flip_h(&self) -> &'static str {
        match self {
            Language::English => "Flip Horizontal",
            Language::ChineseSimplified => "水平镜像翻转",
        }
    }

    pub fn obj_flip_v(&self) -> &'static str {
        match self {
            Language::English => "Flip Vertical",
            Language::ChineseSimplified => "垂直镜像翻转",
        }
    }

    pub fn obj_align_left(&self) -> &'static str {
        match self {
            Language::English => "Align Left",
            Language::ChineseSimplified => "左对齐",
        }
    }

    pub fn obj_align_center(&self) -> &'static str {
        match self {
            Language::English => "Align Center",
            Language::ChineseSimplified => "居中对齐",
        }
    }

    pub fn obj_group(&self) -> &'static str {
        match self {
            Language::English => "Group (Ctrl+G)",
            Language::ChineseSimplified => "组合编组 (Ctrl+G)",
        }
    }

    pub fn obj_ungroup(&self) -> &'static str {
        match self {
            Language::English => "Ungroup (Ctrl+Shift+G)",
            Language::ChineseSimplified => "取消编组 (Ctrl+Shift+G)",
        }
    }

    // View Modes
    pub fn mode_2d_sketch(&self) -> &'static str {
        match self {
            Language::English => "2D Chemical Sketch",
            Language::ChineseSimplified => "二维平面绘图 (2D)",
        }
    }

    pub fn mode_3d_viewer(&self) -> &'static str {
        match self {
            Language::English => "3D Ball & Stick Model",
            Language::ChineseSimplified => "三维球棍模型 (3D)",
        }
    }

    pub fn panel_info_title(&self) -> &'static str {
        match self {
            Language::English => "Molecule Properties",
            Language::ChineseSimplified => "分子属性检查器",
        }
    }

    pub fn label_formula(&self) -> &'static str {
        match self {
            Language::English => "Formula:",
            Language::ChineseSimplified => "分子式:",
        }
    }

    pub fn label_mw(&self) -> &'static str {
        match self {
            Language::English => "Mol. Weight:",
            Language::ChineseSimplified => "摩尔质量:",
        }
    }

    pub fn label_smiles(&self) -> &'static str {
        match self {
            Language::English => "SMILES Code:",
            Language::ChineseSimplified => "SMILES 编码:",
        }
    }

    pub fn label_tools(&self) -> &'static str {
        match self {
            Language::English => "TOOLS",
            Language::ChineseSimplified => "绘图工具箱",
        }
    }

    pub fn label_elements(&self) -> &'static str {
        match self {
            Language::English => "ELEMENT",
            Language::ChineseSimplified => "常用元素",
        }
    }
}
