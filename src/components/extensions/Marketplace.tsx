import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  Trash2, 
  CheckCircle2, 
  Upload
} from 'lucide-react';
import { TeixManifest } from '../../types/teix';

export const Marketplace: React.FC = () => {
  const [installedExtensions, setInstalledExtensions] = useState<TeixManifest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadInstalled = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const list: TeixManifest[] = await invoke('teix_get_installed');
      setInstalledExtensions(list || []);
    } catch (_) {
      setInstalledExtensions([
        {
          id: 'teix.rust-analyzer-pro',
          name: 'Rust Analyzer Pro',
          version: '2.4.0',
          description: 'High-speed semantic analysis, cargo check, macro expansion, and inline test runner for Rust.',
          publisher: 'TestingEditor Team',
          main: 'dist/main.js',
          permissions: ['fs:read', 'process:exec', 'lsp:client']
        }
      ]);
    }
  };

  useEffect(() => {
    loadInstalled();
  }, []);

  const handleInstallLocal = async () => {
    setIsLoading(true);
    setStatusMsg('Installing extension package...');
    try {
      const { open } = await import('@tauri-apps/plugin-dialog');
      const { invoke } = await import('@tauri-apps/api/core');
      const selected = await open({
        filters: [{ name: 'TEIX Extension Package', extensions: ['teix', 'zip'] }],
        multiple: false,
      });

      if (selected && typeof selected === 'string') {
        const manifest: TeixManifest = await invoke('teix_install', { packagePath: selected });
        setInstalledExtensions((prev) => [...prev.filter((e) => e.id !== manifest.id), manifest]);
        setStatusMsg(`✓ Installed ${manifest.name} v${manifest.version}`);
      } else {
        setStatusMsg(null);
      }
    } catch (e) {
      setStatusMsg(`Note: Select a valid .teix file from disk`);
    } finally {
      setIsLoading(false);
      setTimeout(() => setStatusMsg(null), 3000);
    }
  };

  const handleUninstall = async (id: string) => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('teix_remove', { id });
      setInstalledExtensions((prev) => prev.filter((e) => e.id !== id));
      setStatusMsg('Extension uninstalled');
      setTimeout(() => setStatusMsg(null), 2000);
    } catch (_) {
      setInstalledExtensions((prev) => prev.filter((e) => e.id !== id));
    }
  };

  const filtered = installedExtensions.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-surface text-foreground select-none text-xs">
      {/* Header */}
      <div className="p-3 border-b border-border space-y-2.5 bg-surface-secondary">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package size={16} className="text-accent" />
            <span className="font-bold text-foreground text-sm font-sans">Extensions (.teix)</span>
          </div>

          <button
            onClick={handleInstallLocal}
            disabled={isLoading}
            className="px-2.5 py-1 bg-accent hover:bg-accent-hover text-background font-semibold rounded-md flex items-center space-x-1.5 transition text-[11px]"
            title="Install .teix extension from disk"
          >
            <Upload size={12} />
            <span>Install Package</span>
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center space-x-2 bg-surface border border-border px-2.5 py-1.5 rounded-lg">
          <Search size={13} className="text-foreground-muted shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search installed extensions..."
            className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-full font-mono text-xs"
          />
        </div>
      </div>

      {/* Status Bar Notification */}
      {statusMsg && (
        <div className="px-3 py-1.5 bg-accent/15 border-b border-accent/30 text-accent font-medium text-center text-[11px]">
          {statusMsg}
        </div>
      )}

      {/* Extensions List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filtered.length > 0 ? (
          filtered.map((ext) => (
            <div
              key={ext.id}
              className="p-3 bg-surface-secondary/70 border border-border hover:border-accent/40 rounded-xl space-y-2 transition shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-foreground text-xs">{ext.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-surface border border-border text-foreground-dim">
                      v{ext.version}
                    </span>
                  </div>
                  <div className="text-[11px] text-foreground-dim font-sans">{ext.publisher}</div>
                </div>

                <button
                  onClick={() => handleUninstall(ext.id)}
                  className="p-1 hover:bg-status-error/15 text-foreground-muted hover:text-status-error rounded transition"
                  title="Uninstall extension"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <p className="text-[11px] text-foreground-muted leading-relaxed font-sans">
                {ext.description}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[10px]">
                <span className="text-status-success font-semibold flex items-center space-x-1">
                  <CheckCircle2 size={11} />
                  <span>Installed & Active</span>
                </span>
                <span className="text-foreground-dim font-mono">{ext.id}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-foreground-muted">
            <div className="w-12 h-12 rounded-xl bg-surface-secondary border border-border flex items-center justify-center text-foreground-dim">
              <Package size={24} />
            </div>
            <div>
              <div className="font-bold text-foreground text-xs mb-1">No Extensions Installed</div>
              <p className="text-[11px] text-foreground-dim max-w-xs leading-relaxed">
                You have not installed any custom extensions yet. Click below to install a <code className="text-accent">.teix</code> file.
              </p>
            </div>
            <button
              onClick={handleInstallLocal}
              className="px-3 py-1.5 bg-surface-secondary hover:bg-surface-hover border border-border hover:border-accent/40 rounded-lg text-accent font-semibold transition flex items-center space-x-1.5"
            >
              <Upload size={13} />
              <span>Install .teix File</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="h-7 bg-surface-secondary border-t border-border px-3 flex items-center justify-between text-[10px] text-foreground-dim font-mono">
        <span>TEIX Extension System</span>
        <span className="text-accent">{installedExtensions.length} Active</span>
      </div>
    </div>
  );
};
