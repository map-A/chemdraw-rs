use eframe::egui::{Context, FontData, FontDefinitions, FontFamily, FontId, TextStyle};
use std::sync::Arc;

/// Configure system CJK fonts so Chinese characters render crisply and natively
pub fn setup_custom_fonts(ctx: &Context, ui_font_size: f32) {
    let mut fonts = FontDefinitions::default();

    // Priority list of system fonts with CJK support
    let candidate_paths = [
        "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
        "/Library/Fonts/Arial Unicode.ttf",
        "/System/Library/Fonts/Supplemental/Songti.ttc",
        "/System/Library/Fonts/STHeiti Light.ttc",
        "/System/Library/Fonts/PingFang.ttc",
        "C:\\Windows\\Fonts\\msyh.ttc",
        "C:\\Windows\\Fonts\\simsun.ttc",
        "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
        "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    ];

    let mut loaded = false;
    for path in candidate_paths {
        if let Ok(data) = std::fs::read(path) {
            fonts.font_data.insert(
                "cjk_fallback".to_owned(),
                Arc::new(FontData::from_owned(data)),
            );
            if let Some(prop) = fonts.families.get_mut(&FontFamily::Proportional) {
                prop.push("cjk_fallback".to_owned());
            }
            if let Some(mono) = fonts.families.get_mut(&FontFamily::Monospace) {
                mono.push("cjk_fallback".to_owned());
            }
            loaded = true;
            break;
        }
    }

    if loaded {
        ctx.set_fonts(fonts);
    }

    // Configure clean, high-DPI modern typography styles
    apply_ui_font_size(ctx, ui_font_size);
}

/// Dynamically update Software UI typography scale
pub fn apply_ui_font_size(ctx: &Context, base_size: f32) {
    ctx.all_styles_mut(|style| {
        style.text_styles.insert(
            TextStyle::Heading,
            FontId::new(base_size + 4.0, FontFamily::Proportional),
        );
        style.text_styles.insert(
            TextStyle::Body,
            FontId::new(base_size, FontFamily::Proportional),
        );
        style.text_styles.insert(
            TextStyle::Button,
            FontId::new(base_size - 0.5, FontFamily::Proportional),
        );
        style.text_styles.insert(
            TextStyle::Small,
            FontId::new(base_size - 2.0, FontFamily::Proportional),
        );
        style.text_styles.insert(
            TextStyle::Monospace,
            FontId::new(base_size - 1.0, FontFamily::Monospace),
        );
    });
}
