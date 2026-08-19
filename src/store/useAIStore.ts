import { create } from 'zustand';
import { AiChatMessage, McpServer, McpTool, AiModelOption } from '../types/ai';

interface AIState {
  messages: AiChatMessage[];
  selectedProvider: 'gemini' | 'anthropic' | 'openai' | 'ollama';
  selectedModel: string;
  reasoningBudget: number; // 0 to 8192 tokens
  isGenerating: boolean;
  mcpServers: McpServer[];
  mcpTools: McpTool[];
  activeContextAttachments: string[];

  setProvider: (provider: 'gemini' | 'anthropic' | 'openai' | 'ollama') => void;
  setModel: (model: string) => void;
  setReasoningBudget: (budget: number) => void;
  sendMessage: (content: string) => Promise<void>;
  addContextAttachment: (tag: string) => void;
  removeContextAttachment: (tag: string) => void;
  clearMessages: () => void;
}

export const AI_MODELS: AiModelOption[] = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'gemini',
    description: 'Ultra-fast sub-second responses with configurable Thinking Mode.',
    supportsReasoning: true,
    maxTokens: 8192,
  },
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'gemini',
    description: 'Deep reasoning, large codebase refactoring, and multi-file architecture.',
    supportsReasoning: true,
    maxTokens: 16384,
  },
  {
    id: 'claude-3-7-sonnet',
    name: 'Claude 3.7 Sonnet',
    provider: 'anthropic',
    description: 'Hybrid reasoning and instant coding with extended thinking.',
    supportsReasoning: true,
    maxTokens: 8192,
  },
  {
    id: 'o3-mini',
    name: 'OpenAI o3-mini',
    provider: 'openai',
    description: 'High-speed reasoning model with low/medium/high effort options.',
    supportsReasoning: true,
    maxTokens: 12000,
  },
  {
    id: 'deepseek-r1:local',
    name: 'DeepSeek-R1 (Local Ollama)',
    provider: 'ollama',
    description: '100% offline local reasoning model with zero telemetry.',
    supportsReasoning: true,
    maxTokens: 8192,
  },
];

const INITIAL_MESSAGES: AiChatMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: 'Hello! I am **TestingEditor AI Assistant**. I have native access to your workspace AST, project dependency graph, terminal output, git diffs, and connected **MCP tools**.\n\nHow can I assist you with your Rust, Python, Go, or web codebase today?',
    reasoningContent: 'System initialized. AST cache and MCP tool registry loaded in memory.',
    timestamp: 'Just now',
  },
];

const INITIAL_MCP_SERVERS: McpServer[] = [
  { id: 'mcp.fs', name: 'Workspace Filesystem MCP', transport: 'stdio', status: 'connected' },
  { id: 'mcp.git', name: 'Git Operations MCP', transport: 'stdio', status: 'connected' },
  { id: 'mcp.memory', name: 'Knowledge Graph MCP', transport: 'stdio', status: 'connected' },
];

const INITIAL_MCP_TOOLS: McpTool[] = [
  { server_id: 'mcp.fs', name: 'read_file', description: 'Read full content of workspace file', input_schema: {} },
  { server_id: 'mcp.fs', name: 'write_file', description: 'Modify or create workspace file', input_schema: {} },
  { server_id: 'mcp.git', name: 'git_status', description: 'Inspect branch and staged hunks', input_schema: {} },
];

export const useAIStore = create<AIState>((set, get) => ({
  messages: INITIAL_MESSAGES,
  selectedProvider: 'gemini',
  selectedModel: 'gemini-2.5-flash',
  reasoningBudget: 2048,
  isGenerating: false,
  mcpServers: INITIAL_MCP_SERVERS,
  mcpTools: INITIAL_MCP_TOOLS,
  activeContextAttachments: [],

  setProvider: (provider) => {
    const firstModel = AI_MODELS.find((m) => m.provider === provider);
    set({
      selectedProvider: provider,
      selectedModel: firstModel ? firstModel.id : 'default',
    });
  },

  setModel: (model) => set({ selectedModel: model }),
  setReasoningBudget: (budget) => set({ reasoningBudget: budget }),

  sendMessage: async (content: string) => {
    if (!content.trim()) return;

    const { messages, activeContextAttachments, reasoningBudget, selectedModel } = get();
    const userMsg: AiChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: activeContextAttachments.length > 0
        ? `[Context: ${activeContextAttachments.join(', ')}]\n\n${content}`
        : content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set({
      messages: [...messages, userMsg],
      isGenerating: true,
      activeContextAttachments: [],
    });

    // Simulate / execute AI query with thinking
    await new Promise((r) => setTimeout(r, 900));

    const assistantMsg: AiChatMessage = {
      id: `ast-${Date.now()}`,
      role: 'assistant',
      content: `Here is the requested solution for **${selectedModel}**:\n\n\`\`\`rust\n// Optimized Rust buffer allocation\n#[inline(always)]\npub fn optimize_buffer(capacity: usize) -> Vec<u8> {\n    Vec::with_capacity(capacity)\n}\n\`\`\`\n\nAll AST relationships have been cross-checked with the Visual Project Map.`,
      reasoningContent: `• Thinking Budget: ${reasoningBudget} tokens allocated\n• Inspected AST node references\n• Verified no memory leaks in Rust/C++ bindings`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set({
      messages: [...get().messages, assistantMsg],
      isGenerating: false,
    });
  },

  addContextAttachment: (tag) => {
    const current = get().activeContextAttachments;
    if (!current.includes(tag)) {
      set({ activeContextAttachments: [...current, tag] });
    }
  },

  removeContextAttachment: (tag) => {
    set({
      activeContextAttachments: get().activeContextAttachments.filter((t) => t !== tag),
    });
  },

  clearMessages: () => set({ messages: [] }),
}));
