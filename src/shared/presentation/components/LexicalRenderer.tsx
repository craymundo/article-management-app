import React from 'react';

interface LexicalRendererProps {
  content: string;
  className?: string;
}

const LexicalRenderer: React.FC<LexicalRendererProps> = ({ content, className = '' }) => {
  const renderContent = (inputContent: string): string => {
    console.log('LexicalRenderer input:', inputContent.substring(0, 100));
    
    if (!inputContent || inputContent.trim() === '') {
      console.log('Empty content detected');
      return '<p>No content available</p>';
    }
    
    const hasHtmlTags = /<[^>]+>/.test(inputContent);
    
    if (hasHtmlTags) {
      console.log('HTML content detected, returning as-is');
      return inputContent;
    }
    
    try {
      const parsed = JSON.parse(inputContent);
      console.log('JSON content detected, parsing Lexical format');
      
      const rootNode = parsed.root || parsed;
      console.log('Root node found:', rootNode);
      
      const nodeToHtml = (node: any): string => {
        if (!node) {
          console.log('Empty node detected');
          return '';
        }
        
        console.log('Processing node:', JSON.stringify(node, null, 2));
        console.log('Node type:', node.type, 'with children:', node.children?.length || 0);
        
        const nodeType = node.type || 'unknown';
        
        switch (nodeType) {
          case 'root': {
            const children = node.children || [];
            console.log('Root node with', children.length, 'children');
            return children.map(nodeToHtml).join('');
          }
            
          case 'paragraph': {
            const children = node.children || [];
            const paragraphContent = children.map(nodeToHtml).join('');
            console.log('Paragraph content:', paragraphContent.substring(0, 50));
            return `<p>${paragraphContent}</p>`;
          }
            
          case 'heading': {
            const children = node.children || [];
            const headingContent = children.map(nodeToHtml).join('');
            const level = node.tag || 'h1';
            console.log('Heading level:', level, 'content:', headingContent.substring(0, 30));
            return `<${level}>${headingContent}</${level}>`;
          }
            
          case 'text': {
            const text = node.text || '';
            console.log('Text node:', text.substring(0, 30), 'format:', node.format);
            
            if (node.format) {
              let formattedText = text;
              
              if (node.format & 32) formattedText = `<code>${formattedText}</code>`;
              if (node.format & 1) formattedText = `<strong>${formattedText}</strong>`;
              if (node.format & 2) formattedText = `<em>${formattedText}</em>`;
              if (node.format & 8) formattedText = `<u>${formattedText}</u>`;
              if (node.format & 16) formattedText = `<s>${formattedText}</s>`;
              
              return formattedText;
            }
            
            return text;
          }
            
          case 'list': {
            const children = node.children || [];
            const listContent = children.map(nodeToHtml).join('');
            const listType = node.listType || node.tag || 'bullet';
            const listTag = listType === 'number' ? 'ol' : 'ul';
            console.log('List type:', listType, 'tag:', listTag, 'content:', listContent.substring(0, 50));
            return `<${listTag}>${listContent}</${listTag}>`;
          }
            
          case 'listitem': {
            const children = node.children || [];
            const itemContent = children.map(nodeToHtml).join('');
            console.log('List item content:', itemContent.substring(0, 30));
            return `<li>${itemContent}</li>`;
          }
            
          case 'quote': {
            const children = node.children || [];
            const quoteContent = children.map(nodeToHtml).join('');
            console.log('Quote content:', quoteContent.substring(0, 30));
            return `<blockquote>${quoteContent}</blockquote>`;
          }
          
          case 'code': {
            const children = node.children || [];
            const codeContent = children.map(nodeToHtml).join('');
            console.log('Code content:', codeContent.substring(0, 30));
            return `<pre><code>${codeContent}</code></pre>`;
          }
          
          case 'link': {
            const children = node.children || [];
            const linkContent = children.map(nodeToHtml).join('');
            const url = node.url || '#';
            console.log('Link content:', linkContent.substring(0, 30), 'url:', url);
            return `<a href="${url}" target="_blank" rel="noopener noreferrer">${linkContent}</a>`;
          }
          
          case 'linebreak': {
            console.log('Line break detected');
            return '<br>';
          }
          
          case 'tab': {
            console.log('Tab detected');
            return '&nbsp;&nbsp;&nbsp;&nbsp;';
          }
            
          case 'unknown': {
            console.log('Unknown node type, checking structure...');
            
            if (node.text !== undefined) {
              console.log('Found text node with text:', node.text, 'format:', node.format);
              const text = node.text || '';
              
              if (node.format) {
                let formattedText = text;
                
                if (node.format & 32) formattedText = `<code>${formattedText}</code>`;
                if (node.format & 1) formattedText = `<strong>${formattedText}</strong>`;
                if (node.format & 2) formattedText = `<em>${formattedText}</em>`;
                if (node.format & 8) formattedText = `<u>${formattedText}</u>`;
                if (node.format & 16) formattedText = `<s>${formattedText}</s>`;
                
                return formattedText;
              }
              
              return text;
            }
            
            if (node.children && Array.isArray(node.children)) {
              console.log('Found node with children, treating as paragraph');
              const paragraphContent = node.children.map(nodeToHtml).join('');
              return `<p>${paragraphContent}</p>`;
            }
            
            return '';
          }
          
          default: {
            console.log('Default case for node type:', node.type);
            if (node.children) {
              return node.children.map(nodeToHtml).join('');
            }
            return '';
          }
        }
      };
      
      const result = nodeToHtml(rootNode);
      console.log('Lexical JSON converted to HTML:', result.substring(0, 100));
      return result;
    } catch {
      console.log('Plain text content detected:', inputContent.substring(0, 50));
      return `<p>${inputContent.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`;
    }
  };

  const htmlContent = renderContent(content);

  return (
    <div className={`lexical-renderer ${className}`}>
     
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </div>
  );
};

export default LexicalRenderer;
