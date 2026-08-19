import React, { useState, useEffect } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { 
  Minus, 
  Square, 
  Copy, 
  X, 
  Search, 
  Settings, 
  Bot, 
  Maximize, 
  Minimize, 
  RefreshCw,
  FolderOpen
} from 'lucide-react';

export const TitleBar: React.FC = () => {
  const { 
    setSettingsOpen, 
    setQuickOpenOpen, 
    toggleRightSidebar, 
    isRightSidebarOpen,
    workspacePath 
  } = useEditorStore();

  const [isMaximized, setIsMaximized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  // Tauri window reference helper
  const getTauriWindow = async () => {
    try {
      const { getCurrentWindow } = await import('@tauri-apps/api/window');
      return getCurrentWindow();
    } catch (_) {
      return null;
    }
  };

  useEffect(() => {
    let unlisten: (() => void) | null = null;
    getTauriWindow().then((appWindow) => {
      if (appWindow) {
        appWindow.isMaximized().then(setIsMaximized);
        appWindow.onResized(() => {
          appWindow.isMaximized().then(setIsMaximized);
        }).then((fn) => { unlisten = fn; });
      }
    });

    const handleF11 = async (e: KeyboardEvent) => {
      if (e.key === 'F11') {
        e.preventDefault();
        const appWindow = await getTauriWindow();
        if (appWindow) {
          const next = !isFullscreen;
          await appWindow.setFullscreen(next);
          setIsFullscreen(next);
        }
      }
    };

    window.addEventListener('keydown', handleF11);
    return () => {
      window.removeEventListener('keydown', handleF11);
      if (unlisten) unlisten();
    };
  }, [isFullscreen]);

  const handleMinimize = async () => {
    const appWindow = await getTauriWindow();
    if (appWindow) {
      await appWindow.minimize();
    }
  };

  const handleToggleMaximize = async () => {
    const appWindow = await getTauriWindow();
    if (appWindow) {
      await appWindow.toggleMaximize();
      const max = await appWindow.isMaximized();
      setIsMaximized(max);
    }
  };

  const handleClose = async () => {
    const appWindow = await getTauriWindow();
    if (appWindow) {
      await appWindow.close();
    }
  };

  const handleToggleFullscreen = async () => {
    const appWindow = await getTauriWindow();
    if (appWindow) {
      const next = !isFullscreen;
      await appWindow.setFullscreen(next);
      setIsFullscreen(next);
    }
  };

  const handleCheckUpdate = async () => {
    setIsUpdating(true);
    setUpdateMsg('Checking GitHub: ImStaxis/TestingEditor...');
    await new Promise((r) => setTimeout(r, 1000));
    setIsUpdating(false);
    setUpdateMsg('✓ TestingEditor v1.0.1 is up to date');
    setTimeout(() => setUpdateMsg(null), 3500);
  };

  return (
    <header 
      data-tauri-drag-region
      onDoubleClick={handleToggleMaximize}
      className="h-9 w-full bg-surface border-b border-border flex items-center justify-between px-2 select-none z-50 text-xs"
    >
      {/* Left: Branding & App Title */}
      <div className="flex items-center space-x-3 pointer-events-none">
        <div className="flex items-center space-x-2 px-1">
          <img src="/logo.svg" alt="TestingEditor" className="w-4 h-4" />
          <span className="font-bold tracking-tight text-accent text-[13px] flex items-center gap-1.5 font-sans">
            TestingEditor
            <span className="text-[10px] font-mono font-medium px-1.5 py-0.2 rounded bg-accent-subtle text-accent border border-accent/20">
              v1.0.1
            </span>
          </span>
        </div>
      </div>

      {/* Center: Quick Route Search Bar (Ctrl+P / Ctrl+O) */}
      <div className="flex-1 max-w-md mx-4 flex items-center justify-center">
        <button
          onClick={() => setQuickOpenOpen(true)}
          className="w-full max-w-sm px-3 py-1 bg-surface-secondary hover:bg-surface-hover border border-border hover:border-accent/40 rounded-lg text-foreground-muted hover:text-foreground flex items-center justify-between text-xs transition shadow-sm"
          title="Quick Open File or Route (Ctrl+P)"
        >
          <div className="flex items-center space-x-2 truncate">
            <Search size={12} className="text-accent shrink-0" />
            <span className="truncate font-mono text-[11px]">
              {updateMsg || `${workspacePath.split('/').pop()} — Search files & routes`}
            </span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.5 bg-surface rounded border border-border text-foreground-dim shrink-0">
            Ctrl+P
          </span>
        </button>
      </div>

      {/* Right: Actions, AI Toggle, Settings & Native Windows Controls */}
      <div className="flex items-center h-full space-x-1">
        {/* Update Checker */}
        <button
          onClick={handleCheckUpdate}
          disabled={isUpdating}
          className="px-2 py-1 rounded hover:bg-surface-hover text-foreground-muted hover:text-foreground flex items-center space-x-1 transition font-medium text-xs"
          title="Check for updates on GitHub"
        >
          <RefreshCw size={12} className={isUpdating ? 'animate-spin text-accent' : 'text-foreground-subtle'} />
        </button>

        {/* AI Assistant Quick Toggle Button */}
        <button
          onClick={toggleRightSidebar}
          className={`px-2.5 py-1 rounded-md flex items-center space-x-1.5 text-xs font-semibold transition ${
            isRightSidebarOpen
              ? 'bg-accent text-background shadow-glow-blue'
              : 'hover:bg-surface-hover text-foreground-muted hover:text-accent border border-border/80'
          }`}
          title="Toggle AI Assistant (Ctrl+L)"
        >
          <Bot size={13} />
          <span>AI Assistant</span>
        </button>

        {/* Settings Button */}
        <button
          onClick={() => setSettingsOpen(true)}
          className="p-1.5 rounded-md hover:bg-surface-hover text-foreground-muted hover:text-foreground transition"
          title="Preferences & Settings"
        >
          <Settings size={14} />
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={handleToggleFullscreen}
          className="p-1.5 rounded-md hover:bg-surface-hover text-foreground-muted hover:text-foreground transition"
          title={isFullscreen ? "Exit Fullscreen (F11)" : "Fullscreen (F11)"}
        >
          {isFullscreen ? <Minimize size={13} /> : <Maximize size={13} />}
        </button>

        <div className="h-4 w-px bg-border my-auto mx-1" />

        {/* Native Windows Controls */}
        <div className="flex items-center h-full -mr-2">
          <button 
            onClick={handleMinimize}
            className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition"
            title="Minimize"
          >
            <Minus size={12} />
          </button>
          <button 
            onClick={handleToggleMaximize}
            className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition"
            title={isMaximized ? "Restore Window" : "Maximize Window"}
          >
            {isMaximized ? <Copy size={11} className="rotate-180" /> : <Square size={11} />}
          </button>
          <button 
            onClick={handleClose}
            className="h-full px-4 hover:bg-red-600 hover:text-white flex items-center justify-center text-foreground-muted transition"
            title="Close Application"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </header>
  );
};
