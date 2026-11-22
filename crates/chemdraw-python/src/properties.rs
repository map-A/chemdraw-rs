//! Chemical properties, ECFP4 fingerprint calculation, and similarity metrics.

use pyo3::prelude::*;
use chemdraw_bridge::chemistry::MorganFingerprint;

/// Compute Tanimoto similarity between two Float32 ECFP4 fingerprint vectors
#[pyfunction]
pub fn tanimoto_similarity(vec1: Vec<f32>, vec2: Vec<f32>) -> f32 {
    let fp1 = MorganFingerprint::from_vector_f32(&vec1);
    let fp2 = MorganFingerprint::from_vector_f32(&vec2);
    fp1.tanimoto_similarity(&fp2)
}
