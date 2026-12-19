use tauri::menu::{CheckMenuItemBuilder, MenuBuilder, MenuItemBuilder, SubmenuBuilder};

#[derive(Debug, Clone, serde::Deserialize, serde::Serialize)]
pub struct FrontendMenuItemNode {
    pub id: String,
    pub label: String,
    #[serde(alias = "commandId", alias = "command_id", default)]
    pub command_id: Option<String>,
    pub shortcut: Option<String>,
    pub order: Option<f64>,
    #[serde(rename = "type", default)]
    pub item_type: Option<String>,
    pub checked: Option<bool>,
    pub disabled: Option<bool>,
    pub children: Option<Vec<FrontendMenuItemNode>>,
}

#[derive(Debug, Clone, serde::Deserialize)]
struct RawJsonMenuItem {
    pub slot: String,
    #[serde(default)]
    pub path: Option<Vec<String>>,
    pub id: String,
    #[serde(alias = "commandId", default)]
    pub command_id: Option<String>,
    pub label: String,
    pub shortcut: Option<String>,
    pub order: Option<f64>,
    #[serde(rename = "type", default)]
    pub item_type: Option<String>,
}

pub fn load_bundled_menu_nodes() -> Vec<FrontendMenuItemNode> {
    const FILE_JSON: &str = include_str!("../../frontend/src/menus/data/fileMenu.json");
    const EDIT_JSON: &str = include_str!("../../frontend/src/menus/data/editMenu.json");
    const VIEW_JSON: &str = include_str!("../../frontend/src/menus/data/viewMenu.json");
    const OBJECT_JSON: &str = include_str!("../../frontend/src/menus/data/objectMenu.json");
    const STRUCT_JSON: &str = include_str!("../../frontend/src/menus/data/structureMenu.json");
    const HELP_JSON: &str = include_str!("../../frontend/src/menus/data/helpMenu.json");

    let mut raw_items: Vec<RawJsonMenuItem> = Vec::new();
    for content in [
        FILE_JSON,
        EDIT_JSON,
        VIEW_JSON,
        OBJECT_JSON,
        STRUCT_JSON,
        HELP_JSON,
    ] {
        if let Ok(items) = serde_json::from_str::<Vec<RawJsonMenuItem>>(content) {
            raw_items.extend(items);
        }
    }

    fn format_label(raw: &str) -> String {
        if raw.starts_with("menu.") {
            let part = raw.split('.').last().unwrap_or(raw);
            let mut words = Vec::new();
            for seg in part.split('_') {
                if !seg.is_empty() {
                    let mut chars = seg.chars();
                    if let Some(ch) = chars.next() {
                        let first = ch.to_uppercase().to_string();
                        words.push(format!("{}{}", first, chars.as_str()));
                    }
                }
            }
            words.join(" ")
        } else {
            raw.to_string()
        }
    }

    let slot_definitions = [
        ("File", "文件 (File)", 10.0),
        ("Edit", "编辑 (Edit)", 20.0),
        ("View", "视图 (View)", 30.0),
        ("Object", "对象 (Object)", 40.0),
        ("Structure", "结构 (Structure)", 50.0),
        ("Help", "帮助 (Help)", 70.0),
    ];

    let mut root_nodes: Vec<FrontendMenuItemNode> = Vec::new();

    for (slot_id, slot_label, slot_order) in slot_definitions {
        let slot_items: Vec<&RawJsonMenuItem> = raw_items
            .iter()
            .filter(|it| it.slot.eq_ignore_ascii_case(slot_id))
            .collect();

        let mut children: Vec<FrontendMenuItemNode> = Vec::new();
        let mut submenus: std::collections::BTreeMap<String, Vec<FrontendMenuItemNode>> =
            std::collections::BTreeMap::new();

        for item in slot_items {
            let node = FrontendMenuItemNode {
                id: item.id.clone(),
                label: format_label(&item.label),
                command_id: item.command_id.clone().or_else(|| Some(item.id.clone())),
                shortcut: item.shortcut.clone(),
                order: item.order,
                item_type: item.item_type.clone(),
                checked: None,
                disabled: None,
                children: None,
            };

            if let Some(ref path) = item.path {
                if let Some(first_sub) = path.first() {
                    let sub_name = format_label(first_sub);
                    submenus.entry(sub_name).or_default().push(node);
                    continue;
                }
            }
            children.push(node);
        }

        for (sub_name, mut sub_items) in submenus {
            sub_items.sort_by(|a, b| {
                a.order
                    .unwrap_or(50.0)
                    .partial_cmp(&b.order.unwrap_or(50.0))
                    .unwrap_or(std::cmp::Ordering::Equal)
            });
            let submenu_order = sub_items.first().and_then(|i| i.order).unwrap_or(30.0);
            children.push(FrontendMenuItemNode {
                id: format!("{}.{}", slot_id, sub_name.to_lowercase().replace(' ', "_")),
                label: sub_name,
                command_id: None,
                shortcut: None,
                order: Some(submenu_order),
                item_type: Some("normal".to_string()),
                checked: None,
                disabled: None,
                children: Some(sub_items),
            });
        }

        children.sort_by(|a, b| {
            a.order
                .unwrap_or(50.0)
                .partial_cmp(&b.order.unwrap_or(50.0))
                .unwrap_or(std::cmp::Ordering::Equal)
        });

        root_nodes.push(FrontendMenuItemNode {
            id: slot_id.to_string(),
            label: slot_label.to_string(),
            command_id: None,
            shortcut: None,
            order: Some(slot_order),
            item_type: Some("normal".to_string()),
            checked: None,
            disabled: None,
            children: Some(children),
        });
    }

    root_nodes
}

pub fn build_submenu_recursive<R: tauri::Runtime>(
    handle: &tauri::AppHandle<R>,
    node: &FrontendMenuItemNode,
    used_ids: &mut std::collections::HashSet<String>,
) -> Result<tauri::menu::Submenu<R>, tauri::Error> {
    let mut builder = SubmenuBuilder::new(handle, &node.label);
    if let Some(children) = &node.children {
        for child in children {
            if child.item_type.as_deref() == Some("separator") || child.label.trim().is_empty() {
                builder = builder.separator();
                continue;
            }

            if let Some(sub_children) = &child.children {
                if !sub_children.is_empty() {
                    match build_submenu_recursive(handle, child, used_ids) {
                        Ok(sub) => {
                            builder = builder.item(&sub);
                        }
                        Err(err) => {
                            log::warn!("跳过构建子菜单 [{}]: {}", child.label, err);
                        }
                    }
                    continue;
                }
            }

            // Deduplicate ID across the menu hierarchy to prevent muda::Error::AlreadyExists
            let raw_id = if child.id.is_empty() {
                child
                    .command_id
                    .clone()
                    .unwrap_or_else(|| format!("menu_item_{}", used_ids.len()))
            } else {
                child.id.clone()
            };

            let mut effective_id = raw_id.clone();
            if used_ids.contains(&effective_id) {
                let mut counter = 2;
                while used_ids.contains(&format!("{}__{}", effective_id, counter)) {
                    counter += 1;
                }
                effective_id = format!("{}__{}", effective_id, counter);
                log::warn!(
                    "菜单项 ID 重复，已自动去重: '{}' -> '{}'",
                    raw_id,
                    effective_id
                );
            }
            used_ids.insert(effective_id.clone());

            let clean_shortcut = child.shortcut.as_ref().and_then(|sc| {
                let s = sc.trim();
                if !s.is_empty() && !s.ends_with('+') {
                    Some(s.to_string())
                } else {
                    None
                }
            });

            if child.item_type.as_deref() == Some("checkbox") {
                let mut b = CheckMenuItemBuilder::with_id(&effective_id, &child.label);
                if let Some(sc) = &clean_shortcut {
                    b = b.accelerator(sc);
                }
                b = b.checked(child.checked.unwrap_or(false));
                if child.disabled == Some(true) {
                    b = b.enabled(false);
                }
                match b.build(handle) {
                    Ok(item) => {
                        builder = builder.item(&item);
                    }
                    Err(err) => {
                        log::warn!(
                            "构建勾选菜单项 [{}] 失败: {}，尝试降级无快捷键构建",
                            effective_id,
                            err
                        );
                        let mut fallback =
                            CheckMenuItemBuilder::with_id(&effective_id, &child.label);
                        fallback = fallback.checked(child.checked.unwrap_or(false));
                        if child.disabled == Some(true) {
                            fallback = fallback.enabled(false);
                        }
                        if let Ok(item) = fallback.build(handle) {
                            builder = builder.item(&item);
                        }
                    }
                }
            } else {
                let mut b = MenuItemBuilder::with_id(&effective_id, &child.label);
                if let Some(sc) = &clean_shortcut {
                    b = b.accelerator(sc);
                }
                if child.disabled == Some(true) {
                    b = b.enabled(false);
                }
                match b.build(handle) {
                    Ok(item) => {
                        builder = builder.item(&item);
                    }
                    Err(err) => {
                        log::warn!(
                            "构建普通菜单项 [{}] 失败: {}，尝试降级无快捷键构建",
                            effective_id,
                            err
                        );
                        let mut fallback = MenuItemBuilder::with_id(&effective_id, &child.label);
                        if child.disabled == Some(true) {
                            fallback = fallback.enabled(false);
                        }
                        if let Ok(item) = fallback.build(handle) {
                            builder = builder.item(&item);
                        }
                    }
                }
            }
        }
    }
    builder.build()
}

pub fn find_menu_item<R: tauri::Runtime>(
    menu: &tauri::menu::Menu<R>,
    id: &str,
) -> Option<tauri::menu::MenuItemKind<R>> {
    fn search_items<R: tauri::Runtime>(
        items: Vec<tauri::menu::MenuItemKind<R>>,
        id: &str,
    ) -> Option<tauri::menu::MenuItemKind<R>> {
        for item in items {
            if item.id().0 == id {
                return Some(item);
            }
            if let Some(sub) = item.as_submenu() {
                if let Ok(sub_items) = sub.items() {
                    if let Some(found) = search_items(sub_items, id) {
                        return Some(found);
                    }
                }
            }
        }
        None
    }
    menu.items().ok().and_then(|items| search_items(items, id))
}

#[tauri::command]
pub fn sync_menu_item_checked(
    app: tauri::AppHandle,
    id: String,
    checked: bool,
) -> Result<(), String> {
    if let Some(menu) = app.menu() {
        if let Some(item) = find_menu_item(&menu, &id) {
            if let Some(check_item) = item.as_check_menuitem() {
                let _ = check_item.set_checked(checked);
            }
        }
    }
    Ok(())
}

#[tauri::command]
pub fn sync_native_menu(
    app: tauri::AppHandle,
    menu_nodes: Vec<FrontendMenuItemNode>,
) -> Result<(), String> {
    let mut menu_builder = MenuBuilder::new(&app);
    let mut used_ids = std::collections::HashSet::new();

    #[cfg(target_os = "macos")]
    {
        used_ids.insert("about".to_string());
        used_ids.insert("settings".to_string());
        if let Ok(app_sub) = SubmenuBuilder::new(&app, "ChemDraw-RS")
            .item(
                &MenuItemBuilder::with_id("about", "关于 ChemDraw-RS (About)...")
                    .build(&app)
                    .map_err(|e| e.to_string())?,
            )
            .separator()
            .item(
                &MenuItemBuilder::with_id("settings", "首选项与设置 (Settings)...")
                    .accelerator("CmdOrCtrl+,")
                    .build(&app)
                    .map_err(|e| e.to_string())?,
            )
            .separator()
            .services()
            .separator()
            .hide()
            .hide_others()
            .show_all()
            .separator()
            .quit()
            .build()
        {
            menu_builder = menu_builder.item(&app_sub);
        }
    }

    for slot_node in &menu_nodes {
        match build_submenu_recursive(&app, slot_node, &mut used_ids) {
            Ok(sub) => {
                menu_builder = menu_builder.item(&sub);
            }
            Err(e) => {
                log::error!("构建原生顶级槽位 [{}] 失败: {}", slot_node.label, e);
            }
        }
    }

    let menu = menu_builder
        .build()
        .map_err(|e| format!("构建原生主菜单树失败: {}", e))?;
    app.set_menu(menu)
        .map_err(|e| format!("应用原生菜单到窗口失败: {}", e))?;
    log::info!("原生菜单树同步成功，顶级槽位数: {}", menu_nodes.len());
    Ok(())
}

#[cfg(test)]
mod menu_tests {
    use super::*;

    #[test]
    fn test_load_bundled_menu_nodes_success() {
        let nodes = load_bundled_menu_nodes();
        assert_eq!(nodes.len(), 6, "必须成功构建全部 6 个内置顶级槽位");

        let slot_ids: Vec<&str> = nodes.iter().map(|n| n.id.as_str()).collect();
        assert!(slot_ids.contains(&"File"));
        assert!(slot_ids.contains(&"Edit"));
        assert!(slot_ids.contains(&"View"));
        assert!(slot_ids.contains(&"Object"));
        assert!(slot_ids.contains(&"Structure"));
        assert!(slot_ids.contains(&"Help"));

        for node in &nodes {
            let child_count = node.children.as_ref().map(|c| c.len()).unwrap_or(0);
            assert!(
                child_count > 0,
                "槽位 {} 不能为空，当前子项数: {}",
                node.id,
                child_count
            );
        }
    }
}
