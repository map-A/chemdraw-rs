use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::CdxmlDocument;

#[derive(Debug, Default, Clone)]
pub struct CdxmlCodec;

impl DocumentCodec for CdxmlCodec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::Cdxml
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::CadFull
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input).map_err(|e| {
            BridgeError::SerializationError(format!("Invalid UTF-8 in CDXML: {}", e))
        })?;
        let mut doc = crate::cdxml::parser::parse_cdxml_document(text)?;
        doc.raw_xml = Some(text.to_string());
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        if let Some(ref raw) = doc.raw_xml {
            if !raw.trim().is_empty() {
                return Ok(raw.as_bytes().to_vec());
            }
        }
        let mol = doc.merged_molecule();
        let xml = crate::writer::to_cdxml(&mol);
        Ok(xml.into_bytes())
    }
}
