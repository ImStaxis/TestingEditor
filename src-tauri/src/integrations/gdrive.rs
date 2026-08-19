use serde::{Deserialize, Serialize};
use std::path::Path;
use std::fs::File;
use std::io::{Write, Read};
use walkdir::WalkDir;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GDriveBackupItem {
    pub id: String,
    pub name: String,
    pub size: u64,
    pub modified_time: String,
}

pub fn create_workspace_zip_bundle(workspace_path: &Path, output_zip: &Path) -> Result<u64, String> {
    let file = File::create(output_zip).map_err(|e| e.to_string())?;
    let mut zip = zip::ZipWriter::new(file);
    let options = zip::write::SimpleFileOptions::default()
        .compression_method(zip::CompressionMethod::Deflated);

    let prefix = workspace_path;

    for entry in WalkDir::new(workspace_path).into_iter().filter_map(|e| e.ok()) {
        let path = entry.path();
        // Skip git and target/node_modules
        let path_str = path.to_string_lossy();
        if path_str.contains(".git") || path_str.contains("target") || path_str.contains("node_modules") {
            continue;
        }

        let name = match path.strip_prefix(prefix) {
            Ok(p) => p.to_string_lossy().replace('\\', "/"),
            Err(_) => continue,
        };

        if name.is_empty() {
            continue;
        }

        if path.is_file() {
            zip.start_file(&name, options).map_err(|e| e.to_string())?;
            let mut f = File::open(path).map_err(|e| e.to_string())?;
            let mut buffer = Vec::new();
            f.read_to_end(&mut buffer).map_err(|e| e.to_string())?;
            zip.write_all(&buffer).map_err(|e| e.to_string())?;
        } else if path.is_dir() {
            zip.add_directory(&format!("{}/", name), options).map_err(|e| e.to_string())?;
        }
    }

    zip.finish().map_err(|e| e.to_string())?;
    let metadata = std::fs::metadata(output_zip).map_err(|e| e.to_string())?;
    Ok(metadata.len())
}
