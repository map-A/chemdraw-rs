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
            PaperSize::Custom {
                width_mm,
                height_mm,
            } => [*width_mm, *height_mm],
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
    /// Exact printable content width in PostScript points (matches `<page>` width)
    #[serde(default)]
    pub content_width_pt: Option<f32>,
    /// Exact printable content height in PostScript points (matches `<page>` height)
    #[serde(default)]
    pub content_height_pt: Option<f32>,
    /// Exact print margins in PostScript points `[top, left, bottom, right]`
    #[serde(default)]
    pub print_margins_pt: Option<[f32; 4]>,
    /// Whether this document uses ChemDraw Poster drawing space (fixed sheet size)
    #[serde(default)]
    pub is_poster: bool,
    /// Whether to draw corner print trim marks
    #[serde(default)]
    pub print_trim_marks: bool,
}

impl Default for PageSetup {
    fn default() -> Self {
        Self {
            paper_size: PaperSize::Letter,
            orientation: PageOrientation::Portrait,
            margins: PageMargins {
                top_mm: 12.7,
                bottom_mm: 12.7,
                left_mm: 12.7,
                right_mm: 12.7,
            },
            scale_percent: 100.0,
            show_page_boundary: true,
            show_tile_grid: false,
            tiles_across: 1,
            tiles_down: 1,
            print_document_title: true,
            content_width_pt: Some(540.0),
            content_height_pt: Some(720.0),
            print_margins_pt: Some([36.0, 36.0, 36.0, 36.0]),
            is_poster: false,
            print_trim_marks: false,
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

    /// Construct an authoritative `PageSetup` from a parsed `CdxmlPage` (CDXML / CDS)
    pub fn from_cdxml_page(page: &crate::model::CdxmlPage) -> Self {
        const PT_TO_MM: f32 = 25.4 / 72.0;
        let content_w = page.width.max(100.0);
        let content_h = page.height.max(100.0);
        let [mt, ml, mb, mr] = page.print_margins;
        let cols = page.width_pages.max(1) as usize;
        let rows = page.height_pages.max(1) as usize;

        let full_w_pt = content_w + ml + mr;
        let full_h_pt = content_h + mt + mb;
        let single_w_pt = if cols > 1 {
            content_w / cols as f32 + ml + mr
        } else {
            full_w_pt
        };
        let single_h_pt = if rows > 1 {
            content_h / rows as f32 + mt + mb
        } else {
            full_h_pt
        };

        let orientation = if full_w_pt > full_h_pt {
            PageOrientation::Landscape
        } else {
            PageOrientation::Portrait
        };

        let short_pt = single_w_pt.min(single_h_pt);
        let long_pt = single_w_pt.max(single_h_pt);
        let approx = |a: f32, b: f32| (a - b).abs() < 12.0;

        let paper_size = if approx(short_pt, 595.28) && approx(long_pt, 841.89) {
            PaperSize::A4
        } else if approx(short_pt, 612.0) && approx(long_pt, 792.0) {
            PaperSize::Letter
        } else if approx(short_pt, 841.89) && approx(long_pt, 1190.55) {
            PaperSize::A3
        } else if approx(short_pt, 612.0) && approx(long_pt, 1008.0) {
            PaperSize::Legal
        } else if approx(short_pt, 515.9) && approx(long_pt, 728.5) {
            PaperSize::B5
        } else {
            PaperSize::Custom {
                width_mm: (short_pt * PT_TO_MM * 10.0).round() / 10.0,
                height_mm: (long_pt * PT_TO_MM * 10.0).round() / 10.0,
            }
        };

        Self {
            paper_size,
            orientation,
            margins: PageMargins {
                top_mm: (mt * PT_TO_MM * 10.0).round() / 10.0,
                bottom_mm: (mb * PT_TO_MM * 10.0).round() / 10.0,
                left_mm: (ml * PT_TO_MM * 10.0).round() / 10.0,
                right_mm: (mr * PT_TO_MM * 10.0).round() / 10.0,
            },
            scale_percent: 100.0,
            show_page_boundary: true,
            show_tile_grid: cols > 1 || rows > 1,
            tiles_across: cols,
            tiles_down: rows,
            print_document_title: true,
            content_width_pt: Some(content_w),
            content_height_pt: Some(content_h),
            print_margins_pt: Some(page.print_margins),
            is_poster: page.is_poster,
            print_trim_marks: page.print_trim_marks,
        }
    }

    /// Convert `PageSetup` back into an authoritative `CdxmlPage` for saving/export
    pub fn to_cdxml_page(&self) -> crate::model::CdxmlPage {
        const MM_TO_PT: f32 = 72.0 / 25.4;
        let print_margins = self.print_margins_pt.unwrap_or([
            self.margins.top_mm * MM_TO_PT,
            self.margins.left_mm * MM_TO_PT,
            self.margins.bottom_mm * MM_TO_PT,
            self.margins.right_mm * MM_TO_PT,
        ]);
        let [mt, ml, mb, mr] = print_margins;
        let cols = self.tiles_across.max(1);
        let rows = self.tiles_down.max(1);

        let (width, height) = match (self.content_width_pt, self.content_height_pt) {
            (Some(w), Some(h)) if w >= 100.0 && h >= 100.0 => (w, h),
            _ => {
                let single = self.dimensions_pt();
                let w = ((single[0] - ml - mr).max(100.0)) * cols as f32;
                let h = ((single[1] - mt - mb).max(100.0)) * rows as f32;
                (w, h)
            }
        };

        crate::model::CdxmlPage {
            id: 1,
            bounds: [0.0, 0.0, width, height],
            print_margins,
            width,
            height,
            width_pages: cols as u16,
            height_pages: rows as u16,
            is_poster: self.is_poster,
            header_position: Some(mt),
            footer_position: Some(mb),
            print_trim_marks: self.print_trim_marks,
        }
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
