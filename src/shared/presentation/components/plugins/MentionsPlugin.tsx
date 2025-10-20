import React, { useState, useCallback, useEffect } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection, $createTextNode, KEY_DOWN_COMMAND } from 'lexical';

interface Mention {
  id: string;
  name: string;
  avatar?: string;
}

interface MentionsPluginProps {
  className?: string;
}

const MOCK_MENTIONS: Mention[] = [
  { id: '1', name: 'John Doe', avatar: 'https://via.placeholder.com/32' },
  { id: '2', name: 'Jane Smith', avatar: 'https://via.placeholder.com/32' },
  { id: '3', name: 'Mike Johnson', avatar: 'https://via.placeholder.com/32' },
  { id: '4', name: 'Sarah Wilson', avatar: 'https://via.placeholder.com/32' },
  { id: '5', name: 'David Brown', avatar: 'https://via.placeholder.com/32' },
];

const MentionsPlugin: React.FC<MentionsPluginProps> = ({ className = '' }) => {
  const [editor] = useLexicalComposerContext();
  const [showMentions, setShowMentions] = useState(false);
  const [filteredMentions, setFilteredMentions] = useState<Mention[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mentionQuery, setMentionQuery] = useState('');

  const insertMention = useCallback((mention: Mention) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const textNode = selection.getNodes()[0];
        if (textNode && textNode.getTextContent().includes('@')) {
          const text = textNode.getTextContent();
          const atIndex = text.lastIndexOf('@');
          const beforeAt = text.substring(0, atIndex);
          const afterQuery = text.substring(atIndex + mentionQuery.length + 1);
          
          // Create new text node with updated content
          const newTextNode = $createTextNode(beforeAt + `@${mention.name} ` + afterQuery);
          textNode.replace(newTextNode);
        }
        
        const mentionNode = $createTextNode(`@${mention.name} `);
        mentionNode.setStyle('background-color: #e3f2fd; color: #1976d2; padding: 2px 4px; border-radius: 3px;');
        selection.insertNodes([mentionNode]);
      }
    });
    
    setShowMentions(false);
    setMentionQuery('');
    setSelectedIndex(0);
  }, [editor, mentionQuery]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!showMentions) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredMentions.length);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredMentions.length) % filteredMentions.length);
        break;
      case 'Enter':
        event.preventDefault();
        if (filteredMentions[selectedIndex]) {
          insertMention(filteredMentions[selectedIndex]);
        }
        break;
      case 'Escape':
        event.preventDefault();
        setShowMentions(false);
        break;
    }
  }, [showMentions, filteredMentions, selectedIndex, insertMention]);

  useEffect(() => {
    const removeKeyListener = editor.registerCommand(
      KEY_DOWN_COMMAND,
      (event: KeyboardEvent) => {
        handleKeyDown(event);
        return false;
      },
      1
    );

    return removeKeyListener;
  }, [editor, handleKeyDown]);

  useEffect(() => {
    const removeUpdateListener = editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const text = selection.getTextContent();
          const atMatch = text.match(/@(\w*)$/);
          
          if (atMatch) {
            const query = atMatch[1];
            setMentionQuery(query);
            setShowMentions(true);
            
            // Filter mentions based on query
            const filtered = MOCK_MENTIONS.filter(mention =>
              mention.name.toLowerCase().includes(query.toLowerCase())
            );
            setFilteredMentions(filtered);
            setSelectedIndex(0);
          } else {
            setShowMentions(false);
            setMentionQuery('');
          }
        }
      });
    });

    return removeUpdateListener;
  }, [editor]);

  if (!showMentions || filteredMentions.length === 0) {
    return null;
  }

  return (
    <div className={`mentions-plugin absolute z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-48 overflow-y-auto ${className}`}>
      <div className="p-2">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          Mentions ({filteredMentions.length})
        </div>
        {filteredMentions.map((mention, index) => (
          <div
            key={mention.id}
            className={`flex items-center p-2 rounded cursor-pointer transition-colors ${
              index === selectedIndex
                ? 'bg-blue-100 dark:bg-blue-900'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            onClick={() => insertMention(mention)}
          >
            {mention.avatar && (
              <img
                src={mention.avatar}
                alt={mention.name}
                className="w-6 h-6 rounded-full mr-2"
              />
            )}
            <span className="text-sm text-gray-900 dark:text-white">
              {mention.name}
            </span>
          </div>
        ))}
      </div>
      <div className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        Use ↑↓ to navigate, Enter to select, Esc to close
      </div>
    </div>
  );
};

export default MentionsPlugin;