pub mod ast_analyzer;

use std::path::Path;
use ast_analyzer::{analyze_workspace_graph, ProjectFlowGraph};

#[tauri::command]
pub async fn get_project_flow_graph(workspace_path: String) -> Result<ProjectFlowGraph, String> {
    tokio::task::spawn_blocking(move || {
        analyze_workspace_graph(Path::new(&workspace_path))
    }).await.map_err(|e| e.to_string())?
}
