# 🚀 TestingEditor v1.0.2 Release Notes

TestingEditor **v1.0.2** provides production hardening, complete removal of all example/mock placeholder data across all components, 100% native Rust window management controls, live interactive PTY terminal execution, and a fully functional Auto-Updater system.

---

## 🌟 Key Improvements in v1.0.2

### 1. Complete Mock Data Elimination (Zero Placeholders)
- **Marketplace**: Removed all mock extensions. Directly reads real installed `.teix` packages (e.g. `rust-analyzer.teix`) or shows clean installer state.
- **JSON Inspector**: Removed hardcoded fake schema. Inactive state cleanly prompts to paste or open `.json` files.
- **Docker Engine**: Removed fake mock containers. Directly connects to Windows Named Pipes (`//./pipe/docker_engine`) and displays clean status when Docker Desktop is offline.
- **Supabase Studio**: Removed mock tables. Prompts for real URL & Service Key in Settings and queries live schemas.
- **Data Table Viewer**: Removed fake mock user rows. Starts with clean "Open CSV / Table" loader.
- **Visual Project Map**: Removed hardcoded fake nodes/edges. Scans real workspace files dynamically using the Rust AST import parser.

### 2. 100% Native Rust Window Controls
- Integrated dedicated native Rust Tauri IPC commands for **Minimize**, **Maximize/Restore** (with dynamic restore icon and double-click TitleBar support), **Close**, and **Fullscreen** (`F11`), bypassing webview limitations and guaranteeing instant response on Windows.

### 3. Production-Grade Auto-Updater
- Integrated with `@tauri-apps/plugin-updater` and published `latest.json` manifest on GitHub Releases.
- Click the Update button in TitleBar to query GitHub Releases, download update with progress indicator, and automatically restart into the latest version.

### 4. Interactive Live PTY Terminal
- Connected `xterm.js` to real Windows `powershell.exe`, `cmd.exe`, or WSL sessions with ANSI color codes, bidirectional I/O, and auto-fit terminal resize.

---

## 📥 Downloads & Assets
- `TestingEditor_1.0.2_x64-setup.exe` (Official Windows NSIS Setup Installer)
- `TestingEditor_Portable_x64.exe` (Standalone Portable Binary)
- `latest.json` (Auto-Updater Manifest)
- `rust-analyzer.teix` (Rust Analyzer TEIX Extension)
- `TestingEditor_Workspace_v1.0.2.zip` (Source & Build Archive)
