export interface ProjectNode {
  id: string;
  label: string;
  path: string;
  ext: string;
  loc: number;
  size_bytes: number;
  language: string;
  group: string;
}

export interface ProjectEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  weight: number;
}

export interface ProjectFlowGraph {
  root_path: string;
  total_files: usizeNumber;
  total_loc: number;
  nodes: ProjectNode[];
  edges: ProjectEdge[];
}

type usizeNumber = number;
