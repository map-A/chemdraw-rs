//! Pure-Rust Engine Adapter Facade (`chemdraw-algorithms` + `RenderScene`)

pub use chemdraw_algorithms::CleanUpOptions;

use crate::chemistry::ChemicalProperties;
use crate::error::BridgeError;
use crate::model::Molecule;

pub fn cleanup_2d_core(mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
    chemdraw_algorithms::cleanup_molecule_2d(mol, options)
        .map_err(|e| BridgeError::CleanUpFailed(e.to_string()))
}

pub fn calc_properties_core(mol: &Molecule) -> Result<ChemicalProperties, BridgeError> {
    if mol.atoms.is_empty() {
        return Ok(ChemicalProperties::default());
    }
    Ok(chemdraw_algorithms::calculate_chemical_properties_precise(
        mol,
    ))
}

pub fn to_cdxml_core(mol: &Molecule) -> Result<String, BridgeError> {
    Ok(crate::molecule_to_cdxml(mol))
}

pub fn render_cdxml_to_png(
    cdxml: &str,
    scale: f64,
    transparent: bool,
) -> Result<Vec<u8>, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    let dpi = ((scale.max(0.1) * 72.0).round() as u32).max(18);
    crate::export::export_cdxml_to_png(&doc, dpi, transparent)
}

pub fn render_cdxml_to_svg(cdxml: &str) -> Result<String, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    crate::export::export_cdxml_to_svg(&doc, 72, true)
}

pub fn render_cdxml_to_pdf(cdxml: &str) -> Result<Vec<u8>, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    crate::export::export_cdxml_to_pdf(&doc, 72, false)
}

pub fn check_structure_core(mol: &Molecule) -> Vec<String> {
    chemdraw_algorithms::check_structure_core(mol)
}
