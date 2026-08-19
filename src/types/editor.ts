export type ThemeId = 
  | 'theme-dark-blue' 
  | 'theme-dark-green' 
  | 'theme-dark-orange' 
  | 'theme-classic' 
  | 'theme-light';

export type EditorEngineType = 'codemirror' | 'monaco';

export interface OpenFileTab {
  id: string;
  path: string;
  name: string;
  extension: string;
  content: string;
  originalContent: string;
  isDirty: boolean;
  language: string;
  cursorLine: number;
  cursorCol: number;
}

export interface FileTreeItem {
  id: string;
  name: string;
  path: string;
  isDirectory: boolean;
  extension?: string;
  children?: FileTreeItem[];
  size?: number;
  isExpanded?: boolean;
}

export interface EditorSettings {
  theme: ThemeId;
  editorEngine: EditorEngineType;
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  autoSave: boolean;
  autoSaveDelayMs: number;
  wordWrap: boolean;
  minimap: boolean;
  aiProvider: 'gemini' | 'anthropic' | 'openai' | 'ollama';
  aiModel: string;
  aiReasoningBudget: number; // 0 to 8192 tokens
  geminiApiKey: string;
  anthropicApiKey: string;
  openAiApiKey: string;
  supabaseUrl: string;
  supabaseKey: string;
  githubToken: string;
  gitlabToken: string;
}

export type SidebarTab = 
  | 'explorer' 
  | 'project_map' 
  | 'git' 
  | 'supabase' 
  | 'docker' 
  | 'cloud' 
  | 'extensions' 
  | 'table_viewer' 
  | 'json_viewer' 
  | 'ai_chat';
