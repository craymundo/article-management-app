import React from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { FORMAT_TEXT_COMMAND } from 'lexical';
import { $getSelection, $isRangeSelection, $isTextNode } from 'lexical';

const FormatPlugin: React.FC = () => {
  const [editor] = useLexicalComposerContext();

  React.useEffect(() => {
    const removeCommand = editor.registerCommand(
      FORMAT_TEXT_COMMAND,
      (formatType) => {
        editor.update(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            selection.formatText(formatType);
            
            const nodes = selection.getNodes();
            nodes.forEach((node) => {
              if ($isTextNode(node)) {
                node.setTextContent(node.getTextContent());
              }
            });
          }
        });
        return true;
      },
      1
    );

    return removeCommand;
  }, [editor]);

  return null;
};

export default FormatPlugin;
