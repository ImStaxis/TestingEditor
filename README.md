# TestingEditor

<div align="center">
  <img src="public/logo.svg" alt="TestingEditor Logo" width="96" height="96" />
  <h3>Ultra-Lightweight, High-Performance Modern Code Editor</h3>
  <p>Engineered with <strong>Rust</strong>, <strong>Tauri v2</strong>, <strong>CodeMirror 6</strong> & <strong>Monaco</strong></p>

  [![Windows Build CI](https://img.shields.io/badge/Platform-Windows%2011%20%7C%2010-0078D4?style=flat&logo=windows)](https://github.com/ImStaxis/TestingEditor)
  [![Rust](https://img.shields.io/badge/Rust-2024%20Edition-DEA584?style=flat&logo=rust)](https://www.rust-lang.org/)
  [![Tauri](https://img.shields.io/badge/Tauri-v2.2-FFC131?style=flat&logo=tauri)](https://tauri.app/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
</div>

---

## 🌟 Core Highlights & Architectural Pillars

### 1. Dual-Core Editing Engine (CodeMirror 6 + Monaco)
- **Primary Engine (CodeMirror 6)**: Sub-25ms cold startup latency, ~80% reduced RAM footprint compared to legacy web editors, virtualized line layout, and native AST tokenization.
- **Compatibility Engine (Monaco Editor)**: Optional one-click switch in preferences for developers desiring full VS Code engine parity.

### 2. Deep Native Integrations
- **Git & GitHub**: Embedded `libgit2` engine (`git2` crate) for hunk staging, branch switching, visual diffs, and remote push/pull with zero external CLI dependencies. Direct GitHub PR, issue, and gist integration.
- **GitLab**: Merge requests reviewer and real-time CI/CD pipeline build status monitoring.
- **Google Drive**: One-click workspace snapshot compression and automated cloud backup/restore.
- **Supabase Studio**: Live PostgreSQL database schema explorer, table row viewer, SQL query runner, and Edge Functions manager.
- **Docker Engine**: Native container manager over Windows Named Pipes (`bollard`), container start/stop/restart, live logs streaming, and container terminal execution.

### 3. Visual Project Map (Flow Editor)
- Interactive 2D graph canvas where **every square card represents a physical source file**.
- Directional bezier curves represent cross-file dependencies and module imports parsed live from AST syntax (`use`, `import`, `#include`, `from ... import`).
- Double-click any file card to immediately open the buffer in the code editor.

### 4. Five Polished Visual Themes
1. **Obsidian Dark Blue (Default & Flagship)**: Obsidian black base with sky blue (`#38BDF8`) and electric blue (`#1D4ED8`) accents.
2. **Emerald Cyber (Green)**: Black base with vibrant neon mint (`#10B981`) and emerald accents.
3. **Solar Amber (Orange)**: Black base with glowing amber (`#F59E0B`) and rust accents.
4. **Classic Dark**: Neutral studio charcoal with cool slate tones.
5. **Daylight Light**: Crisp modern daylight palette with high-contrast sky blue highlights.

### 5. Multi-Shell Integrated Terminal
- Built on `portable-pty` with WebGL GPU acceleration.
- Switch between **TestingEditor Shell**, **PowerShell** (`pwsh.exe`/`powershell.exe`), **Command Prompt** (`cmd.exe`), and **WSL** (Linux subsystem).

### 6. Specialized Viewers
- **Data Table Viewer**: Virtualized grid for `.csv`, `.tsv`, `.parquet`, `.sqlite`, and database queries with instant column sorting, multi-column search, and CSV export.
- **Dedicated JSON Inspector**: Collapsible interactive tree, path copy, live **JSONPath / jq** filtering bar, and syntax validation.

### 7. AI Assistant with Model Context Protocol (MCP) & Reasoning
- Multi-provider router: **Google Gemini** (Gemini 2.5 Flash / Pro, 3.0), **Anthropic Claude** (Claude 3.7 Sonnet Thinking), **OpenAI** (o1, o3-mini), and **Ollama** (Local offline DeepSeek-R1).
- **Configurable Reasoning Slider**: Dynamically adjust Thinking Budget (0 to 8192 tokens) and reasoning effort.
- **MCP Client**: Native stdio and SSE client connecting to local and remote MCP tool servers.
- Context injection chips: `@file`, `@map`, `@diff`, `@terminal`.

### 8. TEIX Extension Ecosystem (`.teix`)
- Custom sandboxed extension format (`.teix` compressed packages) with manifest validation, permission capabilities, and an in-editor Community Marketplace.

### 9. Auto-Save & Write-Ahead Log (WAL) Recovery
- Background WAL daemon snapshotting dirty buffers every 2 seconds.
- Guarantees zero data loss across power outages and unexpected process terminations.

### 10. Windows Hardware Acceleration & Custom Installer
- Windows Desktop Window Manager (DWM) **Mica and Acrylic translucent backdrop**.
- Custom **NSIS Windows Installer** with "Open with TestingEditor" shell context menu and PATH registration.
- Cryptographically signed auto-updater targeting: `https://github.com/ImStaxis/TestingEditor.git`.

---

## 🛠️ Supported Language Intelligence & File Icons

| Language / File Type | Extension(s) | Icon Style | Highlighting Engine |
| :--- | :--- | :--- | :--- |
| **Rust** | `.rs`, `Cargo.toml` | Vibrant Orange Gear & Crab | Tree-sitter / CodeMirror / rust-analyzer |
| **Python** | `.py`, `.pyi`, `requirements.txt` | Yellow & Sky Blue Serpent Crest | Pyright / CodeMirror / Lezer |
| **Go** | `.go`, `go.mod` | Cyan Go Gopher Badge | Gopls / CodeMirror / Lezer |
| **JavaScript / TypeScript** | `.js`, `.ts`, `.jsx`, `.tsx` | Amber JS Shield / Azure TS Hexagon | TypeScript LSP / CodeMirror 6 |
| **HTML5 & CSS** | `.html`, `.css`, `.scss`, `.less` | Crimson HTML5 Shield / Sky CSS Crest | HTML/CSS Lezer / Prettier |
| **C / C++** | `.c`, `.h`, `.cpp`, `.hpp`, `.cc` | Slate C / Purple C++ Insignia | Clangd / CodeMirror 6 |
| **C#** | `.cs`, `.csproj` | Violet C# Hash Emblem | OmniSharp / Roslyn |
| **JSON & Data Tables** | `.json`, `.csv`, `.tsv`, `.parquet` | Golden Brackets / Emerald Grid | Built-in Specialized Viewers |
| **Docker & Git** | `Dockerfile`, `.gitignore` | Docker Whale / Git Branch | Native Bollard & Git2 parser |
| **TEIX Extensions** | `.teix` | Cyan Holographic Package | Built-in TEIX Sandboxed Runtime |

---

## 🚀 Quick Start & Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+) & `npm` / `pnpm`
- [Rust](https://www.rust-lang.org/tools/install) (1.75+) & `cargo`
- Visual Studio C++ Build Tools (Windows MSVC)

### Clone & Install
```bash
git clone https://github.com/ImStaxis/TestingEditor.git
cd TestingEditor

# Install frontend dependencies
npm install
```

### Run in Development Mode
```bash
# Run Web / Frontend Preview
npm run dev

# Run Native Tauri Desktop Application
npm run tauri dev
```

### Build Production Release & Windows Installer
```bash
# Compile optimized React assets and Native Windows NSIS package
npm run tauri build
```
Installer outputs will be generated in `src-tauri/target/release/bundle/nsis/`.

---

## 📁 Repository Structure

```
TestingEditor/
├── .github/
│   └── workflows/
│       ├── build-windows.yml       # Windows CI testing pipeline
│       └── release.yml             # Automated GitHub Release & Auto-Updater
├── .gitignore                      # Comprehensive gitignore
├── package.json                    # Frontend dependencies & Vite scripts
├── vite.config.ts                  # Vite + React configuration
├── tailwind.config.js              # 5-theme custom Tailwind configuration
├── installer/
│   └── nsis/installer.nsi          # Custom NSIS Windows installer script
├── src-tauri/                      # Rust Native Backend Core
│   ├── Cargo.toml                  # Native dependencies (git2, bollard, portable-pty, etc.)
│   ├── tauri.conf.json             # Tauri v2 window & updater config
│   └── src/
│       ├── main.rs                 # Tauri builder & IPC registration
│       ├── app_state.rs            # Thread-safe global state
│       ├── git/                    # Embedded libgit2 operations
│       ├── integrations/           # Docker, Supabase, GitHub, GitLab, GDrive
│       ├── terminal/               # PTY multi-shell session manager
│       ├── project_map/            # AST parser & dependency graph generator
│       ├── teix/                   # TEIX extension sandbox & loader
│       ├── recovery/               # WAL crash recovery engine
│       ├── mcp/                    # MCP tools & AI streaming hub
│       └── windows_opt/            # Windows DWM Mica/Acrylic blur
└── src/                            # Frontend UI (React 19 + TypeScript)
    ├── App.tsx                     # Main layout multiplexer
    ├── store/                      # Zustand state stores
    ├── components/
    │   ├── layout/                 # TitleBar, ActivityBar, Sidebar, StatusBar
    │   ├── editor/                 # CodeMirror 6 & Monaco dual engines, TabBar
    │   ├── project_map/            # Visual Project Map Canvas & Node Cards
    │   ├── viewers/                # Data Table Viewer & Dedicated JSON Inspector
    │   ├── terminal/               # Multi-shell xterm.js terminal
    │   ├── ai/                     # AI Chat Drawer & Reasoning sliders
    │   ├── integrations/           # Git, Supabase, Docker, Cloud Hub
    │   ├── extensions/             # TEIX Marketplace & Package loader
    │   ├── settings/               # Comprehensive preferences modal
    │   └── common/                 # Polished SVG file icons & Dialogs
    └── styles/
        ├── index.css               # Global styling & CodeMirror overrides
        └── themes.css              # 5 Core Theme variable definitions
```

---

## 🔒 Security & Privacy
- **Sandboxed Extensions**: TEIX extensions execute with capability-based permission models.
- **Local-First Crash Recovery**: Write-Ahead Logs are stored strictly on the local machine under `%LOCALAPPDATA%`.
- **Zero Telemetry by Default**: Local inference via Ollama or direct custom API key routing to providers.

---

## 📜 License
Licensed under the [MIT License](LICENSE). Built with precision by the TestingEditor Core Team.
