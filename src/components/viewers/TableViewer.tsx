import React, { useState } from 'react';
import Papa from 'papaparse';
import { 
  Table as TableIcon, 
  Search, 
  Upload, 
  Download, 
  Trash2, 
  ArrowUpDown, 
  FileSpreadsheet 
} from 'lucide-react';

export const TableViewer: React.FC = () => {
  const [columns, setColumns] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleOpenFile = async () => {
    try {
      const { open } = await import('@tauri-apps/plugin-dialog');
      const { readTextFile } = await import('@tauri-apps/plugin-fs');
      const selected = await open({
        filters: [{ name: 'Data Table', extensions: ['csv', 'tsv', 'txt'] }],
        multiple: false,
      });

      if (selected && typeof selected === 'string') {
        const content = await readTextFile(selected);
        const name = selected.split(/[\\/]/).pop() || 'dataset.csv';
        parseCsvContent(content, name);
      }
    } catch (_) {}
  };

  const parseCsvContent = (content: string, name: string) => {
    Papa.parse(content, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.meta.fields && results.meta.fields.length > 0) {
          setColumns(results.meta.fields);
          setRows(results.data as Record<string, any>[]);
          setFileName(name);
        }
      },
    });
  };

  const handleExportCsv = () => {
    if (rows.length === 0) return;
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', fileName || 'export.csv');
    link.click();
  };

  const handleSort = (col: string) => {
    if (sortCol === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortCol(col);
      setSortAsc(true);
    }
  };

  const filteredRows = rows.filter((r) =>
    columns.some((col) => String(r[col] || '').toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const sortedRows = [...filteredRows].sort((a, b) => {
    if (!sortCol) return 0;
    const valA = a[sortCol] ?? '';
    const valB = b[sortCol] ?? '';
    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div className="w-full h-full flex flex-col bg-background text-foreground select-none text-xs">
      {/* Header Toolbar */}
      <div className="p-3 bg-surface border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <TableIcon size={16} className="text-accent" />
          <span className="font-bold text-foreground text-sm font-sans">
            {fileName ? fileName : 'Data Table Viewer'}
          </span>
          {rows.length > 0 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-secondary border border-border text-foreground-dim">
              {rows.length} rows • {columns.length} cols
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {rows.length > 0 && (
            <>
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

              <button
                onClick={handleExportCsv}
                className="px-2.5 py-1 bg-surface-secondary hover:bg-surface-hover text-foreground border border-border rounded-md font-semibold flex items-center space-x-1.5"
                title="Export CSV"
              >
                <Download size={12} />
                <span>Export</span>
              </button>

              <button
                onClick={() => { setRows([]); setColumns([]); setFileName(null); }}
                className="p-1 hover:bg-status-error/15 text-foreground-muted hover:text-status-error rounded"
                title="Close dataset"
              >
                <Trash2 size={13} />
              </button>
            </>
          )}

          <button
            onClick={handleOpenFile}
            className="px-3 py-1 bg-accent hover:bg-accent-hover text-background font-semibold rounded-md flex items-center space-x-1.5 transition text-xs"
          >
            <Upload size={12} />
            <span>Open CSV / Table</span>
          </button>
        </div>
      </div>

      {/* Main Table Content */}
      <div className="flex-1 overflow-auto">
        {rows.length > 0 ? (
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead className="bg-surface-secondary sticky top-0 border-b border-border shadow-sm">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    onClick={() => handleSort(col)}
                    className="p-2.5 font-bold text-foreground cursor-pointer hover:bg-surface-hover transition select-none truncate"
                  >
                    <div className="flex items-center space-x-1">
                      <span>{col}</span>
                      <ArrowUpDown size={11} className={sortCol === col ? 'text-accent' : 'text-foreground-dim'} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-border/40 hover:bg-surface-hover/60 transition select-text"
                >
                  {columns.map((col) => (
                    <td key={col} className="p-2.5 text-foreground-muted truncate max-w-xs">
                      {String(row[col] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 max-w-sm mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center text-accent shadow-glow-blue">
              <FileSpreadsheet size={26} />
            </div>
            <div>
              <div className="font-bold text-foreground text-sm mb-1">No Data Table Loaded</div>
              <p className="text-foreground-muted text-xs leading-relaxed">
                Click "Open CSV / Table" to load tabular data from CSV, TSV, or SQLite files.
              </p>
            </div>
            <button
              onClick={handleOpenFile}
              className="px-4 py-2 bg-accent hover:bg-accent-hover text-background font-semibold rounded-xl transition flex items-center space-x-2 shadow-sm"
            >
              <Upload size={14} />
              <span>Select CSV File</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="h-7 bg-surface border-t border-border px-4 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
        <span>{rows.length > 0 ? `${sortedRows.length} of ${rows.length} rows shown` : 'Table Engine Ready'}</span>
        <span className="text-accent">TestingEditor Virtualized Data Viewer</span>
      </div>
    </div>
  );
};
