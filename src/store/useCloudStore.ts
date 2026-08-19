import { create } from 'zustand';
import { DockerContainer, SupabaseTable, GitHubRepo, GitLabProject } from '../types/integrations';

interface CloudState {
  // Docker
  dockerContainers: DockerContainer[];
  isDockerConnected: boolean;
  activeContainerLogs: string;
  selectedContainerId: string | null;

  // Supabase
  supabaseTables: SupabaseTable[];
  activeSupabaseTable: string | null;
  tableData: Record<string, any>[];
  isSupabaseConnected: boolean;

  // GitHub & GitLab
  githubRepos: GitHubRepo[];
  gitlabProjects: GitLabProject[];
  isGitHubConnected: boolean;
  isGitLabConnected: boolean;

  // Actions
  toggleDockerContainer: (id: string, action: 'start' | 'stop' | 'restart') => void;
  selectContainerForLogs: (id: string) => void;
  fetchSupabaseTableData: (tableName: string) => void;
  backupToGoogleDrive: () => Promise<string>;
}

const INITIAL_DOCKER_CONTAINERS: DockerContainer[] = [
  {
    id: 'c-rust-app',
    names: ['/testing-editor-backend'],
    image: 'testingeditor/rust-core:v1',
    status: 'Up 4 hours',
    state: 'running',
    ports: ['0.0.0.0:8080->8080/tcp'],
  },
  {
    id: 'c-postgres-db',
    names: ['/supabase-local-db'],
    image: 'postgres:16-alpine',
    status: 'Up 12 hours',
    state: 'running',
    ports: ['0.0.0.0:5432->5432/tcp'],
  },
  {
    id: 'c-redis-cache',
    names: ['/redis-ast-cache'],
    image: 'redis:7.2-alpine',
    status: 'Exited (0) 10 minutes ago',
    state: 'exited',
    ports: [],
  },
];

const INITIAL_SUPABASE_TABLES: SupabaseTable[] = [
  { name: 'profiles', schema: 'public', row_count: 142 },
  { name: 'editor_sessions', schema: 'public', row_count: 864 },
  { name: 'project_extensions', schema: 'public', row_count: 28 },
  { name: 'cloud_backups', schema: 'public', row_count: 12 },
];

const INITIAL_SAMPLE_TABLE_DATA = [
  { id: 'usr_01', username: 'alex_staxis', email: 'alex@dev.com', role: 'admin', created_at: '2026-04-12T10:00:00Z', is_active: true },
  { id: 'usr_02', username: 'sarah_rust', email: 'sarah@rustacean.org', role: 'developer', created_at: '2026-05-18T14:20:00Z', is_active: true },
  { id: 'usr_03', username: 'dev_gopher', email: 'gopher@golang.dev', role: 'developer', created_at: '2026-06-01T09:15:00Z', is_active: false },
  { id: 'usr_04', username: 'elena_ai', email: 'elena@mcp-hub.ai', role: 'architect', created_at: '2026-07-22T18:45:00Z', is_active: true },
];

export const useCloudStore = create<CloudState>((set, get) => ({
  dockerContainers: INITIAL_DOCKER_CONTAINERS,
  isDockerConnected: true,
  activeContainerLogs: '[2026-08-18 22:30:00] [INFO] Rust Core engine ready on 127.0.0.1:8080\n[2026-08-18 22:30:05] [INFO] Connected to Docker daemon via Windows Named Pipe //./pipe/docker_engine\n[2026-08-18 22:30:12] [INFO] AST dependency stream active for 7 files.',
  selectedContainerId: 'c-rust-app',

  supabaseTables: INITIAL_SUPABASE_TABLES,
  activeSupabaseTable: 'profiles',
  tableData: INITIAL_SAMPLE_TABLE_DATA,
  isSupabaseConnected: true,

  githubRepos: [
    { name: 'TestingEditor', full_name: 'ImStaxis/TestingEditor', private: false, html_url: 'https://github.com/ImStaxis/TestingEditor.git', default_branch: 'main', description: 'Next-gen code editor with Rust, Tauri v2 & Project Map' },
  ],
  gitlabProjects: [
    { id: 9812, name: 'TestingEditor-Pipelines', path_with_namespace: 'staxis/testingeditor-ci', web_url: 'https://gitlab.com/staxis/testingeditor-ci', default_branch: 'main' },
  ],
  isGitHubConnected: true,
  isGitLabConnected: true,

  toggleDockerContainer: (id, action) => {
    const { dockerContainers } = get();
    const updated = dockerContainers.map((c) => {
      if (c.id === id) {
        if (action === 'start') return { ...c, state: 'running', status: 'Up just now' };
        if (action === 'stop') return { ...c, state: 'exited', status: 'Exited just now' };
        if (action === 'restart') return { ...c, state: 'running', status: 'Restarted just now' };
      }
      return c;
    });
    set({ dockerContainers: updated });
  },

  selectContainerForLogs: (id) => {
    set({
      selectedContainerId: id,
      activeContainerLogs: `[INFO] Streaming live output for container ${id}...\n[INFO] Health check status: OK\n[INFO] Memory: 32MB / 512MB limit`,
    });
  },

  fetchSupabaseTableData: (tableName) => {
    set({ activeSupabaseTable: tableName, tableData: INITIAL_SAMPLE_TABLE_DATA });
  },

  backupToGoogleDrive: async () => {
    await new Promise((r) => setTimeout(r, 800));
    return 'TestingEditor_Workspace_Backup_20260818.zip';
  },
}));
