use thiserror::Error;

#[derive(Error, Debug)]
pub enum PluginError {
    #[error("I/O error: {0}")]
    Io(#[from] std::io::Error),

    #[error("Serialization / JSON error: {0}")]
    Json(#[from] serde_json::Error),

    #[error("Zip container error: {0}")]
    Zip(String),

    #[error("Manifest missing or invalid: {0}")]
    InvalidManifest(String),

    #[error("Path traversal security violation: {0}")]
    SecurityViolation(String),

    #[error("Plugin '{0}' not found")]
    NotFound(String),

    #[error("Installation error: {0}")]
    InstallFailed(String),
}

