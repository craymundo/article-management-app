import React, { useState, useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot } from 'lexical';

interface WordCountPluginProps {
  className?: string;
}

const WordCountPlugin: React.FC<WordCountPluginProps> = ({ className = '' }) => {
  const [editor] = useLexicalComposerContext();
  const [wordCount, setWordCount] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);

  useEffect(() => {
    const updateWordCount = () => {
      editor.getEditorState().read(() => {
        const root = $getRoot();
        const text = root.getTextContent();
        
        // Count words (split by whitespace and filter empty strings)
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);
        
        // Count characters (excluding spaces)
        const characters = text.replace(/\s/g, '');
        setCharacterCount(characters.length);
      });
    };

    updateWordCount();

    const removeUpdateListener = editor.registerUpdateListener(() => {
      updateWordCount();
    });

    return removeUpdateListener;
  }, [editor]);

  return (
    <div className={`word-count-plugin ${className}`}>
      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          {wordCount} words
        </span>
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          {characterCount} characters
        </span>
      </div>
    </div>
  );
};

export default WordCountPlugin;