import { create } from 'zustand';
import { ProjectNode, ProjectEdge, ProjectFlowGraph } from '../types/project_map';

interface ProjectMapState {
  graph: ProjectFlowGraph;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  filterLanguage: string;
  zoomLevel: number;
  isLoading: boolean;
  
  // Actions
  setGraph: (graph: ProjectFlowGraph) => void;
  selectNode: (id: string | null) => void;
  selectEdge: (id: string | null) => void;
  setFilterLanguage: (lang: string) => void;
  setZoomLevel: (zoom: number) => void;
  analyzeWorkspace: (workspacePath: string) => Promise<void>;
}

const EMPTY_GRAPH: ProjectFlowGraph = {
  root_path: '',
  total_files: 0,
  total_loc: 0,
  nodes: [],
  edges: [],
};

export const useProjectMapStore = create<ProjectMapState>((set) => ({
  graph: EMPTY_GRAPH,
  selectedNodeId: null,
  selectedEdgeId: null,
  filterLanguage: 'all',
  zoomLevel: 1,
  isLoading: false,

  setGraph: (graph) => set({ graph }),

  selectNode: (id) => set({ selectedNodeId: id }),

  selectEdge: (id) => set({ selectedEdgeId: id }),

  setFilterLanguage: (lang) => set({ filterLanguage: lang }),

  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),

  analyzeWorkspace: async (workspacePath: string) => {
    set({ isLoading: true });
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      const result: ProjectFlowGraph = await invoke('get_project_flow_graph', { workspaceRoot: workspacePath });
      set({ graph: result, isLoading: false });
    } catch (_) {
      set({ isLoading: false });
    }
  },
}));
