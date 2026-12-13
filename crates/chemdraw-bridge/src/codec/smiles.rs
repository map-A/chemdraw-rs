use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::CdxmlDocument;

#[derive(Debug, Default, Clone)]
pub struct SmilesCodec;

impl DocumentCodec for SmilesCodec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::Smiles
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::MoleculeOnly
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input).map_err(|e| {
            BridgeError::SerializationError(format!("Invalid UTF-8 in SMILES: {}", e))
        })?;
        let first_line = text.lines().next().unwrap_or("").trim();
        if first_line.is_empty() {
            return Ok(CdxmlDocument::new_blank());
        }

        let mol =
            crate::chemistry::smiles_to_molecule(first_line, [300.0, 300.0]).map_err(|e| {
                BridgeError::SerializationError(format!(
                    "Failed to parse SMILES '{}': {}",
                    first_line, e
                ))
            })?;

        let xml = crate::writer::to_cdxml(&mol);
        let mut doc = crate::cdxml::parser::parse_cdxml_document(&xml)
            .unwrap_or_else(|_| CdxmlDocument::new_blank());
        doc.raw_xml = Some(xml);
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        let mol = doc.merged_molecule();
        let smi = crate::chemistry::molecule_to_smiles(&mol);
        Ok(smi.into_bytes())
    }
}
