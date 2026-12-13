pub mod cdx;
pub mod cdxml;
pub mod json;
pub mod molfile;
pub mod rxn;
pub mod smiles;

pub use cdx::CdxCodec;
pub use cdxml::CdxmlCodec;
pub use json::JsonCodec;
pub use molfile::{MolfileV2000Codec, MolfileV3000Codec};
pub use rxn::RxnCodec;
pub use smiles::SmilesCodec;

use crate::error::BridgeError;
use crate::model::CdxmlDocument;

/// 所有受支持的化学文件格式标识
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, serde::Serialize, serde::Deserialize)]
pub enum FormatKind {
    Cdxml,
    Cdx,
    MolfileV2000,
    MolfileV3000,
    Smiles,
    Rxn,
    Svg,
    Pdf,
    Png,
    Json,
}

impl FormatKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Cdxml => "cdxml",
            Self::Cdx => "cdx",
            Self::MolfileV2000 => "mol_v2000",
            Self::MolfileV3000 => "mol_v3000",
            Self::Smiles => "smiles",
            Self::Rxn => "rxn",
            Self::Svg => "svg",
            Self::Pdf => "pdf",
            Self::Png => "png",
            Self::Json => "json",
        }
    }

    pub fn display_name(&self) -> &'static str {
        match self {
            Self::Cdxml => "ChemDraw XML (.cdxml)",
            Self::Cdx => "ChemDraw Binary (.cdx)",
            Self::MolfileV2000 => "MDL Molfile V2000 (.mol)",
            Self::MolfileV3000 => "MDL Molfile V3000 (.mol)",
            Self::Smiles => "SMILES String (.smi)",
            Self::Rxn => "MDL Reaction (.rxn)",
            Self::Svg => "Scalable Vector Graphics (.svg)",
            Self::Pdf => "Portable Document Format (.pdf)",
            Self::Png => "Raster PNG (.png)",
            Self::Json => "Chemical JSON (.json)",
        }
    }
}

/// 文档能力等级（控制编辑工具箱与图元约束）
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, serde::Serialize, serde::Deserialize)]
pub enum DocumentCapability {
    /// 完整 CAD 能力：支持自由绘制多分子、反应箭头、文本注释、括号、生物形状、版面设置
    CadFull,
    /// 纯化学拓扑能力（针对 .mol/.smi）：仅允许编辑原子、键、电荷与立体化学，锁定 CAD 图元工具
    MoleculeOnly,
    /// 反应图能力（针对 .rxn）：允许反应物、产物及主反应箭头
    ReactionOnly,
}

impl DocumentCapability {
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::CadFull => "CadFull",
            Self::MoleculeOnly => "MoleculeOnly",
            Self::ReactionOnly => "ReactionOnly",
        }
    }

    pub fn allows_cad_graphics(&self) -> bool {
        matches!(self, Self::CadFull)
    }

    pub fn allows_reaction_arrows(&self) -> bool {
        matches!(self, Self::CadFull | Self::ReactionOnly)
    }
}

/// 统一文档编解码契约
pub trait DocumentCodec: Send + Sync {
    fn format_kind(&self) -> FormatKind;
    fn default_capability(&self) -> DocumentCapability;
    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError>;
    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError>;
}

/// 根据文件扩展名推断格式类型
pub fn detect_format_from_extension(ext: &str) -> Option<FormatKind> {
    match ext.to_lowercase().trim_start_matches('.') {
        "cdxml" => Some(FormatKind::Cdxml),
        "cdx" => Some(FormatKind::Cdx),
        "mol" | "sdf" => Some(FormatKind::MolfileV2000),
        "smi" | "smiles" => Some(FormatKind::Smiles),
        "rxn" => Some(FormatKind::Rxn),
        "svg" => Some(FormatKind::Svg),
        "pdf" => Some(FormatKind::Pdf),
        "png" => Some(FormatKind::Png),
        "json" => Some(FormatKind::Json),
        _ => None,
    }
}

/// 根据字节流特征自动侦测格式
pub fn detect_format_from_bytes(bytes: &[u8]) -> FormatKind {
    if bytes.len() >= 8 && &bytes[0..4] == b"VjCD" {
        return FormatKind::Cdx;
    }
    if let Ok(text) = std::str::from_utf8(bytes) {
        let trimmed = text.trim();
        if trimmed.starts_with("<?xml") || trimmed.contains("<CDXML") {
            return FormatKind::Cdxml;
        }
        if trimmed.contains("V3000") {
            return FormatKind::MolfileV3000;
        }
        if trimmed.contains("V2000") || trimmed.contains("M  END") {
            return FormatKind::MolfileV2000;
        }
        if trimmed.starts_with('{') && trimmed.ends_with('}') {
            return FormatKind::Json;
        }
    }
    FormatKind::Smiles
}

/// 获取格式对应的编解码器实例
pub fn get_codec_for_format(kind: FormatKind) -> Box<dyn DocumentCodec> {
    match kind {
        FormatKind::Cdxml => Box::new(CdxmlCodec),
        FormatKind::Cdx => Box::new(CdxCodec),
        FormatKind::MolfileV2000 => Box::new(MolfileV2000Codec),
        FormatKind::MolfileV3000 => Box::new(MolfileV3000Codec),
        FormatKind::Smiles => Box::new(SmilesCodec),
        FormatKind::Json => Box::new(JsonCodec),
        FormatKind::Rxn => Box::new(RxnCodec),
        FormatKind::Svg | FormatKind::Pdf | FormatKind::Png => Box::new(CdxmlCodec),
    }
}

/// 统一解码入口：将原始字节流解码为统一权威超集 DOM，并返回检测格式与能力锁
pub fn decode_document(
    bytes: &[u8],
    preferred_format: Option<FormatKind>,
) -> Result<(CdxmlDocument, FormatKind, DocumentCapability), BridgeError> {
    let kind = preferred_format.unwrap_or_else(|| detect_format_from_bytes(bytes));
    let codec = get_codec_for_format(kind);
    let doc = codec.decode(bytes)?;
    let capability = codec.default_capability();
    Ok((doc, kind, capability))
}

/// 统一编码入口：将权威超集 DOM 编码为指定格式
pub fn encode_document(doc: &CdxmlDocument, format: FormatKind) -> Result<Vec<u8>, BridgeError> {
    let codec = get_codec_for_format(format);
    codec.encode(doc)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_codec_detection_and_decoding() {
        // 1. SMILES
        let smiles_bytes = b"CCO";
        let (doc, kind, cap) =
            decode_document(smiles_bytes, Some(FormatKind::Smiles)).expect("Decode SMILES");
        assert_eq!(kind, FormatKind::Smiles);
        assert_eq!(cap, DocumentCapability::MoleculeOnly);
        let mol = doc.merged_molecule();
        assert_eq!(mol.atoms.len(), 3);

        // 2. Encode to Molfile V2000
        let molfile_bytes =
            encode_document(&doc, FormatKind::MolfileV2000).expect("Encode Molfile");
        let molfile_str = String::from_utf8(molfile_bytes).unwrap();
        assert!(molfile_str.contains("V2000"));

        // 3. Decode Molfile V2000
        let (doc2, kind2, cap2) =
            decode_document(molfile_str.as_bytes(), Some(FormatKind::MolfileV2000))
                .expect("Decode Molfile");
        assert_eq!(kind2, FormatKind::MolfileV2000);
        assert_eq!(cap2, DocumentCapability::MoleculeOnly);
        assert_eq!(doc2.merged_molecule().atoms.len(), 3);
    }
}
