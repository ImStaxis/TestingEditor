use std::sync::Arc;
use tokio::sync::Mutex;
use std::collections::HashMap;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct EditorSettings {
    pub theme: String,
    pub editor_engine: String, // "codemirror" or "monaco"
    pub font_size: u32,
    pub font_family: String,
    pub tab_size: u32,
    pub auto_save: bool,
    pub auto_save_delay_ms: u64,
    pub ai_provider: String,
    pub ai_model: String,
    pub ai_reasoning_effort: String, // "low", "medium", "high"
    pub ai_api_key: Option<String>,
}

impl Default for EditorSettings {
    fn default() -> Self {
        Self {
            theme: "theme-dark-blue".to_string(),
            editor_engine: "codemirror".to_string(),
            font_size: 14,
            font_family: "JetBrains Mono".to_string(),
            tab_size: 4,
            auto_save: true,
            auto_save_delay_ms: 1000,
            ai_provider: "gemini".to_string(),
            ai_model: "gemini-2.5-flash".to_string(),
            ai_reasoning_effort: "high".to_string(),
            ai_api_key: None,
        }
    }
}

pub struct AppState {
    pub current_workspace: Arc<Mutex<Option<String>>>,
    pub settings: Arc<Mutex<EditorSettings>>,
    pub active_terminals: Arc<Mutex<HashMap<String, u32>>>,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            current_workspace: Arc::new(Mutex::new(None)),
            settings: Arc::new(Mutex::new(EditorSettings::default())),
            active_terminals: Arc::new(Mutex::new(HashMap::new())),
        }
    }
}
