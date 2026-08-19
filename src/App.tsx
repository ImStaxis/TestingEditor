import React from 'react';
import { useEditorStore } from './store/useEditorStore';
import { TitleBar } from './components/layout/TitleBar';
import { ActivityBar } from './components/layout/ActivityBar';
import { Sidebar } from './components/layout/Sidebar';
import { EditorContainer } from './components/editor/EditorContainer';
import { ProjectFlowCanvas } from './components/project_map/ProjectFlowCanvas';
import { TableViewer } from './components/viewers/TableViewer';
import { JsonViewer } from './components/viewers/JsonViewer';
import { TerminalPane } from './components/terminal/TerminalPane';
import { StatusBar } from './components/layout/StatusBar';
import { SettingsModal } from './components/settings/SettingsModal';

export const App: React.FC = () => {
  const { activeSidebarTab } = useEditorStore();

  const renderMainViewport = () => {
    if (activeSidebarTab === 'project_map') {
      return <ProjectFlowCanvas />;
    }
    if (activeSidebarTab === 'table_viewer') {
      return <TableViewer />;
    }
    if (activeSidebarTab === 'json_viewer') {
      return <JsonViewer />;
    }
    return <EditorContainer />;
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-background text-foreground overflow-hidden font-sans select-none">
      {/* 1. Custom Frameless TitleBar */}
      <TitleBar />

      {/* 2. Central Workspace Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left: Vertical Activity Bar */}
        <ActivityBar />

        {/* Dynamic Collapsible Sidebar */}
        <Sidebar />

        {/* Center: Main Viewport (Editor / Visual Project Map / Table / JSON) */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <div className="flex-1 overflow-hidden relative">
            {renderMainViewport()}
          </div>

          {/* Integrated Multi-Shell Terminal (Bottom Panel) */}
          <TerminalPane />
        </main>
      </div>

      {/* 3. Bottom Status Bar */}
      <StatusBar />

      {/* Preferences Modal */}
      <SettingsModal />
    </div>
  );
};

export default App;
