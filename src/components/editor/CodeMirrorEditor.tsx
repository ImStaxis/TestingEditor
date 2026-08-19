import React, { useEffect, useRef } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightSpecialChars, drawSelection, dropCursor, rectangularSelection, crosshairCursor, highlightActiveLine } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, foldGutter, foldKeymap, indentOnInput, syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';
import { searchKeymap, highlightSelectionMatches } from '@codemirror/search';
import { autocompletion, completionKeymap, closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { oneDark } from '@codemirror/theme-one-dark';

// Language Extensions
import { rust } from '@codemirror/lang-rust';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { json } from '@codemirror/lang-json';
import { cpp } from '@codemirror/lang-cpp';

interface CodeMirrorEditorProps {
  content: string;
  language: string;
  onChange: (value: string) => void;
  fontSize?: number;
}

export const CodeMirrorEditor: React.FC<CodeMirrorEditorProps> = ({
  content,
  language,
  onChange,
  fontSize = 14,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  const getLanguageExtension = (lang: string) => {
    switch (lang.toLowerCase()) {
      case 'rust':
      case 'rs':
        return rust();
      case 'python':
      case 'py':
        return python();
      case 'javascript':
      case 'typescript':
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return javascript({ typescript: true, jsx: true });
      case 'html':
        return html();
      case 'css':
      case 'scss':
        return css();
      case 'json':
        return json();
      case 'cpp':
      case 'c':
      case 'csharp':
      case 'cs':
      case 'h':
      case 'hpp':
        return cpp();
      default:
        return [];
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // Clean previous instance
    if (viewRef.current) {
      viewRef.current.destroy();
    }

    const state = EditorState.create({
      doc: content,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        foldGutter(),
        drawSelection(),
        dropCursor(),
        EditorState.allowMultipleSelections.of(true),
        indentOnInput(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        rectangularSelection(),
        crosshairCursor(),
        highlightActiveLine(),
        highlightSelectionMatches(),
        oneDark,
        getLanguageExtension(language),
        keymap.of([
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...foldKeymap,
          ...completionKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        }),
        EditorView.theme({
          '&': {
            fontSize: `${fontSize}px`,
            height: '100%',
          },
          '.cm-scroller': {
            overflow: 'auto',
          },
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, [language, fontSize]);

  return <div ref={containerRef} className="w-full h-full overflow-hidden" />;
};
