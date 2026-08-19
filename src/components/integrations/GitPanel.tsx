import React from 'react';
import { useGitStore } from '../../store/useGitStore';
import { FileIcon } from '../common/FileIcon';
import { 
  GitBranch, 
  GitCommit, 
  UploadCloud, 
  DownloadCloud, 
  Plus, 
  Minus, 
  Check, 
  RotateCw,
  GitPullRequest
} from 'lucide-react';

export const GitPanel: React.FC = () => {
  const { 
    status, 
    commitMessage, 
    setCommitMessage, 
    stageFile, 
    unstageFile, 
    commit, 
    push, 
    isCommitting, 
    isPushing 
  } = useGitStore();

  return (
    <div className="h-full flex flex-col text-xs">
      {/* Header & Branch Info */}
      <div className="p-3 border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-accent">
            Source Control (Git)
          </span>
          <div className="flex items-center space-x-1.5 px-2 py-0.5 bg-accent/10 border border-accent/30 rounded text-accent text-[11px] font-mono">
            <GitBranch size={12} />
            <span>{status.current_branch}</span>
          </div>
        </div>

        {/* Remote Sync Buttons */}
        <div className="flex items-center space-x-2 pt-1">
          <button
            onClick={push}
            disabled={isPushing}
            className="flex-1 py-1.5 px-2 bg-accent/15 hover:bg-accent/25 text-accent border border-accent/30 rounded flex items-center justify-center space-x-1.5 font-medium transition"
          >
            <UploadCloud size={13} className={isPushing ? 'animate-bounce' : ''} />
            <span>Push ({status.ahead_count}↑)</span>
          </button>
          <button
            className="py-1.5 px-2.5 bg-surface-secondary hover:bg-surface-hover text-foreground-muted border border-border rounded flex items-center justify-center space-x-1 transition"
            title="Fetch and Pull from remote"
          >
            <DownloadCloud size={13} />
            <span>Pull ({status.behind_count}↓)</span>
          </button>
        </div>
      </div>

      {/* Commit Input Area */}
      <div className="p-3 border-b border-border space-y-2">
        <textarea
          value={commitMessage}
          onChange={(e) => setCommitMessage(e.target.value)}
          placeholder="Message (Ctrl+Enter to commit)"
          rows={2}
          className="w-full bg-surface-secondary border border-border rounded p-2 text-foreground font-mono text-xs focus:outline-none focus:border-accent resize-none placeholder:text-foreground-dim"
        />
        <button
          onClick={commit}
          disabled={!commitMessage.trim() || status.staged_files.length === 0 || isCommitting}
          className="w-full py-1.5 bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:hover:bg-accent text-background font-semibold rounded flex items-center justify-center space-x-1.5 transition"
        >
          <GitCommit size={14} />
          <span>{isCommitting ? 'Committing...' : 'Commit Changes'}</span>
        </button>
      </div>

      {/* Staged & Unstaged File Lists */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {/* Staged Changes */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-foreground-muted px-1 pb-1">
            <span className="text-status-success">STAGED CHANGES ({status.staged_files.length})</span>
          </div>
          {status.staged_files.length === 0 ? (
            <div className="text-[11px] text-foreground-dim px-2 italic py-1">No staged changes</div>
          ) : (
            <div className="space-y-0.5">
              {status.staged_files.map((file) => (
                <div
                  key={file.path}
                  className="flex items-center justify-between py-1 px-2 hover:bg-surface-hover rounded group"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileIcon filename={file.path} size={14} />
                    <span className="text-foreground truncate">{file.path}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] font-mono text-status-success uppercase font-semibold">
                      {file.status[0]}
                    </span>
                    <button
                      onClick={() => unstageFile(file.path)}
                      className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-surface rounded text-foreground-muted hover:text-status-error transition"
                      title="Unstage"
                    >
                      <Minus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Working Tree Changes (Unstaged) */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold text-foreground-muted px-1 pb-1">
            <span className="text-accent">CHANGES ({status.unstaged_files.length})</span>
          </div>
          {status.unstaged_files.length === 0 ? (
            <div className="text-[11px] text-foreground-dim px-2 italic py-1">No working tree changes</div>
          ) : (
            <div className="space-y-0.5">
              {status.unstaged_files.map((file) => (
                <div
                  key={file.path}
                  className="flex items-center justify-between py-1 px-2 hover:bg-surface-hover rounded group"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileIcon filename={file.path} size={14} />
                    <span className="text-foreground-muted group-hover:text-foreground truncate">
                      {file.path}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] font-mono text-accent uppercase font-semibold">
                      {file.status[0]}
                    </span>
                    <button
                      onClick={() => stageFile(file.path)}
                      className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-surface rounded text-foreground-muted hover:text-status-success transition"
                      title="Stage changes"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Untracked Files */}
        {status.untracked_files.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold text-foreground-dim px-1 pb-1">
              UNTRACKED FILES ({status.untracked_files.length})
            </div>
            <div className="space-y-0.5">
              {status.untracked_files.map((file) => (
                <div
                  key={file.path}
                  className="flex items-center justify-between py-1 px-2 hover:bg-surface-hover rounded group"
                >
                  <div className="flex items-center space-x-2 truncate">
                    <FileIcon filename={file.path} size={14} />
                    <span className="text-foreground-subtle truncate">{file.path}</span>
                  </div>
                  <button
                    onClick={() => stageFile(file.path)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-surface rounded text-status-success transition"
                    title="Track and stage"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
