use std::path::Path;

pub fn create_commit(repo_path: &Path, message: &str) -> Result<String, String> {
    let repo = git2::Repository::discover(repo_path).map_err(|e| e.to_string())?;
    
    let mut index = repo.index().map_err(|e| e.to_string())?;
    let tree_id = index.write_tree().map_err(|e| e.to_string())?;
    let tree = repo.find_tree(tree_id).map_err(|e| e.to_string())?;

    let sig = repo.signature().or_else(|_| {
        git2::Signature::now("TestingEditor User", "user@testingeditor.dev")
    }).map_err(|e| e.to_string())?;

    let parent_commit = match repo.head() {
        Ok(head) => {
            let target = head.target().ok_or("HEAD has no target")?;
            Some(repo.find_commit(target).map_err(|e| e.to_string())?)
        }
        Err(_) => None,
    };

    let parents: Vec<&git2::Commit> = parent_commit.as_ref().into_iter().collect();

    let commit_oid = repo.commit(
        Some("HEAD"),
        &sig,
        &sig,
        message,
        &tree,
        &parents,
    ).map_err(|e| e.to_string())?;

    Ok(commit_oid.to_string())
}

pub fn stage_file(repo_path: &Path, rel_path: &str) -> Result<(), String> {
    let repo = git2::Repository::discover(repo_path).map_err(|e| e.to_string())?;
    let mut index = repo.index().map_err(|e| e.to_string())?;
    index.add_path(Path::new(rel_path)).map_err(|e| e.to_string())?;
    index.write().map_err(|e| e.to_string())?;
    Ok(())
}

pub fn unstage_file(repo_path: &Path, rel_path: &str) -> Result<(), String> {
    let repo = git2::Repository::discover(repo_path).map_err(|e| e.to_string())?;
    let head = repo.head().ok();
    if let Some(h) = head {
        let obj = repo.find_object(h.target().ok_or("Invalid HEAD")?, None).map_err(|e| e.to_string())?;
        repo.reset_default(Some(&obj), [rel_path]).map_err(|e| e.to_string())?;
    }
    Ok(())
}
