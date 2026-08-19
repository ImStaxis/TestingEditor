import React, { useState } from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { useThemeStore } from '../../store/useThemeStore';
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
  Zap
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

  const [activeTab, setActiveTab] = useState<'general' | 'editor' | 'ai' | 'cloud'>('general');

  if (!isSettingsOpen) return null;

  const THEMES: { id: ThemeId; name: string; desc: string; color: string }[] = [
    { id: 'theme-dark-blue', name: 'Obsidian Dark Blue (Default)', desc: 'Black base with sky and electric blue accents', color: '#38BDF8' },
    { id: 'theme-dark-green', name: 'Emerald Cyber (Green)', desc: 'Black base with vibrant neon mint accents', color: '#10B981' },
    { id: 'theme-dark-orange', name: 'Solar Amber (Orange)', desc: 'Black base with warm amber and tangerine accents', color: '#F59E0B' },
    { id: 'theme-classic', name: 'Classic Dark (Charcoal)', desc: 'Neutral studio dark theme with cool slate tones', color: '#94A3B8' },
    { id: 'theme-light', name: 'Daylight Light', desc: 'Crisp clean modern daylight palette', color: '#0284C7' },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in select-none">
      <div className="w-[720px] h-[520px] bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden text-xs">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-secondary">
          <div className="flex items-center space-x-2.5">
            <Settings size={18} className="text-accent" />
            <span className="font-bold text-foreground text-sm">TestingEditor Preferences</span>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
            className="p-1 hover:bg-surface rounded-lg text-foreground-muted hover:text-foreground transition"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body (Sidebar + Form) */}
        <div className="flex-1 flex overflow-hidden">
          {/* Settings Nav */}
          <div className="w-44 bg-surface-secondary/50 border-r border-border p-2 space-y-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2 transition font-medium ${
                activeTab === 'general' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Palette size={14} />
              <span>Appearance & Theme</span>
            </button>
            <button
              onClick={() => setActiveTab('editor')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2 transition font-medium ${
                activeTab === 'editor' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Cpu size={14} />
              <span>Editor & Engine</span>
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2 transition font-medium ${
                activeTab === 'ai' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Bot size={14} />
              <span>AI & MCP Models</span>
            </button>
            <button
              onClick={() => setActiveTab('cloud')}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2 transition font-medium ${
                activeTab === 'cloud' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
              }`}
            >
              <Database size={14} />
              <span>Cloud & API Keys</span>
            </button>
          </div>

          {/* Form Content */}
          <div className="flex-1 p-5 overflow-y-auto space-y-5">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Color Theme</h3>
                  <p className="text-foreground-muted text-[11px]">Select from 5 modern high-contrast themes:</p>
                </div>

                <div className="space-y-2">
                  {THEMES.map((th) => (
                    <div
                      key={th.id}
                      onClick={() => setTheme(th.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        currentTheme === th.id
                          ? 'bg-accent/10 border-accent shadow-glow-blue'
                          : 'bg-surface-secondary hover:bg-surface border-border'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 rounded-full border border-black/40 shadow" style={{ backgroundColor: th.color }} />
                        <div>
                          <div className="font-bold text-foreground">{th.name}</div>
                          <div className="text-[10px] text-foreground-dim">{th.desc}</div>
                        </div>
                      </div>
                      {currentTheme === th.id && <span className="text-accent font-bold text-xs">Active</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'editor' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Core Editing Engine</h3>
                  <p className="text-foreground-muted text-[11px]">Choose between CodeMirror 6 and Monaco Editor:</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setEngine('codemirror')}
                    className={`p-3 rounded-xl border cursor-pointer transition space-y-1.5 ${
                      engine === 'codemirror'
                        ? 'bg-accent/10 border-accent shadow-glow-blue'
                        : 'bg-surface-secondary hover:bg-surface border-border'
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-foreground">
                      <Zap size={15} className="text-accent" />
                      <span>CodeMirror 6</span>
                    </div>
                    <p className="text-[10px] text-foreground-muted">
                      Ultra-fast (&lt;25ms startup), consumes 80% less memory. Default recommended.
                    </p>
                  </div>

                  <div
                    onClick={() => setEngine('monaco')}
                    className={`p-3 rounded-xl border cursor-pointer transition space-y-1.5 ${
                      engine === 'monaco'
                        ? 'bg-accent/10 border-accent shadow-glow-blue'
                        : 'bg-surface-secondary hover:bg-surface border-border'
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold text-foreground">
                      <Cpu size={15} className="text-foreground-subtle" />
                      <span>Monaco Editor</span>
                    </div>
                    <p className="text-[10px] text-foreground-muted">
                      VS Code editing engine with built-in minimap and familiar keymaps.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">Font Size</div>
                      <div className="text-[10px] text-foreground-dim">Editor text scale in pixels</div>
                    </div>
                    <input
                      type="number"
                      value={settings.fontSize}
                      onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
                      className="w-20 bg-surface-secondary border border-border rounded px-2 py-1 font-mono text-center"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-foreground">Auto-Save & WAL Recovery</div>
                      <div className="text-[10px] text-foreground-dim">Automatically save dirty buffers to disk</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.autoSave}
                      onChange={(e) => updateSettings({ autoSave: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">AI Assistant & Reasoning</h3>
                  <p className="text-foreground-muted text-[11px]">Configure API keys and model parameters:</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground-muted mb-1">Google Gemini API Key</label>
                    <input
                      type="password"
                      value={settings.geminiApiKey}
                      onChange={(e) => updateSettings({ geminiApiKey: e.target.value })}
                      placeholder="AIzaSy..."
                      className="w-full bg-surface-secondary border border-border rounded px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground-muted mb-1">Anthropic Claude API Key</label>
                    <input
                      type="password"
                      value={settings.anthropicApiKey}
                      onChange={(e) => updateSettings({ anthropicApiKey: e.target.value })}
                      placeholder="sk-ant-..."
                      className="w-full bg-surface-secondary border border-border rounded px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'cloud' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">Supabase & Cloud Integrations</h3>
                  <p className="text-foreground-muted text-[11px]">Connect external database and Git endpoints:</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground-muted mb-1">Supabase Project URL</label>
                    <input
                      type="text"
                      value={settings.supabaseUrl}
                      onChange={(e) => updateSettings({ supabaseUrl: e.target.value })}
                      placeholder="https://xyz.supabase.co"
                      className="w-full bg-surface-secondary border border-border rounded px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-foreground-muted mb-1">GitHub Personal Access Token</label>
                    <input
                      type="password"
                      value={settings.githubToken}
                      onChange={(e) => updateSettings({ githubToken: e.target.value })}
                      placeholder="ghp_..."
                      className="w-full bg-surface-secondary border border-border rounded px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-accent"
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
            className="px-4 py-1.5 bg-accent hover:bg-accent-hover text-background font-semibold rounded-lg transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
