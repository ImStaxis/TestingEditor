import { create } from 'zustand';
import { OpenFileTab, FileTreeItem, EditorEngineType, EditorSettings } from '../types/editor';

interface EditorState {
  workspacePath: string;
  tabs: OpenFileTab[];
  activeTabId: string | null;
  fileTree: FileTreeItem[];
  engine: EditorEngineType;
  settings: EditorSettings;
  isSettingsOpen: boolean;
  isQuickOpenOpen: boolean;
  isRightSidebarOpen: boolean;
  activeSidebarTab: string;
  hasCrashRecovery: boolean;
  
  // Actions
  setWorkspacePath: (path: string) => void;
  openFile: (file: { path: string; name: string; content?: string; language?: string }) => void;
  closeTab: (id: string) => void;
  closeAllTabs: () => void;
  setActiveTab: (id: string) => void;
  updateTabContent: (id: string, content: string) => void;
  saveCurrentFile: () => void;
  createNewFile: (filename?: string) => void;
  setEngine: (engine: EditorEngineType) => void;
  updateSettings: (newSettings: Partial<EditorSettings>) => void;
  setSettingsOpen: (open: boolean) => void;
  setQuickOpenOpen: (open: boolean) => void;
  setRightSidebarOpen: (open: boolean) => void;
  toggleRightSidebar: () => void;
  setActiveSidebarTab: (tab: string) => void;
  setFileTree: (tree: FileTreeItem[]) => void;
  dismissRecovery: () => void;
}

const DEFAULT_SETTINGS: EditorSettings = {
  theme: 'theme-dark-blue',
  editorEngine: 'codemirror',
  fontSize: 14,
  fontFamily: 'JetBrains Mono',
  tabSize: 4,
  autoSave: true,
  autoSaveDelayMs: 1000,
  wordWrap: true,
  minimap: true,
  aiProvider: 'gemini',
  aiModel: 'gemini-2.5-flash',
  aiReasoningBudget: 2048,
  geminiApiKey: '',
  anthropicApiKey: '',
  openAiApiKey: '',
  supabaseUrl: 'https://xyzcompany.supabase.co',
  supabaseKey: '',
  githubToken: '',
  gitlabToken: '',
};

export const useEditorStore = create<EditorState>((set, get) => ({
  workspacePath: 'c:/TestingEditor',
  tabs: [], // Clean start - no mock/placeholder files!
  activeTabId: null,
  fileTree: [
    {
      id: 'src',
      name: 'src',
      path: 'src',
      isDirectory: true,
      isExpanded: true,
      children: [
        { id: 'src/App.tsx', name: 'App.tsx', path: 'src/App.tsx', isDirectory: false, extension: 'tsx' },
        { id: 'src/main.tsx', name: 'main.tsx', path: 'src/main.tsx', isDirectory: false, extension: 'tsx' },
      ]
    },
    {
      id: 'package.json',
      name: 'package.json',
      path: 'package.json',
      isDirectory: false,
      extension: 'json'
    },
    {
      id: 'README.md',
      name: 'README.md',
      path: 'README.md',
      isDirectory: false,
      extension: 'md'
    }
  ],
  engine: 'codemirror',
  settings: DEFAULT_SETTINGS,
  isSettingsOpen: false,
  isQuickOpenOpen: false,
  isRightSidebarOpen: false,
  activeSidebarTab: 'explorer',
  hasCrashRecovery: false,

  setWorkspacePath: (path: string) => set({ workspacePath: path }),

  openFile: ({ path, name, content = '', language }) => {
    const { tabs } = get();
    const existing = tabs.find((t) => t.path === path || t.id === path);
    if (existing) {
      set({ activeTabId: existing.id });
      return;
    }

    const ext = name.split('.').pop()?.toLowerCase() || '';
    const lang = language || (
      ext === 'rs' ? 'rust' : 
      ext === 'py' ? 'python' : 
      ext === 'go' ? 'go' : 
      ext === 'js' || ext === 'ts' || ext === 'tsx' || ext === 'jsx' ? 'typescript' : 
      ext === 'json' ? 'json' : 
      ext === 'html' ? 'html' : 
      ext === 'css' || ext === 'scss' ? 'css' : 
      ext === 'cpp' || ext === 'c' || ext === 'h' || ext === 'hpp' ? 'cpp' : 
      ext === 'cs' ? 'csharp' : 'text'
    );

    const newTab: OpenFileTab = {
      id: path,
      path,
      name,
      extension: ext,
      language: lang,
      content,
      originalContent: content,
      isDirty: false,
      cursorLine: 1,
      cursorCol: 1,
    };

    set({ tabs: [...tabs, newTab], activeTabId: newTab.id });
  },

  createNewFile: (filename = 'untitled.rs') => {
    const { tabs } = get();
    const id = `new-${Date.now()}-${filename}`;
    const ext = filename.split('.').pop()?.toLowerCase() || '';
    const newTab: OpenFileTab = {
      id,
      path: filename,
      name: filename,
      extension: ext,
      language: ext === 'rs' ? 'rust' : ext === 'py' ? 'python' : ext === 'ts' ? 'typescript' : 'text',
      content: '',
      originalContent: '',
      isDirty: false,
      cursorLine: 1,
      cursorCol: 1,
    };
    set({ tabs: [...tabs, newTab], activeTabId: newTab.id });
  },

  closeTab: (id: string) => {
    const { tabs, activeTabId } = get();
    const nextTabs = tabs.filter((t) => t.id !== id);
    let nextActive = activeTabId;
    if (activeTabId === id) {
      nextActive = nextTabs.length > 0 ? nextTabs[nextTabs.length - 1].id : null;
    }
    set({ tabs: nextTabs, activeTabId: nextActive });
  },

  closeAllTabs: () => set({ tabs: [], activeTabId: null }),

  setActiveTab: (id: string) => set({ activeTabId: id }),

  updateTabContent: (id: string, content: string) => {
    const { tabs } = get();
    const updated = tabs.map((tab) => {
      if (tab.id === id) {
        return {
          ...tab,
          content,
          isDirty: content !== tab.originalContent,
        };
      }
      return tab;
    });
    set({ tabs: updated });
  },

  saveCurrentFile: () => {
    const { tabs, activeTabId } = get();
    const updated = tabs.map((tab) => {
      if (tab.id === activeTabId) {
        return {
          ...tab,
          originalContent: tab.content,
          isDirty: false,
        };
      }
      return tab;
    });
    set({ tabs: updated });
  },

  setEngine: (engine: EditorEngineType) => set({ engine }),

  updateSettings: (newSettings) => {
    const current = get().settings;
    const merged = { ...current, ...newSettings };
    set({ settings: merged });
  },

  setSettingsOpen: (open: boolean) => set({ isSettingsOpen: open }),

  setQuickOpenOpen: (open: boolean) => set({ isQuickOpenOpen: open }),

  setRightSidebarOpen: (open: boolean) => set({ isRightSidebarOpen: open }),

  toggleRightSidebar: () => set((state) => ({ isRightSidebarOpen: !state.isRightSidebarOpen })),

  setActiveSidebarTab: (tab: string) => set({ activeSidebarTab: tab }),

  setFileTree: (tree: FileTreeItem[]) => set({ fileTree: tree }),

  dismissRecovery: () => set({ hasCrashRecovery: false }),
}));
