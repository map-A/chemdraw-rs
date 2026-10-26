pub mod spectroscopy;
pub mod stoichiometry;
pub mod structure_analysis;

pub use spectroscopy::{predict_13c_nmr, predict_1h_nmr, NmrPeak, NmrSpectrumResult};
pub use stoichiometry::{analyze_stoichiometry, ChemicalComponent, StoichiometryReport};
pub use structure_analysis::{analyze_structure, ChemicalPropertyReport};
