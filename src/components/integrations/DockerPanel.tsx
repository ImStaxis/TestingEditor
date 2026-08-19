import React from 'react';
import { useCloudStore } from '../../store/useCloudStore';
import { 
  Container, 
  Play, 
  Square, 
  RotateCw, 
  Terminal, 
  Layers, 
  FileText 
} from 'lucide-react';

export const DockerPanel: React.FC = () => {
  const { 
    dockerContainers, 
    toggleDockerContainer, 
    activeContainerLogs, 
    selectedContainerId, 
    selectContainerForLogs 
  } = useCloudStore();

  return (
    <div className="h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Container size={16} className="text-accent" />
          <span className="font-semibold text-accent text-sm">Docker Engine</span>
        </div>
        <span className="text-[10px] font-mono text-status-success flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
          <span>Daemon Active</span>
        </span>
      </div>

      {/* Container Cards List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted px-1">
          Containers ({dockerContainers.length})
        </div>

        {dockerContainers.map((c) => {
          const isRunning = c.state === 'running';
          const isSelected = selectedContainerId === c.id;

          return (
            <div
              key={c.id}
              onClick={() => selectContainerForLogs(c.id)}
              className={`p-3 rounded-xl border transition cursor-pointer space-y-2 ${
                isSelected
                  ? 'bg-surface border-accent shadow-glow-blue'
                  : 'bg-surface-secondary hover:bg-surface border-border'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-bold text-foreground truncate max-w-[160px]">
                    {c.names[0].replace('/', '')}
                  </div>
                  <div className="text-[10px] text-foreground-dim font-mono truncate max-w-[160px]">
                    {c.image}
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase ${
                    isRunning
                      ? 'bg-status-success/15 text-status-success border border-status-success/30'
                      : 'bg-surface border border-border text-foreground-dim'
                  }`}
                >
                  {c.state}
                </span>
              </div>

              {/* Status and Action Buttons */}
              <div className="flex items-center justify-between pt-1 text-[11px]">
                <span className="text-foreground-dim font-mono text-[10px]">{c.status}</span>

                <div className="flex items-center space-x-1">
                  {isRunning ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDockerContainer(c.id, 'stop');
                      }}
                      className="p-1 hover:bg-status-error/20 text-foreground-muted hover:text-status-error rounded transition"
                      title="Stop Container"
                    >
                      <Square size={12} />
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDockerContainer(c.id, 'start');
                      }}
                      className="p-1 hover:bg-status-success/20 text-foreground-muted hover:text-status-success rounded transition"
                      title="Start Container"
                    >
                      <Play size={12} />
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDockerContainer(c.id, 'restart');
                    }}
                    className="p-1 hover:bg-surface-active text-foreground-muted hover:text-accent rounded transition"
                    title="Restart Container"
                  >
                    <RotateCw size={12} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Live Container Logs Stream */}
        <div className="pt-2">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted px-1 pb-1 flex items-center space-x-1.5">
            <FileText size={12} className="text-accent" />
            <span>Container Live Logs</span>
          </div>
          <div className="p-2.5 bg-surface-secondary border border-border rounded-lg font-mono text-[10px] text-foreground-muted whitespace-pre-wrap h-36 overflow-y-auto select-text leading-relaxed">
            {activeContainerLogs}
          </div>
        </div>
      </div>
    </div>
  );
};
