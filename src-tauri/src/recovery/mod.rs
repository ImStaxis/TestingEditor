pub mod wal;

use wal::{save_wal_snapshot, load_wal_snapshot, clear_wal_snapshot, RecoverySession};

#[tauri::command]
pub fn recovery_save_snapshot(session: RecoverySession) -> Result<(), String> {
    save_wal_snapshot(&session)
}

#[tauri::command]
pub fn recovery_get_snapshot() -> Option<RecoverySession> {
    load_wal_snapshot()
}

#[tauri::command]
pub fn recovery_clear() -> Result<(), String> {
    clear_wal_snapshot()
}
