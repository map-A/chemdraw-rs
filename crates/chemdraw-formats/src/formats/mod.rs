//! Chemical File Formats Subsystem
//!
//! Dedicated format handlers for:
//! - `cdx`: ChemDraw binary TLV format (VjCD0100)
//! - `cdxml`: ChemDraw XML exchange format
//! - `xcdx`: Next-generation Open Package scientific container
//! - `molfile`: MDL Molfile (V2000)
//! - `stationery`: ChemDraw 21 journal styles (.cds) & custom stationery loader

pub mod cdx;
pub mod cdxml;
pub mod molfile;
pub mod samples;
pub mod stationery;
pub mod xcdx;

// Re-exports
pub use cdx::{cdx_to_molecule, is_cdx_binary, molecule_to_cdx};
pub use cdxml::{cdxml_to_molecule, molecule_to_cdxml};
pub use molfile::{export_molfile_v2000, export_molfile_v3000, import_molfile_v2000, import_molfile_v3000, import_molfile_auto};
pub use samples::{
    scan_samples_in_dirs, OfficialSampleDefinition, SampleSummary, OFFICIAL_SAMPLES,
    OFFICIAL_SAMPLES_COUNT,
};
pub use stationery::{
    is_cds_binary, load_stationery_from_disk, parse_cds_bytes, parse_cdxml_stationery,
    parse_json_stationery, scan_stationery_in_dirs, StationeryFileResult, StationerySummary,
};
pub use xcdx::{
    convert_cdx_to_xcdx, convert_cdxml_to_xcdx, convert_xcdx_to_cdx, convert_xcdx_to_cdxml,
    read_xcdx_package, write_xcdx_package, WalDeltaOp, XcdxDocument, XcdxManifest, XcdxPackage,
    XcdxPropertiesCache, XcdxWal, XCDX_GENERATOR, XCDX_SCHEMA_VERSION,
};
