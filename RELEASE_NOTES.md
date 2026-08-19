# 🚀 TestingEditor v1.0.1 Release Notes

TestingEditor **v1.0.1** introduces a major refinement across visual themes, native window controls, AI layout ergonomics, live PTY terminal execution, real MCP server support, and a dedicated Rust-Analyzer extension format.

---

## 🌟 Key Improvements in v1.0.1

### 1. Clean Startup & Welcome Dashboard
- **Removed All Placeholder Mocks**: The editor starts clean with zero fake tabs or placeholder files.
- **Interactive Welcome Screen**: Quick action cards to create a new file (`Ctrl+N`), quick open/route search (`Ctrl+P`), jump to the Visual Project Map, or toggle the AI assistant (`Ctrl+L`).

### 2. Overhauled High-Contrast Visual Themes
- **Emerald Cyber (Green)**: Replaced muddy colors with deep jade black (`#050807`), dark imperial surfaces, and luminous neon mint accents (`#10B981` / `#34D399`).
- **Solar Amber (Orange)**: Replaced flat browns with rich obsidian coal (`#080604`), copper surfaces, and radiant golden amber accents (`#F59E0B` / `#FBBF24`).
- **Obsidian Dark Blue (Flagship)**: Deep void black (`#060911`) base with electric sky blue (`#38BDF8`).
- **Classic Dark & Daylight Light**: Refined contrast and typography.

### 3. Native Windows Controls & Fullscreen
- Integrated native Tauri v2 window APIs for **Minimize**, **Maximize/Restore** (with dynamic square / restore icons), **Close**, and **Fullscreen** (`F11` keybinding & TitleBar double-click).

### 4. Quick Route / File Search (`Ctrl+P` / `Ctrl+O`)
- Fast fuzzy search modal over all project files and folders with keyboard navigation (`↑`/`↓`, `Enter` to open, `Esc` to close).

### 5. Right-Sided AI Assistant & Real MCP Hub
- **Right Sidebar Position**: AI Chat Drawer repositioned to the right side of the screen, allowing concurrent use of the file explorer and AI agent.
- **Real MCP Server Integration**: Support for connecting real local `stdio` (via `npx`, `uvx`, or custom binaries) and `sse` MCP servers with dynamic tool discovery and reasoning controls.

### 6. Real Rust-Analyzer TEIX Extension
- Bundled official `rust-analyzer.teix` extension with LSP commands (`rust-analyzer.run`, `rust-analyzer.check`, `rust-analyzer.expandMacro`, `rust-analyzer.runTest`).

### 7. Refined Folder & Language Icons
- Redesigned SVG folder icons (open/closed with layered depth) and crisp vector icons for Rust, Python, Go, TypeScript, JavaScript, HTML5, CSS3, C++, C, C#, JSON, Docker, and TEIX.

### 8. Modernized JSON Inspector
- Tree view with vertical indentation guides, colorized syntax tokens, collapsible arrows with item badges, live search filter, and instant JSONPath copy.

### 9. Live Bi-Directional PTY Terminal
- Connected `xterm.js` to the native Rust `portable-pty` backend for interactive PowerShell, Command Prompt, and WSL sessions with ANSI color codes and dynamic resize.

### 10. Unified Settings Panel
- Cleaned TitleBar clutter. All themes, engine selectors (CodeMirror 6 / Monaco), typography, auto-save interval, AI keys, and MCP servers are neatly consolidated in the Preferences modal.

---

## 📥 Downloads & Assets
- `TestingEditor_1.0.1_x64-setup.exe` (Official Windows NSIS Setup Installer)
- `TestingEditor_Portable_x64.exe` (Standalone Portable Binary)
- `rust-analyzer.teix` (Rust Analyzer TEIX Extension)
- `TestingEditor_Workspace_v1.0.1.zip` (Source & Build Bundle)
