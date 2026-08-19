pub mod client;

use client::{get_default_mcp_servers, execute_ai_query, McpServerConfig, McpToolInfo, AiRequestPayload, AiResponsePayload};

#[tauri::command]
pub fn mcp_get_servers() -> Vec<McpServerConfig> {
    get_default_mcp_servers()
}

#[tauri::command]
pub fn mcp_get_tools() -> Vec<McpToolInfo> {
    vec![
        McpToolInfo {
            server_id: "mcp.fs".into(),
            name: "read_file".into(),
            description: "Read contents of a workspace file".into(),
            input_schema: serde_json::json!({
                "type": "object",
                "properties": {
                    "path": { "type": "string" }
                },
                "required": ["path"]
            }),
        },
        McpToolInfo {
            server_id: "mcp.fs".into(),
            name: "write_file".into(),
            description: "Write content to a workspace file".into(),
            input_schema: serde_json::json!({
                "type": "object",
                "properties": {
                    "path": { "type": "string" },
                    "content": { "type": "string" }
                },
                "required": ["path", "content"]
            }),
        },
        McpToolInfo {
            server_id: "mcp.git".into(),
            name: "git_diff".into(),
            description: "Inspect working tree diff".into(),
            input_schema: serde_json::json!({ "type": "object" }),
        },
    ]
}

#[tauri::command]
pub async fn ai_send_message(payload: AiRequestPayload) -> Result<AiResponsePayload, String> {
    execute_ai_query(payload).await
}
