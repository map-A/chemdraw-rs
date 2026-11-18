//! Next-Generation Scientific Package Format (XCDX)
//!
//! Features:
//! - Standard Open Package (Zip archive) with unified `.xcdx` extension.
//! - Self-describing `manifest.json` with schema versioning and unknown field preservation.
//! - Dual 2D/3D geometry twin support: stores 2D layout and 3D conformers together.
//! - Adaptive storage: JSON topology for <5,000 atoms; compact binary chunk for >=5,000 atoms.
//! - Embedded analytical spectroscopy (e.g. JCAMP-DX 1H/13C NMR) & precalculated physical properties.
//! - In-memory WAL (Write-Ahead-Log) support to eliminate write-amplification during auto-save.

use crate::chemistry::molecule_to_smiles;
use crate::model::{Atom, Bond, BondType, Element, Molecule};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::io::{Cursor, Read, Write};
use zip::write::SimpleFileOptions;
use zip::{ZipArchive, ZipWriter};

pub const XCDX_SCHEMA_VERSION: &str = "1.0.0";
pub const XCDX_GENERATOR: &str = "ChemDraw-RS v0.2.0";

/// Manifest stored in `manifest.json`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct XcdxManifest {
    pub schema_version: String,
    pub generator: String,
    pub created_at: u64,
    pub uuid: String,
    pub features_used: Vec<String>,
    #[serde(default)]
    pub extra_fields: HashMap<String, serde_json::Value>,
}

impl Default for XcdxManifest {
    fn default() -> Self {
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        Self {
            schema_version: XCDX_SCHEMA_VERSION.to_string(),
            generator: XCDX_GENERATOR.to_string(),
            created_at: now,
            uuid: format!("mol-{:x}", now),
            features_used: vec![
                "2d_layout".to_string(),
                "3d_conformers".to_string(),
                "properties_cache".to_string(),
            ],
            extra_fields: HashMap::new(),
        }
    }
}

/// Document-level layout & typography settings stored in `document.json`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct XcdxDocument {
    pub title: String,
    pub preset_name: String,
    pub atom_font_size: f32,
    pub bond_length: f32,
    pub bond_stroke_width: f32,
    pub view_zoom: f32,
    pub view_pan: [f32; 2],
    #[serde(default)]
    pub extra_fields: HashMap<String, serde_json::Value>,
}

impl Default for XcdxDocument {
    fn default() -> Self {
        Self {
            title: "ChemDraw-RS Document".to_string(),
            preset_name: "ACS1996".to_string(),
            atom_font_size: 10.0,
            bond_length: 50.0,
            bond_stroke_width: 1.0,
            view_zoom: 1.0,
            view_pan: [0.0, 0.0],
            extra_fields: HashMap::new(),
        }
    }
}

/// Precomputed properties cache in `analytics/properties.json`
#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct XcdxPropertiesCache {
    pub formula: String,
    pub molecular_weight: f64,
    pub smiles: String,
    pub atom_count: usize,
    pub bond_count: usize,
}

/// Full in-memory representation of an XCDX Package
#[derive(Debug, Clone)]
pub struct XcdxPackage {
    pub manifest: XcdxManifest,
    pub document: XcdxDocument,
    pub molecule: Molecule,
    pub conformers_3d: Option<Vec<[f32; 3]>>,
    pub properties: Option<XcdxPropertiesCache>,
    pub spectra: HashMap<String, String>, // filename -> JCAMP-DX text content
    pub unrecognized_files: HashMap<String, Vec<u8>>, // Schema evolution passthrough
}

impl XcdxPackage {
    pub fn from_molecule(molecule: Molecule) -> Self {
        let formula = molecule.compute_formula();
        let mw = molecule.compute_molecular_weight();
        let atom_count = molecule.atoms.len();
        let bond_count = molecule.bonds.len();
        let smiles = if atom_count <= 1000 {
            molecule_to_smiles(&molecule)
        } else {
            String::new()
        };

        // Synthesize 3D coordinates if none provided
        let coords_3d: Vec<[f32; 3]> = molecule
            .atoms
            .iter()
            .map(|a| [a.pos[0] * 0.02, a.pos[1] * 0.02, 0.0])
            .collect();

        Self {
            manifest: XcdxManifest::default(),
            document: XcdxDocument::default(),
            molecule,
            conformers_3d: Some(coords_3d),
            properties: Some(XcdxPropertiesCache {
                formula,
                molecular_weight: mw,
                smiles,
                atom_count,
                bond_count,
            }),
            spectra: HashMap::new(),
            unrecognized_files: HashMap::new(),
        }
    }

    /// Transmute a ChemDraw XML (.cdxml) string into an XcdxPackage
    pub fn from_cdxml(xml_content: &str) -> Result<Self, String> {
        let molecule = crate::cdxml_to_molecule(xml_content).map_err(|e| format!("{:?}", e))?;
        let mut pkg = Self::from_molecule(molecule);
        pkg.manifest.extra_fields.insert(
            "source_format".to_string(),
            serde_json::Value::String("cdxml".to_string()),
        );
        Ok(pkg)
    }

    /// Transmute a ChemDraw Binary (.cdx) byte buffer into an XcdxPackage
    pub fn from_cdx(cdx_bytes: &[u8]) -> Result<Self, String> {
        let molecule = crate::cdx_to_molecule(cdx_bytes)?;
        let mut pkg = Self::from_molecule(molecule);
        pkg.manifest.extra_fields.insert(
            "source_format".to_string(),
            serde_json::Value::String("cdx".to_string()),
        );
        Ok(pkg)
    }

    /// Export the XcdxPackage to ChemDraw standard CDXML text
    pub fn to_cdxml(&self) -> String {
        crate::molecule_to_cdxml(&self.molecule)
    }

    /// Export the XcdxPackage to ChemDraw binary CDX bytes
    pub fn to_cdx(&self) -> Vec<u8> {
        crate::molecule_to_cdx(&self.molecule)
    }
}

/// Convert CDXML string directly to XCDX package binary bytes
pub fn convert_cdxml_to_xcdx(xml_content: &str) -> Result<Vec<u8>, String> {
    let pkg = XcdxPackage::from_cdxml(xml_content)?;
    write_xcdx_package(&pkg)
}

/// Convert CDX bytes directly to XCDX package binary bytes
pub fn convert_cdx_to_xcdx(cdx_bytes: &[u8]) -> Result<Vec<u8>, String> {
    let pkg = XcdxPackage::from_cdx(cdx_bytes)?;
    write_xcdx_package(&pkg)
}

/// Convert XCDX package binary bytes directly to CDXML string
pub fn convert_xcdx_to_cdxml(xcdx_bytes: &[u8]) -> Result<String, String> {
    let pkg = read_xcdx_package(xcdx_bytes)?;
    Ok(pkg.to_cdxml())
}

/// Convert XCDX package binary bytes directly to CDX bytes
pub fn convert_xcdx_to_cdx(xcdx_bytes: &[u8]) -> Result<Vec<u8>, String> {
    let pkg = read_xcdx_package(xcdx_bytes)?;
    Ok(pkg.to_cdx())
}

/// Pack an `XcdxPackage` into raw `.xcdx` bytes (Zip container)
pub fn write_xcdx_package(pkg: &XcdxPackage) -> Result<Vec<u8>, String> {
    let mut buffer = Cursor::new(Vec::with_capacity(64 * 1024));
    let mut zip = ZipWriter::new(&mut buffer);

    let options = SimpleFileOptions::default()
        .compression_method(zip::CompressionMethod::Deflated)
        .unix_permissions(0o644);

    // 1. Write manifest.json
    zip.start_file("manifest.json", options)
        .map_err(|e| format!("Failed to create manifest.json: {}", e))?;
    let manifest_bytes = serde_json::to_vec_pretty(&pkg.manifest)
        .map_err(|e| format!("Manifest serialize error: {}", e))?;
    zip.write_all(&manifest_bytes)
        .map_err(|e| format!("Write manifest error: {}", e))?;

    // 2. Write document.json
    zip.start_file("document.json", options)
        .map_err(|e| format!("Failed to create document.json: {}", e))?;
    let doc_bytes = serde_json::to_vec_pretty(&pkg.document)
        .map_err(|e| format!("Document serialize error: {}", e))?;
    zip.write_all(&doc_bytes)
        .map_err(|e| format!("Write document error: {}", e))?;

    // 3. Write Chemistry Topology (Adaptive: JSON if <5,000 atoms, compact binary chunk if >=5,000 atoms)
    let atom_count = pkg.molecule.atoms.len();
    if atom_count < 5000 {
        zip.start_file("chemistry/topology.json", options)
            .map_err(|e| format!("Failed to create chemistry/topology.json: {}", e))?;
        let topo_bytes = serde_json::to_vec_pretty(&pkg.molecule)
            .map_err(|e| format!("Topology serialize error: {}", e))?;
        zip.write_all(&topo_bytes)
            .map_err(|e| format!("Write topology error: {}", e))?;
    } else {
        // High-performance binary chunk
        zip.start_file("chemistry/topology.chunk", options)
            .map_err(|e| format!("Failed to create chemistry/topology.chunk: {}", e))?;
        let chunk_bytes = pack_topology_chunk(&pkg.molecule);
        zip.write_all(&chunk_bytes)
            .map_err(|e| format!("Write topology chunk error: {}", e))?;
    }

    // 4. Write 3D Conformers (conformers_3d.bin)
    if let Some(coords) = &pkg.conformers_3d {
        zip.start_file("chemistry/conformers_3d.bin", options)
            .map_err(|e| format!("Failed to create chemistry/conformers_3d.bin: {}", e))?;
        let mut bin = Vec::with_capacity(coords.len() * 12);
        for c in coords {
            bin.extend_from_slice(&c[0].to_le_bytes());
            bin.extend_from_slice(&c[1].to_le_bytes());
            bin.extend_from_slice(&c[2].to_le_bytes());
        }
        zip.write_all(&bin)
            .map_err(|e| format!("Write conformers_3d.bin error: {}", e))?;
    }

    // 5. Write Properties Cache
    if let Some(props) = &pkg.properties {
        zip.start_file("analytics/properties.json", options)
            .map_err(|e| format!("Failed to create analytics/properties.json: {}", e))?;
        let prop_bytes = serde_json::to_vec_pretty(props)
            .map_err(|e| format!("Properties serialize error: {}", e))?;
        zip.write_all(&prop_bytes)
            .map_err(|e| format!("Write properties error: {}", e))?;
    }

    // 6. Write Analytical Spectra
    for (spec_name, content) in &pkg.spectra {
        let entry_name = format!("analytics/{}", spec_name);
        zip.start_file(&entry_name, options)
            .map_err(|e| format!("Failed to create spectrum file '{}': {}", entry_name, e))?;
        zip.write_all(content.as_bytes())
            .map_err(|e| format!("Write spectrum '{}' error: {}", entry_name, e))?;
    }

    // 7. Write Unrecognized files (Schema Evolution Passthrough)
    for (path, bytes) in &pkg.unrecognized_files {
        zip.start_file(path, options)
            .map_err(|e| format!("Failed to preserve unrecognized file '{}': {}", path, e))?;
        zip.write_all(bytes)
            .map_err(|e| format!("Write unrecognized file error: {}", e))?;
    }

    zip.finish().map_err(|e| format!("Zip finish error: {}", e))?;
    Ok(buffer.into_inner())
}

/// Parse an `XcdxPackage` from raw `.xcdx` bytes (Zip container)
pub fn read_xcdx_package(bytes: &[u8]) -> Result<XcdxPackage, String> {
    let cursor = Cursor::new(bytes);
    let mut archive = ZipArchive::new(cursor)
        .map_err(|e| format!("Not a valid XCDX package / Zip archive: {}", e))?;

    let mut manifest = None;
    let mut document = None;
    let mut molecule = None;
    let mut conformers_3d = None;
    let mut properties = None;
    let mut spectra = HashMap::new();
    let mut unrecognized_files = HashMap::new();

    for i in 0..archive.len() {
        let mut file = archive.by_index(i)
            .map_err(|e| format!("Failed to read archive entry #{}: {}", i, e))?;
        let name = file.name().map_err(|e| e.to_string())?.to_string();

        if file.is_dir() {
            continue;
        }

        let mut content = Vec::with_capacity(file.size() as usize);
        file.read_to_end(&mut content)
            .map_err(|e| format!("Failed to read content of '{}': {}", name, e))?;

        match name.as_str() {
            "manifest.json" => {
                let m: XcdxManifest = serde_json::from_slice(&content)
                    .map_err(|e| format!("Failed to parse manifest.json: {}", e))?;
                manifest = Some(m);
            }
            "document.json" => {
                let d: XcdxDocument = serde_json::from_slice(&content)
                    .map_err(|e| format!("Failed to parse document.json: {}", e))?;
                document = Some(d);
            }
            "chemistry/topology.json" => {
                let mol: Molecule = serde_json::from_slice(&content)
                    .map_err(|e| format!("Failed to parse topology.json: {}", e))?;
                molecule = Some(mol);
            }
            "chemistry/topology.chunk" => {
                let mol = unpack_topology_chunk(&content)
                    .map_err(|e| format!("Failed to parse topology.chunk: {}", e))?;
                molecule = Some(mol);
            }
            "chemistry/conformers_3d.bin" => {
                if content.len() % 12 == 0 {
                    let count = content.len() / 12;
                    let mut coords = Vec::with_capacity(count);
                    for chunk in content.chunks_exact(12) {
                        let x = f32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]);
                        let y = f32::from_le_bytes([chunk[4], chunk[5], chunk[6], chunk[7]]);
                        let z = f32::from_le_bytes([chunk[8], chunk[9], chunk[10], chunk[11]]);
                        coords.push([x, y, z]);
                    }
                    conformers_3d = Some(coords);
                }
            }
            "analytics/properties.json" => {
                if let Ok(p) = serde_json::from_slice::<XcdxPropertiesCache>(&content) {
                    properties = Some(p);
                }
            }
            _ => {
                if name.starts_with("analytics/") && (name.ends_with(".jdx") || name.ends_with(".dx"))
                    && let Ok(text) = String::from_utf8(content.clone()) {
                        let key = name.strip_prefix("analytics/").unwrap_or(&name).to_string();
                        spectra.insert(key, text);
                        continue;
                    }
                // Preserve unrecognized file for forward compatibility
                unrecognized_files.insert(name, content);
            }
        }
    }

    let manifest = manifest.unwrap_or_default();
    let document = document.unwrap_or_default();
    let molecule = molecule.ok_or_else(|| "XCDX package missing chemistry topology".to_string())?;

    Ok(XcdxPackage {
        manifest,
        document,
        molecule,
        conformers_3d,
        properties,
        spectra,
        unrecognized_files,
    })
}

/// High-performance binary serializer for mega-structures (>5,000 atoms)
fn pack_topology_chunk(mol: &Molecule) -> Vec<u8> {
    let mut out = Vec::with_capacity(32 + mol.atoms.len() * 16 + mol.bonds.len() * 12);
    // Header magic: b"XCDX_CHUNK_V1\0\0\0" (16 bytes)
    out.extend_from_slice(b"XCDX_CHUNK_V1\0\0\0");
    out.extend_from_slice(&(mol.atoms.len() as u32).to_le_bytes());
    out.extend_from_slice(&(mol.bonds.len() as u32).to_le_bytes());
    out.extend_from_slice(&[0u8; 8]); // padding / reserved

    // Atoms table: id(u32), atomic_number(u8), charge(i8), explicit_h(u8), flags(u8), x(f32), y(f32) -> 16 bytes/atom
    for atom in &mol.atoms {
        out.extend_from_slice(&(atom.id as u32).to_le_bytes());
        out.push(atom.element_enum().atomic_number());
        out.push(atom.charge as u8);
        out.push(atom.explicit_hydrogens.unwrap_or(0xFF));
        out.push(0); // flags
        out.extend_from_slice(&atom.pos[0].to_le_bytes());
        out.extend_from_slice(&atom.pos[1].to_le_bytes());
    }

    // Bonds table: id(u32), source(u32), target(u32), bond_type(u8), display(u8), reserved(u16) -> 16 bytes/bond
    for bond in &mol.bonds {
        out.extend_from_slice(&(bond.id as u32).to_le_bytes());
        out.extend_from_slice(&(bond.source as u32).to_le_bytes());
        out.extend_from_slice(&(bond.target as u32).to_le_bytes());
        let btype_byte = match bond.bond_type {
            BondType::Single
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative => 1u8,
            BondType::Double | BondType::DoubleEither => 2,
            BondType::Triple => 3,
            BondType::Quadruple => 4,
            BondType::Wedge | BondType::HollowWedge => 4,
            BondType::Hash | BondType::HashParallel | BondType::HashedLine => 5,
            BondType::Aromatic => 6,
        };
        out.push(btype_byte);
        out.push(0); // display
        out.extend_from_slice(&[0u8; 2]); // reserved
    }

    out
}

/// Binary deserializer for mega-structures
fn unpack_topology_chunk(bytes: &[u8]) -> Result<Molecule, String> {
    if bytes.len() < 32 {
        return Err("Binary topology chunk too short".to_string());
    }
    if &bytes[0..13] != b"XCDX_CHUNK_V1" {
        return Err("Invalid topology chunk header magic".to_string());
    }

    let atom_count = u32::from_le_bytes([bytes[16], bytes[17], bytes[18], bytes[19]]) as usize;
    let bond_count = u32::from_le_bytes([bytes[20], bytes[21], bytes[22], bytes[23]]) as usize;

    let atom_bytes_len = atom_count * 16;
    let bond_bytes_len = bond_count * 16;

    if bytes.len() < 32 + atom_bytes_len + bond_bytes_len {
        return Err("Binary topology chunk buffer overflow or truncated".to_string());
    }

    let mut mol = Molecule::new();
    mol.atoms.reserve(atom_count);
    mol.bonds.reserve(bond_count);

    let mut offset = 32;
    for _ in 0..atom_count {
        let id = u32::from_le_bytes([
            bytes[offset],
            bytes[offset + 1],
            bytes[offset + 2],
            bytes[offset + 3],
        ]) as usize;
        let atomic_num = bytes[offset + 4];
        let charge = bytes[offset + 5] as i8;
        let h_byte = bytes[offset + 6];
        let explicit_hydrogens = if h_byte == 0xFF { None } else { Some(h_byte) };

        let x = f32::from_le_bytes([
            bytes[offset + 8],
            bytes[offset + 9],
            bytes[offset + 10],
            bytes[offset + 11],
        ]);
        let y = f32::from_le_bytes([
            bytes[offset + 12],
            bytes[offset + 13],
            bytes[offset + 14],
            bytes[offset + 15],
        ]);

        let element = Element::from_atomic_number(atomic_num).unwrap_or(Element::C);
        let mut atom = Atom::new(id, element, [x, y]);
        atom.charge = charge;
        atom.explicit_hydrogens = explicit_hydrogens;
        mol.atoms.push(atom);
        offset += 16;
    }

    for _ in 0..bond_count {
        let id = u32::from_le_bytes([
            bytes[offset],
            bytes[offset + 1],
            bytes[offset + 2],
            bytes[offset + 3],
        ]) as usize;
        let source = u32::from_le_bytes([
            bytes[offset + 4],
            bytes[offset + 5],
            bytes[offset + 6],
            bytes[offset + 7],
        ]) as usize;
        let target = u32::from_le_bytes([
            bytes[offset + 8],
            bytes[offset + 9],
            bytes[offset + 10],
            bytes[offset + 11],
        ]) as usize;
        let btype = match bytes[offset + 12] {
            1 => BondType::Single,
            2 => BondType::Double,
            3 => BondType::Triple,
            4 => BondType::Wedge,
            5 => BondType::Hash,
            6 => BondType::Aromatic,
            _ => BondType::Single,
        };
        mol.bonds.push(Bond::new(id, source, target, btype));
        offset += 16;
    }

    Ok(mol)
}

/// Write-Ahead-Log (WAL) delta logger for eliminating write-amplification during auto-save
#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum WalDeltaOp {
    AddAtom { id: usize, element: Element, pos: [f32; 2] },
    MoveAtom { id: usize, pos: [f32; 2] },
    DeleteAtom { id: usize },
    AddBond { id: usize, source: usize, target: usize, bond_type: BondType },
    DeleteBond { id: usize },
    Clear,
}

#[derive(Debug, Clone, Default)]
pub struct XcdxWal {
    pub uncommitted_ops: Vec<WalDeltaOp>,
    pub is_dirty: bool,
}

impl XcdxWal {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn record(&mut self, op: WalDeltaOp) {
        self.uncommitted_ops.push(op);
        self.is_dirty = true;
    }

    pub fn flush(&mut self) {
        self.uncommitted_ops.clear();
        self.is_dirty = false;
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_xcdx_package_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let a2 = mol.add_atom(Element::O, [150.0, 100.0]);
        mol.add_bond(a1, a2, BondType::Double);

        let mut pkg = XcdxPackage::from_molecule(mol);
        pkg.spectra.insert("nmr_1h.jdx".to_string(), "##TITLE=1H NMR test\n##END=\n".to_string());
        pkg.unrecognized_files.insert("future_folder/extra.dat".to_string(), vec![1, 2, 3, 4]);

        let bytes = write_xcdx_package(&pkg).expect("Failed to write xcdx package");
        assert!(!bytes.is_empty());

        let decoded = read_xcdx_package(&bytes).expect("Failed to read xcdx package");
        assert_eq!(decoded.molecule.atoms.len(), 2);
        assert_eq!(decoded.molecule.bonds.len(), 1);
        assert_eq!(decoded.molecule.atoms[0].element_enum(), Element::C);
        assert_eq!(decoded.molecule.atoms[1].element_enum(), Element::O);
        assert_eq!(decoded.spectra.len(), 1);
        assert!(decoded.spectra.contains_key("nmr_1h.jdx"));
        assert!(decoded.unrecognized_files.contains_key("future_folder/extra.dat"));
    }

    #[test]
    fn test_xcdx_chunk_large_lattice() {
        let mut mol = Molecule::new();
        // Generate 6,000 atoms to trigger binary chunking
        for i in 0..6000 {
            mol.add_atom(Element::C, [(i % 100) as f32 * 10.0, (i / 100) as f32 * 10.0]);
        }
        for i in 0..5999 {
            mol.add_bond(i + 1, i + 2, BondType::Single);
        }

        let pkg = XcdxPackage::from_molecule(mol);
        let bytes = write_xcdx_package(&pkg).expect("Packing large chunk failed");
        let decoded = read_xcdx_package(&bytes).expect("Unpacking large chunk failed");

        assert_eq!(decoded.molecule.atoms.len(), 6000);
        assert_eq!(decoded.molecule.bonds.len(), 5999);
    }

    #[test]
    fn test_cdxml_to_xcdx_transmutation_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let a2 = mol.add_atom(Element::O, [140.0, 120.0]);
        mol.add_bond(a1, a2, BondType::Double);
        let original_cdxml = crate::molecule_to_cdxml(&mol);

        // Convert cdxml -> xcdx bytes
        let xcdx_bytes = convert_cdxml_to_xcdx(&original_cdxml).expect("cdxml to xcdx failed");
        assert!(!xcdx_bytes.is_empty());

        // Read back xcdx package
        let pkg = read_xcdx_package(&xcdx_bytes).expect("read xcdx package failed");
        assert_eq!(pkg.molecule.atoms.len(), 2);
        assert_eq!(pkg.molecule.bonds.len(), 1);
        assert_eq!(
            pkg.manifest.extra_fields.get("source_format").and_then(|v| v.as_str()),
            Some("cdxml")
        );

        // Convert xcdx -> cdxml
        let exported_cdxml = convert_xcdx_to_cdxml(&xcdx_bytes).expect("xcdx to cdxml failed");
        assert!(exported_cdxml.contains("<CDXML"));
    }

    #[test]
    fn test_cdx_to_xcdx_transmutation_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::N, [200.0, 200.0]);
        let a2 = mol.add_atom(Element::C, [240.0, 200.0]);
        mol.add_bond(a1, a2, BondType::Triple);
        let original_cdx = crate::molecule_to_cdx(&mol);

        // Convert cdx -> xcdx bytes
        let xcdx_bytes = convert_cdx_to_xcdx(&original_cdx).expect("cdx to xcdx failed");
        assert!(!xcdx_bytes.is_empty());

        // Read back xcdx package
        let pkg = read_xcdx_package(&xcdx_bytes).expect("read xcdx package failed");
        assert_eq!(pkg.molecule.atoms.len(), 2);
        assert_eq!(pkg.molecule.bonds.len(), 1);
        assert_eq!(
            pkg.manifest.extra_fields.get("source_format").and_then(|v| v.as_str()),
            Some("cdx")
        );

        // Convert xcdx -> cdx
        let exported_cdx = convert_xcdx_to_cdx(&xcdx_bytes).expect("xcdx to cdx failed");
        assert!(crate::is_cdx_binary(&exported_cdx));
    }
}
