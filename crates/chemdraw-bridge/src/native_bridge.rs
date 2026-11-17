//! Native ChemDraw Engine Bridge Implementation

use crate::error::BridgeError;
use crate::model::Molecule;
use crate::traits::{ChemicalEngineBridge, CleanUpOptions, StereoPerceptionResult};
use std::collections::HashMap;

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
}

impl ChemicalEngineBridge for ChemDrawNativeBridge {
    fn engine_name(&self) -> &'static str {
        "ChemDrawNativeBridge (Coordgen/CoreChemistry)"
    }

    fn is_available(&self) -> bool {
        unsafe { chemdraw_shim_is_available() == 1 }
    }

    fn cleanup_2d(&self, mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
        let atom_count = mol.atoms.len();
        if atom_count == 0 {
            return Ok(());
        }

        let mut id_to_idx = HashMap::new();
        let mut shim_atoms = Vec::with_capacity(atom_count);

        for (idx, atom) in mol.atoms.iter().enumerate() {
            id_to_idx.insert(atom.id, idx as i32);
            let atomic_num = match atom.element.as_str() {
                "H" => 1,
                "C" => 6,
                "N" => 7,
                "O" => 8,
                "F" => 9,
                "P" => 15,
                "S" => 16,
                "Cl" => 17,
                "Br" => 35,
                "I" => 53,
                _ => 6,
            };
            shim_atoms.push(ChemShimAtom {
                id: atom.id as i32,
                atomic_number: atomic_num,
                x: atom.pos[0],
                y: atom.pos[1],
            });
        }

        let mut shim_bonds = Vec::with_capacity(mol.bonds.len());
        for bond in &mol.bonds {
            if let (Some(&idx1), Some(&idx2)) = (id_to_idx.get(&bond.source), id_to_idx.get(&bond.target)) {
                let order = bond.bond_type.order() as i32;
                shim_bonds.push(ChemShimBond {
                    atom1_idx: idx1,
                    atom2_idx: idx2,
                    order,
                });
            }
        }

        let shim_options = ChemShimOptions {
            target_bond_length: options.target_bond_length as f32,
        };

        let mut out_x = vec![0.0f32; atom_count];
        let mut out_y = vec![0.0f32; atom_count];

        let ret = unsafe {
            chemdraw_shim_cleanup_2d(
                atom_count,
                shim_atoms.as_ptr(),
                shim_bonds.len(),
                shim_bonds.as_ptr(),
                &shim_options,
                out_x.as_mut_ptr(),
                out_y.as_mut_ptr(),
            )
        };

        if ret != 0 {
            return Err(BridgeError::CleanUpFailed(format!(
                "ChemDraw native CleanUp failed with error code: {}",
                ret
            )));
        }

        for (i, atom) in mol.atoms.iter_mut().enumerate() {
            atom.pos = [out_x[i], out_y[i]];
        }

        Ok(())
    }

    fn perceive_stereochemistry(&self, _mol: &Molecule) -> Result<StereoPerceptionResult, BridgeError> {
        Ok(StereoPerceptionResult {
            chiral_centers: HashMap::new(),
            double_bond_stereo: HashMap::new(),
        })
    }

    fn perceive_aromaticity(&self, _mol: &mut Molecule) -> Result<(), BridgeError> {
        Ok(())
    }

    fn calculate_properties(&self, mol: &Molecule) -> Result<crate::chemistry::ChemicalProperties, BridgeError> {
        let atom_count = mol.atoms.len();
        if atom_count == 0 {
            return Ok(crate::chemistry::ChemicalProperties::default());
        }

        let mut id_to_idx = HashMap::new();
        let mut shim_atoms = Vec::with_capacity(atom_count);

        for (idx, atom) in mol.atoms.iter().enumerate() {
            id_to_idx.insert(atom.id, idx as i32);
            let atomic_num = match atom.element.as_str() {
                "H" => 1, "C" => 6, "N" => 7, "O" => 8, "F" => 9,
                "P" => 15, "S" => 16, "Cl" => 17, "Br" => 35, "I" => 53,
                _ => 6,
            };
            shim_atoms.push(ChemShimAtom {
                id: atom.id as i32,
                atomic_number: atomic_num,
                x: atom.pos[0],
                y: atom.pos[1],
            });
        }

        let mut shim_bonds = Vec::with_capacity(mol.bonds.len());
        for bond in &mol.bonds {
            if let (Some(&idx1), Some(&idx2)) = (id_to_idx.get(&bond.source), id_to_idx.get(&bond.target)) {
                let order = bond.bond_type.order() as i32;
                shim_bonds.push(ChemShimBond {
                    atom1_idx: idx1,
                    atom2_idx: idx2,
                    order,
                });
            }
        }

        let mut props = ChemShimProperties {
            molecular_weight: 0.0,
            exact_mass: 0.0,
            formula: [0u8; 128],
        };

        let ret = unsafe {
            chemdraw_shim_calc_properties(
                atom_count,
                shim_atoms.as_ptr(),
                shim_bonds.len(),
                shim_bonds.as_ptr(),
                &mut props,
            )
        };

        if ret != 0 {
            return Err(BridgeError::ShimExecutionFailed {
                code: ret,
                message: "ChemDraw native properties calculation failed".to_string(),
            });
        }

        let null_pos = props.formula.iter().position(|&b| b == 0).unwrap_or(props.formula.len());
        let formula_str = String::from_utf8_lossy(&props.formula[..null_pos]).to_string();

        let heavy_atom_count = mol.atoms.iter().filter(|a| a.element != "H").count();
        let bond_count = mol.bonds.len();

        Ok(crate::chemistry::ChemicalProperties {
            formula: formula_str,
            molecular_weight: props.molecular_weight,
            exact_mass: props.exact_mass,
            atom_count,
            heavy_atom_count,
            bond_count,
            elemental_analysis: Vec::new(),
        })
    }
}
