import { render, screen } from '@testing-library/react';
import LexicalRenderer from '../LexicalRenderer';

describe('LexicalRenderer', () => {
  it('renders simple text content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Hello World","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('renders paragraph content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"This is a paragraph.","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('This is a paragraph.')).toBeInTheDocument();
  });

  it('renders heading content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Main Heading","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"heading","version":1,"tag":"h1"}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('Main Heading')).toBeInTheDocument();
  });

  it('renders list content', () => {
    const content = '{"root":{"children":[{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"List item 1","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"listitem","version":1}],"direction":null,"format":"","indent":0,"type":"list","version":1,"listType":"bullet"}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('List item 1')).toBeInTheDocument();
  });

  it('renders quote content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"This is a quote.","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"quote","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('This is a quote.')).toBeInTheDocument();
  });

  it('renders code content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"console.log(\'Hello World\');","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"code","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('console.log(\'Hello World\');')).toBeInTheDocument();
  });

  it('renders link content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Click here","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"link","version":1,"url":"https://example.com"}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    const link = screen.getByText('Click here');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('handles empty content', () => {
    render(<LexicalRenderer content="" />);
    
    expect(screen.getByTestId('lexical-renderer')).toBeInTheDocument();
  });

  it('handles invalid JSON content', () => {
    render(<LexicalRenderer content="invalid json" />);
    
    expect(screen.getByTestId('lexical-renderer')).toBeInTheDocument();
  });

  it('handles null content', () => {
    render(<LexicalRenderer content={null as any} />);
    
    expect(screen.getByTestId('lexical-renderer')).toBeInTheDocument();
  });

  it('handles undefined content', () => {
    render(<LexicalRenderer content={undefined as any} />);
    
    expect(screen.getByTestId('lexical-renderer')).toBeInTheDocument();
  });

  it('renders with custom className', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Hello World","type":"text","version":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} className="custom-class" />);
    
    const container = screen.getByTestId('lexical-renderer');
    expect(container).toHaveClass('custom-class');
  });

  it('renders complex nested content', () => {
    const content = '{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Bold text","type":"text","version":1,"format":1}],"direction":null,"format":"","indent":0,"type":"paragraph","version":1}],"direction":null,"format":"","indent":0,"type":"root","version":1}}';
    
    render(<LexicalRenderer content={content} />);
    
    expect(screen.getByText('Bold text')).toBeInTheDocument();
  });
});
