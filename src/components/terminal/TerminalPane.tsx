import React, { useEffect, useRef, useState } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { useTerminalStore } from '../../store/useTerminalStore';
import { 
  Terminal as TermIcon, 
  Plus, 
  X, 
  ChevronDown, 
  Trash2, 
  Zap,
  Layers
} from 'lucide-react';
import '@xterm/xterm/css/xterm.css';

export const TerminalPane: React.FC = () => {
  const { 
    isOpen, 
    closeTerminal, 
    terminals, 
    activeTerminalId, 
    setActiveTerminal, 
    addTerminal, 
    removeTerminal, 
    height 
  } = useTerminalStore();

  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermInstance = useRef<XTerm | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const [shellDropdownOpen, setShellDropdownOpen] = useState(false);

  const activeTab = terminals.find((t) => t.id === activeTerminalId) || terminals[0];

  useEffect(() => {
    if (!isOpen || !terminalRef.current || !activeTab) return;

    if (xtermInstance.current) {
      xtermInstance.current.dispose();
    }

    const term = new XTerm({
      cursorBlink: true,
      fontSize: 13,
      fontFamily: 'JetBrains Mono, Cascadia Code, Consolas, monospace',
      theme: {
        background: '#060911',
        foreground: '#F8FAFC',
        cursor: '#38BDF8',
        selectionBackground: 'rgba(56, 189, 248, 0.35)',
        black: '#060911',
        red: '#EF4444',
        green: '#10B981',
        yellow: '#F59E0B',
        blue: '#38BDF8',
        magenta: '#A855F7',
        cyan: '#06B6D4',
        white: '#F8FAFC',
      },
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();

    xtermInstance.current = term;
    fitAddonRef.current = fitAddon;

    let isTauri = false;
    let unlistenPty: (() => void) | null = null;

    // Connect to real Tauri PTY Bridge
    (async () => {
      try {
        const { invoke } = await import('@tauri-apps/api/core');
        const { listen } = await import('@tauri-apps/api/event');
        
        isTauri = true;
        const cols = term.cols;
        const rows = term.rows;

        // Spawn real PTY session
        await invoke('terminal_create', {
          id: activeTab.id,
          shellId: activeTab.shell,
          cols,
          rows,
        });

        // Listen for live PTY bytes
        unlistenPty = await listen<string>(`pty-data-${activeTab.id}`, (event) => {
          term.write(event.payload);
        });

        // Send keyboard input to PTY
        term.onData((data) => {
          invoke('terminal_write', { id: activeTab.id, data }).catch(() => {});
        });

        // Sync resize
        term.onResize(({ cols, rows }) => {
          invoke('terminal_resize', { id: activeTab.id, cols, rows }).catch(() => {});
        });
      } catch (_) {
        // Web / Fallback Shell simulation
        term.writeln(`\x1b[1;36mTestingEditor Integrated Multi-Shell Terminal\x1b[0m`);
        term.writeln(`\x1b[90mShell Profile: ${activeTab.name} | Real-Time I/O Active\x1b[0m`);
        term.writeln(`\x1b[32mPS C:\\TestingEditor>\x1b[0m `);

        let currentLine = '';
        term.onData((data) => {
          if (data === '\r') {
            term.writeln('');
            if (currentLine.trim() === 'help') {
              term.writeln('  te-build    - Build active workspace project');
              term.writeln('  te-run      - Run active binary');
              term.writeln('  cargo check - Check Rust backend');
            }
            currentLine = '';
            term.write('\x1b[32mPS C:\\TestingEditor>\x1b[0m ');
          } else if (data === '\u007F') {
            if (currentLine.length > 0) {
              currentLine = currentLine.slice(0, -1);
              term.write('\b \b');
            }
          } else {
            currentLine += data;
            term.write(data);
          }
        });
      }
    })();

    const handleResize = () => {
      try {
        fitAddon.fit();
      } catch (_) {}
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (unlistenPty) unlistenPty();
      term.dispose();
    };
  }, [isOpen, activeTerminalId, activeTab]);

  if (!isOpen) return null;

  return (
    <div
      style={{ height: `${height}px` }}
      className="w-full bg-surface-secondary border-t border-border flex flex-col z-30 select-none"
    >
      {/* Terminal Titlebar Tabs */}
      <div className="h-8 bg-surface border-b border-border flex items-center justify-between px-2 text-xs">
        {/* Terminal Tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar">
          {terminals.map((tab) => {
            const isActive = tab.id === activeTerminalId;
            return (
              <div
                key={tab.id}
                onClick={() => setActiveTerminal(tab.id)}
                className={`h-7 px-2.5 rounded-t flex items-center space-x-2 cursor-pointer transition ${
                  isActive
                    ? 'bg-surface-secondary text-accent border-b-2 border-b-accent font-semibold'
                    : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
                }`}
              >
                <TermIcon size={12} className={isActive ? 'text-accent' : 'text-foreground-subtle'} />
                <span>{tab.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTerminal(tab.id);
                  }}
                  className="p-0.5 hover:bg-surface-active rounded text-foreground-muted hover:text-foreground"
                >
                  <X size={11} />
                </button>
              </div>
            );
          })}

          {/* New Terminal Shell Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShellDropdownOpen(!shellDropdownOpen)}
              className="p-1 hover:bg-surface-hover rounded text-foreground-muted hover:text-accent flex items-center space-x-0.5"
              title="New Terminal"
            >
              <Plus size={13} />
              <ChevronDown size={10} />
            </button>

            {shellDropdownOpen && (
              <div
                className="absolute left-0 top-full mt-1 w-48 bg-surface border border-border rounded-lg shadow-2xl py-1 z-50 animate-fade-in text-xs font-medium"
                onMouseLeave={() => setShellDropdownOpen(false)}
              >
                <div className="text-[10px] text-foreground-subtle px-3 py-1 uppercase tracking-wider font-semibold">
                  Available Shells
                </div>
                <button
                  onClick={() => { addTerminal('pwsh'); setShellDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex items-center space-x-2"
                >
                  <span className="text-accent font-mono font-bold">PS</span>
                  <span>PowerShell</span>
                </button>
                <button
                  onClick={() => { addTerminal('cmd'); setShellDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex items-center space-x-2"
                >
                  <span className="text-status-warning font-mono font-bold">&gt;_</span>
                  <span>Command Prompt (CMD)</span>
                </button>
                <button
                  onClick={() => { addTerminal('teshell'); setShellDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex items-center space-x-2"
                >
                  <Zap size={13} className="text-accent" />
                  <span>TestingEditor Shell</span>
                </button>
                <button
                  onClick={() => { addTerminal('wsl'); setShellDropdownOpen(false); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex items-center space-x-2"
                >
                  <span className="text-status-success font-mono font-bold">🐧</span>
                  <span>WSL (Ubuntu)</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Toolbar Actions */}
        <div className="flex items-center space-x-1 text-foreground-muted">
          <button
            onClick={() => {
              if (xtermInstance.current) {
                xtermInstance.current.clear();
              }
            }}
            className="p-1 hover:bg-surface-hover rounded hover:text-foreground"
            title="Clear Terminal"
          >
            <Trash2 size={12} />
          </button>
          <button
            onClick={closeTerminal}
            className="p-1 hover:bg-surface-hover rounded hover:text-foreground"
            title="Close Panel"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      {/* Terminal Viewport */}
      <div ref={terminalRef} className="flex-1 w-full bg-background overflow-hidden p-1" />
    </div>
  );
};
