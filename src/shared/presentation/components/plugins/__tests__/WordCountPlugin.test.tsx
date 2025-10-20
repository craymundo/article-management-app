import React from 'react';
import { render, screen } from '@testing-library/react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import WordCountPlugin from '../WordCountPlugin';

const initialConfig = {
  namespace: 'TestEditor',
  theme: {},
  onError: () => {},
  nodes: [],
  editable: true,
};

const renderWithLexical = (component: React.ReactElement) => {
  return render(
    <LexicalComposer initialConfig={initialConfig}>
      {component}
    </LexicalComposer>
  );
};

describe('WordCountPlugin', () => {
  it('renders word count display', () => {
    renderWithLexical(<WordCountPlugin />);
    
    expect(screen.getByText(/words/i)).toBeInTheDocument();
    expect(screen.getByText(/characters/i)).toBeInTheDocument();
  });

  it('displays initial counts of zero', () => {
    renderWithLexical(<WordCountPlugin />);
    
    expect(screen.getByText('0 words')).toBeInTheDocument();
    expect(screen.getByText('0 characters')).toBeInTheDocument();
  });

  it('has proper styling classes', () => {
    renderWithLexical(<WordCountPlugin />);
    
    const container = screen.getByText(/words/i).closest('.word-count-plugin');
    expect(container).toBeInTheDocument();
  });

  it('accepts custom className', () => {
    renderWithLexical(<WordCountPlugin className="custom-class" />);
    
    const container = screen.getByText(/words/i).closest('.word-count-plugin');
    expect(container).toHaveClass('custom-class');
  });
});
