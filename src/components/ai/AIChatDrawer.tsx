import React, { useState, useRef, useEffect } from 'react';
import { useAIStore, AI_MODELS } from '../../store/useAIStore';
import { useEditorStore } from '../../store/useEditorStore';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Sliders, 
  Network, 
  FileCode, 
  Terminal, 
  GitCompare, 
  Trash2, 
  ChevronDown, 
  Zap, 
  Cpu, 
  BrainCircuit 
} from 'lucide-react';

export const AIChatDrawer: React.FC = () => {
  const { 
    messages, 
    sendMessage, 
    isGenerating, 
    selectedModel, 
    setModel, 
    selectedProvider, 
    setProvider, 
    reasoningBudget, 
    setReasoningBudget, 
    mcpServers, 
    mcpTools, 
    activeContextAttachments, 
    addContextAttachment, 
    removeContextAttachment, 
    clearMessages 
  } = useAIStore();

  const { tabs, activeTabId } = useEditorStore();
  const activeTab = tabs.find((t) => t.id === activeTabId);

  const [inputVal, setInputVal] = useState('');
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [showReasoningConfig, setShowReasoningConfig] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const currentModelObj = AI_MODELS.find((m) => m.id === selectedModel) || AI_MODELS[0];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isGenerating) return;
    sendMessage(inputVal);
    setInputVal('');
  };

  return (
    <div className="h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header with Model Selector & Reasoning Controls */}
      <div className="p-3 bg-surface border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot size={16} className="text-accent" />
            <span className="font-semibold text-accent text-sm">TestingEditor AI</span>
          </div>

          {/* Connected MCP Indicator */}
          <div className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-[10px] font-mono text-accent" title="Model Context Protocol Active">
            <BrainCircuit size={11} />
            <span>MCP Ready ({mcpTools.length} tools)</span>
          </div>
        </div>

        {/* Model Selection Bar */}
        <div className="flex items-center justify-between gap-2">
          {/* Model Dropdown */}
          <div className="relative flex-1">
            <button
              onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
              className="w-full px-2.5 py-1.5 bg-surface-secondary hover:bg-surface-hover border border-border rounded-md flex items-center justify-between text-foreground transition"
            >
              <div className="flex items-center space-x-2 truncate">
                <Sparkles size={12} className="text-accent" />
                <span className="font-medium truncate">{currentModelObj.name}</span>
              </div>
              <ChevronDown size={12} className="text-foreground-dim" />
            </button>

            {modelDropdownOpen && (
              <div
                className="absolute left-0 top-full mt-1 w-72 bg-surface border border-border rounded-lg shadow-2xl p-1.5 z-50 animate-fade-in"
                onMouseLeave={() => setModelDropdownOpen(false)}
              >
                <div className="text-[10px] text-foreground-subtle px-2 py-1 uppercase tracking-wider font-semibold">
                  Select AI Reasoning Model
                </div>
                {AI_MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setProvider(m.provider);
                      setModel(m.id);
                      setModelDropdownOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-md flex items-start space-x-2 transition ${
                      selectedModel === m.id ? 'bg-accent/15 text-accent border border-accent/30' : 'hover:bg-surface-hover text-foreground'
                    }`}
                  >
                    <Cpu size={14} className="mt-0.5 text-accent shrink-0" />
                    <div>
                      <div className="font-semibold text-xs flex items-center gap-1.5">
                        {m.name}
                        {m.supportsReasoning && (
                          <span className="text-[9px] px-1 bg-accent/20 text-accent rounded">Thinking</span>
                        )}
                      </div>
                      <div className="text-[10px] text-foreground-muted">{m.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reasoning Slider Toggle Button */}
          <button
            onClick={() => setShowReasoningConfig(!showReasoningConfig)}
            className={`p-1.5 rounded-md border transition ${
              showReasoningConfig ? 'bg-accent text-background border-accent' : 'bg-surface-secondary hover:bg-surface-hover text-foreground-muted border-border'
            }`}
            title="Configure Reasoning Effort & Thinking Budget"
          >
            <Sliders size={14} />
          </button>
        </div>

        {/* Configurable Reasoning Options Card */}
        {showReasoningConfig && (
          <div className="p-2.5 bg-surface-secondary border border-border rounded-lg space-y-2 animate-fade-in">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-foreground-muted font-medium">Thinking Budget:</span>
              <span className="text-accent font-bold">{reasoningBudget} tokens</span>
            </div>
            <input
              type="range"
              min="0"
              max="8192"
              step="512"
              value={reasoningBudget}
              onChange={(e) => setReasoningBudget(Number(e.target.value))}
              className="w-full accent-accent h-1.5 bg-surface rounded cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-foreground-dim font-mono">
              <span>Fast (0)</span>
              <span>Balanced (2048)</span>
              <span>Deep Architecture (8192)</span>
            </div>
          </div>
        )}
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center space-x-1.5 text-[10px] text-foreground-dim font-mono mb-1">
                <span>{isUser ? 'You' : currentModelObj.name}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Collapsible Chain of Thought / Reasoning Block */}
              {msg.reasoningContent && (
                <div className="w-full mb-1.5 p-2 bg-surface border border-border/80 rounded-lg text-[11px] font-mono text-foreground-muted">
                  <div className="flex items-center space-x-1 text-accent font-semibold mb-1">
                    <BrainCircuit size={12} />
                    <span>Reasoning Chain & AST Inspection:</span>
                  </div>
                  <div className="whitespace-pre-line text-foreground-subtle">{msg.reasoningContent}</div>
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`p-3 rounded-xl max-w-[95%] text-xs leading-relaxed ${
                  isUser
                    ? 'bg-accent text-background font-medium shadow-md'
                    : 'bg-surface border border-border text-foreground select-text'
                }`}
              >
                <div className="whitespace-pre-line">{msg.content}</div>
              </div>
            </div>
          );
        })}

        {isGenerating && (
          <div className="flex items-center space-x-2 text-accent text-xs font-mono py-2 animate-pulse">
            <Sparkles size={14} className="animate-spin" />
            <span>Reasoning & generating AST refactor...</span>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Context Attachment Chips */}
      <div className="px-3 py-1 bg-surface border-t border-border flex items-center space-x-1.5 overflow-x-auto text-[11px] no-scrollbar">
        <span className="text-foreground-dim font-mono text-[10px]">Context:</span>
        <button
          onClick={() => addContextAttachment(`@file:${activeTab?.name || 'main.rs'}`)}
          className="px-2 py-0.5 bg-surface-secondary hover:bg-surface-hover border border-border rounded text-foreground-muted hover:text-accent flex items-center space-x-1 transition"
        >
          <FileCode size={11} />
          <span>@{activeTab?.name || 'file'}</span>
        </button>
        <button
          onClick={() => addContextAttachment('@project-map')}
          className="px-2 py-0.5 bg-surface-secondary hover:bg-surface-hover border border-border rounded text-foreground-muted hover:text-accent flex items-center space-x-1 transition"
        >
          <Network size={11} />
          <span>@project-map</span>
        </button>
        <button
          onClick={() => addContextAttachment('@git-diff')}
          className="px-2 py-0.5 bg-surface-secondary hover:bg-surface-hover border border-border rounded text-foreground-muted hover:text-accent flex items-center space-x-1 transition"
        >
          <GitCompare size={11} />
          <span>@diff</span>
        </button>
        <button
          onClick={() => addContextAttachment('@terminal')}
          className="px-2 py-0.5 bg-surface-secondary hover:bg-surface-hover border border-border rounded text-foreground-muted hover:text-accent flex items-center space-x-1 transition"
        >
          <Terminal size={11} />
          <span>@terminal</span>
        </button>
      </div>

      {/* Active Tags Bar */}
      {activeContextAttachments.length > 0 && (
        <div className="px-3 py-1 bg-surface-secondary border-t border-border/60 flex items-center space-x-1 overflow-x-auto">
          {activeContextAttachments.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-accent/20 text-accent rounded text-[10px] font-mono flex items-center space-x-1">
              <span>{tag}</span>
              <button onClick={() => removeContextAttachment(tag)} className="hover:text-foreground">✕</button>
            </span>
          ))}
        </div>
      )}

      {/* Prompt Input Form */}
      <form onSubmit={handleSubmit} className="p-3 bg-surface border-t border-border flex items-center space-x-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Ask AI assistant or invoke MCP tools..."
          className="flex-1 bg-surface-secondary border border-border rounded-lg px-3 py-2 text-xs text-foreground placeholder:text-foreground-dim focus:outline-none focus:border-accent font-sans"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isGenerating}
          className="p-2 bg-accent hover:bg-accent-hover disabled:opacity-40 text-background rounded-lg transition"
          title="Send"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};
