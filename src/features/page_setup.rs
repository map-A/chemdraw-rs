use serde::{Deserialize, Serialize};

/// Standard paper sizes supported by ChemDraw
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum PaperSize {
    A4,
    A3,
    Letter,
    Legal,
    B5,
    Custom { width_mm: f32, height_mm: f32 },
}

impl PaperSize {
    pub fn name(&self) -> &'static str {
        match self {
            PaperSize::A4 => "A4 (210 × 297 mm)",
            PaperSize::A3 => "A3 (297 × 420 mm)",
            PaperSize::Letter => "US Letter (8.5 × 11 in / 216 × 279 mm)",
            PaperSize::Legal => "US Legal (8.5 × 14 in / 216 × 356 mm)",
            PaperSize::B5 => "JIS B5 (182 × 257 mm)",
            PaperSize::Custom { .. } => "自定义尺寸 (Custom)",
        }
    }

    /// Base dimensions in millimeters [width, height] in Portrait orientation
    pub fn base_dimensions_mm(&self) -> [f32; 2] {
        match self {
            PaperSize::A4 => [210.0, 297.0],
            PaperSize::A3 => [297.0, 420.0],
            PaperSize::Letter => [215.9, 279.4],
            PaperSize::Legal => [215.9, 355.6],
            PaperSize::B5 => [182.0, 257.0],
            PaperSize::Custom { width_mm, height_mm } => [*width_mm, *height_mm],
        }
    }
}

/// Paper orientation
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum PageOrientation {
    Portrait,
    Landscape,
}

impl PageOrientation {
    pub fn name(&self) -> &'static str {
        match self {
            PageOrientation::Portrait => "纵向 (Portrait)",
            PageOrientation::Landscape => "横向 (Landscape)",
        }
    }
}

/// Margins in millimeters
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
pub struct PageMargins {
    pub top_mm: f32,
    pub bottom_mm: f32,
    pub left_mm: f32,
    pub right_mm: f32,
}

impl Default for PageMargins {
    fn default() -> Self {
        Self {
            top_mm: 20.0,
            bottom_mm: 20.0,
            left_mm: 20.0,
            right_mm: 20.0,
        }
    }
}

/// Comprehensive Page Setup model matching ChemDraw Professional specifications
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct PageSetup {
    pub paper_size: PaperSize,
    pub orientation: PageOrientation,
    pub margins: PageMargins,
    /// Printing scale in percent (e.g. 100.0 for 100%)
    pub scale_percent: f32,
    /// Whether to show the visual page boundary rectangle on the 2D canvas
    pub show_page_boundary: bool,
    /// Whether to show poster multi-page tiling grid
    pub show_tile_grid: bool,
    /// Number of horizontal poster tiles (pages across)
    pub tiles_across: usize,
    /// Number of vertical poster tiles (pages down)
    pub tiles_down: usize,
    /// Header/footer title annotation
    pub print_document_title: bool,
}

impl Default for PageSetup {
    fn default() -> Self {
        Self {
            paper_size: PaperSize::A4,
            orientation: PageOrientation::Portrait,
            margins: PageMargins::default(),
            scale_percent: 100.0,
            show_page_boundary: false,
            show_tile_grid: false,
            tiles_across: 1,
            tiles_down: 1,
            print_document_title: true,
        }
    }
}

impl PageSetup {
    /// Dimension in millimeters [width, height] accounting for orientation
    pub fn dimensions_mm(&self) -> [f32; 2] {
        let base = self.paper_size.base_dimensions_mm();
        match self.orientation {
            PageOrientation::Portrait => [base[0].min(base[1]), base[0].max(base[1])],
            PageOrientation::Landscape => [base[0].max(base[1]), base[0].min(base[1])],
        }
    }

    /// Dimensions in PostScript points (72 points = 1 inch = 25.4 mm)
    pub fn dimensions_pt(&self) -> [f32; 2] {
        let mm = self.dimensions_mm();
        const MM_TO_PT: f32 = 72.0 / 25.4;
        [mm[0] * MM_TO_PT, mm[1] * MM_TO_PT]
    }

    /// Total dimensions in PostScript points accounting for multi-page poster tiling
    pub fn total_tiled_dimensions_pt(&self) -> [f32; 2] {
        let single = self.dimensions_pt();
        [
            single[0] * self.tiles_across.max(1) as f32,
            single[1] * self.tiles_down.max(1) as f32,
        ]
    }

    /// Printable area rectangle in PostScript points [min_x, min_y, max_x, max_y]
    pub fn printable_area_pt(&self) -> [f32; 4] {
        let total = self.total_tiled_dimensions_pt();
        const MM_TO_PT: f32 = 72.0 / 25.4;
        let left = self.margins.left_mm * MM_TO_PT;
        let bottom = self.margins.bottom_mm * MM_TO_PT;
        let right = total[0] - self.margins.right_mm * MM_TO_PT;
        let top = total[1] - self.margins.top_mm * MM_TO_PT;
        [left, bottom, right.max(left), top.max(bottom)]
    }

    /// Dimensions in screen/print pixels at given DPI
    pub fn dimensions_px(&self, dpi: f32) -> [u32; 2] {
        let mm = self.dimensions_mm();
        let scale = dpi / 25.4;
        [
            (mm[0] * scale).round() as u32,
            (mm[1] * scale).round() as u32,
        ]
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_a4_dimensions() {
        let page = PageSetup {
            paper_size: PaperSize::A4,
            orientation: PageOrientation::Portrait,
            ..Default::default()
        };
        let mm = page.dimensions_mm();
        assert_eq!(mm[0], 210.0);
        assert_eq!(mm[1], 297.0);

        let pt = page.dimensions_pt();
        // A4 is 595.28 x 841.89 points
        assert!((pt[0] - 595.275).abs() < 0.5);
        assert!((pt[1] - 841.89).abs() < 0.5);
    }

    #[test]
    fn test_landscape_orientation() {
        let page = PageSetup {
            paper_size: PaperSize::A4,
            orientation: PageOrientation::Landscape,
            ..Default::default()
        };
        let mm = page.dimensions_mm();
        assert_eq!(mm[0], 297.0);
        assert_eq!(mm[1], 210.0);
    }
}
