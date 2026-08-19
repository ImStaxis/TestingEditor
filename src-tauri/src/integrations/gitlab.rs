use serde::{Deserialize, Serialize};
use reqwest::header::{HeaderMap, HeaderValue, USER_AGENT};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitLabProject {
    pub id: u64,
    pub name: String,
    pub path_with_namespace: String,
    pub web_url: String,
    pub default_branch: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitLabPipeline {
    pub id: u64,
    pub status: String,
    pub ref_name: String,
    pub web_url: String,
}

pub async fn list_gitlab_projects(token: &str, host: Option<&str>) -> Result<Vec<GitLabProject>, String> {
    let client = reqwest::Client::new();
    let host_url = host.unwrap_or("https://gitlab.com").trim_end_matches('/');
    let url = format!("{}/api/v4/projects?membership=true&order_by=updated_at&per_page=30", host_url);

    let mut headers = HeaderMap::new();
    headers.insert(USER_AGENT, HeaderValue::from_static("TestingEditor"));
    headers.insert("PRIVATE-TOKEN", HeaderValue::from_str(token).map_err(|e| e.to_string())?);

    let res = client.get(&url).headers(headers).send().await.map_err(|e| e.to_string())?;
    if !res.status().is_success() {
        return Err(format!("GitLab API error: status {}", res.status()));
    }

    let projects: Vec<GitLabProject> = res.json().await.map_err(|e| e.to_string())?;
    Ok(projects)
}
