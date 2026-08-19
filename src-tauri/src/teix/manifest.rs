use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixContributes {
    pub commands: Option<Vec<TeixCommand>>,
    pub themes: Option<Vec<TeixThemeContrib>>,
    pub languages: Option<Vec<TeixLanguageContrib>>,
    pub custom_panels: Option<Vec<TeixPanelContrib>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixCommand {
    pub id: String,
    pub title: String,
    pub category: Option<String>,
    pub keybinding: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixThemeContrib {
    pub id: String,
    pub label: String,
    pub ui_theme: String,
    pub path: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixLanguageContrib {
    pub id: String,
    pub extensions: Vec<String>,
    pub aliases: Option<Vec<String>>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixPanelContrib {
    pub id: String,
    pub title: String,
    pub icon: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TeixManifest {
    pub id: String,
    pub name: String,
    pub display_name: Option<String>,
    pub version: String,
    pub publisher: String,
    pub description: String,
    pub icon: Option<String>,
    pub main: Option<String>,
    pub wasm: Option<String>,
    pub contributes: Option<TeixContributes>,
    pub permissions: Option<Vec<String>>, // e.g. ["fs:read", "net:fetch"]
}
