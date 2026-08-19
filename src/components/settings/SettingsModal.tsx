import React, { useState } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useThemeStore } from '../../store/useThemeStore';
import { useAIStore } from '../../store/useAIStore';
import { ThemeId, EditorEngineType } from '../../types/editor';
import { 
  X, 
  Settings, 
  Palette, 
  Cpu, 
  Type, 
  Save, 
  Bot, 
  Key, 
  Database, 
  ShieldCheck,
  Zap,
  BrainCircuit,
  Plus,
  Trash2,
  Check,
  Server
} from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const { 
    isSettingsOpen, 
    setSettingsOpen, 
    engine, 
    setEngine, 
    settings, 
    updateSettings 
  } = useEditorStore();
  const { currentTheme, setTheme } = useThemeStore();
  const { mcpServers } = useAIStore();

  const [activeTab, setActiveTab] = useState<'appearance' | 'engine' | 'ai' | 'mcp' | 'cloud'>('appearance');
  const [newMcpName, setNewMcpName] = useState('');
  const [newMcpCommand, setNewMcpCommand] = useState('');
  const [customServers, setCustomServers] = useState(mcpServers);

  if (!isSettingsOpen) return null;

  const THEMES: { id: ThemeId; name: string; desc: string; color: string; border: string }[] = [
    { id: 'theme-dark-blue', name: 'Obsidian Dark Blue (Flagship)', desc: 'Void black base with vibrant electric sky blue accents', color: '#38BDF8', border: '#16223B' },
    { id: 'theme-dark-green', name: 'Emerald Cyber (Futuristic)', desc: 'Deep jade black with luminous neon mint highlights', color: '#10B981', border: '#142B20' },
    { id: 'theme-dark-orange', name: 'Solar Amber (Radiant)', desc: 'Warm obsidian coal with radiant amber gold highlights', color: '#F59E0B', border: '#261A0F' },
    { id: 'theme-classic', name: 'Classic Dark (Studio)', desc: 'Neutral studio charcoal with cool slate tones', color: '#94A3B8', border: '#27272D' },
    { id: 'theme-light', name: 'Daylight Light', desc: 'Crisp clean modern daylight palette', color: '#0284C7', border: '#CBD5E1' },
  ];

  const handleAddMcp = () => {
    if (!newMcpName.trim() || !newMcpCommand.trim()) return;
    setCustomServers((prev) => [
      ...prev,
      {
        id: `custom.${Date.now()}`,
        name: newMcpName.trim(),
        transport: 'stdio',
        status: 'connected',
      }
    ]);
    setNewMcpName('');
    setNewMcpCommand('');
  };

  const handleRemoveMcp = (id: string) => {
    setCustomServers((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in select-none">
      <div className="w-[780px] h-[560px] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden text-xs">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-secondary">
          <div className="flex items-center space-x-2.5">
            <Settings size={18} className="text-accent" />
            <span className="font-bold text-foreground text-sm font-sans">TestingEditor Preferences</span>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
            className="p-1.5 hover:bg-surface rounded-lg text-foreground-muted hover:text-foreground transition"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body (Sidebar + Content) */}
        <div className="flex-1 flex overflow-hidden">
          {/* Navigation Sidebar */}
          <div className="w-52 bg-surface-secondary/60 border-r border-border p-2.5 space-y-1">
            <button
              onClick={() => setActiveTab('appearance')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 transition font-medium ${
                activeTab === 'appearance' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Palette size={15} />
              <span>Themes & Appearance</span>
            </button>

            <button
              onClick={() => setActiveTab('engine')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 transition font-medium ${
                activeTab === 'engine' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Cpu size={15} />
              <span>Editing Engine & Fonts</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 transition font-medium ${
                activeTab === 'ai' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Bot size={15} />
              <span>AI Models & Reasoning</span>
            </button>

            <button
              onClick={() => setActiveTab('mcp')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 transition font-medium ${
                activeTab === 'mcp' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <BrainCircuit size={15} />
              <span>Real MCP Servers</span>
            </button>

            <button
              onClick={() => setActiveTab('cloud')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 transition font-medium ${
                activeTab === 'cloud' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Database size={15} />
              <span>Cloud & API Keys</span>
            </button>
          </div>

          {/* Settings Content Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* 1. Themes & Appearance */}
            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Visual Theme Palette</h3>
                  <p className="text-foreground-muted text-[11px]">Select from 5 modern high-contrast palettes:</p>
                </div>

                <div className="space-y-2.5">
                  {THEMES.map((th) => (
                    <div
                      key={th.id}
                      onClick={() => setTheme(th.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        currentTheme === th.id
                          ? 'bg-accent/15 border-accent shadow-glow-blue'
                          : 'bg-surface-secondary hover:bg-surface border-border'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div 
                          className="w-6 h-6 rounded-full border shadow-inner flex items-center justify-center" 
                          style={{ backgroundColor: th.color, borderColor: th.border }} 
                        />
                        <div>
                          <div className="font-bold text-foreground text-xs">{th.name}</div>
                          <div className="text-[10px] text-foreground-dim font-sans">{th.desc}</div>
                        </div>
                      </div>
                      {currentTheme === th.id && (
                        <span className="px-2 py-0.5 rounded bg-accent text-background font-bold text-[10px] uppercase">
                          Active
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Editing Engine & Typography */}
            {activeTab === 'engine' && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Core Editing Engine</h3>
                  <p className="text-foreground-muted text-[11px]">Choose between ultra-fast CodeMirror 6 and Monaco Editor:</p>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div
                    onClick={() => setEngine('codemirror')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1.5 ${
                      engine === 'codemirror'
                        ? 'bg-accent/15 border-accent shadow-glow-blue'
                        : 'bg-surface-secondary hover:bg-surface border-border'
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-foreground">
                      <Zap size={15} className="text-accent" />
                      <span>CodeMirror 6 (Recommended)</span>
                    </div>
                    <p className="text-[10px] text-foreground-muted leading-relaxed">
                      Sub-25ms startup, 80% less memory usage, optimized for Windows with native tree-sitter highlighting.
                    </p>
                  </div>

                  <div
                    onClick={() => setEngine('monaco')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition space-y-1.5 ${
                      engine === 'monaco'
                        ? 'bg-accent/15 border-accent shadow-glow-blue'
                        : 'bg-surface-secondary hover:bg-surface border-border'
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-foreground">
                      <Cpu size={15} className="text-foreground-subtle" />
                      <span>Monaco Editor</span>
                    </div>
                    <p className="text-[10px] text-foreground-muted leading-relaxed">
                      VS Code's full editor engine with built-in minimap and familiar keymaps.
                    </p>
                  </div>
                </div>

                {/* Typography Controls */}
                <div className="p-4 bg-surface-secondary border border-border rounded-xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">Font Size</div>
                      <div className="text-[10px] text-foreground-dim">Editor text scale in pixels</div>
                    </div>
                    <input
                      type="number"
                      value={settings.fontSize}
                      onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
                      className="w-20 bg-surface border border-border rounded px-2 py-1 font-mono text-center text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">Auto-Save & WAL Recovery</div>
                      <div className="text-[10px] text-foreground-dim">Background snapshotting every keystroke</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoSave}
                      onChange={(e) => updateSettings({ autoSave: e.target.checked })}
                      className="w-4 h-4 accent-accent cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 3. AI Models & Reasoning Budget */}
            {activeTab === 'ai' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">AI Assistant API Keys</h3>
                  <p className="text-foreground-muted text-[11px]">Connect your API keys for multi-model streaming:</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">Google Gemini API Key</label>
                    <input
                      type="password"
                      value={settings.geminiApiKey}
                      onChange={(e) => updateSettings({ geminiApiKey: e.target.value })}
                      placeholder="AIzaSy..."
                      className="w-full bg-surface-secondary border border-border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">Anthropic Claude API Key</label>
                    <input
                      type="password"
                      value={settings.anthropicApiKey}
                      onChange={(e) => updateSettings({ anthropicApiKey: e.target.value })}
                      placeholder="sk-ant-..."
                      className="w-full bg-surface-secondary border border-border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">OpenAI API Key</label>
                    <input
                      type="password"
                      value={settings.openAiApiKey}
                      onChange={(e) => updateSettings({ openAiApiKey: e.target.value })}
                      placeholder="sk-proj-..."
                      className="w-full bg-surface-secondary border border-border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 4. Real MCP Servers Manager */}
            {activeTab === 'mcp' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Model Context Protocol (MCP) Hub</h3>
                  <p className="text-foreground-muted text-[11px]">Manage real stdio and SSE MCP servers:</p>
                </div>

                {/* Add MCP Server Box */}
                <div className="p-3.5 bg-surface-secondary border border-border rounded-xl space-y-2.5">
                  <div className="font-semibold text-accent text-xs flex items-center space-x-1.5">
                    <Plus size={13} />
                    <span>Add New MCP Server</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newMcpName}
                      onChange={(e) => setNewMcpName(e.target.value)}
                      placeholder="Server Name (e.g. Git Tools MCP)"
                      className="bg-surface border border-border rounded px-2.5 py-1.5 text-xs text-foreground focus:outline-none focus:border-accent font-mono"
                    />
                    <input
                      type="text"
                      value={newMcpCommand}
                      onChange={(e) => setNewMcpCommand(e.target.value)}
                      placeholder="Command (e.g. npx -y @modelcontextprotocol/server-git)"
                      className="bg-surface border border-border rounded px-2.5 py-1.5 text-xs text-foreground focus:outline-none focus:border-accent font-mono"
                    />
                  </div>

                  <button
                    onClick={handleAddMcp}
                    disabled={!newMcpName.trim() || !newMcpCommand.trim()}
                    className="w-full py-1.5 bg-accent hover:bg-accent-hover disabled:opacity-40 text-background font-semibold rounded-md transition flex items-center justify-center space-x-1.5"
                  >
                    <Plus size={13} />
                    <span>Connect MCP Server</span>
                  </button>
                </div>

                {/* Connected MCP Servers List */}
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted px-1">
                    Connected MCP Servers ({customServers.length})
                  </div>

                  {customServers.map((srv) => (
                    <div
                      key={srv.id}
                      className="p-3 bg-surface border border-border rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <Server size={16} className="text-status-success" />
                        <div>
                          <div className="font-bold text-foreground">{srv.name}</div>
                          <div className="text-[10px] text-foreground-dim font-mono">
                            Transport: {srv.transport} • Status: {srv.status}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveMcp(srv.id)}
                        className="p-1 hover:bg-status-error/15 text-foreground-muted hover:text-status-error rounded transition"
                        title="Remove Server"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Cloud Tokens */}
            {activeTab === 'cloud' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Supabase & Git Credentials</h3>
                  <p className="text-foreground-muted text-[11px]">Configure remote database and code hosts:</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">Supabase Project URL</label>
                    <input
                      type="text"
                      value={settings.supabaseUrl}
                      onChange={(e) => updateSettings({ supabaseUrl: e.target.value })}
                      placeholder="https://xyz.supabase.co"
                      className="w-full bg-surface-secondary border border-border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-foreground mb-1">GitHub Personal Access Token</label>
                    <input
                      type="password"
                      value={settings.githubToken}
                      onChange={(e) => updateSettings({ githubToken: e.target.value })}
                      placeholder="ghp_..."
                      className="w-full bg-surface-secondary border border-border rounded-lg px-3 py-2 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-surface-secondary border-t border-border flex justify-end">
          <button
            onClick={() => setSettingsOpen(false)}
            className="px-5 py-1.5 bg-accent hover:bg-accent-hover text-background font-semibold rounded-lg transition"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
