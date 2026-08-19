import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useGitStore } from '../../store/useGitStore';
import { useThemeStore } from '../../store/useThemeStore';
import { 
  GitBranch, 
  Cpu, 
  Check, 
  Sparkles, 
  BrainCircuit, 
  Database, 
  Container, 
  RefreshCw 
} from 'lucide-react';

export const StatusBar: React.FC = () => {
  const { tabs, activeTabId, engine, settings } = useEditorStore();
  const { status } = useGitStore();
  const { currentTheme } = useThemeStore();

  const activeTab = tabs.find((t) => t.id === activeTabId);

  return (
    <footer className="h-6 w-full bg-surface-secondary border-t border-border flex items-center justify-between px-2.5 text-[11px] text-foreground-muted font-mono select-none z-50">
      {/* Left items */}
      <div className="flex items-center space-x-3">
        {/* Git Branch */}
        <div className="flex items-center space-x-1 hover:text-foreground cursor-pointer transition">
          <GitBranch size={12} className="text-accent" />
          <span>{status.current_branch}</span>
          {status.ahead_count > 0 && <span className="text-status-success">{status.ahead_count}↑</span>}
        </div>

        {/* LSP Status */}
        <div className="flex items-center space-x-1 text-foreground-dim hover:text-foreground cursor-pointer transition">
          <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
          <span className="capitalize">{activeTab?.language || 'rust'}-lsp ready</span>
        </div>

        {/* Supabase & Docker Badges */}
        <div className="flex items-center space-x-2 text-foreground-dim">
          <span className="flex items-center space-x-1">
            <Database size={11} className="text-status-success" />
            <span>Supabase</span>
          </span>
          <span className="flex items-center space-x-1">
            <Container size={11} className="text-accent" />
            <span>Docker</span>
          </span>
        </div>
      </div>

      {/* Right items */}
      <div className="flex items-center space-x-3 text-foreground-dim">
        {/* Auto-save */}
        <span className="text-status-success flex items-center space-x-1">
          <Check size={11} />
          <span>Auto-Save Active</span>
        </span>

        {/* Cursor & Encoding */}
        <span>Ln {activeTab?.cursorLine || 1}, Col {activeTab?.cursorCol || 1}</span>
        <span>Spaces: {settings.tabSize}</span>
        <span>UTF-8</span>

        {/* Active Engine */}
        <span className="px-1.5 py-0.2 rounded bg-surface border border-border text-accent font-semibold capitalize">
          {engine === 'codemirror' ? 'CM6 (Turbo)' : 'Monaco'}
        </span>
      </div>
    </footer>
  );
};
