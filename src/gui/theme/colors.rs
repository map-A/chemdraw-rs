use eframe::egui::Color32;

/// Modern VS Code-inspired Color Design Tokens for ChemDraw-RS
#[derive(Clone, Copy, Debug)]
pub struct ColorTokens {
    // 1. Surface Levels
    pub bg_app: Color32,
    pub bg_activity_bar: Color32,
    pub bg_sidebar: Color32,
    pub bg_sidebar_header: Color32,
    pub bg_editor_canvas: Color32,
    pub bg_tab_active: Color32,
    pub bg_tab_inactive: Color32,
    pub bg_tab_hover: Color32,
    pub bg_bottom_panel: Color32,
    pub bg_status_bar: Color32,
    pub bg_card: Color32,
    pub bg_card_hover: Color32,
    pub bg_popup: Color32,

    // 2. Borders & Separators
    pub border_subtle: Color32,
    pub border_active: Color32,
    pub border_splitter: Color32,

    // 3. Brand & Accent Colors
    pub accent_primary: Color32, // VS Code Signature Blue
    pub accent_hover: Color32,
    pub accent_active: Color32,
    pub accent_success: Color32, // Green (valid valence, saved)
    pub accent_warning: Color32, // Amber (caution)
    pub accent_danger: Color32,  // Red (error, unsaved dirty mark, valence alert)
    pub accent_purple: Color32,  // Bio / Spectroscopy

    // 4. Text & Foreground
    pub text_primary: Color32,
    pub text_secondary: Color32,
    pub text_muted: Color32,
    pub text_on_accent: Color32,
}

impl Default for ColorTokens {
    fn default() -> Self {
        Self::dark_modern()
    }
}

impl ColorTokens {
    /// VS Code "Dark Modern" theme specification
    pub fn dark_modern() -> Self {
        Self {
            bg_app: Color32::from_rgb(24, 24, 27),            // #18181b
            bg_activity_bar: Color32::from_rgb(18, 18, 22),   // #121216 (deepest dark strip)
            bg_sidebar: Color32::from_rgb(28, 28, 34),        // #1c1c22
            bg_sidebar_header: Color32::from_rgb(24, 24, 30), // #18181e
            bg_editor_canvas: Color32::from_rgb(255, 255, 255), // Infinite white drawing canvas
            bg_tab_active: Color32::from_rgb(38, 42, 54),     // #262a36
            bg_tab_inactive: Color32::from_rgb(24, 26, 32),   // #181a20
            bg_tab_hover: Color32::from_rgb(45, 50, 64),      // #2d3240
            bg_bottom_panel: Color32::from_rgb(24, 26, 32),   // #181a20
            bg_status_bar: Color32::from_rgb(0, 122, 204),     // #007acc (VS Code Blue)
            bg_card: Color32::from_rgb(34, 37, 46),           // #22252e
            bg_card_hover: Color32::from_rgb(44, 48, 60),     // #2c303c
            bg_popup: Color32::from_rgb(30, 32, 40),          // #1e2028

            border_subtle: Color32::from_rgba_premultiplied(255, 255, 255, 20),
            border_active: Color32::from_rgb(0, 122, 204),
            border_splitter: Color32::from_rgb(42, 46, 58),

            accent_primary: Color32::from_rgb(0, 122, 204),  // #007acc
            accent_hover: Color32::from_rgb(30, 144, 230),
            accent_active: Color32::from_rgb(0, 102, 175),
            accent_success: Color32::from_rgb(34, 197, 94),   // #22c55e Emerald
            accent_warning: Color32::from_rgb(245, 158, 11),  // #f59e0b Amber
            accent_danger: Color32::from_rgb(239, 68, 68),    // #ef4444 Rose Red
            accent_purple: Color32::from_rgb(168, 85, 247),   // #a855f7 Purple

            text_primary: Color32::from_rgb(244, 244, 245),
            text_secondary: Color32::from_rgb(161, 161, 170),
            text_muted: Color32::from_rgb(113, 113, 122),
            text_on_accent: Color32::from_rgb(255, 255, 255),
        }
    }

    /// Clean Scientific Light theme specification
    pub fn light_modern() -> Self {
        Self {
            bg_app: Color32::from_rgb(243, 244, 246),
            bg_activity_bar: Color32::from_rgb(230, 232, 238),
            bg_sidebar: Color32::from_rgb(248, 249, 251),
            bg_sidebar_header: Color32::from_rgb(240, 242, 246),
            bg_editor_canvas: Color32::from_rgb(255, 255, 255),
            bg_tab_active: Color32::from_rgb(255, 255, 255),
            bg_tab_inactive: Color32::from_rgb(236, 238, 242),
            bg_tab_hover: Color32::from_rgb(244, 246, 250),
            bg_bottom_panel: Color32::from_rgb(248, 249, 251),
            bg_status_bar: Color32::from_rgb(0, 122, 204),
            bg_card: Color32::from_rgb(255, 255, 255),
            bg_card_hover: Color32::from_rgb(244, 246, 250),
            bg_popup: Color32::from_rgb(255, 255, 255),

            border_subtle: Color32::from_rgb(222, 226, 232),
            border_active: Color32::from_rgb(0, 122, 204),
            border_splitter: Color32::from_rgb(215, 220, 228),

            accent_primary: Color32::from_rgb(0, 122, 204),
            accent_hover: Color32::from_rgb(28, 140, 220),
            accent_active: Color32::from_rgb(0, 102, 175),
            accent_success: Color32::from_rgb(22, 163, 74),
            accent_warning: Color32::from_rgb(217, 119, 6),
            accent_danger: Color32::from_rgb(220, 38, 38),
            accent_purple: Color32::from_rgb(147, 51, 234),

            text_primary: Color32::from_rgb(24, 24, 27),
            text_secondary: Color32::from_rgb(82, 82, 91),
            text_muted: Color32::from_rgb(140, 140, 150),
            text_on_accent: Color32::from_rgb(255, 255, 255),
        }
    }
}
