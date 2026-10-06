use eframe::egui::{self, Context, RichText};

pub struct PreferencesState {
    pub open: bool,
    pub max_undo_steps: usize,
    pub auto_save_minutes: u32,
    pub snap_to_angle: bool,
    pub show_grid_by_default: bool,
    pub standard_bond_length: f32,
}

impl Default for PreferencesState {
    fn default() -> Self {
        Self {
            open: false,
            max_undo_steps: 50,
            auto_save_minutes: 5,
            snap_to_angle: true,
            show_grid_by_default: true,
            standard_bond_length: 45.0,
        }
    }
}

/// Render Preferences / Settings dialog
pub fn render_preferences_dialog(
    ctx: &Context,
    state: &mut PreferencesState,
    status_message: &mut String,
) {
    if !state.open {
        return;
    }

    egui::Window::new("软件偏好设置 (Preferences / Settings)")
        .collapsible(false)
        .resizable(false)
        .default_size([460.0, 360.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("⚙️ ChemDraw-RS 绘图环境与历史栈偏好").strong().size(13.0));
            ui.add_space(8.0);

            ui.group(|ui| {
                ui.label(RichText::new("撤销与历史栈 (Undo & History):").strong());
                ui.horizontal(|ui| {
                    ui.label("最大历史记录深度 (Undo Levels):");
                    ui.add(egui::DragValue::new(&mut state.max_undo_steps).range(10..=200));
                });
                ui.horizontal(|ui| {
                    ui.label("自动备份保存周期 (分钟):");
                    ui.add(egui::DragValue::new(&mut state.auto_save_minutes).range(1..=60).suffix(" min"));
                });
            });

            ui.add_space(4.0);

            ui.group(|ui| {
                ui.label(RichText::new("绘图吸附与标尺 (Drawing & Guides):").strong());
                ui.checkbox(&mut state.snap_to_angle, "启用标准 30° / 120° 化学键角吸附 (Snap to Angle)");
                ui.checkbox(&mut state.show_grid_by_default, "新建画布默认显示坐标网格标尺 (Show Grid by Default)");
                ui.horizontal(|ui| {
                    ui.label("默认基准化学键长 (Standard Bond Length):");
                    ui.add(egui::Slider::new(&mut state.standard_bond_length, 20.0..=80.0).suffix(" px"));
                });
            });

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("保存设置 (Save)").strong()).clicked() {
                    *status_message = "偏好设置已更新。".to_string();
                    state.open = false;
                }
                if ui.button("恢复默认设置").clicked() {
                    *state = PreferencesState::default();
                    *status_message = "偏好设置已恢复为初始默认值。".to_string();
                }
                if ui.button("关闭").clicked() {
                    state.open = false;
                }
            });
        });
}
