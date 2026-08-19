import React, { useState } from 'react';
import { 
  Braces, 
  Search, 
  Copy, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Upload,
  FileCode,
  Trash2
} from 'lucide-react';

export const JsonViewer: React.FC = () => {
  const [data, setData] = useState<any | null>(null);
  const [rawText, setRawText] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [collapsedPaths, setCollapsedPaths] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const handleParseText = (text: string) => {
    setRawText(text);
    if (!text.trim()) {
      setData(null);
      setParseError(null);
      return;
    }
    try {
      const parsed = JSON.parse(text);
      setData(parsed);
      setParseError(null);
    } catch (e: any) {
      setParseError(e.message || 'Invalid JSON syntax');
    }
  };

  const handleOpenFile = async () => {
    try {
      const { open } = await import('@tauri-apps/plugin-dialog');
      const { readTextFile } = await import('@tauri-apps/plugin-fs');
      const selected = await open({
        filters: [{ name: 'JSON Document', extensions: ['json', 'jsonc'] }],
        multiple: false,
      });
      if (selected && typeof selected === 'string') {
        const content = await readTextFile(selected);
        handleParseText(content);
      }
    } catch (_) {}
  };

  const toggleCollapse = (path: string) => {
    setCollapsedPaths((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const collapseAll = () => {
    if (!data) return;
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
    if (!data) return;
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied('Full JSON copied');
    setTimeout(() => setCopied(null), 2000);
  };

  const renderJsonTree = (key: string | null, value: any, path: string, depth = 0): React.ReactNode => {
    const isObject = value !== null && typeof value === 'object';
    const isArray = Array.isArray(value);
    const isCollapsed = collapsedPaths[path] ?? false;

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

    return (
      <div 
        key={path} 
        className="font-mono text-xs flex items-center space-x-2 py-0.5 px-2 hover:bg-surface-hover/60 rounded-md transition select-text group/prim relative"
        style={{ paddingLeft: `${depth * 20 + 14}px` }}
      >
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
    <div className="w-full h-full flex flex-col bg-background text-foreground select-none text-xs">
      {/* Header Toolbar */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <Braces size={16} className="text-accent" />
          <span className="font-bold text-foreground text-sm font-sans">JSON Inspector</span>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {data && (
            <>
              {/* Search Bar */}
              <div className="flex items-center space-x-1.5 bg-surface-secondary border border-border px-2.5 py-1 rounded-md text-xs">
                <Search size={13} className="text-foreground-muted" />
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder="Filter keys or values..."
                  className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-44 font-mono text-xs"
                />
              </div>

              <button
                onClick={expandAll}
                className="px-2 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground-muted border border-border rounded text-xs font-mono"
              >
                Expand
              </button>
              <button
                onClick={collapseAll}
                className="px-2 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground-muted border border-border rounded text-xs font-mono"
              >
                Collapse
              </button>
              <button
                onClick={() => { setData(null); setRawText(''); }}
                className="p-1 hover:bg-status-error/15 text-foreground-muted hover:text-status-error rounded"
                title="Clear"
              >
                <Trash2 size={13} />
              </button>
            </>
          )}

          <button
            onClick={handleOpenFile}
            className="px-2.5 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground border border-border rounded-md font-semibold flex items-center space-x-1.5"
          >
            <Upload size={12} />
            <span>Open JSON</span>
          </button>

          {data && (
            <button
              onClick={handleCopyAll}
              className="flex items-center space-x-1.5 px-3 py-1 bg-accent hover:bg-accent-hover text-background rounded-md font-semibold transition text-xs"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied || 'Copy All'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Viewport Content */}
      <div className="flex-1 overflow-auto p-4">
        {data ? (
          <div className="max-w-4xl bg-surface/50 p-4 rounded-xl border border-border shadow-inner">
            {renderJsonTree(null, data, 'root')}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center text-accent shadow-glow-blue">
              <FileCode size={26} />
            </div>
            <div>
              <div className="font-bold text-foreground text-sm mb-1">No JSON Document Loaded</div>
              <p className="text-foreground-muted text-xs leading-relaxed">
                Paste JSON below, click "Open JSON" to load from disk, or inspect files opened from the explorer.
              </p>
            </div>

            <textarea
              value={rawText}
              onChange={(e) => handleParseText(e.target.value)}
              placeholder="Paste raw JSON here to inspect syntax tree..."
              className="w-full h-36 bg-surface border border-border rounded-xl p-3 font-mono text-xs text-foreground focus:outline-none focus:border-accent resize-none select-text"
            />

            {parseError && (
              <div className="text-status-error text-[11px] font-mono bg-status-error/10 border border-status-error/20 px-3 py-1 rounded-md w-full">
                Error: {parseError}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="h-7 bg-surface border-t border-border px-4 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
        <span>{data ? '✓ Valid JSON Document' : 'JSON Inspector Idle'}</span>
        <span className="text-accent">TestingEditor JSON Engine</span>
      </div>
    </div>
  );
};
