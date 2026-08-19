use serde::{Deserialize, Serialize};
use std::path::Path;
use walkdir::WalkDir;
use regex::Regex;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProjectNode {
    pub id: String,
    pub label: String,
    pub path: String,
    pub ext: String,
    pub loc: usize,
    pub size_bytes: u64,
    pub language: String,
    pub group: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProjectEdge {
    pub id: String,
    pub source: String,
    pub target: String,
    pub relationship: String, // "import", "module", "include", "asset"
    pub weight: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProjectFlowGraph {
    pub root_path: String,
    pub total_files: usize,
    pub total_loc: usize,
    pub nodes: Vec<ProjectNode>,
    pub edges: Vec<ProjectEdge>,
}

pub fn analyze_workspace_graph(workspace_root: &Path) -> Result<ProjectFlowGraph, String> {
    let mut nodes = Vec::new();
    let mut file_paths = Vec::new();
    let mut total_loc = 0;

    let js_import_re = Regex::new(r#"(?:import|from|require)\s*\(?['"]([^'"]+)['"]\)?|export\s+.*\s+from\s+['"]([^'"]+)['"]"#).unwrap();
    let rust_use_re = Regex::new(r#"use\s+(?:crate::)?([a-zA-Z0-9_]+)|mod\s+([a-zA-Z0-9_]+);"#).unwrap();
    let py_import_re = Regex::new(r#"(?:from\s+([a-zA-Z0-9_.]+)\s+import|import\s+([a-zA-Z0-9_.]+))"#).unwrap();
    let cpp_include_re = Regex::new(r#"#include\s+["<]([^">]+)[">]"#).unwrap();

    // 1. Collect all valid project files
    for entry in WalkDir::new(workspace_root)
        .max_depth(8)
        .into_iter()
        .filter_map(|e| e.ok())
    {
        let path = entry.path();
        if path.is_file() {
            let rel = match path.strip_prefix(workspace_root) {
                Ok(p) => p.to_string_lossy().replace('\\', "/"),
                Err(_) => continue,
            };

            // Skip ignores
            if rel.starts_with(".git")
                || rel.starts_with("node_modules")
                || rel.starts_with("target")
                || rel.starts_with("dist")
                || rel.starts_with("installer/output")
            {
                continue;
            }

            let ext = path.extension().and_then(|s| s.to_str()).unwrap_or("").to_lowercase();
            let language = match ext.as_str() {
                "rs" => "rust",
                "go" => "go",
                "py" => "python",
                "js" | "jsx" => "javascript",
                "ts" | "tsx" => "typescript",
                "html" => "html",
                "css" | "scss" => "css",
                "c" | "h" => "c",
                "cpp" | "hpp" | "cc" => "cpp",
                "cs" => "csharp",
                "json" => "json",
                "toml" => "toml",
                "yaml" | "yml" => "yaml",
                "md" => "markdown",
                "dockerfile" => "docker",
                _ => continue, // Filter non-code files
            };

            let metadata = std::fs::metadata(path).map_err(|e| e.to_string())?;
            let content = std::fs::read_to_string(path).unwrap_or_default();
            let loc = content.lines().count();
            total_loc += loc;

            let parent_dir = path.parent().and_then(|p| p.file_name()).and_then(|s| s.to_str()).unwrap_or("root").to_string();
            let file_name = path.file_name().and_then(|s| s.to_str()).unwrap_or("").to_string();

            nodes.push(ProjectNode {
                id: rel.clone(),
                label: file_name,
                path: rel.clone(),
                ext,
                loc,
                size_bytes: metadata.len(),
                language: language.to_string(),
                group: parent_dir,
            });

            file_paths.push((rel, path.to_path_buf(), content));
        }
    }

    // 2. Discover edges
    let mut edges = Vec::new();
    let mut edge_id_counter = 0;

    for (source_rel, source_path, content) in &file_paths {
        let ext = source_path.extension().and_then(|s| s.to_str()).unwrap_or("");
        
        let mut target_names = Vec::new();

        if matches!(ext, "js" | "ts" | "jsx" | "tsx" | "html" | "css") {
            for cap in js_import_re.captures_iter(content) {
                if let Some(m) = cap.get(1).or_else(|| cap.get(2)) {
                    target_names.push((m.as_str().to_string(), "import"));
                }
            }
        } else if ext == "rs" {
            for cap in rust_use_re.captures_iter(content) {
                if let Some(m) = cap.get(1).or_else(|| cap.get(2)) {
                    target_names.push((m.as_str().to_string(), "module"));
                }
            }
        } else if ext == "py" {
            for cap in py_import_re.captures_iter(content) {
                if let Some(m) = cap.get(1).or_else(|| cap.get(2)) {
                    target_names.push((m.as_str().to_string(), "import"));
                }
            }
        } else if matches!(ext, "c" | "cpp" | "h" | "hpp") {
            for cap in cpp_include_re.captures_iter(content) {
                if let Some(m) = cap.get(1) {
                    target_names.push((m.as_str().to_string(), "include"));
                }
            }
        }

        for (target_raw, rel_type) in target_names {
            // Find best matching node in project
            for candidate in &nodes {
                if candidate.id == *source_rel {
                    continue;
                }

                let matches_target = candidate.path.contains(&target_raw) 
                    || candidate.label.starts_with(&target_raw)
                    || target_raw.contains(&candidate.label);

                if matches_target {
                    edge_id_counter += 1;
                    edges.push(ProjectEdge {
                        id: format!("edge-{}", edge_id_counter),
                        source: source_rel.clone(),
                        target: candidate.id.clone(),
                        relationship: rel_type.to_string(),
                        weight: 1,
                    });
                    break;
                }
            }
        }
    }

    Ok(ProjectFlowGraph {
        root_path: workspace_root.to_string_lossy().to_string(),
        total_files: nodes.len(),
        total_loc,
        nodes,
        edges,
    })
}
