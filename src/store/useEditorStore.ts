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
  activeSidebarTab: string;
  hasCrashRecovery: boolean;
  
  // Actions
  setWorkspacePath: (path: string) => void;
  openFile: (file: { path: string; name: string; content?: string; language?: string }) => void;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTabContent: (id: string, content: string) => void;
  saveCurrentFile: () => void;
  setEngine: (engine: EditorEngineType) => void;
  updateSettings: (newSettings: Partial<EditorSettings>) => void;
  setSettingsOpen: (open: boolean) => void;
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

// Initial built-in sample project showcasing Rust, Python, Go, TS, C++, C#, HTML, CSS
const INITIAL_DEMO_FILES: OpenFileTab[] = [
  {
    id: 'main.rs',
    path: 'src/main.rs',
    name: 'main.rs',
    extension: 'rs',
    language: 'rust',
    content: `// TestingEditor - High-Performance Rust Native Core
use std::sync::Arc;
use tokio::sync::Mutex;

#[derive(Debug, Clone)]
pub struct EngineState {
    pub active_threads: usize,
    pub is_accelerated: bool,
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("🚀 TestingEditor v1.0.0 initializing with DirectWrite & WebGL...");
    
    let state = Arc::new(Mutex::new(EngineState {
        active_threads: num_cpus::get(),
        is_accelerated: true,
    }));

    let lock = state.lock().await;
    println!("✓ Hardware acceleration enabled: {:?}", *lock);
    Ok(())
}
`,
    originalContent: '',
    isDirty: false,
    cursorLine: 1,
    cursorCol: 1,
  },
  {
    id: 'server.py',
    path: 'scripts/server.py',
    name: 'server.py',
    extension: 'py',
    language: 'python',
    content: `"""
TestingEditor AI Context Dispatcher & Model Bridge
"""
import sys
import asyncio
from typing import List, Optional

class AIChatBridge:
    def __init__(self, model_name: str = "gemini-2.5-flash", thinking_budget: int = 2048):
        self.model_name = model_name
        self.thinking_budget = thinking_budget
        print(f"[*] Initialized {self.model_name} with reasoning budget: {self.thinking_budget} tokens")

    async def stream_reasoning(self, prompt: str) -> None:
        print(f"Thinking: Analyzing codebase imports and AST graph for '{prompt}'...")
        await asyncio.sleep(0.05)
        print("Ready with optimized refactored solution.")

if __name__ == "__main__":
    bridge = AIChatBridge()
    asyncio.run(bridge.stream_reasoning("Refactor Git staging pipeline"))
`,
    originalContent: '',
    isDirty: false,
    cursorLine: 1,
    cursorCol: 1,
  },
  {
    id: 'cluster.go',
    path: 'pkg/cluster.go',
    name: 'cluster.go',
    extension: 'go',
    language: 'go',
    content: `package main

import (
	"fmt"
	"sync"
	"time"
)

type WorkerCluster struct {
	NodeID    string
	Capacity  int
	mu        sync.RWMutex
}

func (wc *WorkerCluster) DispatchTask(taskID string) {
	wc.mu.Lock()
	defer wc.mu.Unlock()
	fmt.Printf("[Cluster %s] Processing task %s at %v\\n", wc.NodeID, taskID, time.Now())
}

func main() {
	cluster := &WorkerCluster{NodeID: "te-node-alpha", Capacity: 64}
	cluster.DispatchTask("AST-PARSE-BATCH-01")
}
`,
    originalContent: '',
    isDirty: false,
    cursorLine: 1,
    cursorCol: 1,
  },
  {
    id: 'editor.cpp',
    path: 'native/editor.cpp',
    name: 'editor.cpp',
    extension: 'cpp',
    language: 'cpp',
    content: `#include <iostream>
#include <vector>
#include <string>

class DirectBufferRenderer {
public:
    void renderFrame(const std::string& bufferName) {
        std::cout << "[DWM-GPU] Rendering frame for buffer: " << bufferName << std::endl;
    }
};

int main() {
    DirectBufferRenderer renderer;
    renderer.renderFrame("TestingEditor_MainCanvas");
    return 0;
}
`,
    originalContent: '',
    isDirty: false,
    cursorLine: 1,
    cursorCol: 1,
  },
];

const INITIAL_FILE_TREE: FileTreeItem[] = [
  {
    id: 'src',
    name: 'src',
    path: 'src',
    isDirectory: true,
    isExpanded: true,
    children: [
      { id: 'src/main.rs', name: 'main.rs', path: 'src/main.rs', isDirectory: false, extension: 'rs', size: 1420 },
      { id: 'src/app.tsx', name: 'App.tsx', path: 'src/App.tsx', isDirectory: false, extension: 'tsx', size: 3820 },
      { id: 'src/styles.css', name: 'styles.css', path: 'src/styles.css', isDirectory: false, extension: 'css', size: 840 },
    ]
  },
  {
    id: 'scripts',
    name: 'scripts',
    path: 'scripts',
    isDirectory: true,
    isExpanded: true,
    children: [
      { id: 'scripts/server.py', name: 'server.py', path: 'scripts/server.py', isDirectory: false, extension: 'py', size: 980 },
    ]
  },
  {
    id: 'pkg',
    name: 'pkg',
    path: 'pkg',
    isDirectory: true,
    isExpanded: true,
    children: [
      { id: 'pkg/cluster.go', name: 'cluster.go', path: 'pkg/cluster.go', isDirectory: false, extension: 'go', size: 1120 },
    ]
  },
  {
    id: 'native',
    name: 'native',
    path: 'native',
    isDirectory: true,
    isExpanded: true,
    children: [
      { id: 'native/editor.cpp', name: 'editor.cpp', path: 'native/editor.cpp', isDirectory: false, extension: 'cpp', size: 1200 },
      { id: 'native/service.cs', name: 'service.cs', path: 'native/service.cs', isDirectory: false, extension: 'cs', size: 1450 },
    ]
  },
  {
    id: 'index.html',
    name: 'index.html',
    path: 'index.html',
    isDirectory: false,
    extension: 'html',
    size: 1540
  },
  {
    id: 'data.json',
    name: 'data.json',
    path: 'data.json',
    isDirectory: false,
    extension: 'json',
    size: 4280
  },
  {
    id: 'Dockerfile',
    name: 'Dockerfile',
    path: 'Dockerfile',
    isDirectory: false,
    extension: 'dockerfile',
    size: 680
  }
];

export const useEditorStore = create<EditorState>((set, get) => ({
  workspacePath: 'c:/TestingEditor',
  tabs: INITIAL_DEMO_FILES,
  activeTabId: 'main.rs',
  fileTree: INITIAL_FILE_TREE,
  engine: 'codemirror',
  settings: DEFAULT_SETTINGS,
  isSettingsOpen: false,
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
    const lang = language || (ext === 'rs' ? 'rust' : ext === 'py' ? 'python' : ext === 'go' ? 'go' : ext === 'js' || ext === 'ts' || ext === 'tsx' ? 'typescript' : ext === 'json' ? 'json' : ext === 'html' ? 'html' : ext === 'css' ? 'css' : ext === 'cpp' || ext === 'c' ? 'cpp' : ext === 'cs' ? 'csharp' : 'text');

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

  closeTab: (id: string) => {
    const { tabs, activeTabId } = get();
    const nextTabs = tabs.filter((t) => t.id !== id);
    let nextActive = activeTabId;
    if (activeTabId === id) {
      nextActive = nextTabs.length > 0 ? nextTabs[nextTabs.length - 1].id : null;
    }
    set({ tabs: nextTabs, activeTabId: nextActive });
  },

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

  setActiveSidebarTab: (tab: string) => set({ activeSidebarTab: tab }),

  setFileTree: (tree: FileTreeItem[]) => set({ fileTree: tree }),

  dismissRecovery: () => set({ hasCrashRecovery: false }),
}));
