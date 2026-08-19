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
  size = 16,
}) => {
  const ext = (extension || filename.split('.').pop() || '').toLowerCase();
  const lowerName = filename.toLowerCase();

  // Folder Icons
  if (isDirectory) {
    if (isOpen) {
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`text-accent ${className}`}>
          <path d="M5 19H19C20.1046 19 21 18.1046 21 17V9C21 7.89543 20.1046 7 19 7H13L11 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" fill="#38BDF8" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M3 10H21" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    }
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`text-accent ${className}`}>
        <path d="M4 19H20C21.1046 19 22 18.1046 22 17V8C22 6.89543 21.1046 6 20 6H12L10 4H4C2.89543 4 2 4.89543 2 6V17C2 18.1046 2.89543 19 4 19Z" fill="#1D4ED8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  // 1. Rust (.rs, Cargo.toml)
  if (ext === 'rs' || lowerName === 'cargo.toml') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" stroke="#F97316" strokeWidth="1.8" fill="#EA580C" fillOpacity="0.2" />
        <path d="M9 8H15M9 12H14M9 16V8M13 12L16 16" stroke="#FB923C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 2. Python (.py, .pyi)
  if (ext === 'py' || ext === 'pyi') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        {/* Top Blue Snake */}
        <path d="M11.5 3C7.5 3 7.5 4.8 7.5 4.8V6.5H12V7.4H5.3C3.5 7.4 2 9 2 11.2C2 13.5 3.5 13.5 3.5 13.5H5.2V11.8C5.2 9.8 7 9.8 7 9.8H11.5C13.2 9.8 14.5 8.5 14.5 6.8C14.5 5 13.2 3 11.5 3Z" fill="#38BDF8" />
        <circle cx="9.2" cy="5.2" r="0.8" fill="#080C14" />
        {/* Bottom Yellow Snake */}
        <path d="M12.5 21C16.5 21 16.5 19.2 16.5 19.2V17.5H12V16.6H18.7C20.5 16.6 22 15 22 12.8C22 10.5 20.5 10.5 20.5 10.5H18.8V12.2C18.8 14.2 17 14.2 17 14.2H12.5C10.8 14.2 9.5 15.5 9.5 17.2C9.5 19 10.8 21 12.5 21Z" fill="#FBBF24" />
        <circle cx="14.8" cy="18.8" r="0.8" fill="#080C14" />
      </svg>
    );
  }

  // 3. Go (.go, go.mod)
  if (ext === 'go' || lowerName === 'go.mod') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="5" width="18" height="14" rx="4" fill="#00ADD8" fillOpacity="0.2" stroke="#00ADD8" strokeWidth="1.8" />
        <circle cx="9" cy="11" r="2.2" fill="#00ADD8" />
        <circle cx="15" cy="11" r="2.2" fill="#00ADD8" />
        <path d="M10 15C11 16 13 16 14 15" stroke="#00ADD8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 4. JavaScript / TypeScript (.js, .jsx, .ts, .tsx)
  if (ext === 'js' || ext === 'jsx') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" fillOpacity="0.2" stroke="#F7DF1E" strokeWidth="1.6" />
        <text x="6.5" y="17" fill="#FACC15" fontSize="10" fontWeight="bold" fontFamily="monospace">JS</text>
      </svg>
    );
  }

  if (ext === 'ts' || ext === 'tsx' || lowerName.startsWith('tsconfig')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.6" />
        <text x="6.5" y="17" fill="#60A5FA" fontSize="10" fontWeight="bold" fontFamily="monospace">TS</text>
      </svg>
    );
  }

  // 5. HTML5 (.html, .htm)
  if (ext === 'html' || ext === 'htm') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#E34F26" fillOpacity="0.2" stroke="#E34F26" strokeWidth="1.8" />
        <text x="7" y="15" fill="#F87171" fontSize="9" fontWeight="bold" fontFamily="monospace">&lt;&gt;</text>
      </svg>
    );
  }

  // 6. CSS / SCSS (.css, .scss, .sass, .less)
  if (ext === 'css' || ext === 'scss' || ext === 'sass' || ext === 'less') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#1572B6" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.8" />
        <text x="8" y="15" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">#</text>
      </svg>
    );
  }

  // 7. C & C++ (.c, .h, .cpp, .hpp, .cc)
  if (ext === 'cpp' || ext === 'hpp' || ext === 'cc' || ext === 'cxx') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#00599C" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="1.6" />
        <text x="5.5" y="15" fill="#93C5FD" fontSize="8.5" fontWeight="bold" fontFamily="monospace">C++</text>
      </svg>
    );
  }

  if (ext === 'c' || ext === 'h') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#A8B9CC" fillOpacity="0.2" stroke="#94A3B8" strokeWidth="1.6" />
        <text x="8.5" y="16" fill="#E2E8F0" fontSize="10" fontWeight="bold" fontFamily="monospace">C</text>
      </svg>
    );
  }

  // 8. C# (.cs, .csproj)
  if (ext === 'cs' || ext === 'csproj') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#239120" fillOpacity="0.2" stroke="#A855F7" strokeWidth="1.6" />
        <text x="6.5" y="15.5" fill="#C084FC" fontSize="9" fontWeight="bold" fontFamily="monospace">C#</text>
      </svg>
    );
  }

  // 9. JSON (.json, .jsonc, .json5)
  if (ext === 'json' || ext === 'jsonc' || ext === 'json5') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="4" width="18" height="16" rx="3" fill="#F59E0B" fillOpacity="0.15" stroke="#F59E0B" strokeWidth="1.6" />
        <text x="7" y="15" fill="#FBBF24" fontSize="9" fontWeight="bold" fontFamily="monospace">&#123;&#125;</text>
      </svg>
    );
  }

  // 10. Docker (Dockerfile, docker-compose.yml)
  if (lowerName === 'dockerfile' || lowerName.includes('docker-compose') || ext === 'dockerfile') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 14C4 14 5 18 12 18C19 18 20 14 20 14" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="5" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="9" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="13" y="10" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="9" y="6" width="3" height="3" fill="#38BDF8" rx="0.5" />
        <rect x="13" y="6" width="3" height="3" fill="#38BDF8" rx="0.5" />
      </svg>
    );
  }

  // 11. Git (.gitignore, .gitattributes)
  if (lowerName.startsWith('.git') || ext === 'git') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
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
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.8" />
        <path d="M12 7V17M7 9.5L17 14.5M17 9.5L7 14.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 13. Data Tables / CSV / Parquet
  if (ext === 'csv' || ext === 'tsv' || ext === 'parquet' || ext === 'sqlite') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="4" width="18" height="16" rx="2" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.6" />
        <path d="M3 9H21M3 14H21M9 4V20M15 4V20" stroke="#10B981" strokeWidth="1.2" />
      </svg>
    );
  }

  // Default File
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`text-foreground-muted ${className}`}>
      <path d="M6 2H14L20 8V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4C4 2.9 4.9 2 6 2Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 2V8H20" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
};
