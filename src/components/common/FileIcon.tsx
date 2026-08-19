import React from 'react';

interface FileIconProps {
  filename?: string;
  extension?: string;
  isDirectory?: boolean;
  isOpen?: boolean;
  className?: string;
  size?: number;
}

export const FileIcon: React.FC<FileIconProps> = ({
  filename = '',
  extension = '',
  isDirectory = false,
  isOpen = false,
  className = '',
  size = 15,
}) => {
  const ext = (extension || filename.split('.').pop() || '').toLowerCase();
  const lowerName = filename.toLowerCase();

  // 1. Folder Icons (High-Fidelity Layered Design)
  if (isDirectory) {
    if (isOpen) {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
          {/* Back folder flap */}
          <path d="M4 6C4 4.89543 4.89543 4 6 4H10.5L12.5 6.5H19C20.1046 6.5 21 7.39543 21 8.5V11H4V6Z" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Front open tab */}
          <path d="M2.5 11.5H21.5L19.5 20H4.5L2.5 11.5Z" fill="#0EA5E9" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    }
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        {/* Closed folder */}
        <path d="M4 6C4 4.89543 4.89543 4 6 4H10.5L12.5 6.5H19C20.1046 6.5 21 7.39543 21 8.5V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V7C3 6.44772 3.44772 6 4 6Z" fill="#1D4ED8" fillOpacity="0.3" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 10H21" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.6" />
      </svg>
    );
  }

  // 2. Rust (.rs, Cargo.toml)
  if (ext === 'rs' || lowerName === 'cargo.toml') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="9" stroke="#F97316" strokeWidth="1.7" fill="#EA580C" fillOpacity="0.2" />
        <circle cx="12" cy="12" r="3" fill="#FB923C" />
        <path d="M12 3V6M12 18V21M3 12H6M18 12H21" stroke="#F97316" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // 3. Python (.py, .pyi)
  if (ext === 'py' || ext === 'pyi') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <path d="M11.5 3C7.5 3 7.5 4.8 7.5 4.8V6.5H12V7.4H5.3C3.5 7.4 2 9 2 11.2C2 13.5 3.5 13.5 3.5 13.5H5.2V11.8C5.2 9.8 7 9.8 7 9.8H11.5C13.2 9.8 14.5 8.5 14.5 6.8C14.5 5 13.2 3 11.5 3Z" fill="#38BDF8" />
        <circle cx="9.2" cy="5.2" r="0.85" fill="#060911" />
        <path d="M12.5 21C16.5 21 16.5 19.2 16.5 19.2V17.5H12V16.6H18.7C20.5 16.6 22 15 22 12.8C22 10.5 20.5 10.5 20.5 10.5H18.8V12.2C18.8 14.2 17 14.2 17 14.2H12.5C10.8 14.2 9.5 15.5 9.5 17.2C9.5 19 10.8 21 12.5 21Z" fill="#FBBF24" />
        <circle cx="14.8" cy="18.8" r="0.85" fill="#060911" />
      </svg>
    );
  }

  // 4. Go (.go, go.mod)
  if (ext === 'go' || lowerName === 'go.mod') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="5" width="18" height="14" rx="4" fill="#00ADD8" fillOpacity="0.2" stroke="#00ADD8" strokeWidth="1.8" />
        <circle cx="8.5" cy="11" r="2.2" fill="#00ADD8" />
        <circle cx="15.5" cy="11" r="2.2" fill="#00ADD8" />
        <path d="M10 15C11 16 13 16 14 15" stroke="#00ADD8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 5. TypeScript & JavaScript (.ts, .tsx, .js, .jsx)
  if (ext === 'ts' || ext === 'tsx' || lowerName.startsWith('tsconfig')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#3178C6" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.6" />
        <text x="6" y="16.5" fill="#60A5FA" fontSize="10.5" fontWeight="bold" fontFamily="monospace">TS</text>
      </svg>
    );
  }

  if (ext === 'js' || ext === 'jsx') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#F7DF1E" fillOpacity="0.2" stroke="#F7DF1E" strokeWidth="1.6" />
        <text x="6" y="16.5" fill="#FACC15" fontSize="10.5" fontWeight="bold" fontFamily="monospace">JS</text>
      </svg>
    );
  }

  // 6. HTML5 & CSS (.html, .css, .scss)
  if (ext === 'html' || ext === 'htm') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#E34F26" fillOpacity="0.2" stroke="#E34F26" strokeWidth="1.7" />
        <text x="6.5" y="15" fill="#F87171" fontSize="9" fontWeight="bold" fontFamily="monospace">&lt;&gt;</text>
      </svg>
    );
  }

  if (ext === 'css' || ext === 'scss' || ext === 'sass' || ext === 'less') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#1572B6" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.7" />
        <text x="8" y="15.5" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">#</text>
      </svg>
    );
  }

  // 7. C & C++ (.c, .h, .cpp, .hpp, .cc)
  if (ext === 'cpp' || ext === 'hpp' || ext === 'cc' || ext === 'cxx') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#00599C" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="1.6" />
        <text x="5" y="15" fill="#93C5FD" fontSize="8.5" fontWeight="bold" fontFamily="monospace">C++</text>
      </svg>
    );
  }

  if (ext === 'c' || ext === 'h') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#A8B9CC" fillOpacity="0.2" stroke="#94A3B8" strokeWidth="1.6" />
        <text x="8" y="16" fill="#E2E8F0" fontSize="10" fontWeight="bold" fontFamily="monospace">C</text>
      </svg>
    );
  }

  // 8. C# (.cs, .csproj)
  if (ext === 'cs' || ext === 'csproj') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#68217A" fillOpacity="0.25" stroke="#A855F7" strokeWidth="1.6" />
        <text x="6" y="15.5" fill="#C084FC" fontSize="9" fontWeight="bold" fontFamily="monospace">C#</text>
      </svg>
    );
  }

  // 9. JSON (.json, .jsonc)
  if (ext === 'json' || ext === 'jsonc') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="4" width="18" height="16" rx="3" fill="#F59E0B" fillOpacity="0.15" stroke="#F59E0B" strokeWidth="1.6" />
        <text x="6.5" y="15.5" fill="#FBBF24" fontSize="10" fontWeight="bold" fontFamily="monospace">&#123;&#125;</text>
      </svg>
    );
  }

  // 10. Docker (Dockerfile, compose)
  if (lowerName === 'dockerfile' || lowerName.includes('docker-compose') || ext === 'dockerfile') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <path d="M4 14C4 14 5 18 12 18C19 18 20 14 20 14" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="5" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="9" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="13" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="9" y="6" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="13" y="6" width="3" height="3" fill="#38BDF8" rx="0.5" />
      </svg>
    );
  }

  // 11. Git (.gitignore)
  if (lowerName.startsWith('.git') || ext === 'git') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <circle cx="6" cy="18" r="2.5" stroke="#F97316" strokeWidth="1.6" />
        <circle cx="18" cy="6" r="2.5" stroke="#F97316" strokeWidth="1.6" />
        <circle cx="6" cy="6" r="2.5" stroke="#F97316" strokeWidth="1.6" />
        <path d="M6 8.5V15.5M8.5 6H15.5" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 12. TEIX Extension Package (.teix)
  if (ext === 'teix') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.8" />
        <path d="M12 7V17M7 9.5L17 14.5M17 9.5L7 14.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 13. Data Tables / CSV / Parquet
  if (ext === 'csv' || ext === 'tsv' || ext === 'parquet' || ext === 'sqlite') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="4" width="18" height="16" rx="3" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.6" />
        <path d="M3 9H21M3 14H21M9 4V20M15 4V20" stroke="#10B981" strokeWidth="1.2" />
      </svg>
    );
  }

  // 14. Markdown (.md)
  if (ext === 'md') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
        <rect x="3" y="5" width="18" height="14" rx="3" fill="#38BDF8" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="1.6" />
        <path d="M6 15V9L8.5 12L11 9V15M15 9V15M13 12.5L15 15L17 12.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 15. Default Clean File (Folded Corner Design)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`text-foreground-muted shrink-0 ${className}`}>
      <path d="M6 3C4.89543 3 4 3.89543 4 5V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V9L14 3H6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3V9H20" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
};
