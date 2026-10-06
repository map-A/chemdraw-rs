pub mod colors;
pub mod typography;
pub mod widgets;

pub use colors::ColorTokens;
pub use typography::TypographyTokens;
pub use widgets::StyleWidgets;

/// Global Theme State for ChemDraw-RS
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ThemeMode {
    DarkModern,
    LightModern,
}

impl Default for ThemeMode {
    fn default() -> Self {
        Self::DarkModern
    }
}

#[derive(Clone, Debug)]
pub struct Theme {
    pub mode: ThemeMode,
    pub colors: ColorTokens,
    pub typography: TypographyTokens,
}

impl Default for Theme {
    fn default() -> Self {
        Self {
            mode: ThemeMode::DarkModern,
            colors: ColorTokens::dark_modern(),
            typography: TypographyTokens::default(),
        }
    }
}

impl Theme {
    pub fn set_mode(&mut self, mode: ThemeMode) {
        self.mode = mode;
        self.colors = match mode {
            ThemeMode::DarkModern => ColorTokens::dark_modern(),
            ThemeMode::LightModern => ColorTokens::light_modern(),
        };
    }
}
