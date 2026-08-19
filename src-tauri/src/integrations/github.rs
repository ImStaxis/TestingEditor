use serde::{Deserialize, Serialize};
use reqwest::header::{HeaderMap, HeaderValue, AUTHORIZATION, USER_AGENT};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubUser {
    pub login: String,
    pub avatar_url: String,
    pub name: Option<String>,
    pub public_repos: u32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubRepo {
    pub name: String,
    pub full_name: String,
    pub private: bool,
    pub html_url: String,
    pub description: Option<String>,
    pub default_branch: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubPullRequest {
    pub number: u64,
    pub title: String,
    pub state: String,
    pub user: String,
    pub html_url: String,
    pub created_at: String,
}

pub async fn get_github_user(token: &str) -> Result<GitHubUser, String> {
    let client = reqwest::Client::new();
    let mut headers = HeaderMap::new();
    headers.insert(USER_AGENT, HeaderValue::from_static("TestingEditor"));
    headers.insert(AUTHORIZATION, HeaderValue::from_str(&format!("Bearer {}", token)).map_err(|e| e.to_string())?);

    let res = client.get("https://api.github.com/user").headers(headers).send().await.map_err(|e| e.to_string())?;
    if !res.status().is_success() {
        return Err(format!("GitHub API failed: status {}", res.status()));
    }

    let user: GitHubUser = res.json().await.map_err(|e| e.to_string())?;
    Ok(user)
}

pub async fn list_github_repos(token: &str) -> Result<Vec<GitHubRepo>, String> {
    let client = reqwest::Client::new();
    let mut headers = HeaderMap::new();
    headers.insert(USER_AGENT, HeaderValue::from_static("TestingEditor"));
    headers.insert(AUTHORIZATION, HeaderValue::from_str(&format!("Bearer {}", token)).map_err(|e| e.to_string())?);

    let res = client.get("https://api.github.com/user/repos?sort=updated&per_page=30").headers(headers).send().await.map_err(|e| e.to_string())?;
    if !res.status().is_success() {
        return Err(format!("GitHub API failed: status {}", res.status()));
    }

    let repos: Vec<GitHubRepo> = res.json().await.map_err(|e| e.to_string())?;
    Ok(repos)
}
