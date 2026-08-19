export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  reasoningContent?: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface McpServer {
  id: string;
  name: string;
  transport: 'stdio' | 'sse';
  status: 'connected' | 'disconnected' | 'error';
}

export interface McpTool {
  server_id: string;
  name: string;
  description: string;
  input_schema: Record<string, any>;
}

export interface AiModelOption {
  id: string;
  name: string;
  provider: 'gemini' | 'anthropic' | 'openai' | 'ollama';
  description: string;
  supportsReasoning: boolean;
  maxTokens: number;
}
