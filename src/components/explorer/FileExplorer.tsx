import React, { useState } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { FileTreeItem } from '../../types/editor';
import { FileIcon } from '../common/FileIcon';
import { ChevronRight, ChevronDown, FilePlus, FolderPlus, RefreshCw, MoreVertical } from 'lucide-react';

export const FileExplorer: React.FC = () => {
  const { fileTree, openFile, workspacePath } = useEditorStore();
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    src: true,
    scripts: true,
    pkg: true,
    native: true,
  });

  const toggleFolder = (id: string) => {
    setExpandedFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTree = (items: FileTreeItem[], depth = 0) => {
    return items.map((item) => {
      const isExpanded = expandedFolders[item.id] ?? false;

      if (item.isDirectory) {
        return (
          <div key={item.id} className="select-none">
            <div
              onClick={() => toggleFolder(item.id)}
              className="flex items-center space-x-1.5 py-1 px-2 hover:bg-surface-hover rounded cursor-pointer text-xs transition"
              style={{ paddingLeft: `${depth * 14 + 8}px` }}
            >
              {isExpanded ? (
                <ChevronDown size={14} className="text-foreground-muted" />
              ) : (
                <ChevronRight size={14} className="text-foreground-muted" />
              )}
              <FileIcon isDirectory isOpen={isExpanded} size={15} />
              <span className="font-medium text-foreground truncate">{item.name}</span>
            </div>
            {isExpanded && item.children && (
              <div>{renderTree(item.children, depth + 1)}</div>
            )}
          </div>
        );
      }

      return (
        <div
          key={item.id}
          onClick={() => openFile({ path: item.path, name: item.name })}
          className="flex items-center space-x-2 py-1 px-2 hover:bg-surface-hover rounded cursor-pointer text-xs group transition"
          style={{ paddingLeft: `${depth * 14 + 20}px` }}
        >
          <FileIcon filename={item.name} extension={item.extension} size={15} />
          <span className="text-foreground-muted group-hover:text-foreground truncate flex-1">
            {item.name}
          </span>
          {item.size && (
            <span className="text-[10px] text-foreground-dim font-mono opacity-0 group-hover:opacity-100 transition">
              {item.size < 1024 ? `${item.size}B` : `${(item.size / 1024).toFixed(1)}K`}
            </span>
          )}
        </div>
      );
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Explorer Header */}
      <div className="p-3 border-b border-border flex items-center justify-between">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
            Workspace
          </div>
          <div className="text-xs font-mono text-foreground-muted truncate max-w-[170px]">
            {workspacePath.split('/').pop() || 'TestingEditor'}
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button className="p-1 rounded hover:bg-surface-hover text-foreground-muted hover:text-foreground" title="New File">
            <FilePlus size={14} />
          </button>
          <button className="p-1 rounded hover:bg-surface-hover text-foreground-muted hover:text-foreground" title="New Folder">
            <FolderPlus size={14} />
          </button>
          <button className="p-1 rounded hover:bg-surface-hover text-foreground-muted hover:text-foreground" title="Refresh">
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* File Tree List */}
      <div className="flex-1 overflow-y-auto py-2 px-1">
        {renderTree(fileTree)}
      </div>
    </div>
  );
};
