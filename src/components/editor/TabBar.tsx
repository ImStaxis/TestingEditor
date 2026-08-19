import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { FileIcon } from '../common/FileIcon';
import { X, Circle } from 'lucide-react';

export const TabBar: React.FC = () => {
  const { tabs, activeTabId, setActiveTab, closeTab } = useEditorStore();

  if (tabs.length === 0) return null;

  return (
    <div className="h-9 w-full bg-surface-secondary border-b border-border flex items-center overflow-x-auto select-none no-scrollbar">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`h-full px-3.5 flex items-center space-x-2 border-r border-border text-xs cursor-pointer group transition shrink-0 ${
              isActive
                ? 'bg-surface text-accent border-t-2 border-t-accent font-medium'
                : 'text-foreground-muted hover:bg-surface-hover hover:text-foreground'
            }`}
          >
            <FileIcon filename={tab.name} extension={tab.extension} size={14} />
            <span className="truncate max-w-[140px]">{tab.name}</span>

            {/* Dirty Indicator / Close Button */}
            <div className="flex items-center ml-1">
              {tab.isDirty ? (
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" title="Unsaved changes" />
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-surface-active rounded text-foreground-muted hover:text-foreground transition"
                  title="Close Tab"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
