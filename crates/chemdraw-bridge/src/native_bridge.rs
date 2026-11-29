//! Native ChemDraw Engine Bridge Implementation

use crate::error::BridgeError;

#[repr(C)]
pub(crate) struct ChemShimAtom {
    pub(crate) id: i32,
    pub(crate) atomic_number: i32,
    pub(crate) x: f32,
    pub(crate) y: f32,
}

#[repr(C)]
pub(crate) struct ChemShimBond {
    pub(crate) atom1_idx: i32,
    pub(crate) atom2_idx: i32,
    pub(crate) order: i32,
}

#[repr(C)]
pub(crate) struct ChemShimOptions {
    pub(crate) target_bond_length: f32,
}

#[repr(C)]
pub(crate) struct ChemShimProperties {
    pub(crate) molecular_weight: f64,
    pub(crate) exact_mass: f64,
    pub(crate) formula: [u8; 128],
}

unsafe extern "C" {
    pub(crate) fn chemdraw_shim_is_available() -> i32;
    pub(crate) fn chemdraw_shim_cleanup_2d(
        atom_count: usize,
        atoms: *const ChemShimAtom,
        bond_count: usize,
        bonds: *const ChemShimBond,
        options: *const ChemShimOptions,
        out_x: *mut f32,
        out_y: *mut f32,
    ) -> i32;
    pub(crate) fn chemdraw_shim_calc_properties(
        atom_count: usize,
        atoms: *const ChemShimAtom,
        bond_count: usize,
        bonds: *const ChemShimBond,
        out_props: *mut ChemShimProperties,
    ) -> i32;
    pub(crate) fn chemdraw_shim_color_lookup(color_idx: i32, r: *mut f32, g: *mut f32, b: *mut f32) -> i32;
    pub(crate) fn chemdraw_shim_draw_text(
        rgba_pixels: *mut u8,
        width: i32,
        height: i32,
        text: *const std::os::raw::c_char,
        font_family: *const std::os::raw::c_char,
        font_size_px: f32,
        x_px: f32,
        y_px: f32,
        r: u8,
        g: u8,
        b: u8,
        a: u8,
        bold: i32,
        italic: i32,
    ) -> i32;
    pub(crate) fn chemdraw_shim_measure_text(
        text: *const std::os::raw::c_char,
        font_family: *const std::os::raw::c_char,
        font_size_px: f32,
        bold: i32,
        italic: i32,
        out_width: *mut f32,
        out_ascent: *mut f32,
        out_descent: *mut f32,
    ) -> i32;
    pub(crate) fn chemdraw_shim_sdk_available() -> i32;
    pub(crate) fn chemdraw_shim_render_cdxml(
        cdxml_utf8: *const std::os::raw::c_char,
        cdxml_len: usize,
        format: i32,
        scale: f64,
        transparent: i32,
        out_bytes: *mut *mut u8,
        out_len: *mut usize,
    ) -> i32;
    pub(crate) fn chemdraw_shim_cdx_to_cdxml(
        cdx_bytes: *const u8,
        cdx_len: usize,
        out_bytes: *mut *mut u8,
        out_len: *mut usize,
    ) -> i32;
    pub(crate) fn chemdraw_shim_render_cdx(
        cdx_bytes: *const u8,
        cdx_len: usize,
        format: i32,
        scale: f64,
        transparent: i32,
        out_bytes: *mut *mut u8,
        out_len: *mut usize,
    ) -> i32;
    pub(crate) fn chemdraw_shim_free_buffer(ptr: *mut u8);
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[repr(i32)]
pub enum NativeRenderFormat {
    Png = 0,
    Svg = 1,
    Pdf = 2,
}

pub struct ChemDrawNativeBridge;

impl ChemDrawNativeBridge {
    pub fn new() -> Result<Self, BridgeError> {
        if unsafe { chemdraw_shim_is_available() } != 1 {
            return Err(BridgeError::LibraryNotFound(
                "ChemDraw native libraries not available on this system".to_string(),
            ));
        }
        Ok(Self)
    }

    /// Lookup fallback color in standard ChemDraw palette via native CoreChemistry shim
    pub fn lookup_standard_color(color_idx: i32) -> Option<[f32; 3]> {
        let mut r = 0.0f32;
        let mut g = 0.0f32;
        let mut b = 0.0f32;
        if unsafe { chemdraw_shim_color_lookup(color_idx, &mut r, &mut g, &mut b) } == 1 {
            Some([r, g, b])
        } else {
            None
        }
    }

    /// Render antialiased text directly onto an RGBA pixel buffer using macOS CoreText
    pub fn draw_text(
        rgba_pixels: &mut [u8],
        width: i32,
        height: i32,
        text: &str,
        font_family: &str,
        font_size_px: f32,
        x_px: f32,
        y_px: f32,
        color: [u8; 4],
        bold: bool,
        italic: bool,
    ) -> bool {
        let c_text = std::ffi::CString::new(text).unwrap_or_default();
        let c_font = std::ffi::CString::new(font_family).unwrap_or_default();
        let res = unsafe {
            chemdraw_shim_draw_text(
                rgba_pixels.as_mut_ptr(),
                width,
                height,
                c_text.as_ptr(),
                c_font.as_ptr(),
                font_size_px,
                x_px,
                y_px,
                color[0],
                color[1],
                color[2],
                color[3],
                if bold { 1 } else { 0 },
                if italic { 1 } else { 0 },
            )
        };
        res == 0
    }

    /// Typographic width, ascent, and descent measurement using macOS CoreText
    pub fn measure_text(
        text: &str,
        font_family: &str,
        font_size_px: f32,
        bold: bool,
        italic: bool,
    ) -> (f32, f32, f32) {
        let c_text = std::ffi::CString::new(text).unwrap_or_default();
        let c_font = std::ffi::CString::new(font_family).unwrap_or_default();
        let mut width = 0.0f32;
        let mut ascent = 0.0f32;
        let mut descent = 0.0f32;
        unsafe {
            chemdraw_shim_measure_text(
                c_text.as_ptr(),
                c_font.as_ptr(),
                font_size_px,
                if bold { 1 } else { 0 },
                if italic { 1 } else { 0 },
                &mut width,
                &mut ascent,
                &mut descent,
            );
        }
        (width, ascent, descent)
    }

    /// Returns true if native ChemDrawSDK rendering/typography framework is dynamically loaded
    pub fn sdk_available() -> bool {
        unsafe { chemdraw_shim_sdk_available() == 1 }
    }

    /// Render a CDXML document string directly through native ChemDrawSDK::Object::{GetPNG, GetSVG, GetPDF}
    pub fn render_cdxml_native(
        cdxml_xml: &str,
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        if cdxml_xml.is_empty() || !Self::sdk_available() {
            return None;
        }
        let mut out_ptr: *mut u8 = std::ptr::null_mut();
        let mut out_len: usize = 0;
        let rc = unsafe {
            chemdraw_shim_render_cdxml(
                cdxml_xml.as_ptr() as *const std::os::raw::c_char,
                cdxml_xml.len(),
                format as i32,
                scale,
                if transparent { 1 } else { 0 },
                &mut out_ptr,
                &mut out_len,
            )
        };
        if rc != 0 || out_ptr.is_null() || out_len == 0 {
            if !out_ptr.is_null() {
                unsafe { chemdraw_shim_free_buffer(out_ptr) };
            }
            return None;
        }
        let data = unsafe { std::slice::from_raw_parts(out_ptr, out_len) }.to_vec();
        unsafe { chemdraw_shim_free_buffer(out_ptr) };
        Some(data)
    }

    /// Convert binary CDX/CTP bytes to a lossless CDXML string via native ChemDrawSDK (for offline asset extraction)
    pub fn cdx_to_cdxml_native(cdx_bytes: &[u8]) -> Option<String> {
        if cdx_bytes.is_empty() || !Self::sdk_available() {
            return None;
        }
        let mut out_ptr: *mut u8 = std::ptr::null_mut();
        let mut out_len: usize = 0;
        let rc = unsafe {
            chemdraw_shim_cdx_to_cdxml(
                cdx_bytes.as_ptr(),
                cdx_bytes.len(),
                &mut out_ptr,
                &mut out_len,
            )
        };
        if rc != 0 || out_ptr.is_null() || out_len == 0 {
            if !out_ptr.is_null() {
                unsafe { chemdraw_shim_free_buffer(out_ptr) };
            }
            return None;
        }
        let data = unsafe { std::slice::from_raw_parts(out_ptr, out_len) }.to_vec();
        unsafe { chemdraw_shim_free_buffer(out_ptr) };
        String::from_utf8(data).ok()
    }

    /// Render binary CDX bytes directly to PNG/SVG/PDF via native ChemDrawSDK (for offline golden reference comparison)
    pub fn render_cdx_native(
        cdx_bytes: &[u8],
        format: NativeRenderFormat,
        scale: f64,
        transparent: bool,
    ) -> Option<Vec<u8>> {
        if cdx_bytes.is_empty() || !Self::sdk_available() {
            return None;
        }
        let mut out_ptr: *mut u8 = std::ptr::null_mut();
        let mut out_len: usize = 0;
        let rc = unsafe {
            chemdraw_shim_render_cdx(
                cdx_bytes.as_ptr(),
                cdx_bytes.len(),
                format as i32,
                scale,
                if transparent { 1 } else { 0 },
                &mut out_ptr,
                &mut out_len,
            )
        };
        if rc != 0 || out_ptr.is_null() || out_len == 0 {
            if !out_ptr.is_null() {
                unsafe { chemdraw_shim_free_buffer(out_ptr) };
            }
            return None;
        }
        let data = unsafe { std::slice::from_raw_parts(out_ptr, out_len) }.to_vec();
        unsafe { chemdraw_shim_free_buffer(out_ptr) };
        Some(data)
    }

    /// Returns true if native ChemDraw CoreChemistry/CoordGen engine is available
    pub fn is_available(&self) -> bool {
        unsafe { chemdraw_shim_is_available() == 1 }
    }
}
