# 🚀 TestingEditor v1.0.0 Release Notes

**TestingEditor** is an ultra-lightweight, high-performance modern code editor built from scratch with **Rust**, **Tauri v2**, **CodeMirror 6**, and **Monaco Editor**, designed for speed, low resource consumption, and seamless cloud developer workflows.

---

## 📦 What's New in v1.0.0

### 1. Dual-Core Editing Engine
- **CodeMirror 6 (Primary / Default)**: Sub-25ms cold startup latency, ~80% lower RAM footprint, virtualized rendering.
- **Monaco Editor (Compatibility)**: One-click engine switch in preferences for full VS Code parity.
- **Polished SVG Language Icons**: High-fidelity custom vector icons for Rust, Go, Python, JavaScript, TypeScript, HTML5, CSS, C++, C, C#, JSON, Docker, and TEIX.

### 2. Interactive Visual Project Map (Flow Editor)
- Live 2D dependency graph canvas where **every square represents a source file**.
- Directional bezier curves map import/export relationships parsed directly from AST syntax.
- Double-clicking any file card opens the file in the editor.

### 3. Deep Native Integrations
- **Git & GitHub**: Full staging, committing, branch management, visual diffs, and remote push/pull via `git2` (libgit2).
- **GitLab**: Merge requests and real-time CI/CD pipeline monitoring.
- **Google Drive**: One-click workspace snapshot compression and automated cloud backup/restore.
- **Supabase Studio**: Live database schema explorer, table viewer, SQL runner, and edge functions.
- **Docker Engine**: Container lifecycle management, live log streaming, and container terminal execution via Windows Named Pipes (`bollard`).

### 4. Five Polished Themes
- **Obsidian Dark Blue (Default)**: Deep black (`#080C14`) base with sky blue (`#38BDF8`) & electric blue (`#1D4ED8`) accents.
- **Emerald Cyber (Green)**: Black base with vibrant neon mint (`#10B981`) & emerald accents.
- **Solar Amber (Orange)**: Black base with glowing amber (`#F59E0B`) & rust accents.
- **Classic Dark**: Neutral studio charcoal with cool slate tones.
- **Daylight Light**: Modern high-contrast daylight palette with sky blue highlights.

### 5. Multi-Shell Terminal & Specialized Viewers
- **Terminal**: TestingEditor Shell, PowerShell (`pwsh.exe`), Command Prompt (`cmd.exe`), and WSL with WebGL acceleration.
- **Data Table Viewer**: Virtualized grid for CSV, TSV, Parquet, and database query data with column sorting, search, and CSV export.
- **Dedicated JSON Viewer**: Interactive collapsible tree with live JSONPath/jq query filter bar.

### 6. AI Assistant with Model Context Protocol (MCP) & Reasoning
- Multi-provider support: Google Gemini, Anthropic Claude, OpenAI, and local offline Ollama (DeepSeek-R1).
- Configurable **Thinking Budget / Reasoning Effort slider** (0 to 8192 tokens).
- MCP tool execution with `@file`, `@map`, `@diff`, and `@terminal` context attachment chips.

### 7. TEIX Extension Ecosystem (`.teix`)
- Support for custom `.teix` extension packages with in-editor marketplace and 1-click installation.

### 8. Auto-Save, WAL Crash Recovery & Windows Installer
- Background Write-Ahead Log (WAL) daemon protecting unsaved files across crashes.
- Custom NSIS Windows installer with "Open with TestingEditor" shell context menu integration.
- Auto-updater connected to `https://github.com/ImStaxis/TestingEditor.git`.

---

## 📥 Assets & Downloads
- `TestingEditor_1.0.0_x64-setup.exe` (Windows NSIS Installer)
- `TestingEditor_1.0.0_x64_en-US.msi` (Windows MSI Installer)
- `latest.json` (Tauri Auto-Updater Manifest)
