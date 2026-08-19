import React, { useEffect, useRef } from 'react';
import { useProjectMapStore } from '../../store/useProjectMapStore';
import { useEditorStore } from '../../store/useEditorStore';
import { FileIcon } from '../common/FileIcon';
import { 
  Network, 
  ZoomIn, 
  ZoomOut, 
  RefreshCw
} from 'lucide-react';

export const ProjectFlowCanvas: React.FC = () => {
  const { 
    graph, 
    selectedNodeId, 
    selectNode, 
    filterLanguage, 
    setFilterLanguage, 
    zoomLevel, 
    setZoomLevel,
    analyzeWorkspace,
    isLoading 
  } = useProjectMapStore();
  const { workspacePath, openFile } = useEditorStore();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (graph.nodes.length === 0 && workspacePath) {
      analyzeWorkspace(workspacePath);
    }
  }, [workspacePath]);

  const filteredNodes = graph.nodes.filter((node) =>
    filterLanguage === 'all' ? true : node.language === filterLanguage
  );

  const handleNodeDoubleClick = (nodePath: string, name: string) => {
    openFile({ path: nodePath, name });
  };

  return (
    <div className="w-full h-full flex flex-col bg-background text-foreground select-none relative overflow-hidden font-sans text-xs">
      {/* Top Floating Control Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        {/* Left Stats Pill */}
        <div className="pointer-events-auto bg-surface/90 backdrop-blur-md border border-border px-3.5 py-2 rounded-xl shadow-lg flex items-center space-x-3">
          <Network size={16} className="text-accent" />
          <div>
            <div className="font-bold text-foreground text-xs flex items-center gap-1.5">
              Visual Project Map
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-accent-subtle text-accent border border-accent/20">
                AST Flow
              </span>
            </div>
            <div className="text-[10px] text-foreground-dim font-mono">
              {graph.total_files} files • {graph.total_loc} LOC • {graph.edges.length} relationships
            </div>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="pointer-events-auto bg-surface/90 backdrop-blur-md border border-border p-1.5 rounded-xl shadow-lg flex items-center space-x-1.5">
          <select
            value={filterLanguage}
            onChange={(e) => setFilterLanguage(e.target.value)}
            className="bg-surface-secondary border border-border text-foreground px-2 py-1 rounded-lg text-xs font-mono focus:outline-none"
          >
            <option value="all">All Languages</option>
            <option value="rust">Rust</option>
            <option value="typescript">TypeScript</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="go">Go</option>
            <option value="cpp">C++</option>
          </select>

          <button
            onClick={() => setZoomLevel(Math.min(zoomLevel + 0.15, 2.0))}
            className="p-1.5 hover:bg-surface rounded-lg text-foreground-muted hover:text-foreground"
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>

          <button
            onClick={() => setZoomLevel(Math.max(zoomLevel - 0.15, 0.5))}
            className="p-1.5 hover:bg-surface rounded-lg text-foreground-muted hover:text-foreground"
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>

          <button
            onClick={() => analyzeWorkspace(workspacePath)}
            disabled={isLoading}
            className="p-1.5 hover:bg-surface rounded-lg text-accent hover:text-accent-hover transition"
            title="Re-analyze Workspace AST"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Grid Canvas Canvas Viewport */}
      <div 
        ref={containerRef}
        className="flex-1 w-full h-full relative overflow-auto p-12 bg-dot-grid"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top left' }}
      >
        {filteredNodes.length > 0 ? (
          <div className="grid grid-cols-3 gap-6 max-w-5xl pt-12 pb-24">
            {filteredNodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => selectNode(node.id)}
                  onDoubleClick={() => handleNodeDoubleClick(node.path, node.label)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer shadow-lg relative group ${
                    isSelected
                      ? 'bg-surface border-accent shadow-glow-blue ring-1 ring-accent'
                      : 'bg-surface/80 hover:bg-surface border-border hover:border-accent/40'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-xl bg-surface-secondary border border-border group-hover:scale-105 transition">
                      <FileIcon filename={node.label} extension={node.ext} size={18} />
                    </div>
                    <div className="truncate">
                      <div className="font-bold text-foreground text-xs truncate group-hover:text-accent transition">
                        {node.label}
                      </div>
                      <div className="text-[10px] text-foreground-dim font-mono truncate">{node.path}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/50 text-[10px] font-mono text-foreground-dim">
                    <span className="uppercase text-accent font-semibold">{node.language}</span>
                    <span>{node.loc} LOC</span>
                    <span>{(node.size_bytes / 1024).toFixed(1)} KB</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3 text-foreground-muted">
            <Network size={32} className="text-accent animate-pulse" />
            <div className="font-bold text-foreground text-sm">No Graph Nodes Discovered</div>
            <p className="text-xs text-foreground-dim max-w-xs leading-relaxed">
              Click below to scan and analyze cross-file imports and dependencies in your workspace.
            </p>
            <button
              onClick={() => analyzeWorkspace(workspacePath)}
              disabled={isLoading}
              className="px-4 py-2 bg-accent hover:bg-accent-hover text-background font-semibold rounded-xl transition flex items-center space-x-2 shadow-sm text-xs"
            >
              <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
              <span>Analyze Workspace</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
