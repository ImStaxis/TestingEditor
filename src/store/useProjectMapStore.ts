import { create } from 'zustand';
import { ProjectNode, ProjectEdge } from '../types/project_map';

interface ProjectMapState {
  nodes: ProjectNode[];
  edges: ProjectEdge[];
  selectedNodeId: string | null;
  searchFilter: string;
  zoomLevel: number;
  layoutMode: 'dagre' | 'force' | 'grid';
  
  setSelectedNodeId: (id: string | null) => void;
  setSearchFilter: (filter: string) => void;
  setZoomLevel: (zoom: number) => void;
  setLayoutMode: (mode: 'dagre' | 'force' | 'grid') => void;
  setGraphData: (nodes: ProjectNode[], edges: ProjectEdge[]) => void;
}

const INITIAL_PROJECT_NODES: ProjectNode[] = [
  {
    id: 'src/main.rs',
    label: 'main.rs',
    path: 'src/main.rs',
    ext: 'rs',
    loc: 24,
    size_bytes: 1420,
    language: 'rust',
    group: 'src',
  },
  {
    id: 'src/App.tsx',
    label: 'App.tsx',
    path: 'src/App.tsx',
    ext: 'tsx',
    loc: 180,
    size_bytes: 3820,
    language: 'typescript',
    group: 'src',
  },
  {
    id: 'scripts/server.py',
    label: 'server.py',
    path: 'scripts/server.py',
    ext: 'py',
    loc: 35,
    size_bytes: 980,
    language: 'python',
    group: 'scripts',
  },
  {
    id: 'pkg/cluster.go',
    label: 'cluster.go',
    path: 'pkg/cluster.go',
    ext: 'go',
    loc: 48,
    size_bytes: 1120,
    language: 'go',
    group: 'pkg',
  },
  {
    id: 'native/editor.cpp',
    label: 'editor.cpp',
    path: 'native/editor.cpp',
    ext: 'cpp',
    loc: 32,
    size_bytes: 1200,
    language: 'cpp',
    group: 'native',
  },
  {
    id: 'data.json',
    label: 'data.json',
    path: 'data.json',
    ext: 'json',
    loc: 60,
    size_bytes: 4280,
    language: 'json',
    group: 'root',
  },
  {
    id: 'Dockerfile',
    label: 'Dockerfile',
    path: 'Dockerfile',
    ext: 'dockerfile',
    loc: 22,
    size_bytes: 680,
    language: 'docker',
    group: 'root',
  },
];

const INITIAL_PROJECT_EDGES: ProjectEdge[] = [
  { id: 'e1', source: 'src/App.tsx', target: 'src/main.rs', relationship: 'tauri-ipc', weight: 3 },
  { id: 'e2', source: 'src/App.tsx', target: 'scripts/server.py', relationship: 'ai-bridge', weight: 2 },
  { id: 'e3', source: 'src/main.rs', target: 'pkg/cluster.go', relationship: 'worker-channel', weight: 2 },
  { id: 'e4', source: 'src/main.rs', target: 'native/editor.cpp', relationship: 'ffi-directwrite', weight: 4 },
  { id: 'e5', source: 'scripts/server.py', target: 'data.json', relationship: 'schema-read', weight: 1 },
  { id: 'e6', source: 'Dockerfile', target: 'pkg/cluster.go', relationship: 'container-build', weight: 1 },
];

export const useProjectMapStore = create<ProjectMapState>((set) => ({
  nodes: INITIAL_PROJECT_NODES,
  edges: INITIAL_PROJECT_EDGES,
  selectedNodeId: 'src/main.rs',
  searchFilter: '',
  zoomLevel: 1,
  layoutMode: 'dagre',

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setSearchFilter: (filter) => set({ searchFilter: filter }),
  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),
  setLayoutMode: (mode) => set({ layoutMode: mode }),
  setGraphData: (nodes, edges) => set({ nodes, edges }),
}));
