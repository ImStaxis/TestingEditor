import React from 'react';
import { useEditorStore } from '../../store/useEditorStore';
import { FileExplorer } from '../explorer/FileExplorer';
import { GitPanel } from '../integrations/GitPanel';
import { SupabasePanel } from '../integrations/SupabasePanel';
import { DockerPanel } from '../integrations/DockerPanel';
import { CloudHubPanel } from '../integrations/CloudHubPanel';
import { Marketplace } from '../extensions/Marketplace';
import { AIChatDrawer } from '../ai/AIChatDrawer';
import { JsonViewer } from '../viewers/JsonViewer';

export const Sidebar: React.FC = () => {
  const { activeSidebarTab } = useEditorStore();

  const renderContent = () => {
    switch (activeSidebarTab) {
      case 'explorer':
        return <FileExplorer />;
      case 'git':
        return <GitPanel />;
      case 'supabase':
        return <SupabasePanel />;
      case 'docker':
        return <DockerPanel />;
      case 'cloud':
        return <CloudHubPanel />;
      case 'extensions':
        return <Marketplace />;
      case 'ai_chat':
        return <AIChatDrawer />;
      case 'json_viewer':
        return <JsonViewer />;
      default:
        return <FileExplorer />;
    }
  };

  return (
    <div className="w-72 h-full bg-surface border-r border-border flex flex-col z-30 select-none overflow-hidden shrink-0">
      {renderContent()}
    </div>
  );
};
