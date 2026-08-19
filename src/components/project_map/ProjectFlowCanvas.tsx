import React, { useState, useRef, useEffect } from 'react';
import { useProjectMapStore } from '../../store/useProjectMapStore';
import { useEditorStore } from '../../store/useEditorStore';
import { FileIcon } from '../common/FileIcon';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Search, 
  Layers, 
  RefreshCw, 
  Sparkles, 
  ExternalLink,
  Code2,
  GitCommit
} from 'lucide-react';

export const ProjectFlowCanvas: React.FC = () => {
  const { nodes, edges, selectedNodeId, setSelectedNodeId, searchFilter, setSearchFilter } = useProjectMapStore();
  const { openFile } = useEditorStore();
  
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 40, y: 40 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Position nodes in a 2D structured flow layout
  const nodePositions = React.useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const cols = 3;
    const spacingX = 280;
    const spacingY = 160;

    nodes.forEach((node, index) => {
      // Group logically by folder or order
      let col = index % cols;
      let row = Math.floor(index / cols);

      if (node.path.startsWith('src/main')) {
        col = 0; row = 0;
      } else if (node.path.startsWith('src/App')) {
        col = 1; row = 0;
      } else if (node.path.startsWith('pkg/')) {
        col = 0; row = 1;
      } else if (node.path.startsWith('scripts/')) {
        col = 1; row = 1;
      } else if (node.path.startsWith('native/')) {
        col = 2; row = 0;
      } else if (node.path.startsWith('data.')) {
        col = 2; row = 1;
      }

      pos[node.id] = {
        x: 80 + col * spacingX,
        y: 60 + row * spacingY,
      };
    });
    return pos;
  }, [nodes]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === containerRef.current || (e.target as HTMLElement).tagName === 'svg') {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  const filteredNodes = nodes.filter((n) =>
    n.label.toLowerCase().includes(searchFilter.toLowerCase()) ||
    n.language.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-background relative overflow-hidden select-none">
      {/* Top Floating Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
        {/* Left: Search & Filter */}
        <div className="pointer-events-auto flex items-center space-x-2 bg-surface/90 backdrop-blur border border-border px-3 py-1.5 rounded-lg shadow-xl">
          <Search size={14} className="text-accent" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Filter files, modules, relationships..."
            className="bg-transparent text-xs text-foreground placeholder:text-foreground-dim focus:outline-none w-56 font-mono"
          />
          {searchFilter && (
            <button onClick={() => setSearchFilter('')} className="text-foreground-dim hover:text-foreground text-xs">
              ✕
            </button>
          )}
        </div>

        {/* Center: Graph Stats Pill */}
        <div className="pointer-events-auto bg-surface/90 backdrop-blur border border-border px-3 py-1.5 rounded-lg shadow-xl flex items-center space-x-4 text-xs font-mono">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
            <span className="text-foreground-muted">AST Flow Active</span>
          </div>
          <div className="text-foreground-dim">|</div>
          <div className="text-foreground-muted">
            <span className="text-accent font-semibold">{nodes.length}</span> Files
          </div>
          <div className="text-foreground-dim">|</div>
          <div className="text-foreground-muted">
            <span className="text-accent font-semibold">{edges.length}</span> Connections
          </div>
        </div>

        {/* Right: Zoom & Reset Controls */}
        <div className="pointer-events-auto flex items-center space-x-1 bg-surface/90 backdrop-blur border border-border p-1 rounded-lg shadow-xl text-foreground-muted">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.15, 2))}
            className="p-1.5 hover:bg-surface-hover hover:text-foreground rounded transition"
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.15, 0.5))}
            className="p-1.5 hover:bg-surface-hover hover:text-foreground rounded transition"
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
          <button
            onClick={() => { setZoom(1); setPan({ x: 40, y: 40 }); }}
            className="p-1.5 hover:bg-surface-hover hover:text-foreground rounded transition"
            title="Reset View"
          >
            <Maximize2 size={14} />
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas Area */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="w-full h-full cursor-grab active:cursor-grabbing relative overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle, var(--border-subtle) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      >
        <div
          className="absolute inset-0 transition-transform duration-75 origin-top-left"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* SVG Connection Lines (Bezier curves with glowing accents) */}
          <svg className="absolute inset-0 w-[2400px] h-[1600px] pointer-events-none z-0">
            <defs>
              <linearGradient id="edgeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.3" />
              </linearGradient>
              <marker
                id="arrowhead"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="#38BDF8" />
              </marker>
            </defs>

            {edges.map((edge) => {
              const srcPos = nodePositions[edge.source];
              const tgtPos = nodePositions[edge.target];
              if (!srcPos || !tgtPos) return null;

              const x1 = srcPos.x + 110;
              const y1 = srcPos.y + 45;
              const x2 = tgtPos.x + 110;
              const y2 = tgtPos.y + 45;

              // Cubic bezier control points
              const dx = (x2 - x1) * 0.5;
              const pathData = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              const isHighlighted = selectedNodeId === edge.source || selectedNodeId === edge.target;

              return (
                <g key={edge.id}>
                  {/* Glowing Underlay */}
                  <path
                    d={pathData}
                    fill="none"
                    stroke={isHighlighted ? '#38BDF8' : 'var(--border-color)'}
                    strokeWidth={isHighlighted ? 3 : 1.5}
                    strokeOpacity={isHighlighted ? 0.9 : 0.4}
                    strokeDasharray={edge.relationship === 'ai-bridge' ? '4 4' : undefined}
                    markerEnd="url(#arrowhead)"
                  />
                  {/* Relationship Label */}
                  <text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2 - 8}
                    fill="var(--text-subtle)"
                    fontSize="9"
                    fontFamily="monospace"
                    textAnchor="middle"
                    className="select-none pointer-events-none"
                  >
                    {edge.relationship}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Render Nodes (Interactive File Squares/Cards) */}
          {filteredNodes.map((node) => {
            const pos = nodePositions[node.id] || { x: 100, y: 100 };
            const isSelected = selectedNodeId === node.id;

            return (
              <div
                key={node.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNodeId(node.id);
                }}
                onDoubleClick={() => openFile({ path: node.path, name: node.label })}
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  width: '220px',
                }}
                className={`absolute z-10 p-3 rounded-xl border transition-all duration-200 cursor-pointer shadow-lg group ${
                  isSelected
                    ? 'bg-surface border-accent shadow-glow-blue scale-105'
                    : 'bg-surface-secondary hover:bg-surface border-border hover:border-accent/40'
                }`}
              >
                {/* Node Header */}
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <div className="flex items-center space-x-2 truncate">
                    <FileIcon filename={node.label} extension={node.ext} size={18} />
                    <span className="font-semibold text-xs text-foreground truncate group-hover:text-accent transition">
                      {node.label}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openFile({ path: node.path, name: node.label });
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-surface-hover rounded text-foreground-muted hover:text-accent transition"
                    title="Open in Code Editor"
                  >
                    <ExternalLink size={12} />
                  </button>
                </div>

                {/* Node Body Details */}
                <div className="pt-2 flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center space-x-1.5 text-foreground-muted">
                    <Code2 size={11} className="text-accent" />
                    <span>{node.loc} LOC</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-surface border border-border text-foreground-subtle uppercase">
                    {node.language}
                  </span>
                  <span className="text-foreground-dim">
                    {node.size_bytes < 1024 ? `${node.size_bytes}B` : `${(node.size_bytes / 1024).toFixed(1)}KB`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Hint Footer */}
      <div className="absolute bottom-2 left-4 z-20 text-[11px] text-foreground-dim font-mono flex items-center space-x-3 bg-surface/80 px-3 py-1 rounded border border-border">
        <span>💡 Double-click any file card to open in code editor</span>
        <span>• Drag canvas to pan</span>
      </div>
    </div>
  );
};
