use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::fs::{self, File};
use std::io::Write;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RecoveryFileTab {
    pub path: String,
    pub title: String,
    pub content: String,
    pub is_dirty: bool,
    pub cursor_line: u32,
    pub cursor_col: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RecoverySession {
    pub timestamp: String,
    pub workspace_path: Option<String>,
    pub active_tab_index: usize,
    pub tabs: Vec<RecoveryFileTab>,
}

fn get_recovery_dir() -> PathBuf {
    #[cfg(windows)]
    {
        if let Ok(localappdata) = std::env::var("LOCALAPPDATA") {
            let p = PathBuf::from(localappdata).join("TestingEditor").join("recovery");
            let _ = fs::create_dir_all(&p);
            return p;
        }
    }
    let p = PathBuf::from(".te-recovery");
    let _ = fs::create_dir_all(&p);
    p
}

pub fn save_wal_snapshot(session: &RecoverySession) -> Result<(), String> {
    let dir = get_recovery_dir();
    let file_path = dir.join("session_snapshot.json");
    let json = serde_json::to_string_pretty(session).map_err(|e| e.to_string())?;
    
    let mut file = File::create(file_path).map_err(|e| e.to_string())?;
    file.write_all(json.as_bytes()).map_err(|e| e.to_string())?;
    file.flush().map_err(|e| e.to_string())?;
    Ok(())
}

pub fn load_wal_snapshot() -> Option<RecoverySession> {
    let dir = get_recovery_dir();
    let file_path = dir.join("session_snapshot.json");
    if file_path.exists() {
        if let Ok(content) = fs::read_to_string(file_path) {
            if let Ok(session) = serde_json::from_str::<RecoverySession>(&content) {
                // If there are dirty files or open tabs
                if !session.tabs.is_empty() {
                    return Some(session);
                }
            }
        }
    }
    None
}

pub fn clear_wal_snapshot() -> Result<(), String> {
    let dir = get_recovery_dir();
    let file_path = dir.join("session_snapshot.json");
    if file_path.exists() {
        let _ = fs::remove_file(file_path);
    }
    Ok(())
}
