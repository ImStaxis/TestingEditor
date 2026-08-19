import React, { useState } from 'react';
import { useCloudStore } from '../../store/useCloudStore';
import { useEditorStore } from '../../store/useEditorStore';
import { 
  Database, 
  Table, 
  Terminal, 
  RefreshCw, 
  Key, 
  Layers, 
  Play, 
  ExternalLink,
  Zap
} from 'lucide-react';

export const SupabasePanel: React.FC = () => {
  const { supabaseTables, activeSupabaseTable, fetchSupabaseTableData, isSupabaseConnected } = useCloudStore();
  const { setActiveSidebarTab } = useEditorStore();
  const [sqlInput, setSqlInput] = useState('SELECT * FROM profiles ORDER BY created_at DESC LIMIT 10;');

  const handleOpenInTableView = (tableName: string) => {
    fetchSupabaseTableData(tableName);
    setActiveSidebarTab('table_viewer');
  };

  return (
    <div className="h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header */}
      <div className="p-3 bg-surface border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database size={16} className="text-status-success" />
            <span className="font-semibold text-foreground text-sm">Supabase Studio</span>
          </div>
          <span className="flex items-center space-x-1 text-[10px] text-status-success font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
            <span>Connected</span>
          </span>
        </div>
        <div className="text-[11px] font-mono text-foreground-dim truncate">
          https://xyzcompany.supabase.co
        </div>
      </div>

      {/* SQL Query Runner Box */}
      <div className="p-3 border-b border-border bg-surface-secondary space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-foreground-muted">
          <span>SQL QUERY RUNNER</span>
          <button className="flex items-center space-x-1 px-2 py-0.5 bg-status-success hover:bg-status-success/80 text-background font-bold rounded transition">
            <Play size={11} />
            <span>Run</span>
          </button>
        </div>
        <textarea
          value={sqlInput}
          onChange={(e) => setSqlInput(e.target.value)}
          rows={2}
          className="w-full bg-surface border border-border rounded p-2 text-foreground font-mono text-xs focus:outline-none focus:border-status-success resize-none"
        />
      </div>

      {/* Database Tables List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted px-1">
          Public Tables ({supabaseTables.length})
        </div>

        <div className="space-y-1">
          {supabaseTables.map((tbl) => (
            <div
              key={tbl.name}
              onClick={() => handleOpenInTableView(tbl.name)}
              className="p-2.5 bg-surface hover:bg-surface-hover border border-border hover:border-status-success/40 rounded-lg flex items-center justify-between cursor-pointer group transition"
            >
              <div className="flex items-center space-x-2.5 truncate">
                <Table size={14} className="text-status-success" />
                <div>
                  <div className="font-semibold text-foreground truncate">{tbl.name}</div>
                  <div className="text-[10px] text-foreground-dim font-mono">{tbl.schema}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-secondary border border-border text-foreground-muted">
                  {tbl.row_count} rows
                </span>
                <ExternalLink size={12} className="text-foreground-dim group-hover:text-status-success opacity-0 group-hover:opacity-100 transition" />
              </div>
            </div>
          ))}
        </div>

        {/* Edge Functions Card */}
        <div className="pt-3">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted px-1 pb-1">
            Edge Functions (2)
          </div>
          <div className="space-y-1">
            <div className="p-2.5 bg-surface border border-border rounded-lg flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap size={13} className="text-status-warning" />
                <span className="font-mono text-foreground">generate-ai-ast</span>
              </div>
              <span className="text-[10px] font-mono text-status-success">deployed</span>
            </div>
            <div className="p-2.5 bg-surface border border-border rounded-lg flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap size={13} className="text-status-warning" />
                <span className="font-mono text-foreground">stripe-webhook</span>
              </div>
              <span className="text-[10px] font-mono text-status-success">deployed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
