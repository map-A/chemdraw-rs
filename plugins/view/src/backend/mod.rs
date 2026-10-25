pub mod geometry_metrics;

pub use geometry_metrics::{
    calculate_cad_snapping, compute_cad_geometry, fit_viewport_to_screen, CadGeometryMetrics, SnapResult,
    ViewportFitResult,
};
