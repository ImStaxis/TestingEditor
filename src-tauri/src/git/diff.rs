use serde::{Deserialize, Serialize};
use std::path::Path;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DiffLine {
    pub line_type: String, // "add", "del", "context"
    pub old_line_no: Option<u32>,
    pub new_line_no: Option<u32>,
    pub content: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DiffHunk {
    pub header: String,
    pub lines: Vec<DiffLine>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FileDiff {
    pub file_path: String,
    pub hunks: Vec<DiffHunk>,
    pub additions: u32,
    pub deletions: u32,
}

pub fn get_file_diff(repo_path: &Path, rel_path: &str) -> Result<FileDiff, String> {
    let repo = git2::Repository::discover(repo_path).map_err(|e| e.to_string())?;
    
    let mut opts = git2::DiffOptions::new();
    opts.pathspec(rel_path);

    let diff = repo
        .diff_index_to_workdir(None, Some(&mut opts))
        .map_err(|e| e.to_string())?;

    let mut hunks_result = Vec::new();
    let mut current_hunk: Option<DiffHunk> = None;
    let mut additions = 0;
    let mut deletions = 0;

    diff.print(git2::DiffFormat::Patch, |_delta, hunk_opt, line| {
        if let Some(h) = hunk_opt {
            if let Some(prev) = current_hunk.take() {
                hunks_result.push(prev);
            }
            let header = String::from_utf8_lossy(h.header()).to_string();
            current_hunk = Some(DiffHunk {
                header,
                lines: Vec::new(),
            });
        }

        let origin = line.origin();
        let content = String::from_utf8_lossy(line.content()).to_string();
        let (line_type, is_add, is_del) = match origin {
            '+' => { additions += 1; ("add", true, false) },
            '-' => { deletions += 1; ("del", false, true) },
            _ => ("context", false, false),
        };

        if let Some(ref mut ch) = current_hunk {
            ch.lines.push(DiffLine {
                line_type: line_type.to_string(),
                old_line_no: if !is_add { line.old_lineno() } else { None },
                new_line_no: if !is_del { line.new_lineno() } else { None },
                content,
            });
        }

        true
    }).map_err(|e| e.to_string())?;

    if let Some(last) = current_hunk {
        hunks_result.push(last);
    }

    Ok(FileDiff {
        file_path: rel_path.to_string(),
        hunks: hunks_result,
        additions,
        deletions,
    })
}
