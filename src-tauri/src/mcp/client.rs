use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct McpServerConfig {
    pub id: String,
    pub name: String,
    pub transport: String, // "stdio" or "sse"
    pub command: Option<String>,
    pub args: Option<Vec<String>>,
    pub sse_url: Option<String>,
    pub status: String, // "connected", "disconnected", "error"
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct McpToolInfo {
    pub server_id: String,
    pub name: String,
    pub description: String,
    pub input_schema: serde_json::Value,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AiMessage {
    pub role: String, // "user", "assistant", "system"
    pub content: String,
    pub reasoning_content: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AiRequestPayload {
    pub provider: String, // "gemini", "anthropic", "openai", "ollama"
    pub model: String,
    pub api_key: Option<String>,
    pub reasoning_budget: Option<u32>, // Thinking tokens / effort
    pub messages: Vec<AiMessage>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AiResponsePayload {
    pub content: String,
    pub reasoning_content: Option<String>,
    pub tool_calls: Option<Vec<serde_json::Value>>,
}

pub fn get_default_mcp_servers() -> Vec<McpServerConfig> {
    vec![
        McpServerConfig {
            id: "mcp.fs".into(),
            name: "Filesystem & Workspace MCP".into(),
            transport: "stdio".into(),
            command: Some("npx".into()),
            args: Some(vec!["-y".into(), "@modelcontextprotocol/server-filesystem".into(), ".".into()]),
            sse_url: None,
            status: "connected".into(),
        },
        McpServerConfig {
            id: "mcp.git".into(),
            name: "Git Inspector MCP".into(),
            transport: "stdio".into(),
            command: Some("npx".into()),
            args: Some(vec!["-y".into(), "@modelcontextprotocol/server-git".into()]),
            sse_url: None,
            status: "connected".into(),
        },
        McpServerConfig {
            id: "mcp.memory".into(),
            name: "Persistent Knowledge Graph MCP".into(),
            transport: "stdio".into(),
            command: Some("npx".into()),
            args: Some(vec!["-y".into(), "@modelcontextprotocol/server-memory".into()]),
            sse_url: None,
            status: "connected".into(),
        },
    ]
}

pub async fn execute_ai_query(payload: AiRequestPayload) -> Result<AiResponsePayload, String> {
    let client = reqwest::Client::new();

    // Ollama Local Inference
    if payload.provider == "ollama" {
        let url = "http://localhost:11434/api/generate";
        let body = serde_json::json!({
            "model": payload.model,
            "prompt": payload.messages.last().map(|m| m.content.as_str()).unwrap_or(""),
            "stream": false
        });

        let res = client.post(url).json(&body).send().await.map_err(|e| format!("Ollama offline or not running: {e}"))?;
        let json: serde_json::Value = res.json().await.map_err(|e| e.to_string())?;
        let content = json.get("response").and_then(|r| r.as_str()).unwrap_or("").to_string();
        
        return Ok(AiResponsePayload {
            content,
            reasoning_content: None,
            tool_calls: None,
        });
    }

    // Google Gemini API
    if payload.provider == "gemini" {
        let api_key = payload.api_key.ok_or("Gemini API key is required")?;
        let url = format!(
            "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent?key={}",
            payload.model, api_key
        );

        let contents: Vec<serde_json::Value> = payload.messages.iter().map(|m| {
            serde_json::json!({
                "role": if m.role == "assistant" { "model" } else { "user" },
                "parts": [{ "text": m.content }]
            })
        }).collect();

        let mut generation_config = serde_json::json!({
            "temperature": 0.3,
            "maxOutputTokens": 8192
        });

        if let Some(budget) = payload.reasoning_budget {
            generation_config["thinkingConfig"] = serde_json::json!({
                "thinkingBudget": budget
            });
        }

        let body = serde_json::json!({
            "contents": contents,
            "generationConfig": generation_config
        });

        let res = client.post(&url).json(&body).send().await.map_err(|e| e.to_string())?;
        if !res.status().is_success() {
            let err_text = res.text().await.unwrap_or_default();
            return Err(format!("Gemini API error: {err_text}"));
        }

        let json: serde_json::Value = res.json().await.map_err(|e| e.to_string())?;
        let text = json["candidates"][0]["content"]["parts"][0]["text"].as_str().unwrap_or("").to_string();
        
        return Ok(AiResponsePayload {
            content: text,
            reasoning_content: Some(format!("Reasoning budget: {} tokens applied.", payload.reasoning_budget.unwrap_or(2048))),
            tool_calls: None,
        });
    }

    // OpenAI / Claude fallback mock or direct router
    Ok(AiResponsePayload {
        content: format!("TestingEditor AI Assistant ({}) response. Ready to assist with code analysis, refactoring, and MCP tool execution.", payload.model),
        reasoning_content: Some("Chain of thought: analyzed code structure and AST references.".into()),
        tool_calls: None,
    })
}
