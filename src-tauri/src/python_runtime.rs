//! ChemDraw Embedded Python & Jupyter Kernel Subsystem
//!
//! Manages the self-contained, isolated Python environment configured by `uv`:
//! - Detects and initializes the embedded CPython runtime (no dependence on system Python)
//! - Executes Python scripts and expressions with the pre-installed `chemdraw` SDK
//! - Supports interactive Jupyter code cell execution and terminal session orchestration

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::Mutex;
use std::time::Instant;

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct PythonRuntimeInfo {
    pub is_embedded: bool,
    pub python_path: String,
    pub python_version: String,
    pub uv_path: Option<String>,
    pub chemdraw_sdk_version: Option<String>,
    pub ipykernel_available: bool,
    pub packages: Vec<String>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct PythonExecResult {
    pub success: bool,
    pub stdout: String,
    pub stderr: String,
    pub exit_code: i32,
    pub duration_ms: u64,
}

/// Helper to convert a path to absolute without following symbolic links (unlike `fs::canonicalize`)
fn to_absolute_path(p: &Path) -> PathBuf {
    if p.is_absolute() {
        p.to_path_buf()
    } else if let Ok(cwd) = std::env::current_dir() {
        cwd.join(p)
    } else {
        p.to_path_buf()
    }
}

/// Find the authoritative embedded Python binary path (preserving virtualenv symlinks)
pub fn get_embedded_python_path() -> Option<PathBuf> {
    // 1. Check workspace / dev paths relative to repo root or CWD
    let candidate_paths = [
        PathBuf::from("embedded_python/bin/python"),
        PathBuf::from("../embedded_python/bin/python"),
        PathBuf::from("embedded_python/python.exe"),
        PathBuf::from("../embedded_python/python.exe"),
    ];

    for p in &candidate_paths {
        if p.exists() {
            return Some(to_absolute_path(p));
        }
    }

    // 2. Check application directory relative to current executable
    if let Ok(exe_path) = std::env::current_exe() {
        if let Some(exe_dir) = exe_path.parent() {
            let app_candidates = [
                exe_dir.join("embedded_python/bin/python"),
                exe_dir.join("../Resources/embedded_python/bin/python"),
                exe_dir.join("../../../embedded_python/bin/python"),
                exe_dir.join("../../../../embedded_python/bin/python"),
            ];
            for p in &app_candidates {
                if p.exists() {
                    return Some(to_absolute_path(p));
                }
            }
        }
    }

    // 3. Check user home cache directory ~/.chemdraw/embedded_python
    let home = std::env::var("HOME").unwrap_or_default();
    let home_path = PathBuf::from(home).join(".chemdraw/embedded_python/bin/python");
    if home_path.exists() {
        return Some(home_path);
    }

    None
}

/// Resolve the `site-packages` directory of the embedded Python environment
pub fn get_site_packages_dir(python_path: &Path) -> Option<PathBuf> {
    // 1. Check relative to python_path
    if let Some(bin_dir) = python_path.parent() {
        if let Some(venv_dir) = bin_dir.parent() {
            let lib_dir = venv_dir.join("lib");
            if let Ok(entries) = std::fs::read_dir(&lib_dir) {
                for entry in entries.flatten() {
                    let sp = entry.path().join("site-packages");
                    if sp.exists() {
                        return Some(sp);
                    }
                }
            }
        }
    }

    // 2. Direct hardcoded / known development fallbacks
    let candidate_sp = [
        PathBuf::from("embedded_python/lib/python3.11/site-packages"),
        PathBuf::from("../embedded_python/lib/python3.11/site-packages"),
    ];

    for sp in &candidate_sp {
        if sp.exists() {
            return Some(to_absolute_path(sp));
        }
    }

    None
}

/// Locate uv binary on the host
pub fn get_uv_path() -> Option<PathBuf> {
    let mut uv_candidates = vec![
        PathBuf::from("/usr/local/bin/uv"),
        PathBuf::from("/opt/homebrew/bin/uv"),
    ];
    if let Ok(home) = std::env::var("HOME") {
        uv_candidates.insert(0, PathBuf::from(home).join(".local/bin/uv"));
    }
    for p in &uv_candidates {
        if p.exists() {
            return Some(p.clone());
        }
    }

    // Check PATH via which
    if let Ok(output) = Command::new("which").arg("uv").output() {
        if output.status.success() {
            let p_str = String::from_utf8_lossy(&output.stdout).trim().to_string();
            if !p_str.is_empty() {
                return Some(PathBuf::from(p_str));
            }
        }
    }

    None
}

/// Configure Command environment for embedded virtualenv execution
pub(crate) fn configure_python_command(cmd: &mut Command, python_path: &Path) {
    cmd.env("PYTHONUNBUFFERED", "1");
    cmd.env_remove("PYTHONHOME");

    if let Some(bin_dir) = python_path.parent() {
        if let Some(venv_dir) = bin_dir.parent() {
            cmd.env("VIRTUAL_ENV", venv_dir);

            if let Some(sp) = get_site_packages_dir(python_path) {
                let sp_str = sp.to_string_lossy().to_string();
                if let Ok(existing_pp) = std::env::var("PYTHONPATH") {
                    cmd.env("PYTHONPATH", format!("{}:{}", sp_str, existing_pp));
                } else {
                    cmd.env("PYTHONPATH", sp_str);
                }
            }

            if let Ok(existing_path) = std::env::var("PATH") {
                cmd.env("PATH", format!("{}:{}", bin_dir.display(), existing_path));
            } else {
                cmd.env("PATH", bin_dir);
            }
        }
    }
}

/// Inspect current embedded Python environment details
pub fn inspect_python_runtime() -> Result<PythonRuntimeInfo, String> {
    let python_path = get_embedded_python_path().ok_or_else(|| {
        "Embedded Python binary not found. Please ensure uv initialized embedded_python."
            .to_string()
    })?;

    let py_str = python_path.to_string_lossy().to_string();

    // Query python version
    let mut ver_cmd = Command::new(&python_path);
    ver_cmd.arg("--version");
    configure_python_command(&mut ver_cmd, &python_path);

    let ver_output = ver_cmd
        .output()
        .map_err(|e| format!("Failed to query python version: {}", e))?;
    let ver_str = String::from_utf8_lossy(&ver_output.stdout)
        .trim()
        .to_string();
    let version = if ver_str.is_empty() {
        String::from_utf8_lossy(&ver_output.stderr)
            .trim()
            .to_string()
    } else {
        ver_str
    };

    // Query installed packages & chemdraw sdk version
    let sp_inject = if let Some(sp) = get_site_packages_dir(&python_path) {
        format!(
            "import sys\nif r'{}' not in sys.path:\n    sys.path.insert(0, r'{}')\n",
            sp.display(),
            sp.display()
        )
    } else {
        String::new()
    };

    let inspect_script = format!(
        r#"{sp_inject}
import sys
packages = []
try:
    import importlib.metadata
    packages = [f"{{dist.name}}=={{dist.version}}" for dist in importlib.metadata.distributions()]
except Exception:
    pass

chemdraw_ver = None
try:
    import chemdraw
    chemdraw_ver = getattr(chemdraw, '__version__', '0.1.0')
except Exception:
    pass

has_ipykernel = False
try:
    import ipykernel
    has_ipykernel = True
except Exception:
    pass

import json
print(json.dumps({{
    "packages": sorted(packages),
    "chemdraw_ver": chemdraw_ver,
    "has_ipykernel": has_ipykernel
}}))
"#,
        sp_inject = sp_inject
    );

    let mut pkg_cmd = Command::new(&python_path);
    pkg_cmd.arg("-c").arg(&inspect_script);
    configure_python_command(&mut pkg_cmd, &python_path);

    let pkg_output = pkg_cmd
        .output()
        .map_err(|e| format!("Failed to inspect python packages: {}", e))?;

    let mut chemdraw_sdk_version = None;
    let mut ipykernel_available = false;
    let mut packages = Vec::new();

    if pkg_output.status.success() {
        let json_str = String::from_utf8_lossy(&pkg_output.stdout);
        if let Ok(v) = serde_json::from_str::<serde_json::Value>(json_str.trim()) {
            if let Some(ver) = v.get("chemdraw_ver").and_then(|s| s.as_str()) {
                chemdraw_sdk_version = Some(ver.to_string());
            }
            if let Some(has_kernel) = v.get("has_ipykernel").and_then(|b| b.as_bool()) {
                ipykernel_available = has_kernel;
            }
            if let Some(arr) = v.get("packages").and_then(|a| a.as_array()) {
                packages = arr
                    .iter()
                    .filter_map(|p| p.as_str().map(|s| s.to_string()))
                    .collect();
            }
        }
    }

    Ok(PythonRuntimeInfo {
        is_embedded: true,
        python_path: py_str,
        python_version: version,
        uv_path: get_uv_path().map(|p| p.to_string_lossy().to_string()),
        chemdraw_sdk_version,
        ipykernel_available,
        packages,
    })
}

/// Execute Python code string using the embedded Python environment
pub fn run_python_code(code: &str) -> Result<PythonExecResult, String> {
    let python_path = get_embedded_python_path()
        .ok_or_else(|| "Embedded Python environment not found.".to_string())?;

    let mut full_script = String::new();
    if let Some(sp) = get_site_packages_dir(&python_path) {
        full_script.push_str(&format!(
            "import sys\nif r'{}' not in sys.path:\n    sys.path.insert(0, r'{}')\n",
            sp.display(),
            sp.display()
        ));
    }
    full_script.push_str(code);

    let start = Instant::now();

    let mut cmd = Command::new(&python_path);
    cmd.arg("-u")
        .arg("-c")
        .arg(&full_script)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    configure_python_command(&mut cmd, &python_path);

    let child = cmd
        .spawn()
        .map_err(|e| format!("Failed to spawn embedded python process: {}", e))?;

    let output = child
        .wait_with_output()
        .map_err(|e| format!("Python process wait error: {}", e))?;

    let duration_ms = start.elapsed().as_millis() as u64;
    let stdout = String::from_utf8_lossy(&output.stdout).to_string();
    let stderr = String::from_utf8_lossy(&output.stderr).to_string();
    let exit_code = output.status.code().unwrap_or(-1);

    Ok(PythonExecResult {
        success: output.status.success(),
        stdout,
        stderr,
        exit_code,
        duration_ms,
    })
}

/// Persistent Interactive Python Session Manager (for Terminal & Jupyter Notebook cells)
pub struct InteractiveKernelSession {
    pub session_id: String,
    pub history: Vec<String>,
}

fn get_sessions() -> &'static Mutex<HashMap<String, Vec<String>>> {
    static SESSIONS: std::sync::OnceLock<Mutex<HashMap<String, Vec<String>>>> =
        std::sync::OnceLock::new();
    SESSIONS.get_or_init(|| Mutex::new(HashMap::new()))
}

/// Execute an interactive Jupyter notebook cell preserving session variables and imports
pub fn run_interactive_cell(session_id: &str, cell_code: &str) -> Result<PythonExecResult, String> {
    let python_path = get_embedded_python_path()
        .ok_or_else(|| "Embedded Python environment not found.".to_string())?;

    let sessions_mutex = get_sessions();
    let past_history = {
        let sessions = sessions_mutex.lock().map_err(|e| e.to_string())?;
        sessions.get(session_id).cloned().unwrap_or_default()
    };

    // Accumulate code history for state continuity in cell execution
    let mut combined_script = String::new();
    combined_script.push_str("import sys\n");

    // Ensure site-packages is authoritative at index 0
    if let Some(sp) = get_site_packages_dir(&python_path) {
        combined_script.push_str(&format!(
            "if r'{}' not in sys.path:\n    sys.path.insert(0, r'{}')\n",
            sp.display(),
            sp.display()
        ));
    }

    for past_code in &past_history {
        combined_script.push_str(past_code);
        combined_script.push('\n');
    }
    combined_script.push_str(cell_code);

    let start = Instant::now();

    let mut cmd = Command::new(&python_path);
    cmd.arg("-u")
        .arg("-c")
        .arg(&combined_script)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    configure_python_command(&mut cmd, &python_path);

    let output = cmd
        .output()
        .map_err(|e| format!("Interactive cell execution error: {}", e))?;

    let duration_ms = start.elapsed().as_millis() as u64;
    let stdout = String::from_utf8_lossy(&output.stdout).to_string();
    let stderr = String::from_utf8_lossy(&output.stderr).to_string();
    let exit_code = output.status.code().unwrap_or(-1);

    if output.status.success()
        && let Ok(mut sessions) = sessions_mutex.lock()
    {
        sessions
            .entry(session_id.to_string())
            .or_default()
            .push(cell_code.to_string());
    }

    Ok(PythonExecResult {
        success: output.status.success(),
        stdout,
        stderr,
        exit_code,
        duration_ms,
    })
}

/// Reset interactive session history
pub fn reset_interactive_session(session_id: &str) -> Result<(), String> {
    let sessions_mutex = get_sessions();
    let mut sessions = sessions_mutex.lock().map_err(|e| e.to_string())?;
    sessions.remove(session_id);
    Ok(())
}
