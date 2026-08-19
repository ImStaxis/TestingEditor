pub mod dwm;

#[tauri::command]
pub fn apply_windows_decorations<R: tauri::Runtime>(window: tauri::Window<R>) -> Result<(), String> {
    #[cfg(windows)]
    {
        if let Ok(hwnd) = window.hwnd() {
            dwm::enable_windows_modern_effects(hwnd.0 as isize);
        }
    }
    Ok(())
}
