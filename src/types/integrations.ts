export interface GitFileStatus {
  path: string;
  status: 'modified' | 'new' | 'deleted' | 'renamed' | 'staged' | 'untracked';
  is_staged: boolean;
}

export interface GitRepoStatus {
  is_repo: boolean;
  current_branch: string;
  tracking_branch?: string;
  ahead_count: number;
  behind_count: number;
  staged_files: GitFileStatus[];
  unstaged_files: GitFileStatus[];
  untracked_files: GitFileStatus[];
}

export interface DiffLine {
  line_type: 'add' | 'del' | 'context';
  old_line_no?: number;
  new_line_no?: number;
  content: string;
}

export interface DiffHunk {
  header: string;
  lines: DiffLine[];
}

export interface FileDiff {
  file_path: string;
  hunks: DiffHunk[];
  additions: number;
  deletions: number;
}

export interface DockerContainer {
  id: string;
  names: string[];
  image: string;
  status: string;
  state: string;
  ports: string[];
}

export interface SupabaseTable {
  name: string;
  schema: string;
  row_count?: number;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  private: boolean;
  html_url: string;
  description?: string;
  default_branch: string;
}

export interface GitLabProject {
  id: number;
  name: string;
  path_with_namespace: string;
  web_url: string;
  default_branch: string;
}
