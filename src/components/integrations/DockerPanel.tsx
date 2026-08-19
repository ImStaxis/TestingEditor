import React, { useEffect, useState } from 'react';
import { 
  Container, 
  Play, 
  Square, 
  RotateCw, 
  FileText, 
  RefreshCw, 
  AlertTriangle
} from 'lucide-react';
import { DockerContainer } from '../../types/integrations';

export const DockerPanel: React.FC = () => {
  const [containers, setContainers] = useState<DockerContainer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLogs, setSelectedLogs] = useState<{ id: string; logs: string } | null>(null);

  const fetchContainers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const list: DockerContainer[] = await invoke('docker_list_containers');
      setContainers(list || []);
    } catch (e: any) {
      setError(e?.message || 'Docker is not running on this machine');
      setContainers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContainers();
  }, []);

  const handleStart = async (id: string) => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('docker_start', { id });
      fetchContainers();
    } catch (_) {}
  };

  const handleStop = async (id: string) => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('docker_stop', { id });
      fetchContainers();
    } catch (_) {}
  };

  const handleRestart = async (id: string) => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('docker_restart', { id });
      fetchContainers();
    } catch (_) {}
  };

  const handleViewLogs = async (id: string) => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const logs: string = await invoke('docker_logs', { id, tail: 100 });
      setSelectedLogs({ id, logs: logs || 'No logs recorded.' });
    } catch (_) {
      setSelectedLogs({ id, logs: 'Unable to retrieve logs.' });
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-surface text-foreground select-none text-xs">
      {/* Header */}
      <div className="p-3 border-b border-border flex items-center justify-between bg-surface-secondary">
        <div className="flex items-center space-x-2">
          <Container size={16} className="text-accent" />
          <span className="font-bold text-foreground text-sm font-sans">Docker Containers</span>
        </div>

        <button
          onClick={fetchContainers}
          disabled={loading}
          className="p-1 hover:bg-surface rounded text-foreground-muted hover:text-foreground transition"
          title="Refresh Containers"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin text-accent' : ''} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {error ? (
          <div className="p-4 bg-surface-secondary border border-border rounded-xl text-center space-y-2 text-foreground-muted">
            <AlertTriangle size={24} className="mx-auto text-status-warning" />
            <div className="font-semibold text-foreground">Docker Daemon Offline</div>
            <p className="text-[11px] text-foreground-dim leading-relaxed">
              Docker is not running on this machine. Start Docker Desktop to manage containers directly from TestingEditor.
            </p>
            <button
              onClick={fetchContainers}
              className="px-3 py-1 bg-surface hover:bg-surface-hover border border-border rounded text-accent font-semibold text-xs"
            >
              Retry Connection
            </button>
          </div>
        ) : containers.length > 0 ? (
          containers.map((c) => {
            const isRunning = c.state === 'running';
            return (
              <div
                key={c.id}
                className="p-3 bg-surface-secondary/70 border border-border rounded-xl space-y-2 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 truncate">
                    <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-status-success' : 'bg-status-error'}`} />
                    <span className="font-bold text-foreground truncate">{c.names[0] || c.id.slice(0, 12)}</span>
                  </div>
                  <span className="text-[10px] font-mono text-foreground-dim">{c.status}</span>
                </div>

                <div className="text-[11px] text-foreground-muted font-mono truncate">
                  Image: {c.image}
                </div>

                {/* Ports */}
                {c.ports.length > 0 && (
                  <div className="text-[10px] text-accent font-mono">
                    Ports: {c.ports.join(', ')}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-1 border-t border-border/40">
                  <div className="flex items-center space-x-1">
                    {isRunning ? (
                      <button
                        onClick={() => handleStop(c.id)}
                        className="p-1 hover:bg-status-error/15 text-foreground-muted hover:text-status-error rounded"
                        title="Stop Container"
                      >
                        <Square size={12} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStart(c.id)}
                        className="p-1 hover:bg-status-success/15 text-foreground-muted hover:text-status-success rounded"
                        title="Start Container"
                      >
                        <Play size={12} />
                      </button>
                    )}

                    <button
                      onClick={() => handleRestart(c.id)}
                      className="p-1 hover:bg-surface rounded text-foreground-muted hover:text-foreground"
                      title="Restart"
                    >
                      <RotateCw size={12} />
                    </button>
                  </div>

                  <button
                    onClick={() => handleViewLogs(c.id)}
                    className="px-2 py-0.5 bg-surface hover:bg-surface-hover text-foreground-muted hover:text-accent rounded border border-border text-[10px] flex items-center space-x-1 font-mono"
                  >
                    <FileText size={10} />
                    <span>Logs</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center p-6 text-foreground-muted space-y-1">
            <Container size={24} className="mx-auto text-foreground-dim" />
            <div className="font-semibold text-foreground">No Containers Found</div>
            <p className="text-[11px] text-foreground-dim">No active or stopped Docker containers on this system.</p>
          </div>
        )}
      </div>

      {/* Logs Modal/Drawer */}
      {selectedLogs && (
        <div className="p-3 bg-background border-t border-border space-y-1.5 max-h-48 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="font-bold text-accent text-[11px]">Container Logs</span>
            <button onClick={() => setSelectedLogs(null)} className="text-foreground-dim hover:text-foreground">✕</button>
          </div>
          <pre className="flex-1 overflow-y-auto font-mono text-[10px] text-foreground-muted bg-surface p-2 rounded border border-border whitespace-pre-wrap select-text">
            {selectedLogs.logs}
          </pre>
        </div>
      )}

      {/* Footer */}
      <div className="h-7 bg-surface-secondary border-t border-border px-3 flex items-center justify-between text-[10px] text-foreground-dim font-mono">
        <span>Docker Engine Bridge</span>
        <span className="text-accent">{containers.length} Containers</span>
      </div>
    </div>
  );
};
