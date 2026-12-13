use crate::python_runtime;

#[tauri::command]
pub fn py_get_runtime_info() -> Result<python_runtime::PythonRuntimeInfo, String> {
    python_runtime::inspect_python_runtime()
}

#[tauri::command]
pub fn py_exec_code(code: String) -> Result<python_runtime::PythonExecResult, String> {
    python_runtime::run_python_code(&code)
}

#[tauri::command]
pub fn py_exec_cell(
    session_id: String,
    code: String,
) -> Result<python_runtime::PythonExecResult, String> {
    python_runtime::run_interactive_cell(&session_id, &code)
}

#[tauri::command]
pub fn py_reset_session(session_id: String) -> Result<(), String> {
    python_runtime::reset_interactive_session(&session_id)
}
