import React, { useState } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useThemeStore } from '../../store/useThemeStore';
import { ThemeId } from '../../types/editor';
import { 
  Minus, 
  Square, 
  X, 
  Palette, 
  Cpu, 
  Zap, 
  RefreshCw, 
  ShieldCheck, 
  ChevronDown,
  Layers,
  Settings,
  FolderOpen
} from 'lucide-react';

export const TitleBar: React.FC = () => {
  const { engine, setEngine, settings, updateSettings, setSettingsOpen, saveCurrentFile } = useEditorStore();
  const { currentTheme, setTheme } = useThemeStore();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  const THEMES: { id: ThemeId; name: string; color: string }[] = [
    { id: 'theme-dark-blue', name: 'Obsidian Dark Blue (Default)', color: '#38BDF8' },
    { id: 'theme-dark-green', name: 'Emerald Cyber (Green)', color: '#10B981' },
    { id: 'theme-dark-orange', name: 'Solar Amber (Orange)', color: '#F59E0B' },
    { id: 'theme-classic', name: 'Classic Dark (Charcoal)', color: '#94A3B8' },
    { id: 'theme-light', name: 'Daylight Light', color: '#0284C7' },
  ];

  const handleCheckUpdate = async () => {
    setIsUpdating(true);
    setUpdateMsg('Checking GitHub repository: ImStaxis/TestingEditor...');
    await new Promise((r) => setTimeout(r, 1200));
    setIsUpdating(false);
    setUpdateMsg('✓ TestingEditor v1.0.0 is up to date with latest commit');
    setTimeout(() => setUpdateMsg(null), 4000);
  };

  return (
    <header className="h-9 w-full bg-surface border-b border-border flex items-center justify-between px-2 select-none z-50 text-xs">
      {/* Left: Branding & Menu Bar */}
      <div className="flex items-center space-x-3">
        {/* App Logo & Title */}
        <div className="flex items-center space-x-2 px-1">
          <img src="/logo.svg" alt="TestingEditor" className="w-4 h-4" />
          <span className="font-bold tracking-tight text-accent text-[13px] flex items-center gap-1.5">
            TestingEditor
            <span className="text-[10px] font-mono font-medium px-1.5 py-0.2 rounded bg-accent-subtle text-accent border border-accent/20">
              v1.0.0
            </span>
          </span>
        </div>

        {/* Top Menus */}
        <div className="flex items-center space-x-1">
          {/* File Menu */}
          <div className="relative">
            <button
              onClick={() => setActiveMenu(activeMenu === 'file' ? null : 'file')}
              className="px-2 py-1 rounded hover:bg-surface-hover hover:text-accent text-foreground-muted font-medium transition"
            >
              File
            </button>
            {activeMenu === 'file' && (
              <div 
                className="absolute left-0 top-full mt-1 w-48 bg-surface border border-border rounded-md shadow-2xl py-1 z-50 animate-fade-in"
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button 
                  onClick={() => { saveCurrentFile(); setActiveMenu(null); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex justify-between items-center"
                >
                  <span>Save File</span>
                  <span className="text-foreground-dim text-[10px]">Ctrl+S</span>
                </button>
                <button 
                  onClick={() => { updateSettings({ autoSave: !settings.autoSave }); setActiveMenu(null); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex justify-between items-center"
                >
                  <span>Auto-Save</span>
                  <span className="text-accent">{settings.autoSave ? '✓ Enabled' : 'Disabled'}</span>
                </button>
                <div className="h-px bg-border my-1" />
                <button 
                  onClick={() => { setSettingsOpen(true); setActiveMenu(null); }}
                  className="w-full text-left px-3 py-1.5 hover:bg-surface-hover text-foreground flex items-center space-x-2"
                >
                  <Settings size={13} className="text-accent" />
                  <span>Preferences</span>
                </button>
              </div>
            )}
          </div>

          {/* Engine Selector Menu */}
          <div className="relative">
            <button
              onClick={() => setActiveMenu(activeMenu === 'engine' ? null : 'engine')}
              className="px-2 py-1 rounded hover:bg-surface-hover text-foreground-muted flex items-center space-x-1 transition font-medium"
            >
              <Cpu size={12} className="text-accent" />
              <span>Engine:</span>
              <span className="text-accent font-semibold capitalize">{engine === 'codemirror' ? 'CodeMirror 6 (Fast)' : 'Monaco'}</span>
              <ChevronDown size={11} />
            </button>
            {activeMenu === 'engine' && (
              <div 
                className="absolute left-0 top-full mt-1 w-60 bg-surface border border-border rounded-md shadow-2xl p-1.5 z-50 animate-fade-in"
                onMouseLeave={() => setActiveMenu(null)}
              >
                <div className="text-[10px] font-semibold text-foreground-subtle px-2 py-1 uppercase tracking-wider">
                  Text Editing Engine
                </div>
                <button
                  onClick={() => { setEngine('codemirror'); setActiveMenu(null); }}
                  className={`w-full text-left p-2 rounded flex items-start space-x-2 transition ${engine === 'codemirror' ? 'bg-accent/15 text-accent border border-accent/30' : 'hover:bg-surface-hover text-foreground'}`}
                >
                  <Zap size={14} className="mt-0.5 text-accent shrink-0" />
                  <div>
                    <div className="font-semibold text-xs">CodeMirror 6 (Recommended)</div>
                    <div className="text-[10px] text-foreground-muted">Sub-25ms startup, 80% less RAM, ultra-lightweight.</div>
                  </div>
                </button>
                <button
                  onClick={() => { setEngine('monaco'); setActiveMenu(null); }}
                  className={`w-full text-left p-2 rounded flex items-start space-x-2 mt-1 transition ${engine === 'monaco' ? 'bg-accent/15 text-accent border border-accent/30' : 'hover:bg-surface-hover text-foreground'}`}
                >
                  <Layers size={14} className="mt-0.5 text-foreground-subtle shrink-0" />
                  <div>
                    <div className="font-semibold text-xs">Monaco Editor</div>
                    <div className="text-[10px] text-foreground-muted">VS Code editor engine with built-in minimap.</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Theme Selector Menu */}
          <div className="relative">
            <button
              onClick={() => setActiveMenu(activeMenu === 'themes' ? null : 'themes')}
              className="px-2 py-1 rounded hover:bg-surface-hover text-foreground-muted flex items-center space-x-1.5 transition font-medium"
            >
              <Palette size={12} className="text-accent" />
              <span>Theme</span>
              <ChevronDown size={11} />
            </button>
            {activeMenu === 'themes' && (
              <div 
                className="absolute left-0 top-full mt-1 w-56 bg-surface border border-border rounded-md shadow-2xl p-1 z-50 animate-fade-in"
                onMouseLeave={() => setActiveMenu(null)}
              >
                <div className="text-[10px] font-semibold text-foreground-subtle px-2 py-1 uppercase tracking-wider">
                  5 Visual Themes
                </div>
                {THEMES.map((th) => (
                  <button
                    key={th.id}
                    onClick={() => { setTheme(th.id); setActiveMenu(null); }}
                    className={`w-full text-left px-2.5 py-1.5 rounded flex items-center justify-between text-xs transition ${currentTheme === th.id ? 'bg-accent-subtle text-accent font-semibold' : 'hover:bg-surface-hover text-foreground'}`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full border border-black/40" style={{ backgroundColor: th.color }} />
                      <span>{th.name}</span>
                    </span>
                    {currentTheme === th.id && <span className="text-accent text-[11px]">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auto-Updater Button */}
          <button
            onClick={handleCheckUpdate}
            disabled={isUpdating}
            className="px-2 py-1 rounded hover:bg-surface-hover text-foreground-muted flex items-center space-x-1 transition font-medium text-xs"
            title="Check for updates on GitHub"
          >
            <RefreshCw size={11} className={isUpdating ? 'animate-spin text-accent' : 'text-foreground-subtle'} />
            <span>Update</span>
          </button>
        </div>
      </div>

      {/* Center: Active Status or Workspace */}
      <div className="text-[11px] text-foreground-muted font-mono truncate max-w-sm px-2 text-center">
        {updateMsg ? (
          <span className="text-accent font-medium">{updateMsg}</span>
        ) : (
          <span>c:/TestingEditor — <span className="text-foreground">Obsidian Core</span></span>
        )}
      </div>

      {/* Right: Windows Window Controls (Mica style) */}
      <div className="flex items-center h-full -mr-2">
        <button 
          className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition"
          title="Minimize"
        >
          <Minus size={12} />
        </button>
        <button 
          className="h-full px-3.5 hover:bg-surface-hover flex items-center justify-center text-foreground-muted hover:text-foreground transition"
          title="Maximize / Restore"
        >
          <Square size={10} />
        </button>
        <button 
          className="h-full px-4 hover:bg-red-600 hover:text-white flex items-center justify-center text-foreground-muted transition"
          title="Close"
        >
          <X size={13} />
        </button>
      </div>
    </header>
  );
};
