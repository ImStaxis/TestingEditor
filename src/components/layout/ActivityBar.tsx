import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { 
  Files, 
  GitBranch, 
  Database, 
  Container, 
  Network, 
  Cloud, 
  Table, 
  Braces, 
  Package, 
  Bot, 
  Terminal, 
  Settings 
} from 'lucide-react';

export const ActivityBar: React.FC = () => {
  const { activeSidebarTab, setActiveSidebarTab, setSettingsOpen } = useEditorStore();
  const { toggleTerminal, isOpen: isTerminalOpen } = useTerminalStore();

  const TOP_ITEMS = [
    { id: 'explorer', label: 'Explorer (Ctrl+Shift+E)', icon: Files },
    { id: 'project_map', label: 'Visual Project Map (Flow Editor)', icon: Network },
    { id: 'git', label: 'Source Control & Git (Ctrl+Shift+G)', icon: GitBranch },
    { id: 'supabase', label: 'Supabase Database & Functions', icon: Database },
    { id: 'docker', label: 'Docker Containers & Compose', icon: Container },
    { id: 'cloud', label: 'Cloud Hub (GitHub, GitLab, Google Drive)', icon: Cloud },
    { id: 'table_viewer', label: 'Data Table Viewer (CSV, Parquet)', icon: Table },
    { id: 'json_viewer', label: 'Dedicated JSON Inspector', icon: Braces },
    { id: 'extensions', label: 'TEIX Extension Marketplace', icon: Package },
    { id: 'ai_chat', label: 'AI Assistant & MCP Hub (Ctrl+L)', icon: Bot },
  ];

  return (
    <aside className="w-12 h-full bg-surface-secondary border-r border-border flex flex-col justify-between items-center py-2 z-40 select-none">
      {/* Top Action Tabs */}
      <div className="flex flex-col items-center space-y-1 w-full">
        {TOP_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSidebarTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSidebarTab(item.id)}
              className={`w-9 h-9 rounded-md flex items-center justify-center transition group relative ${
                isActive 
                  ? 'bg-surface text-accent border border-accent/30 shadow-glow-blue' 
                  : 'text-foreground-muted hover:text-foreground hover:bg-surface-hover'
              }`}
              title={item.label}
            >
              <Icon size={18} className={isActive ? 'text-accent' : 'text-foreground-muted group-hover:text-foreground'} />
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-accent rounded-r" />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Tools (Terminal toggle & Settings) */}
      <div className="flex flex-col items-center space-y-1.5 w-full pt-2 border-t border-border/60">
        <button
          onClick={toggleTerminal}
          className={`w-9 h-9 rounded-md flex items-center justify-center transition relative ${
            isTerminalOpen 
              ? 'text-accent bg-surface border border-accent/20' 
              : 'text-foreground-muted hover:text-foreground hover:bg-surface-hover'
          }`}
          title="Toggle Terminal (Ctrl+`)"
        >
          <Terminal size={17} />
        </button>

        <button
          onClick={() => setSettingsOpen(true)}
          className="w-9 h-9 rounded-md flex items-center justify-center text-foreground-muted hover:text-foreground hover:bg-surface-hover transition"
          title="Editor Settings"
        >
          <Settings size={17} />
        </button>
      </div>
    </aside>
  );
};
