use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::{CdxmlDocument, Molecule};

#[derive(Debug, Default, Clone)]
pub struct JsonCodec;

impl DocumentCodec for JsonCodec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::Json
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::CadFull
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input).map_err(|e| {
            BridgeError::SerializationError(format!("Invalid UTF-8 in JSON: {}", e))
        })?;

        // Attempt decoding as CdxmlDocument first, fallback to Molecule
        if let Ok(doc) = serde_json::from_str::<CdxmlDocument>(text) {
            return Ok(doc);
        }

        let mol: Molecule = serde_json::from_str(text).map_err(|e| {
            BridgeError::SerializationError(format!("Failed to parse JSON molecule: {}", e))
        })?;
        let xml = crate::writer::to_cdxml(&mol);
        let mut doc = crate::cdxml::parser::parse_cdxml_document(&xml)
            .unwrap_or_else(|_| CdxmlDocument::new_blank());
        doc.raw_xml = Some(xml);
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        let json = serde_json::to_string_pretty(doc).map_err(|e| {
            BridgeError::SerializationError(format!("Failed to serialize document to JSON: {}", e))
        })?;
        Ok(json.into_bytes())
    }
}
