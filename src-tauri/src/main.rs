// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod app_state;
mod git;
mod integrations;
mod terminal;
mod project_map;
mod teix;
mod recovery;
mod mcp;
mod windows_opt;

use app_state::AppState;
use tauri::{Manager, Window};

#[tauri::command]
fn app_window_minimize(window: Window) -> Result<(), String> {
    window.minimize().map_err(|e| e.to_string())
}

#[tauri::command]
fn app_window_toggle_maximize(window: Window) -> Result<bool, String> {
    if window.is_maximized().unwrap_or(false) {
        window.unmaximize().map_err(|e| e.to_string())?;
        Ok(false)
    } else {
        window.maximize().map_err(|e| e.to_string())?;
        Ok(true)
    }
}

#[tauri::command]
fn app_window_is_maximized(window: Window) -> Result<bool, String> {
    window.is_maximized().map_err(|e| e.to_string())
}

#[tauri::command]
fn app_window_close(window: Window) -> Result<(), String> {
    window.close().map_err(|e| e.to_string())
}

#[tauri::command]
fn app_window_toggle_fullscreen(window: Window) -> Result<bool, String> {
    let is_fs = window.is_fullscreen().unwrap_or(false);
    window.set_fullscreen(!is_fs).map_err(|e| e.to_string())?;
    Ok(!is_fs)
}

#[tauri::command]
fn get_system_info() -> serde_json::Value {
    serde_json::json!({
        "app_name": "TestingEditor",
        "version": "1.0.2",
        "os": std::env::consts::OS,
        "arch": std::env::consts::ARCH,
        "engine": "Rust + Tauri v2 & CodeMirror 6 / Monaco",
    })
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_window_state::Builder::default().build())
        .manage(AppState::new())
        .setup(|app| {
            if let Some(main_window) = app.get_webview_window("main") {
                let _ = windows_opt::apply_windows_decorations(main_window.as_ref().window());
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_system_info,
            // Native Window Controls (100% Rust)
            app_window_minimize,
            app_window_toggle_maximize,
            app_window_is_maximized,
            app_window_close,
            app_window_toggle_fullscreen,
            // Windows Optimizations
            windows_opt::apply_windows_decorations,
            // Git
            git::git_get_status,
            git::git_stage,
            git::git_unstage,
            git::git_commit_changes,
            git::git_get_diff,
            git::git_push_origin,
            // Cloud Integrations
            integrations::docker_list_containers,
            integrations::docker_start,
            integrations::docker_stop,
            integrations::docker_restart,
            integrations::docker_logs,
            integrations::supabase_get_tables,
            integrations::supabase_query_table,
            integrations::github_fetch_user,
            integrations::github_fetch_repos,
            integrations::gitlab_fetch_projects,
            integrations::gdrive_export_workspace,
            // Visual Project Map
            project_map::get_project_flow_graph,
            // Terminal
            terminal::terminal_get_shells,
            terminal::terminal_create,
            terminal::terminal_write,
            terminal::terminal_resize,
            terminal::terminal_close,
            // TEIX Extensions & Marketplace
            teix::teix_get_installed,
            teix::teix_install,
            teix::teix_remove,
            teix::teix_browse_marketplace,
            // Recovery & WAL
            recovery::recovery_save_snapshot,
            recovery::recovery_get_snapshot,
            recovery::recovery_clear,
            // MCP & AI Chat
            mcp::mcp_get_servers,
            mcp::mcp_get_tools,
            mcp::ai_send_message,
        ])
        .run(tauri::generate_context!())
        .expect("error while running TestingEditor application");
}
