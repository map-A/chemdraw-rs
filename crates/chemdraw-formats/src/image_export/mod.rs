//! ChemDraw PNG Image Export Subsystem
//!
//! Submodules:
//! - : Atom label bounds, clipping & line intersection math
//! - : Bresenham lines, circles, shaded rounded rects & ellipses
//! - : SVG cubic Bézier path interpreter & even-odd scanline filling
//! - : Molecule graph traversal, double/wedge bonds & text typesetting

pub mod drawing;
pub mod geometry;
pub mod path;
pub mod render;

pub use render::{export_to_png, export_to_png_native, render_to_rgba_image};
