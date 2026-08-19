pub mod status;
pub mod commit;
pub mod diff;

use std::path::Path;
use status::{get_repo_status, GitRepoStatus};
use commit::{create_commit, stage_file, unstage_file};
use diff::{get_file_diff, FileDiff};

#[tauri::command]
pub async fn git_get_status(path: String) -> Result<GitRepoStatus, String> {
    tokio::task::spawn_blocking(move || {
        get_repo_status(Path::new(&path))
    }).await.map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn git_stage(repo_path: String, file_path: String) -> Result<(), String> {
    tokio::task::spawn_blocking(move || {
        stage_file(Path::new(&repo_path), &file_path)
    }).await.map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn git_unstage(repo_path: String, file_path: String) -> Result<(), String> {
    tokio::task::spawn_blocking(move || {
        unstage_file(Path::new(&repo_path), &file_path)
    }).await.map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn git_commit_changes(repo_path: String, message: String) -> Result<String, String> {
    tokio::task::spawn_blocking(move || {
        create_commit(Path::new(&repo_path), &message)
    }).await.map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn git_get_diff(repo_path: String, file_path: String) -> Result<FileDiff, String> {
    tokio::task::spawn_blocking(move || {
        get_file_diff(Path::new(&repo_path), &file_path)
    }).await.map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn git_push_origin(repo_path: String, remote: Option<String>, branch: Option<String>) -> Result<String, String> {
    tokio::task::spawn_blocking(move || {
        let repo = git2::Repository::discover(Path::new(&repo_path)).map_err(|e| e.to_string())?;
        let rem_name = remote.unwrap_or_else(|| "origin".to_string());
        let mut rem = repo.find_remote(&rem_name).map_err(|e| e.to_string())?;
        
        let head = repo.head().map_err(|e| e.to_string())?;
        let branch_name = branch.unwrap_or_else(|| head.shorthand().unwrap_or("main").to_string());
        let refspec = format!("refs/heads/{}:refs/heads/{}", branch_name, branch_name);

        let mut callbacks = git2::RemoteCallbacks::new();
        callbacks.credentials(|_url, _username_from_url, _allowed_types| {
            git2::Cred::default()
        });

        let mut push_opts = git2::PushOptions::new();
        push_opts.remote_callbacks(callbacks);

        rem.push(&[&refspec], Some(&mut push_opts)).map_err(|e| e.to_string())?;
        Ok("Successfully pushed changes to remote".to_string())
    }).await.map_err(|e| e.to_string())?
}
