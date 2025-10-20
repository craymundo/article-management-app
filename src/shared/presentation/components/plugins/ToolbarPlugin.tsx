import React from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection, $createParagraphNode } from 'lexical';
import { $setBlocksType } from '@lexical/selection';
import { $createHeadingNode, $createQuoteNode } from '@lexical/rich-text';
import { INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, REMOVE_LIST_COMMAND } from '@lexical/list';
import { $createCodeNode } from '@lexical/code';

const ToolbarPlugin: React.FC = () => {
  const [editor] = useLexicalComposerContext();

  const formatParagraph = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const paragraph = $createParagraphNode();
        $setBlocksType(selection, () => paragraph);
      }
    });
  };

  const formatHeading = (headingSize: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createHeadingNode(headingSize));
      }
    });
  };

  const formatQuote = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createQuoteNode());
      }
    });
  };

  const formatCode = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createCodeNode());
      }
    });
  };

  const formatBold = () => {
    console.log('Format bold clicked');
    editor.update(() => {
      const selection = $getSelection();
      console.log('Selection:', selection);
      if ($isRangeSelection(selection)) {
        console.log('Applying bold format');
        selection.formatText('bold');
      } else {
        console.log('No range selection found');
      }
    });
  };

  const formatItalic = () => {
    console.log('Format italic clicked');
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        console.log('Applying italic format');
        selection.formatText('italic');
      } else {
        console.log('No range selection found');
      }
    });
  };

  const formatUnderline = () => {
    console.log('Format underline clicked');
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        console.log('Applying underline format');
        selection.formatText('underline');
      } else {
        console.log('No range selection found');
      }
    });
  };

  const formatStrikethrough = () => {
    console.log('Format strikethrough clicked');
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        console.log('Applying strikethrough format');
        selection.formatText('strikethrough');
      } else {
        console.log('No range selection found');
      }
    });
  };

  const formatCodeInline = () => {
    console.log('Format code clicked');
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        console.log('Applying code format');
        selection.formatText('code');
      } else {
        console.log('No range selection found');
      }
    });
  };

  const insertOrderedList = () => {
    editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
  };

  const insertUnorderedList = () => {
    editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
  };

  const removeList = () => {
    editor.dispatchCommand(REMOVE_LIST_COMMAND, undefined);
  };

  return (
    <div className="toolbar border-b border-gray-300 dark:border-gray-600 p-2 flex flex-wrap gap-2 bg-gray-50 dark:bg-gray-800">
      <div className="flex gap-1">
        <button
          type="button"
          onClick={formatBold}
          className="toolbar-button px-2 py-1 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={formatItalic}
          className="toolbar-button px-2 py-1 text-sm italic hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={formatUnderline}
          className="toolbar-button px-2 py-1 text-sm underline hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Underline"
        >
          U
        </button>
        <button
          type="button"
          onClick={formatStrikethrough}
          className="toolbar-button px-2 py-1 text-sm line-through hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Strikethrough"
        >
          S
        </button>
        <button
          type="button"
          onClick={formatCodeInline}
          className="toolbar-button px-2 py-1 text-sm font-mono hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Inline Code"
        >
          {'</>'}
        </button>
      </div>

      <div className="flex gap-1">
        <button
          type="button"
          onClick={formatParagraph}
          className="toolbar-button px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Paragraph"
        >
          P
        </button>
        <button
          type="button"
          onClick={() => formatHeading('h1')}
          className="toolbar-button px-2 py-1 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Heading 1"
        >
          H1
        </button>
        <button
          type="button"
          onClick={() => formatHeading('h2')}
          className="toolbar-button px-2 py-1 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Heading 2"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => formatHeading('h3')}
          className="toolbar-button px-2 py-1 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Heading 3"
        >
          H3
        </button>
        <button
          type="button"
          onClick={formatQuote}
          className="toolbar-button px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Quote"
        >
          "
        </button>
        <button
          type="button"
          onClick={formatCode}
          className="toolbar-button px-2 py-1 text-sm font-mono hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Code Block"
        >
          {'</>'}
        </button>
      </div>

      <div className="flex gap-1">
        <button
          type="button"
          onClick={insertOrderedList}
          className="toolbar-button px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Ordered List"
        >
          1.
        </button>
        <button
          type="button"
          onClick={insertUnorderedList}
          className="toolbar-button px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Unordered List"
        >
          •
        </button>
        <button
          type="button"
          onClick={removeList}
          className="toolbar-button px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          title="Remove List"
        >
          No List
        </button>
      </div>
    </div>
  );
};

export default ToolbarPlugin;
