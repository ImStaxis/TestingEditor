import React, { useState, useEffect, useRef } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { FileIcon } from '../common/FileIcon';
import { Search, FilePlus, ArrowRight, CornerDownLeft, X } from 'lucide-react';

export const QuickOpenModal: React.FC = () => {
  const { isQuickOpenOpen, setQuickOpenOpen, fileTree, openFile, createNewFile } = useEditorStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Flatten all files from fileTree
  const allFiles = React.useMemo(() => {
    const list: { name: string; path: string; extension: string }[] = [];
    const traverse = (items: typeof fileTree) => {
      for (const item of items) {
        if (!item.isDirectory) {
          list.push({
            name: item.name,
            path: item.path,
            extension: item.extension || '',
          });
        }
        if (item.children) {
          traverse(item.children);
        }
      }
    };
    traverse(fileTree);
    return list;
  }, [fileTree]);

  const filteredFiles = allFiles.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase()) ||
    f.path.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isQuickOpenOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isQuickOpenOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P' || e.key === 'o' || e.key === 'O')) {
        e.preventDefault();
        setQuickOpenOpen(!isQuickOpenOpen);
      }
      if (e.key === 'Escape' && isQuickOpenOpen) {
        setQuickOpenOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isQuickOpenOpen, setQuickOpenOpen]);

  if (!isQuickOpenOpen) return null;

  const handleSelect = (file: { name: string; path: string }) => {
    openFile({ path: file.path, name: file.name });
    setQuickOpenOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filteredFiles.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredFiles[selectedIndex]) {
        handleSelect(filteredFiles[selectedIndex]);
      } else if (query.trim()) {
        createNewFile(query.trim());
        setQuickOpenOpen(false);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center pt-24 animate-fade-in select-none"
      onClick={() => setQuickOpenOpen(false)}
    >
      <div
        className="w-[580px] bg-surface border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-3 border-b border-border flex items-center space-x-2.5 bg-surface-secondary">
          <Search size={16} className="text-accent" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search files by name or route (e.g. App.tsx, src/main.rs)..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-dim focus:outline-none font-mono"
          />
          <button
            onClick={() => setQuickOpenOpen(false)}
            className="p-1 hover:bg-surface rounded text-foreground-muted hover:text-foreground"
          >
            <X size={14} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5 text-xs">
          {filteredFiles.length > 0 ? (
            filteredFiles.map((file, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={file.path}
                  onClick={() => handleSelect(file)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer transition ${
                    isSelected
                      ? 'bg-accent/15 text-accent font-medium border border-accent/30'
                      : 'hover:bg-surface-hover text-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <FileIcon filename={file.name} extension={file.extension} size={15} />
                    <span className="font-semibold text-foreground truncate">{file.name}</span>
                    <span className="text-[11px] text-foreground-dim font-mono truncate">{file.path}</span>
                  </div>
                  {isSelected && (
                    <CornerDownLeft size={13} className="text-accent shrink-0" />
                  )}
                </div>
              );
            })
          ) : query.trim() ? (
            <div
              onClick={() => {
                createNewFile(query.trim());
                setQuickOpenOpen(false);
              }}
              className="px-3 py-2.5 rounded-lg bg-surface-secondary hover:bg-surface-hover flex items-center space-x-2.5 cursor-pointer text-accent transition"
            >
              <FilePlus size={15} />
              <span>Create new file "<strong>{query.trim()}</strong>"</span>
            </div>
          ) : (
            <div className="p-4 text-center text-foreground-dim text-xs font-mono">
              Type to search any file or path in the workspace
            </div>
          )}
        </div>

        {/* Quick Footer Navigation Hint */}
        <div className="h-7 bg-surface-secondary border-t border-border px-3 flex items-center justify-between text-[11px] text-foreground-dim font-mono">
          <span>Navigation: ↑ ↓ Navigate • ↵ Open • Esc Close</span>
          <span className="text-accent">TestingEditor Quick Route</span>
        </div>
      </div>
    </div>
  );
};
