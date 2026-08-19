import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { TabBar } from './TabBar';
import { CodeMirrorEditor } from './CodeMirrorEditor';
import { MonacoEditor } from './MonacoEditor';
import { FileIcon } from '../common/FileIcon';
import { 
  ChevronRight, 
  FilePlus, 
  Search, 
  Network, 
  Bot, 
  Terminal, 
  Settings, 
  Sparkles, 
  Code2 
} from 'lucide-react';

export const EditorContainer: React.FC = () => {
  const { 
    tabs, 
    activeTabId, 
    updateTabContent, 
    engine, 
    settings, 
    createNewFile, 
    setQuickOpenOpen, 
    setActiveSidebarTab, 
    toggleRightSidebar, 
    setSettingsOpen 
  } = useEditorStore();
  const { toggleTerminal } = useTerminalStore();

  const activeTab = tabs.find((t) => t.id === activeTabId);

  // Clean Welcome / Landing Screen when no tabs are open
  if (!activeTab) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-background text-foreground select-none p-6 text-center animate-fade-in relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

        {/* Logo Card */}
        <div className="w-20 h-20 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-glow-blue mb-4 relative z-10">
          <img src="/logo.svg" alt="TestingEditor" className="w-12 h-12" />
        </div>

        {/* Welcome Header */}
        <div className="space-y-1.5 z-10 max-w-md">
          <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center justify-center gap-2">
            TestingEditor
            <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-accent-subtle text-accent border border-accent/20">
              v1.0.1
            </span>
          </h1>
          <p className="text-xs text-foreground-muted font-sans leading-relaxed">
            Ultra-lightweight, high-performance modern code editor with Rust, Tauri v2, and Visual Project Map.
          </p>
        </div>

        {/* Quick Action Grid */}
        <div className="grid grid-cols-2 gap-2.5 mt-6 w-full max-w-md z-10 text-xs">
          <button
            onClick={() => createNewFile('main.rs')}
            className="p-3 bg-surface hover:bg-surface-hover border border-border hover:border-accent/40 rounded-xl flex items-center space-x-3 text-left transition group shadow-sm"
          >
            <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-105 transition">
              <FilePlus size={16} />
            </div>
            <div>
              <div className="font-semibold text-foreground group-hover:text-accent transition">New File</div>
              <div className="text-[10px] text-foreground-dim font-mono">Create an empty buffer</div>
            </div>
          </button>

          <button
            onClick={() => setQuickOpenOpen(true)}
            className="p-3 bg-surface hover:bg-surface-hover border border-border hover:border-accent/40 rounded-xl flex items-center space-x-3 text-left transition group shadow-sm"
          >
            <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-105 transition">
              <Search size={16} />
            </div>
            <div>
              <div className="font-semibold text-foreground group-hover:text-accent transition">Quick Open</div>
              <div className="text-[10px] text-foreground-dim font-mono">Ctrl+P • Search routes</div>
            </div>
          </button>

          <button
            onClick={() => setActiveSidebarTab('project_map')}
            className="p-3 bg-surface hover:bg-surface-hover border border-border hover:border-accent/40 rounded-xl flex items-center space-x-3 text-left transition group shadow-sm"
          >
            <div className="p-2 rounded-lg bg-status-success/10 text-status-success group-hover:scale-105 transition">
              <Network size={16} />
            </div>
            <div>
              <div className="font-semibold text-foreground group-hover:text-status-success transition">Project Map</div>
              <div className="text-[10px] text-foreground-dim font-mono">Visual file flow canvas</div>
            </div>
          </button>

          <button
            onClick={toggleRightSidebar}
            className="p-3 bg-surface hover:bg-surface-hover border border-border hover:border-accent/40 rounded-xl flex items-center space-x-3 text-left transition group shadow-sm"
          >
            <div className="p-2 rounded-lg bg-accent/10 text-accent group-hover:scale-105 transition">
              <Bot size={16} />
            </div>
            <div>
              <div className="font-semibold text-foreground group-hover:text-accent transition">AI Assistant</div>
              <div className="text-[10px] text-foreground-dim font-mono">MCP tools & reasoning</div>
            </div>
          </button>
        </div>

        {/* Keyboard Shortcuts Hint Bar */}
        <div className="mt-8 flex items-center space-x-4 text-[11px] font-mono text-foreground-dim z-10">
          <span><strong className="text-foreground">Ctrl+P</strong> Quick Open</span>
          <span>•</span>
          <span><strong className="text-foreground">Ctrl+`</strong> Terminal</span>
          <span>•</span>
          <span><strong className="text-foreground">Ctrl+L</strong> AI Chat</span>
          <span>•</span>
          <span><strong className="text-foreground">F11</strong> Fullscreen</span>
        </div>
      </div>
    );
  }

  const pathParts = activeTab.path.split('/');

  return (
    <div className="w-full h-full flex flex-col bg-editor-bg overflow-hidden">
      {/* Top Tab Bar */}
      <TabBar />

      {/* Breadcrumbs Bar */}
      <div className="h-6 w-full bg-surface/50 border-b border-border/60 px-3 flex items-center space-x-1.5 text-[11px] text-foreground-muted font-mono select-none">
        <FileIcon filename={activeTab.name} extension={activeTab.extension} size={13} />
        {pathParts.map((part, i) => (
          <React.Fragment key={i}>
            <span className={i === pathParts.length - 1 ? 'text-foreground font-semibold' : 'text-foreground-subtle'}>
              {part}
            </span>
            {i < pathParts.length - 1 && <ChevronRight size={11} className="text-foreground-dim" />}
          </React.Fragment>
        ))}

        <div className="ml-auto flex items-center space-x-3 text-[10px] text-foreground-dim">
          <span className="uppercase">{activeTab.language}</span>
          <span>•</span>
          <span className="capitalize">{engine === 'codemirror' ? 'CodeMirror 6' : 'Monaco'}</span>
        </div>
      </div>

      {/* Active Editor Engine Area */}
      <div className="flex-1 w-full overflow-hidden relative">
        {engine === 'codemirror' ? (
          <CodeMirrorEditor
            content={activeTab.content}
            language={activeTab.language}
            onChange={(val) => updateTabContent(activeTab.id, val)}
            fontSize={settings.fontSize}
          />
        ) : (
          <MonacoEditor
            content={activeTab.content}
            language={activeTab.language}
            onChange={(val) => updateTabContent(activeTab.id, val)}
            fontSize={settings.fontSize}
          />
        )}
      </div>
    </div>
  );
};
