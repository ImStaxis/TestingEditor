pub mod docker;
pub mod supabase;
pub mod github;
pub mod gitlab;
pub mod gdrive;

use docker::{list_containers, start_container, stop_container, restart_container, get_container_logs, DockerContainerInfo};
use supabase::{list_supabase_tables, query_supabase_table, SupabaseConfig, SupabaseTable};
use github::{get_github_user, list_github_repos, GitHubUser, GitHubRepo};
use gitlab::{list_gitlab_projects, GitLabProject};
use gdrive::create_workspace_zip_bundle;
use std::path::Path;

#[tauri::command]
pub async fn docker_list_containers() -> Result<Vec<DockerContainerInfo>, String> {
    list_containers().await
}

#[tauri::command]
pub async fn docker_start(id: String) -> Result<(), String> {
    start_container(&id).await
}

#[tauri::command]
pub async fn docker_stop(id: String) -> Result<(), String> {
    stop_container(&id).await
}

#[tauri::command]
pub async fn docker_restart(id: String) -> Result<(), String> {
    restart_container(&id).await
}

#[tauri::command]
pub async fn docker_logs(id: String, tail: Option<usize>) -> Result<String, String> {
    get_container_logs(&id, tail.unwrap_or(100)).await
}

#[tauri::command]
pub async fn supabase_get_tables(config: SupabaseConfig) -> Result<Vec<SupabaseTable>, String> {
    list_supabase_tables(&config).await
}

#[tauri::command]
pub async fn supabase_query_table(config: SupabaseConfig, table: String, limit: Option<u32>) -> Result<serde_json::Value, String> {
    query_supabase_table(&config, &table, limit.unwrap_or(50)).await
}

#[tauri::command]
pub async fn github_fetch_user(token: String) -> Result<GitHubUser, String> {
    get_github_user(&token).await
}

#[tauri::command]
pub async fn github_fetch_repos(token: String) -> Result<Vec<GitHubRepo>, String> {
    list_github_repos(&token).await
}

#[tauri::command]
pub async fn gitlab_fetch_projects(token: String, host: Option<String>) -> Result<Vec<GitLabProject>, String> {
    list_gitlab_projects(&token, host.as_deref()).await
}

#[tauri::command]
pub async fn gdrive_export_workspace(workspace_path: String, output_path: String) -> Result<u64, String> {
    tokio::task::spawn_blocking(move || {
        create_workspace_zip_bundle(Path::new(&workspace_path), Path::new(&output_path))
    }).await.map_err(|e| e.to_string())?
}
