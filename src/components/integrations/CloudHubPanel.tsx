import React, { useState } from 'react';
import { useCloudStore } from '../../store/useCloudStore';
import { 
  Cloud, 
  GitPullRequest, 
  GitBranch, 
  HardDrive, 
  UploadCloud, 
  DownloadCloud, 
  Check, 
  ExternalLink 
} from 'lucide-react';

export const CloudHubPanel: React.FC = () => {
  const { githubRepos, gitlabProjects, backupToGoogleDrive } = useCloudStore();
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupSuccess, setBackupSuccess] = useState<string | null>(null);

  const handleBackup = async () => {
    setIsBackingUp(true);
    const filename = await backupToGoogleDrive();
    setIsBackingUp(false);
    setBackupSuccess(filename);
    setTimeout(() => setBackupSuccess(null), 4000);
  };

  return (
    <div className="h-full flex flex-col bg-background text-foreground text-xs select-none">
      {/* Header */}
      <div className="p-3 bg-surface border-b border-border space-y-1">
        <div className="flex items-center space-x-2">
          <Cloud size={16} className="text-accent" />
          <span className="font-semibold text-accent text-sm">Cloud & Dev Hub</span>
        </div>
        <div className="text-[11px] text-foreground-dim">
          Unified GitHub, GitLab, and Google Drive sync
        </div>
      </div>

      {/* Google Drive Workspace Backup Card */}
      <div className="p-3 border-b border-border space-y-2">
        <div className="flex items-center space-x-2 text-foreground font-semibold">
          <HardDrive size={15} className="text-status-warning" />
          <span>Google Drive Cloud Backup</span>
        </div>
        <p className="text-[11px] text-foreground-muted leading-relaxed">
          Create an instant encrypted `.zip` snapshot of your workspace and save to your Google Drive.
        </p>

        <button
          onClick={handleBackup}
          disabled={isBackingUp}
          className="w-full py-2 bg-surface-secondary hover:bg-surface-hover border border-border hover:border-status-warning/40 text-foreground font-medium rounded-lg flex items-center justify-center space-x-2 transition"
        >
          <UploadCloud size={14} className={isBackingUp ? 'animate-bounce text-status-warning' : 'text-status-warning'} />
          <span>{isBackingUp ? 'Compressing & Uploading...' : 'Backup Workspace to Drive'}</span>
        </button>

        {backupSuccess && (
          <div className="p-2 bg-status-success/15 border border-status-success/30 rounded text-status-success text-[11px] flex items-center space-x-1.5 animate-fade-in font-mono">
            <Check size={13} />
            <span>Uploaded: {backupSuccess}</span>
          </div>
        )}
      </div>

      {/* GitHub Section */}
      <div className="p-3 border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 font-semibold text-foreground">
            <GitPullRequest size={14} className="text-accent" />
            <span>GitHub Repositories</span>
          </div>
          <span className="text-[10px] font-mono text-accent">Connected</span>
        </div>

        {githubRepos.map((repo) => (
          <a
            key={repo.full_name}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 bg-surface hover:bg-surface-hover border border-border hover:border-accent/40 rounded-lg flex items-center justify-between group transition block"
          >
            <div>
              <div className="font-bold text-foreground group-hover:text-accent transition">{repo.name}</div>
              <div className="text-[10px] text-foreground-dim font-mono">{repo.full_name}</div>
            </div>
            <ExternalLink size={12} className="text-foreground-dim group-hover:text-accent transition" />
          </a>
        ))}
      </div>

      {/* GitLab Section */}
      <div className="p-3 space-y-2 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 font-semibold text-foreground">
            <GitBranch size={14} className="text-status-warning" />
            <span>GitLab Projects & CI</span>
          </div>
          <span className="text-[10px] font-mono text-status-success">Pipeline Passing</span>
        </div>

        {gitlabProjects.map((proj) => (
          <div key={proj.id} className="p-2.5 bg-surface border border-border rounded-lg space-y-1">
            <div className="font-bold text-foreground">{proj.name}</div>
            <div className="text-[10px] text-foreground-dim font-mono">{proj.path_with_namespace}</div>
            <div className="flex items-center space-x-2 pt-1">
              <span className="px-1.5 py-0.2 rounded bg-status-success/15 border border-status-success/30 text-status-success text-[10px] font-mono">
                CI: passed
              </span>
              <span className="text-[10px] text-foreground-dim font-mono">branch: {proj.default_branch}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
