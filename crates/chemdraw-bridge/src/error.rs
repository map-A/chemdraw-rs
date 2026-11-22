//! ChemDraw-RS Bridge Errors

use thiserror::Error;

#[derive(Error, Debug)]
pub enum BridgeError {
    #[error("ChemDraw native library not found: {0}")]
    LibraryNotFound(String),

    #[error("Dynamic symbol load failed: {0}")]
    SymbolLoadFailed(String),

    #[error("C Shim execution failed (code: {code}): {message}")]
    ShimExecutionFailed { code: i32, message: String },

    #[error("CleanUp 2D calculation failed: {0}")]
    CleanUpFailed(String),

    #[error("Chemical perception failed: {0}")]
    PerceptionFailed(String),

    #[error("Stereochemistry calculation failed: {0}")]
    StereoCalculationFailed(String),

    #[error("Serialization/Deserialization error: {0}")]
    SerializationError(String),

    #[error("Unsupported format: {0}")]
    UnsupportedFormat(String),

    #[error("Codec error: {0}")]
    CodecError(String),

    #[error("Capability violation: {0}")]
    CapabilityViolation(String),

    #[error("Unsupported platform: {0}")]
    UnsupportedPlatform(String),
}
