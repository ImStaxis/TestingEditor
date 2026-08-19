import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { TabBar } from './TabBar';
import { CodeMirrorEditor } from './CodeMirrorEditor';
import { MonacoEditor } from './MonacoEditor';
import { FileIcon } from '../common/FileIcon';
import { ChevronRight, Code2, Sparkles } from 'lucide-react';

export const EditorContainer: React.FC = () => {
  const { tabs, activeTabId, updateTabContent, engine, settings } = useEditorStore();
  const activeTab = tabs.find((t) => t.id === activeTabId);

  if (!activeTab) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-background text-foreground-muted select-none p-6 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-glow-blue">
          <img src="/logo.svg" alt="TestingEditor" className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-base font-bold text-foreground">TestingEditor</h2>
          <p className="text-xs text-foreground-dim font-mono mt-1">Select a file from the explorer or Visual Project Map to begin editing.</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono bg-surface px-3 py-1.5 rounded-lg border border-border">
          <span className="text-accent">Ctrl+Shift+P</span>
          <span className="text-foreground-dim">•</span>
          <span>Command Palette</span>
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
          <span className="capitalize">{engine}</span>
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
