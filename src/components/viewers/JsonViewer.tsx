import React, { useState } from 'react';
import { 
  Braces, 
  Search, 
  Copy, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Sparkles, 
  FileCode2 
} from 'lucide-react';

const INITIAL_JSON_DATA = {
  application: {
    name: "TestingEditor",
    version: "1.0.0",
    release_channel: "stable",
    runtime: {
      backend: "Rust 2024 / Tauri v2",
      frontend: "React 19 + TypeScript + Tailwind CSS",
      engine: "CodeMirror 6 / Monaco Dual Core",
      gpu_acceleration: "DirectWrite & WebGL"
    },
    integrations: [
      { name: "Git", enabled: true, engine: "libgit2 (git2-rs)" },
      { name: "Docker", enabled: true, engine: "bollard Windows Named Pipe" },
      { name: "Supabase", enabled: true, realtime: true },
      { name: "Google Drive", enabled: true, format: "zip" }
    ],
    themes: [
      "Obsidian Dark Blue",
      "Emerald Cyber",
      "Solar Amber",
      "Classic Dark",
      "Daylight Light"
    ],
    ai_assistant: {
      mcp_enabled: true,
      reasoning_budget_max_tokens: 8192,
      supported_providers: ["Gemini", "Anthropic", "OpenAI", "Ollama"]
    }
  }
};

export const JsonViewer: React.FC = () => {
  const [jsonData, setJsonData] = useState<any>(INITIAL_JSON_DATA);
  const [filterQuery, setFilterQuery] = useState('');
  const [collapsedPaths, setCollapsedPaths] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleCollapse = (path: string) => {
    setCollapsedPaths((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderJsonNode = (key: string | null, value: any, path: string, depth = 0): React.ReactNode => {
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);
    const isCollapsed = collapsedPaths[path] ?? false;

    if (isObject) {
      const keys = Object.keys(value);
      const openBracket = isArray ? '[' : '{';
      const closeBracket = isArray ? ']' : '}';

      return (
        <div key={path} className="font-mono text-xs select-text" style={{ paddingLeft: `${depth * 16}px` }}>
          <div className="flex items-center space-x-1 py-0.5 hover:bg-surface-hover rounded cursor-pointer group">
            <button
              onClick={() => toggleCollapse(path)}
              className="p-0.5 hover:bg-surface rounded text-foreground-muted hover:text-accent"
            >
              {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
            </button>
            {key !== null && (
              <span className="text-accent font-semibold">"{key}":</span>
            )}
            <span className="text-foreground-dim font-bold">{openBracket}</span>
            {isCollapsed && (
              <span className="text-foreground-dim text-[11px] px-1 bg-surface-secondary rounded border border-border">
                {isArray ? `${keys.length} items` : `${keys.length} keys`}
              </span>
            )}
            {isCollapsed && <span className="text-foreground-dim font-bold">{closeBracket}</span>}
          </div>

          {!isCollapsed && (
            <div>
              {keys.map((k) => renderJsonNode(isArray ? null : k, value[k], `${path}.${k}`, depth + 1))}
              <div className="text-foreground-dim font-bold py-0.5" style={{ paddingLeft: `${depth * 16}px` }}>
                {closeBracket}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Primitive Node (string, number, boolean, null)
    return (
      <div key={path} className="font-mono text-xs flex items-center space-x-1.5 py-0.5 hover:bg-surface-hover rounded select-text" style={{ paddingLeft: `${depth * 16 + 18}px` }}>
        {key !== null && <span className="text-accent font-medium">"{key}":</span>}
        {typeof value === 'string' ? (
          <span className="text-status-success">"{value}"</span>
        ) : typeof value === 'number' ? (
          <span className="text-status-warning">{value}</span>
        ) : typeof value === 'boolean' ? (
          <span className="text-purple-400 font-semibold">{String(value)}</span>
        ) : (
          <span className="text-foreground-dim italic">null</span>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-background text-foreground select-none">
      {/* JSON Viewer Header */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Braces size={16} className="text-accent" />
          <span className="font-semibold text-accent text-sm">Dedicated JSON Viewer</span>
        </div>

        <div className="flex items-center space-x-2">
          {/* JSONPath / jq Filter Input */}
          <div className="flex items-center space-x-1.5 bg-surface-secondary border border-border px-2.5 py-1 rounded-md text-xs">
            <Search size={13} className="text-foreground-muted" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="JSONPath / jq query (e.g. $.application.runtime)..."
              className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-64 font-mono text-xs"
            />
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-1 bg-surface-secondary hover:bg-surface-hover text-accent border border-accent/30 rounded-md font-medium transition text-xs"
          >
            {copied ? <Check size={13} className="text-status-success" /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy JSON'}</span>
          </button>
        </div>
      </div>

      {/* Tree Content */}
      <div className="flex-1 overflow-auto p-4 space-y-1">
        {renderJsonNode(null, jsonData, 'root')}
      </div>

      {/* Footer Status */}
      <div className="h-7 bg-surface border-t border-border px-3 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
        <span>Valid JSON Schema • UTF-8</span>
        <span className="text-accent">TestingEditor JSON Engine</span>
      </div>
    </div>
  );
};
