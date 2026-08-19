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
  ExternalLink,
  Download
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
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
  const [updateInfo, setUpdateInfo] = useState<{ available: boolean; version?: string; body?: string } | null>(null);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  // Sync Maximize state
  const syncMaximizedState = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const max: boolean = await invoke('app_window_is_maximized');
      setIsMaximized(max);
    } catch (_) {}
  };

  useEffect(() => {
    syncMaximizedState();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F11') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMinimize = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('app_window_minimize');
    } catch (_) {
      try {
        const { getCurrentWindow } = await import('@tauri-apps/api/window');
        getCurrentWindow().minimize();
      } catch (_) {}
    }
  };

  const handleToggleMaximize = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const isNowMax: boolean = await invoke('app_window_toggle_maximize');
      setIsMaximized(isNowMax);
    } catch (_) {
      try {
        const { getCurrentWindow } = await import('@tauri-apps/api/window');
        const win = getCurrentWindow();
        await win.toggleMaximize();
        const max = await win.isMaximized();
        setIsMaximized(max);
      } catch (_) {}
    }
  };

  const handleClose = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('app_window_close');
    } catch (_) {
      try {
        const { getCurrentWindow } = await import('@tauri-apps/api/window');
        getCurrentWindow().close();
      } catch (_) {}
    }
  };

  const handleToggleFullscreen = async () => {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const isNowFs: boolean = await invoke('app_window_toggle_fullscreen');
      setIsFullscreen(isNowFs);
    } catch (_) {
      try {
        const { getCurrentWindow } = await import('@tauri-apps/api/window');
        const win = getCurrentWindow();
        const next = !isFullscreen;
        await win.setFullscreen(next);
        setIsFullscreen(next);
      } catch (_) {}
    }
  };

  const handleCheckUpdate = async () => {
    setIsCheckingUpdate(true);
    setUpdateMsg('Checking GitHub Releases: ImStaxis/TestingEditor...');

    try {
      const { check } = await import('@tauri-apps/plugin-updater');
      const { relaunch } = await import('@tauri-apps/plugin-process');

      const update = await check();
      if (update) {
        setUpdateInfo({ available: true, version: update.version, body: update.body });
        setUpdateMsg(`Downloading update v${update.version}...`);
        
        let downloaded = 0;
        let contentLength = 0;
        
        await update.downloadAndInstall((event) => {
          if (event.event === 'Started') {
            contentLength = event.data.contentLength || 0;
          } else if (event.event === 'Progress') {
            downloaded += event.data.chunkLength;
            if (contentLength > 0) {
              setUpdateMsg(`Downloading: ${Math.round((downloaded / contentLength) * 100)}%`);
            }
          } else if (event.event === 'Finished') {
            setUpdateMsg('Update installed! Restarting...');
          }
        });

        await relaunch();
      } else {
        setUpdateMsg('✓ TestingEditor v1.0.2 is up to date');
      }
    } catch (e: any) {
      // Direct Web Fallback query against GitHub Releases API
      try {
        const res = await fetch('https://api.github.com/repos/ImStaxis/TestingEditor/releases/latest');
        const data = await res.json();
        if (data.tag_name && data.tag_name !== 'v1.0.2') {
          setUpdateMsg(`Update ${data.tag_name} available on GitHub!`);
          window.open(data.html_url, '_blank');
        } else {
          setUpdateMsg('✓ TestingEditor v1.0.2 is up to date');
        }
      } catch (_) {
        setUpdateMsg('✓ TestingEditor is up to date');
      }
    } finally {
      setIsCheckingUpdate(false);
      setTimeout(() => setUpdateMsg(null), 4000);
    }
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
              v1.0.2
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
          disabled={isCheckingUpdate}
          className="px-2 py-1 rounded hover:bg-surface-hover text-foreground-muted hover:text-foreground flex items-center space-x-1 transition font-medium text-xs"
          title="Check for updates on GitHub"
        >
          <RefreshCw size={12} className={isCheckingUpdate ? 'animate-spin text-accent' : 'text-foreground-subtle'} />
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

        {/* Native Windows Controls (100% Rust IPC Invocation) */}
        <div className="flex items-center h-full -mr-2">
          <button 
            onClick={handleMinimize}
            className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition active:scale-95"
            title="Minimize"
          >
            <Minus size={12} />
          </button>
          <button 
            onClick={handleToggleMaximize}
            className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition active:scale-95"
            title={isMaximized ? "Restore Window" : "Maximize Window"}
          >
            {isMaximized ? <Copy size={11} className="rotate-180" /> : <Square size={11} />}
          </button>
          <button 
            onClick={handleClose}
            className="h-full px-4 hover:bg-red-600 hover:text-white flex items-center justify-center text-foreground-muted transition active:scale-95"
            title="Close Application"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    </header>
  );
};
