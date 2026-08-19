import React, { useState } from 'react';
import { 
  Braces, 
  Search, 
  Copy, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Code, 
  Layers, 
  FileText,
  AlignLeft,
  Maximize2,
  Minimize2
} from 'lucide-react';

const INITIAL_JSON_SCHEMA = {
  name: "TestingEditor",
  version: "1.0.1",
  release_channel: "stable",
  engine_options: {
    primary: "CodeMirror 6 (Ultra-Fast)",
    fallback: "Monaco Editor (VS Code Parity)",
    active: "CodeMirror 6",
    startup_ms: 18.4,
    ram_usage_mb: 32.5
  },
  visual_themes: [
    { id: "theme-dark-blue", name: "Obsidian Dark Blue", base: "#060911", accent: "#38BDF8" },
    { id: "theme-dark-green", name: "Emerald Cyber", base: "#050807", accent: "#10B981" },
    { id: "theme-dark-orange", name: "Solar Amber", base: "#080604", accent: "#F59E0B" },
    { id: "theme-classic", name: "Classic Dark", base: "#0F0F11", accent: "#94A3B8" },
    { id: "theme-light", name: "Daylight Light", base: "#F8FAFC", accent: "#0284C7" }
  ],
  mcp_support: {
    enabled: true,
    transports: ["stdio", "sse"],
    servers_connected: 3,
    active_tools: ["read_file", "write_file", "git_status", "execute_terminal"]
  },
  ai_assistant: {
    reasoning_slider: true,
    max_thinking_budget: 8192,
    supported_models: ["Gemini 2.5 Flash", "Gemini 2.5 Pro", "Claude 3.7 Sonnet", "o3-mini", "DeepSeek-R1 Local"]
  }
};

export const JsonViewer: React.FC = () => {
  const [data, setData] = useState<any>(INITIAL_JSON_SCHEMA);
  const [filterQuery, setFilterQuery] = useState('');
  const [collapsedPaths, setCollapsedPaths] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'tree' | 'raw'>('tree');
  const [rawText, setRawText] = useState(JSON.stringify(INITIAL_JSON_SCHEMA, null, 2));

  const toggleCollapse = (path: string) => {
    setCollapsedPaths((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const collapseAll = () => {
    const newCollapsed: Record<string, boolean> = {};
    const traverse = (obj: any, currentPath: string) => {
      if (obj && typeof obj === 'object') {
        newCollapsed[currentPath] = true;
        Object.keys(obj).forEach((k) => traverse(obj[k], `${currentPath}.${k}`));
      }
    };
    traverse(data, 'root');
    setCollapsedPaths(newCollapsed);
  };

  const expandAll = () => setCollapsedPaths({});

  const handleCopyPath = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const jsonPath = path.replace(/^root\./, '$.').replace(/^root$/, '$');
    navigator.clipboard.writeText(jsonPath);
    setCopied(`Path: ${jsonPath}`);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied('Full JSON copied');
    setTimeout(() => setCopied(null), 2000);
  };

  const renderJsonTree = (key: string | null, value: any, path: string, depth = 0): React.ReactNode => {
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);
    const isCollapsed = collapsedPaths[path] ?? false;

    // Filter check
    if (filterQuery) {
      const matchKey = key && key.toLowerCase().includes(filterQuery.toLowerCase());
      const matchVal = typeof value !== 'object' && String(value).toLowerCase().includes(filterQuery.toLowerCase());
      if (!matchKey && !matchVal && !isObject) {
        return null;
      }
    }

    if (isObject) {
      const keys = Object.keys(value);
      const openBracket = isArray ? '[' : '{';
      const closeBracket = isArray ? ']' : '}';

      return (
        <div key={path} className="font-mono text-xs relative group/item">
          {/* Vertical indentation guide line */}
          {depth > 0 && (
            <div 
              className="absolute left-0 top-0 bottom-0 w-px bg-border group-hover/item:bg-accent/40 transition" 
              style={{ left: `${(depth - 1) * 20 + 9}px` }} 
            />
          )}

          <div 
            onClick={() => toggleCollapse(path)}
            className="flex items-center space-x-1.5 py-1 px-2 hover:bg-surface-hover/70 rounded-md cursor-pointer transition select-none group"
            style={{ paddingLeft: `${depth * 20}px` }}
          >
            <button className="p-0.5 rounded hover:bg-surface text-foreground-muted hover:text-accent transition">
              {isCollapsed ? <ChevronRight size={13} className="text-accent" /> : <ChevronDown size={13} className="text-foreground-dim" />}
            </button>

            {key !== null && (
              <span className="text-accent font-semibold">"{key}":</span>
            )}

            <span className="text-foreground-dim font-bold">{openBracket}</span>

            {isCollapsed ? (
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-surface-secondary border border-border text-foreground-dim font-mono">
                {isArray ? `${keys.length} items` : `${keys.length} keys`}
              </span>
            ) : null}

            {isCollapsed && <span className="text-foreground-dim font-bold">{closeBracket}</span>}

            {/* Quick Action: Copy Path */}
            <button
              onClick={(e) => handleCopyPath(path, e)}
              className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-surface rounded text-foreground-dim hover:text-accent transition text-[10px]"
              title="Copy JSONPath"
            >
              <Copy size={11} />
            </button>
          </div>

          {!isCollapsed && (
            <div>
              {keys.map((k) => renderJsonTree(isArray ? null : k, value[k], `${path}.${k}`, depth + 1))}
              <div 
                className="text-foreground-dim font-bold py-0.5 select-none" 
                style={{ paddingLeft: `${depth * 20 + 14}px` }}
              >
                {closeBracket}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Primitive Node (string, number, boolean, null)
    return (
      <div 
        key={path} 
        className="font-mono text-xs flex items-center space-x-2 py-0.5 px-2 hover:bg-surface-hover/60 rounded-md transition select-text group/prim relative"
        style={{ paddingLeft: `${depth * 20 + 14}px` }}
      >
        {/* Indentation guide line */}
        {depth > 0 && (
          <div 
            className="absolute left-0 top-0 bottom-0 w-px bg-border group-hover/prim:bg-accent/40 transition" 
            style={{ left: `${(depth - 1) * 20 + 9}px` }} 
          />
        )}

        {key !== null && (
          <span className="text-accent font-medium select-none">"{key}":</span>
        )}

        {typeof value === 'string' ? (
          <span className="text-status-success font-normal">"{value}"</span>
        ) : typeof value === 'number' ? (
          <span className="text-status-warning font-semibold">{value}</span>
        ) : typeof value === 'boolean' ? (
          <span className="text-purple-400 font-bold">{String(value)}</span>
        ) : (
          <span className="text-foreground-dim italic">null</span>
        )}

        {/* Copy value on hover */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard.writeText(String(value));
            setCopied(`Value copied`);
            setTimeout(() => setCopied(null), 2000);
          }}
          className="opacity-0 group-hover/prim:opacity-100 p-0.5 hover:bg-surface rounded text-foreground-dim hover:text-foreground transition ml-auto"
          title="Copy Value"
        >
          <Copy size={11} />
        </button>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col bg-background text-foreground select-none">
      {/* Header Toolbar */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Braces size={16} className="text-accent" />
            <span className="font-semibold text-accent text-sm font-sans">JSON Inspector</span>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center bg-surface-secondary border border-border rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setViewMode('tree')}
              className={`px-2.5 py-1 rounded transition ${viewMode === 'tree' ? 'bg-accent/15 text-accent font-medium' : 'text-foreground-muted hover:text-foreground'}`}
            >
              Interactive Tree
            </button>
            <button
              onClick={() => setViewMode('raw')}
              className={`px-2.5 py-1 rounded transition ${viewMode === 'raw' ? 'bg-accent/15 text-accent font-medium' : 'text-foreground-muted hover:text-foreground'}`}
            >
              Raw Editor
            </button>
          </div>
        </div>

        {/* Search & Action Controls */}
        <div className="flex items-center space-x-2">
          {viewMode === 'tree' && (
            <>
              {/* Search Bar */}
              <div className="flex items-center space-x-1.5 bg-surface-secondary border border-border px-2.5 py-1 rounded-md text-xs">
                <Search size={13} className="text-foreground-muted" />
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder="Filter keys or values..."
                  className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-48 font-mono text-xs"
                />
                {filterQuery && (
                  <button onClick={() => setFilterQuery('')} className="text-foreground-dim hover:text-foreground text-xs">✕</button>
                )}
              </div>

              {/* Expand / Collapse Controls */}
              <button
                onClick={expandAll}
                className="px-2 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground-muted border border-border rounded-md text-xs font-mono"
                title="Expand All"
              >
                Expand
              </button>
              <button
                onClick={collapseAll}
                className="px-2 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground-muted border border-border rounded-md text-xs font-mono"
                title="Collapse All"
              >
                Collapse
              </button>
            </>
          )}

          {/* Copy Button */}
          <button
            onClick={handleCopyAll}
            className="flex items-center space-x-1.5 px-3 py-1 bg-surface-secondary hover:bg-surface-hover text-accent border border-accent/30 rounded-md font-medium transition text-xs"
          >
            {copied ? <Check size={13} className="text-status-success" /> : <Copy size={13} />}
            <span>{copied || 'Copy All'}</span>
          </button>
        </div>
      </div>

      {/* Main Viewport Content */}
      <div className="flex-1 overflow-auto p-4">
        {viewMode === 'tree' ? (
          <div className="max-w-4xl bg-surface/40 p-4 rounded-xl border border-border/80 shadow-inner">
            {renderJsonTree(null, data, 'root')}
          </div>
        ) : (
          <textarea
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              try {
                setData(JSON.parse(e.target.value));
              } catch (_) {}
            }}
            className="w-full h-full bg-surface border border-border rounded-xl p-4 font-mono text-xs text-foreground focus:outline-none focus:border-accent resize-none select-text leading-relaxed"
            placeholder="Paste raw JSON here..."
          />
        )}
      </div>

      {/* Footer Info */}
      <div className="h-7 bg-surface border-t border-border px-4 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
        <span className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-status-success" />
          <span>Valid JSON Schema • UTF-8</span>
        </span>
        <span className="text-accent">TestingEditor High-Contrast JSON Viewer</span>
      </div>
    </div>
  );
};
