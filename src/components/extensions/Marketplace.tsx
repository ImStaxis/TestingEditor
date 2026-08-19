import React, { useState } from 'react';
import { MarketplaceItem } from '../../types/teix';
import { 
  Package, 
  Search, 
  Download, 
  Check, 
  Trash2, 
  FolderPlus, 
  Star, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';

const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'teix.rust-analyzer-pro',
    name: 'Rust Analyzer Pro',
    version: '2.4.0',
    publisher: 'TestingEditor Team',
    description: 'High-speed Rust LSP bridge with macro expansions, memory layout visualizer, and cargo test runner.',
    downloads: 142800,
    rating: 4.95,
    icon_url: 'rust',
    tags: ['rust', 'lsp', 'debugger'],
    isInstalled: true,
  },
  {
    id: 'teix.python-turbo',
    name: 'Python Turbo Dev',
    version: '1.8.2',
    publisher: 'TestingEditor Community',
    description: 'Ultra-fast Pyright LSP, virtualenv manager, and interactive NumPy tensor viewer.',
    downloads: 98400,
    rating: 4.88,
    icon_url: 'python',
    tags: ['python', 'data-science'],
    isInstalled: false,
  },
  {
    id: 'teix.docker-lens',
    name: 'Docker Lens & Compose Studio',
    version: '1.2.0',
    publisher: 'ContainerOps',
    description: 'Live container resource graphs, one-click compose orchestration, and Dockerfile linter.',
    downloads: 51200,
    rating: 4.82,
    icon_url: 'docker',
    tags: ['docker', 'devops'],
    isInstalled: true,
  },
  {
    id: 'teix.supabase-flow',
    name: 'Supabase Flow Studio',
    version: '2.0.1',
    publisher: 'CloudTools',
    description: 'PostgreSQL schema diagram generator, realtime table browser, and edge function deployer.',
    downloads: 64100,
    rating: 4.91,
    icon_url: 'supabase',
    tags: ['supabase', 'database'],
    isInstalled: false,
  },
  {
    id: 'teix.mcp-toolkit',
    name: 'MCP Toolkit & Studio',
    version: '1.5.0',
    publisher: 'AI Foundations',
    description: 'Model Context Protocol debugger, server launcher, and interactive tool testing canvas.',
    downloads: 89300,
    rating: 4.97,
    icon_url: 'mcp',
    tags: ['ai', 'mcp', 'agent'],
    isInstalled: true,
  },
];

export const Marketplace: React.FC = () => {
  const [items, setItems] = useState<MarketplaceItem[]>(MARKETPLACE_ITEMS);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'browse' | 'installed'>('browse');

  const toggleInstall = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, isInstalled: !item.isInstalled };
        }
        return item;
      })
    );
  };

  const filtered = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    if (activeTab === 'installed') {
      return matchesSearch && item.isInstalled;
    }
    return matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header */}
      <div className="p-3 bg-surface border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package size={16} className="text-accent" />
            <span className="font-semibold text-accent text-sm">TEIX Marketplace</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent/15 text-accent border border-accent/30">
            .TEIX Engine
          </span>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center bg-surface-secondary border border-border rounded-lg p-0.5">
          <button
            onClick={() => setActiveTab('browse')}
            className={`flex-1 py-1 rounded text-center transition ${activeTab === 'browse' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:text-foreground'}`}
          >
            Explore
          </button>
          <button
            onClick={() => setActiveTab('installed')}
            className={`flex-1 py-1 rounded text-center transition ${activeTab === 'installed' ? 'bg-accent/15 text-accent font-semibold' : 'text-foreground-muted hover:text-foreground'}`}
          >
            Installed ({items.filter((i) => i.isInstalled).length})
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center space-x-1.5 bg-surface-secondary border border-border px-2.5 py-1.5 rounded-md">
          <Search size={13} className="text-foreground-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search extensions or .teix format..."
            className="bg-transparent text-foreground placeholder:text-foreground-dim focus:outline-none w-full font-mono text-xs"
          />
        </div>
      </div>

      {/* Extension Items List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-3 bg-surface hover:bg-surface-hover border border-border hover:border-accent/30 rounded-xl space-y-2 transition shadow-sm"
          >
            {/* Header row */}
            <div className="flex items-start justify-between">
              <div>
                <div className="font-bold text-foreground text-xs flex items-center space-x-1.5">
                  <span>{item.name}</span>
                  <span className="text-[10px] text-foreground-dim font-mono">v{item.version}</span>
                </div>
                <div className="text-[11px] text-accent font-medium">{item.publisher}</div>
              </div>

              {/* Install / Uninstall Button */}
              <button
                onClick={() => toggleInstall(item.id)}
                className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center space-x-1 transition ${
                  item.isInstalled
                    ? 'bg-surface-secondary text-foreground-muted hover:text-status-error hover:bg-status-error/15 border border-border'
                    : 'bg-accent hover:bg-accent-hover text-background shadow-glow-blue'
                }`}
              >
                {item.isInstalled ? (
                  <>
                    <Check size={12} className="text-status-success" />
                    <span>Installed</span>
                  </>
                ) : (
                  <>
                    <Download size={12} />
                    <span>Install</span>
                  </>
                )}
              </button>
            </div>

            {/* Description */}
            <p className="text-[11px] text-foreground-muted leading-relaxed">{item.description}</p>

            {/* Metrics and Tags */}
            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-foreground-dim">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1">
                  <Star size={11} className="text-status-warning fill-status-warning" />
                  <span>{item.rating}</span>
                </span>
                <span>{(item.downloads / 1000).toFixed(0)}k installs</span>
              </div>
              <div className="flex items-center space-x-1">
                {item.tags.map((t) => (
                  <span key={t} className="px-1.5 py-0.2 bg-surface-secondary border border-border rounded text-[9px] uppercase">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
