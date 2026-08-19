pub mod pty_session;

use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use lazy_static::lazy_static;
use portable_pty::PtySize;
use pty_session::{get_available_shells, spawn_pty_session, PtySession, ShellProfile};

lazy_static! {
    static ref SESSIONS: Arc<Mutex<HashMap<String, PtySession>>> = Arc::new(Mutex::new(HashMap::new()));
}

#[tauri::command]
pub fn terminal_get_shells() -> Vec<ShellProfile> {
    get_available_shells()
}

#[tauri::command]
pub fn terminal_create<R: tauri::Runtime>(
    app_handle: tauri::AppHandle<R>,
    id: String,
    shell_id: String,
    cwd: Option<String>,
    cols: u16,
    rows: u16,
) -> Result<(), String> {
    let shells = get_available_shells();
    let shell = shells.into_iter().find(|s| s.id == shell_id).unwrap_or_else(|| ShellProfile {
        id: "default".into(),
        name: "PowerShell".into(),
        executable: "powershell.exe".into(),
        icon: "terminal-powershell".into(),
    });

    let session = spawn_pty_session(app_handle, id.clone(), shell.executable, cwd, cols, rows)?;
    let mut map = SESSIONS.lock().map_err(|e| e.to_string())?;
    map.insert(id, session);
    Ok(())
}

#[tauri::command]
pub fn terminal_write(id: String, data: String) -> Result<(), String> {
    let map = SESSIONS.lock().map_err(|e| e.to_string())?;
    if let Some(session) = map.get(&id) {
        let mut writer = session.writer.lock().map_err(|e| e.to_string())?;
        writer.write_all(data.as_bytes()).map_err(|e| e.to_string())?;
        writer.flush().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn terminal_resize(id: String, cols: u16, rows: u16) -> Result<(), String> {
    let map = SESSIONS.lock().map_err(|e| e.to_string())?;
    if let Some(session) = map.get(&id) {
        let master = session.master.lock().map_err(|e| e.to_string())?;
        master.resize(PtySize {
            rows,
            cols,
            pixel_width: 0,
            pixel_height: 0,
        }).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn terminal_close(id: String) -> Result<(), String> {
    let mut map = SESSIONS.lock().map_err(|e| e.to_string())?;
    map.remove(&id);
    Ok(())
}
