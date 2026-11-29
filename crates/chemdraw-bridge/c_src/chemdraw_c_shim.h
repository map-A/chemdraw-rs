// ChemDraw C Shim Interface
// Provides a clean C ABI for ChemDraw-RS to invoke native 2D Layout & Chemistry algorithms

#ifndef CHEMDRAW_C_SHIM_H
#define CHEMDRAW_C_SHIM_H

#include <stdint.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/// Atom input structure for 2D CleanUp
typedef struct {
    int32_t id;
    int32_t atomic_number;
    float x;
    float y;
} ChemShimAtom;

/// Bond input structure for 2D CleanUp
typedef struct {
    int32_t atom1_idx;
    int32_t atom2_idx;
    int32_t order; // 1 = Single, 2 = Double, 3 = Triple, 4 = Aromatic
} ChemShimBond;

/// CleanUp options
typedef struct {
    float target_bond_length;
} ChemShimOptions;

/// Molecular properties output structure
typedef struct {
    double molecular_weight;
    double exact_mass;
    char formula[128];
} ChemShimProperties;

/// Check if ChemDraw native libraries are available
int32_t chemdraw_shim_is_available(void);

/// Generate 2D clean-up coordinates using native Coordgen engine
/// Returns 0 on success, negative error code on failure.
/// Output coordinates are written back to out_x and out_y arrays (preallocated of size atom_count).
int32_t chemdraw_shim_cleanup_2d(
    size_t atom_count,
    const ChemShimAtom* atoms,
    size_t bond_count,
    const ChemShimBond* bonds,
    const ChemShimOptions* options,
    float* out_x,
    float* out_y
);

/// Calculate molecular properties (molecular weight, exact mass, formula)
int32_t chemdraw_shim_calc_properties(
    size_t atom_count,
    const ChemShimAtom* atoms,
    size_t bond_count,
    const ChemShimBond* bonds,
    ChemShimProperties* out_props
);

/// Native ChemDraw CoreChemistry palette lookup (Slots 0-9)
/// Returns 1 on success, 0 if index is outside standard palette
int32_t chemdraw_shim_color_lookup(int32_t color_idx, float* r, float* g, float* b);

/// Draw antialiased text onto RGBA pixel buffer using macOS CoreText / CoreGraphics
/// Returns 0 on success, negative error code on failure.
int32_t chemdraw_shim_draw_text(
    uint8_t* rgba_pixels,
    int32_t width,
    int32_t height,
    const char* text,
    const char* font_family,
    float font_size_px,
    float x_px,
    float y_px,
    uint8_t r,
    uint8_t g,
    uint8_t b,
    uint8_t a,
    int32_t bold,
    int32_t italic
);

/// Measure text typographic width and height using macOS CoreText
/// Returns 0 on success, negative error code on failure.
int32_t chemdraw_shim_measure_text(
    const char* text,
    const char* font_family,
    float font_size_px,
    int32_t bold,
    int32_t italic,
    float* out_width,
    float* out_ascent,
    float* out_descent
);

/// Returns 1 if native ChemDrawSDK rendering engine is loaded at runtime, 0 otherwise.
int32_t chemdraw_shim_sdk_available(void);

/// Render a CDXML document using native ChemDrawSDK::Object::{GetPNG, GetSVG, GetPDF}.
/// format: 0 = PNG, 1 = SVG, 2 = PDF.
/// Caller must free *out_bytes via chemdraw_shim_free_buffer. Returns 0 on success.
int32_t chemdraw_shim_render_cdxml(
    const char* cdxml_utf8,
    size_t cdxml_len,
    int32_t format,
    double scale,
    int32_t transparent,
    uint8_t** out_bytes,
    size_t* out_len
);

/// Convert binary CDX/CTP bytes to a UTF-8 CDXML string via native ChemDrawSDK (offline extraction tool).
/// Caller must free *out_bytes via chemdraw_shim_free_buffer. Returns 0 on success.
int32_t chemdraw_shim_cdx_to_cdxml(
    const uint8_t* cdx_bytes,
    size_t cdx_len,
    uint8_t** out_bytes,
    size_t* out_len
);

/// Render binary CDX bytes directly to PNG/SVG/PDF via native ChemDrawSDK (offline golden reference tool).
/// format: 0 = PNG, 1 = SVG, 2 = PDF.
/// Caller must free *out_bytes via chemdraw_shim_free_buffer. Returns 0 on success.
int32_t chemdraw_shim_render_cdx(
    const uint8_t* cdx_bytes,
    size_t cdx_len,
    int32_t format,
    double scale,
    int32_t transparent,
    uint8_t** out_bytes,
    size_t* out_len
);

/// Free a buffer allocated by chemdraw_shim_render_cdxml.
void chemdraw_shim_free_buffer(uint8_t* ptr);

#ifdef __cplusplus
}
#endif

#endif // CHEMDRAW_C_SHIM_H
