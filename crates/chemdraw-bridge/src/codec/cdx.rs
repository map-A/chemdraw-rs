use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::CdxmlDocument;

#[derive(Debug, Default, Clone)]
pub struct CdxCodec;

impl DocumentCodec for CdxCodec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::Cdx
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::CadFull
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        // CDX binary magic header check: 8 bytes "_VjCD0100" (0x566a434430313030)
        if input.len() >= 8 && &input[0..4] == b"VjCD" {
            // Future binary decoder or native bridge call
            return Err(BridgeError::UnsupportedFormat(
                "CDX 二进制解析正在升级为专用流式解码器，请使用 CDXML 格式".to_string(),
            ));
        }
        Err(BridgeError::UnsupportedFormat(
            "无效的 CDX 二进制文件签名".to_string(),
        ))
    }

    fn encode(&self, _doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        Err(BridgeError::UnsupportedFormat(
            "CDX 二进制导出暂未开放，请优先导出为 CDXML 完整矢量文件".to_string(),
        ))
    }
}
