import React from 'react';
import Editor from '@monaco-editor/react';

interface MonacoEditorProps {
  content: string;
  language: string;
  onChange: (value: string) => void;
  fontSize?: number;
}

export const MonacoEditor: React.FC<MonacoEditorProps> = ({
  content,
  language,
  onChange,
  fontSize = 14,
}) => {
  const mapMonacoLanguage = (lang: string) => {
    switch (lang.toLowerCase()) {
      case 'rust':
      case 'rs':
        return 'rust';
      case 'python':
      case 'py':
        return 'python';
      case 'go':
        return 'go';
      case 'typescript':
      case 'ts':
      case 'tsx':
        return 'typescript';
      case 'javascript':
      case 'js':
      case 'jsx':
        return 'javascript';
      case 'html':
        return 'html';
      case 'css':
      case 'scss':
        return 'css';
      case 'cpp':
      case 'c':
      case 'h':
      case 'hpp':
        return 'cpp';
      case 'csharp':
      case 'cs':
        return 'csharp';
      case 'json':
        return 'json';
      default:
        return 'plaintext';
    }
  };

  return (
    <div className="w-full h-full">
      <Editor
        height="100%"
        language={mapMonacoLanguage(language)}
        value={content}
        theme="vs-dark"
        onChange={(val) => onChange(val || '')}
        options={{
          fontSize,
          fontFamily: 'JetBrains Mono, monospace',
          minimap: { enabled: true },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          cursorBlinking: 'smooth',
          smoothScrolling: true,
        }}
      />
    </div>
  );
};
