use std::path::{Path, PathBuf};
use std::fs::{self, File};
use std::io::{Read, Write};
use zip::ZipArchive;
use crate::teix::manifest::TeixManifest;

pub fn get_extensions_dir() -> PathBuf {
    #[cfg(windows)]
    {
        if let Ok(appdata) = std::env::var("APPDATA") {
            let p = PathBuf::from(appdata).join("TestingEditor").join("extensions");
            let _ = fs::create_dir_all(&p);
            return p;
        }
    }
    let p = PathBuf::from(".te-extensions");
    let _ = fs::create_dir_all(&p);
    p
}

pub fn list_installed_extensions() -> Result<Vec<TeixManifest>, String> {
    let ext_dir = get_extensions_dir();
    let mut list = Vec::new();

    if let Ok(entries) = fs::read_dir(ext_dir) {
        for entry in entries.filter_map(|e| e.ok()) {
            let p = entry.path();
            if p.is_dir() {
                let manifest_path = p.join("manifest.json");
                if manifest_path.exists() {
                    if let Ok(content) = fs::read_to_string(manifest_path) {
                        if let Ok(manifest) = serde_json::from_str::<TeixManifest>(&content) {
                            list.push(manifest);
                        }
                    }
                }
            }
        }
    }

    Ok(list)
}

pub fn install_teix_file(teix_path: &Path) -> Result<TeixManifest, String> {
    let file = File::open(teix_path).map_err(|e| e.to_string())?;
    let mut archive = ZipArchive::new(file).map_err(|e| e.to_string())?;

    // Read manifest first
    let manifest: TeixManifest = {
        let mut manifest_file = archive.by_name("manifest.json").map_err(|_| "Invalid .teix file: missing manifest.json")?;
        let mut content = String::new();
        manifest_file.read_to_string(&mut content).map_err(|e| e.to_string())?;
        serde_json::from_str(&content).map_err(|e| format!("Manifest parse error: {e}"))?
    };

    let target_dir = get_extensions_dir().join(&manifest.id);
    let _ = fs::create_dir_all(&target_dir);

    // Extract all files
    for i in 0..archive.len() {
        let mut file = archive.by_index(i).map_err(|e| e.to_string())?;
        let outpath = match file.enclosed_name() {
            Some(path) => target_dir.join(path),
            None => continue,
        };

        if file.name().ends_with('/') {
            let _ = fs::create_dir_all(&outpath);
        } else {
            if let Some(p) = outpath.parent() {
                let _ = fs::create_dir_all(p);
            }
            let mut outfile = File::create(&outpath).map_err(|e| e.to_string())?;
            let mut buffer = Vec::new();
            file.read_to_end(&mut buffer).map_err(|e| e.to_string())?;
            outfile.write_all(&buffer).map_err(|e| e.to_string())?;
        }
    }

    Ok(manifest)
}

pub fn uninstall_extension(id: &str) -> Result<(), String> {
    let target_dir = get_extensions_dir().join(id);
    if target_dir.exists() {
        fs::remove_dir_all(target_dir).map_err(|e| e.to_string())?;
    }
    Ok(())
}
