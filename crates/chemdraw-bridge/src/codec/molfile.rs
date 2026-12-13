use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::CdxmlDocument;

#[derive(Debug, Default, Clone)]
pub struct MolfileV2000Codec;

impl DocumentCodec for MolfileV2000Codec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::MolfileV2000
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::MoleculeOnly
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input).map_err(|e| {
            BridgeError::SerializationError(format!("Invalid UTF-8 in Molfile: {}", e))
        })?;
        let mol = crate::cdxml::import_molfile_auto(text).map_err(|e| {
            BridgeError::SerializationError(format!("Failed to parse Molfile V2000: {}", e))
        })?;

        let xml = crate::writer::to_cdxml(&mol);
        let mut doc = crate::cdxml::parser::parse_cdxml_document(&xml)
            .unwrap_or_else(|_| CdxmlDocument::new_blank());
        doc.raw_xml = Some(xml);
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        let mol = doc.merged_molecule();
        let content = crate::cdxml::export_molfile_v2000(&mol, "ChemDraw-RS");
        Ok(content.into_bytes())
    }
}

#[derive(Debug, Default, Clone)]
pub struct MolfileV3000Codec;

impl DocumentCodec for MolfileV3000Codec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::MolfileV3000
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::MoleculeOnly
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input).map_err(|e| {
            BridgeError::SerializationError(format!("Invalid UTF-8 in Molfile V3000: {}", e))
        })?;
        let mol = crate::cdxml::import_molfile_v3000(text)
            .or_else(|_| crate::cdxml::import_molfile_auto(text))
            .map_err(|e| {
                BridgeError::SerializationError(format!("Failed to parse Molfile V3000: {}", e))
            })?;

        let xml = crate::writer::to_cdxml(&mol);
        let mut doc = crate::cdxml::parser::parse_cdxml_document(&xml)
            .unwrap_or_else(|_| CdxmlDocument::new_blank());
        doc.raw_xml = Some(xml);
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        let mol = doc.merged_molecule();
        let content = crate::cdxml::export_molfile_v3000(&mol, "ChemDraw-RS");
        Ok(content.into_bytes())
    }
}
