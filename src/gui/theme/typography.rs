use eframe::egui::RichText;

/// Typography scale & styling helpers for ChemDraw-RS
#[derive(Clone, Copy, Debug)]
pub struct TypographyTokens {
    pub h1_size: f32,
    pub h2_size: f32,
    pub body_size: f32,
    pub caption_size: f32,
    pub code_size: f32,
    pub badge_size: f32,
}

impl Default for TypographyTokens {
    fn default() -> Self {
        Self {
            h1_size: 15.0,
            h2_size: 13.0,
            body_size: 12.0,
            caption_size: 11.0,
            code_size: 11.5,
            badge_size: 10.0,
        }
    }
}

impl TypographyTokens {
    pub fn h1(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.h1_size).strong()
    }

    pub fn h2(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.h2_size).strong()
    }

    pub fn body(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.body_size)
    }

    pub fn caption(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.caption_size)
    }

    pub fn monospace(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.code_size).monospace()
    }

    pub fn badge(&self, text: impl Into<String>) -> RichText {
        RichText::new(text).size(self.badge_size).strong()
    }
}
