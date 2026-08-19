import React, { useState, useEffect } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { 
  Database, 
  Table, 
  RefreshCw, 
  Settings,
  AlertCircle
} from 'lucide-react';
import { SupabaseTable } from '../../types/integrations';

export const SupabasePanel: React.FC = () => {
  const { settings, setSettingsOpen } = useEditorStore();
  const [tables, setTables] = useState<SupabaseTable[]>([]);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isConfigured = Boolean(settings.supabaseUrl && settings.supabaseKey);

  const fetchTables = async () => {
    if (!isConfigured) return;
    setLoading(true);
    setError(null);
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const list: SupabaseTable[] = await invoke('supabase_get_tables', {
        url: settings.supabaseUrl,
        key: settings.supabaseKey,
      });
      setTables(list || []);
    } catch (e: any) {
      setError(e?.message || 'Failed to connect to Supabase project');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isConfigured) {
      fetchTables();
    }
  }, [settings.supabaseUrl, settings.supabaseKey]);

  return (
    <div className="w-full h-full flex flex-col bg-surface text-foreground select-none text-xs">
      {/* Header */}
      <div className="p-3 border-b border-border flex items-center justify-between bg-surface-secondary">
        <div className="flex items-center space-x-2">
          <Database size={16} className="text-accent" />
          <span className="font-bold text-foreground text-sm font-sans">Supabase Studio</span>
        </div>

        {isConfigured && (
          <button
            onClick={fetchTables}
            disabled={loading}
            className="p-1 hover:bg-surface rounded text-foreground-muted hover:text-foreground transition"
            title="Refresh Schema"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin text-accent' : ''} />
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {!isConfigured ? (
          <div className="p-4 bg-surface-secondary border border-border rounded-xl text-center space-y-3 text-foreground-muted">
            <Database size={24} className="mx-auto text-accent" />
            <div className="font-semibold text-foreground">Connect Supabase Project</div>
            <p className="text-[11px] text-foreground-dim leading-relaxed">
              Enter your Supabase URL & Service Key in Settings to explore tables, schemas, and run SQL queries.
            </p>
            <button
              onClick={() => setSettingsOpen(true)}
              className="px-3.5 py-1.5 bg-accent hover:bg-accent-hover text-background font-semibold rounded-lg text-xs transition flex items-center space-x-1.5 mx-auto"
            >
              <Settings size={13} />
              <span>Configure in Settings</span>
            </button>
          </div>
        ) : error ? (
          <div className="p-4 bg-surface-secondary border border-border rounded-xl text-center space-y-2 text-foreground-muted">
            <AlertCircle size={20} className="mx-auto text-status-warning" />
            <div className="font-semibold text-foreground">Connection Error</div>
            <p className="text-[11px] text-foreground-dim">{error}</p>
            <button
              onClick={fetchTables}
              className="px-3 py-1 bg-surface hover:bg-surface-hover border border-border rounded text-accent font-semibold text-xs"
            >
              Retry
            </button>
          </div>
        ) : tables.length > 0 ? (
          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold text-foreground-dim uppercase tracking-wider px-1">
              Database Tables ({tables.length})
            </div>
            {tables.map((t) => (
              <div
                key={t.name}
                onClick={() => setSelectedTable(t.name)}
                className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer transition ${
                  selectedTable === t.name
                    ? 'bg-accent/15 border-accent text-accent'
                    : 'bg-surface-secondary/70 border-border hover:bg-surface-hover text-foreground'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  <Table size={13} className="text-accent shrink-0" />
                  <span className="font-medium truncate">{t.name}</span>
                </div>
                <span className="text-[10px] text-foreground-dim font-mono">{t.row_count ?? 0} rows</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-6 text-foreground-muted space-y-1">
            <Table size={20} className="mx-auto text-foreground-dim" />
            <div className="font-semibold text-foreground">No Tables Found</div>
            <p className="text-[11px] text-foreground-dim">Your Supabase project database schema is currently empty.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="h-7 bg-surface-secondary border-t border-border px-3 flex items-center justify-between text-[10px] text-foreground-dim font-mono">
        <span>Supabase Integration</span>
        <span className={isConfigured ? 'text-status-success font-semibold' : 'text-foreground-dim'}>
          {isConfigured ? 'Connected' : 'Not configured'}
        </span>
      </div>
    </div>
  );
};
