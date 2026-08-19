import { create } from 'zustand';
import { GitRepoStatus, FileDiff } from '../types/integrations';

interface GitState {
  status: GitRepoStatus;
  commitMessage: string;
  isCommitting: boolean;
  isPushing: boolean;
  selectedDiff: FileDiff | null;
  activeBranch: string;

  setCommitMessage: (msg: string) => void;
  stageFile: (filePath: string) => void;
  unstageFile: (filePath: string) => void;
  commit: () => Promise<void>;
  push: () => Promise<void>;
  setSelectedDiff: (diff: FileDiff | null) => void;
  refreshStatus: () => void;
}

const INITIAL_GIT_STATUS: GitRepoStatus = {
  is_repo: true,
  current_branch: 'main',
  tracking_branch: 'origin/main',
  ahead_count: 1,
  behind_count: 0,
  staged_files: [
    { path: 'src/main.rs', status: 'modified', is_staged: true },
    { path: 'pkg/cluster.go', status: 'modified', is_staged: true },
  ],
  unstaged_files: [
    { path: 'scripts/server.py', status: 'modified', is_staged: false },
    { path: 'native/editor.cpp', status: 'modified', is_staged: false },
  ],
  untracked_files: [
    { path: 'data.json', status: 'untracked', is_staged: false },
  ],
};

export const useGitStore = create<GitState>((set, get) => ({
  status: INITIAL_GIT_STATUS,
  commitMessage: '',
  isCommitting: false,
  isPushing: false,
  selectedDiff: null,
  activeBranch: 'main',

  setCommitMessage: (commitMessage) => set({ commitMessage }),

  stageFile: (filePath: string) => {
    const { status } = get();
    const unstagedItem = status.unstaged_files.find((f) => f.path === filePath) ||
      status.untracked_files.find((f) => f.path === filePath);

    if (unstagedItem) {
      set({
        status: {
          ...status,
          staged_files: [...status.staged_files, { ...unstagedItem, is_staged: true }],
          unstaged_files: status.unstaged_files.filter((f) => f.path !== filePath),
          untracked_files: status.untracked_files.filter((f) => f.path !== filePath),
        },
      });
    }
  },

  unstageFile: (filePath: string) => {
    const { status } = get();
    const stagedItem = status.staged_files.find((f) => f.path === filePath);
    if (stagedItem) {
      set({
        status: {
          ...status,
          staged_files: status.staged_files.filter((f) => f.path !== filePath),
          unstaged_files: [...status.unstaged_files, { ...stagedItem, is_staged: false }],
        },
      });
    }
  },

  commit: async () => {
    const { commitMessage, status } = get();
    if (!commitMessage.trim() || status.staged_files.length === 0) return;

    set({ isCommitting: true });
    // Simulate / call backend commit
    await new Promise((r) => setTimeout(r, 400));
    set({
      isCommitting: false,
      commitMessage: '',
      status: {
        ...status,
        ahead_count: status.ahead_count + 1,
        staged_files: [],
      },
    });
  },

  push: async () => {
    const { status } = get();
    set({ isPushing: true });
    await new Promise((r) => setTimeout(r, 600));
    set({
      isPushing: false,
      status: {
        ...status,
        ahead_count: 0,
      },
    });
  },

  setSelectedDiff: (selectedDiff) => set({ selectedDiff }),
  refreshStatus: () => {},
}));
