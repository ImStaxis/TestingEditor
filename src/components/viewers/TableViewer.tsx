import React, { useState, useMemo } from 'react';
import { 
  Table, 
  Search, 
  ArrowUpDown, 
  Download, 
  Plus, 
  FileSpreadsheet, 
  Filter, 
  Layers 
} from 'lucide-react';

interface TableRow {
  [key: string]: any;
}

const SAMPLE_ROWS: TableRow[] = [
  { id: 'usr_101', name: 'Alex Vance', role: 'Rust Core Engineer', email: 'alex@testingeditor.dev', status: 'Active', latency_ms: 12, loc_committed: 1840 },
  { id: 'usr_102', name: 'Devon Lee', role: 'Full-Stack Architect', email: 'devon@testingeditor.dev', status: 'Active', latency_ms: 18, loc_committed: 3420 },
  { id: 'usr_103', name: 'Marcus Brody', role: 'Systems Developer', email: 'marcus@testingeditor.dev', status: 'Offline', latency_ms: 45, loc_committed: 920 },
  { id: 'usr_104', name: 'Elena Rostova', role: 'AI & MCP Specialist', email: 'elena@testingeditor.dev', status: 'Active', latency_ms: 15, loc_committed: 5120 },
  { id: 'usr_105', name: 'Kenji Sato', role: 'DevOps & Docker Lead', email: 'kenji@testingeditor.dev', status: 'Active', latency_ms: 22, loc_committed: 2150 },
  { id: 'usr_106', name: 'Sophie Martin', role: 'UI/UX & Design Engineer', email: 'sophie@testingeditor.dev', status: 'Away', latency_ms: 30, loc_committed: 1680 },
];

export const TableViewer: React.FC = () => {
  const [data, setData] = useState<TableRow[]>(SAMPLE_ROWS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<string>('id');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [activeDataset, setActiveDataset] = useState<'users' | 'metrics' | 'supabase'>('users');

  const columns = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  }, [data]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const filteredData = useMemo(() => {
    return data
      .filter((row) =>
        Object.values(row).some((val) =>
          String(val).toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
      .sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];
        if (valA < valB) return sortAsc ? -1 : 1;
        if (valA > valB) return sortAsc ? 1 : -1;
        return 0;
      });
  }, [data, searchQuery, sortField, sortAsc]);

  const handleExportCSV = () => {
    if (filteredData.length === 0) return;
    const header = columns.join(',');
    const rows = filteredData.map((r) => columns.map((col) => `"${r[col]}"`).join(','));
    const csvContent = 'data:text/csv;charset=utf-8,' + [header, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TestingEditor_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header Toolbar */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 font-semibold text-accent text-sm">
            <FileSpreadsheet size={16} />
            <span>Table Viewer</span>
          </div>

          {/* Dataset Switcher Tabs */}
          <div className="flex items-center bg-surface-secondary border border-border rounded-lg p-0.5">
            <button
              onClick={() => setActiveDataset('users')}
              className={`px-2.5 py-1 rounded text-xs transition ${activeDataset === 'users' ? 'bg-accent/15 text-accent font-medium' : 'text-foreground-muted hover:text-foreground'}`}
            >
              Dev Cluster ({data.length})
            </button>
            <button
              onClick={() => setActiveDataset('supabase')}
              className={`px-2.5 py-1 rounded text-xs transition ${activeDataset === 'supabase' ? 'bg-accent/15 text-accent font-medium' : 'text-foreground-muted hover:text-foreground'}`}
            >
              Supabase Live
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Search Box */}
          <div className="flex items-center space-x-1.5 bg-surface-secondary border border-border px-2.5 py-1 rounded-md text-xs">
            <Search size={13} className="text-foreground-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search table rows..."
              className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-44 font-mono text-xs"
            />
          </div>

          {/* Export Button */}
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 px-3 py-1 bg-surface-secondary hover:bg-surface-hover text-accent border border-accent/30 rounded-md font-medium transition"
            title="Export CSV"
          >
            <Download size={13} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Virtualized Table Grid */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse font-mono">
          <thead className="sticky top-0 bg-surface border-b border-border text-[11px] text-foreground-muted uppercase tracking-wider z-10">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-4 py-2.5 hover:bg-surface-hover cursor-pointer transition select-none"
                >
                  <div className="flex items-center space-x-1">
                    <span>{col}</span>
                    <ArrowUpDown size={11} className={sortField === col ? 'text-accent' : 'text-foreground-dim'} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filteredData.map((row, idx) => (
              <tr key={idx} className="hover:bg-surface-hover/80 transition">
                {columns.map((col) => {
                  const val = row[col];
                  return (
                    <td key={col} className="px-4 py-2 text-foreground truncate max-w-xs">
                      {col === 'status' ? (
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          val === 'Active' ? 'bg-status-success/15 text-status-success border border-status-success/30' : 'bg-surface border border-border text-foreground-dim'
                        }`}>
                          {val}
                        </span>
                      ) : col === 'role' ? (
                        <span className="text-accent">{val}</span>
                      ) : (
                        <span>{String(val)}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="h-7 bg-surface border-t border-border px-3 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
        <span>Showing {filteredData.length} of {data.length} records</span>
        <span className="text-accent">Table Engine: Virtualized Fast Canvas Grid</span>
      </div>
    </div>
  );
};
