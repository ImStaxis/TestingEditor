pub mod manifest;
pub mod loader;

use std::path::Path;
use manifest::TeixManifest;
use loader::{list_installed_extensions, install_teix_file, uninstall_extension};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarketplaceExtensionItem {
    pub id: String,
    pub name: String,
    pub version: String,
    pub publisher: String,
    pub description: String,
    pub downloads: u64,
    pub rating: f32,
    pub icon_url: String,
    pub tags: Vec<String>,
}

#[tauri::command]
pub fn teix_get_installed() -> Result<Vec<TeixManifest>, String> {
    list_installed_extensions()
}

#[tauri::command]
pub fn teix_install(path: String) -> Result<TeixManifest, String> {
    install_teix_file(Path::new(&path))
}

#[tauri::command]
pub fn teix_remove(id: String) -> Result<(), String> {
    uninstall_extension(&id)
}

#[tauri::command]
pub fn teix_browse_marketplace() -> Vec<MarketplaceExtensionItem> {
    vec![
        MarketplaceExtensionItem {
            id: "teix.rust-analyzer-pro".into(),
            name: "Rust Analyzer Pro".into(),
            version: "2.4.0".into(),
            publisher: "TestingEditor Team".into(),
            description: "Advanced semantic highlights, macro expansion, and inline test runner for Rust.".into(),
            downloads: 142800,
            rating: 4.95,
            icon_url: "rust".into(),
            tags: vec!["rust".into(), "lsp".into(), "debugger".into()],
        },
        MarketplaceExtensionItem {
            id: "teix.python-turbo".into(),
            name: "Python Turbo Dev".into(),
            version: "1.8.2".into(),
            publisher: "TestingEditor Community".into(),
            description: "High-speed Pyright integration, virtual environment switcher, and NumPy array visualizer.".into(),
            downloads: 98400,
            rating: 4.88,
            icon_url: "python".into(),
            tags: vec!["python".into(), "data-science".into()],
        },
        MarketplaceExtensionItem {
            id: "teix.cyber-theme-pack".into(),
            name: "Cyber & Neon Themes".into(),
            version: "3.1.0".into(),
            publisher: "AestheticDevs".into(),
            description: "10 ultra-contrast dark themes with glowing accents and OLED black support.".into(),
            downloads: 75200,
            rating: 4.92,
            icon_url: "theme".into(),
            tags: vec!["theme".into(), "ui".into()],
        },
        MarketplaceExtensionItem {
            id: "teix.docker-lens".into(),
            name: "Docker Lens & Swarm".into(),
            version: "1.2.0".into(),
            publisher: "ContainerOps".into(),
            description: "Live CPU/Memory container monitoring, image visualizer, and compose wizard.".into(),
            downloads: 51200,
            rating: 4.82,
            icon_url: "docker".into(),
            tags: vec!["docker".into(), "devops".into()],
        },
        MarketplaceExtensionItem {
            id: "teix.supabase-flow".into(),
            name: "Supabase Flow Studio".into(),
            version: "2.0.1".into(),
            publisher: "CloudTools".into(),
            description: "Direct SQL execution, schema ERD visualizer, and edge function generator.".into(),
            downloads: 64100,
            rating: 4.91,
            icon_url: "supabase".into(),
            tags: vec!["supabase".into(), "database".into(), "sql".into()],
        },
        MarketplaceExtensionItem {
            id: "teix.mcp-toolkit".into(),
            name: "MCP Toolkit & Studio".into(),
            version: "1.5.0".into(),
            publisher: "AI Foundations".into(),
            description: "Model Context Protocol live debugger, server launcher, and inspector.".into(),
            downloads: 89300,
            rating: 4.97,
            icon_url: "mcp".into(),
            tags: vec!["ai".into(), "mcp".into(), "agent".into()],
        },
    ]
}
