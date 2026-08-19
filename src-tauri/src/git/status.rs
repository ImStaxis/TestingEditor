use serde::{Deserialize, Serialize};
use std::path::Path;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitFileStatus {
    pub path: String,
    pub status: String, // "modified", "new", "deleted", "renamed", "staged", "untracked"
    pub is_staged: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitRepoStatus {
    pub is_repo: bool,
    pub current_branch: String,
    pub tracking_branch: Option<String>,
    pub ahead_count: usize,
    pub behind_count: usize,
    pub staged_files: Vec<GitFileStatus>,
    pub unstaged_files: Vec<GitFileStatus>,
    pub untracked_files: Vec<GitFileStatus>,
}

pub fn get_repo_status(repo_path: &Path) -> Result<GitRepoStatus, String> {
    let repo = match git2::Repository::discover(repo_path) {
        Ok(r) => r,
        Err(_) => {
            return Ok(GitRepoStatus {
                is_repo: false,
                current_branch: "".into(),
                tracking_branch: None,
                ahead_count: 0,
                behind_count: 0,
                staged_files: vec![],
                unstaged_files: vec![],
                untracked_files: vec![],
            })
        }
    };

    let head = repo.head().ok();
    let current_branch = head
        .as_ref()
        .and_then(|h| h.shorthand())
        .unwrap_or("HEAD")
        .to_string();

    let mut opts = git2::StatusOptions::new();
    opts.include_untracked(true).recurse_untracked_dirs(true);

    let statuses = repo
        .statuses(Some(&mut opts))
        .map_err(|e| e.to_string())?;

    let mut staged_files = Vec::new();
    let mut unstaged_files = Vec::new();
    let mut untracked_files = Vec::new();

    for entry in statuses.iter() {
        let path = entry.path().unwrap_or("").to_string();
        let status = entry.status();

        if status.contains(git2::Status::INDEX_NEW) {
            staged_files.push(GitFileStatus { path: path.clone(), status: "new".into(), is_staged: true });
        } else if status.contains(git2::Status::INDEX_MODIFIED) {
            staged_files.push(GitFileStatus { path: path.clone(), status: "modified".into(), is_staged: true });
        } else if status.contains(git2::Status::INDEX_DELETED) {
            staged_files.push(GitFileStatus { path: path.clone(), status: "deleted".into(), is_staged: true });
        }

        if status.contains(git2::Status::WT_MODIFIED) {
            unstaged_files.push(GitFileStatus { path: path.clone(), status: "modified".into(), is_staged: false });
        } else if status.contains(git2::Status::WT_DELETED) {
            unstaged_files.push(GitFileStatus { path: path.clone(), status: "deleted".into(), is_staged: false });
        } else if status.contains(git2::Status::WT_NEW) {
            untracked_files.push(GitFileStatus { path: path.clone(), status: "untracked".into(), is_staged: false });
        }
    }

    Ok(GitRepoStatus {
        is_repo: true,
        current_branch,
        tracking_branch: None,
        ahead_count: 0,
        behind_count: 0,
        staged_files,
        unstaged_files,
        untracked_files,
    })
}
