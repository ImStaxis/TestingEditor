use portable_pty::{native_pty_system, CommandBuilder, MasterPty, PtySize};
use std::io::{Read, Write};
use std::sync::{Arc, Mutex};
use std::thread;
use tauri::Emitter;
use serde::{Deserialize, Serialize};

pub struct PtySession {
    pub id: String,
    pub master: Arc<Mutex<Box<dyn MasterPty + Send>>>,
    pub writer: Arc<Mutex<Box<dyn Write + Send>>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ShellProfile {
    pub id: String,
    pub name: String,
    pub executable: String,
    pub icon: String,
}

pub fn get_available_shells() -> Vec<ShellProfile> {
    vec![
        ShellProfile {
            id: "pwsh".into(),
            name: "PowerShell".into(),
            executable: "powershell.exe".into(),
            icon: "terminal-powershell".into(),
        },
        ShellProfile {
            id: "cmd".into(),
            name: "Command Prompt".into(),
            executable: "cmd.exe".into(),
            icon: "terminal-cmd".into(),
        },
        ShellProfile {
            id: "teshell".into(),
            name: "TestingEditor Shell".into(),
            executable: "cmd.exe".into(),
            icon: "terminal-te".into(),
        },
        ShellProfile {
            id: "wsl".into(),
            name: "WSL (Ubuntu)".into(),
            executable: "wsl.exe".into(),
            icon: "terminal-linux".into(),
        },
    ]
}

pub fn spawn_pty_session<R: tauri::Runtime>(
    app_handle: tauri::AppHandle<R>,
    id: String,
    shell_cmd: String,
    cwd: Option<String>,
    cols: u16,
    rows: u16,
) -> Result<PtySession, String> {
    let pty_system = native_pty_system();
    let pair = pty_system
        .openpty(PtySize {
            rows,
            cols,
            pixel_width: 0,
            pixel_height: 0,
        })
        .map_err(|e| e.to_string())?;

    let mut cmd = CommandBuilder::new(&shell_cmd);
    if let Some(dir) = cwd {
        cmd.cwd(dir);
    }

    let _child = pair.slave.spawn_command(cmd).map_err(|e| e.to_string())?;
    let mut reader = pair.master.try_clone_reader().map_err(|e| e.to_string())?;
    let writer = pair.master.take_writer().map_err(|e| e.to_string())?;

    let event_id = id.clone();
    thread::spawn(move || {
        let mut buffer = [0u8; 4096];
        while let Ok(n) = reader.read(&mut buffer) {
            if n == 0 {
                break;
            }
            let data = String::from_utf8_lossy(&buffer[..n]).to_string();
            let _ = app_handle.emit(&format!("pty-data-{}", event_id), data);
        }
    });

    Ok(PtySession {
        id,
        master: Arc::new(Mutex::new(pair.master)),
        writer: Arc::new(Mutex::new(writer)),
    })
}
