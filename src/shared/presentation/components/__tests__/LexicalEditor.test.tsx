import React from 'react';
import { render, screen } from '@testing-library/react';

import { vi } from 'vitest';
import LexicalEditor from '../LexicalEditor';

vi.mock('@lexical/react/LexicalComposer', () => ({
  LexicalComposer: ({ children }: { children: React.ReactNode }) => <div data-testid="lexical-composer">{children}</div>,
}));

vi.mock('@lexical/react/LexicalRichTextPlugin', () => ({
  LexicalRichTextPlugin: ({ children }: { children: React.ReactNode }) => <div data-testid="rich-text-plugin">{children}</div>,
}));

vi.mock('@lexical/react/LexicalListPlugin', () => ({
  LexicalListPlugin: () => <div data-testid="list-plugin" />,
}));

vi.mock('@lexical/react/LexicalFormatPlugin', () => ({
  LexicalFormatPlugin: () => <div data-testid="format-plugin" />,
}));

vi.mock('@lexical/react/LexicalAutoLinkPlugin', () => ({
  LexicalAutoLinkPlugin: () => <div data-testid="auto-link-plugin" />,
}));

vi.mock('@lexical/react/LexicalLinkPlugin', () => ({
  LexicalLinkPlugin: () => <div data-testid="link-plugin" />,
}));

vi.mock('@lexical/react/LexicalMarkdownShortcutPlugin', () => ({
  LexicalMarkdownShortcutPlugin: () => <div data-testid="markdown-plugin" />,
}));

vi.mock('@lexical/react/LexicalHistoryPlugin', () => ({
  LexicalHistoryPlugin: () => <div data-testid="history-plugin" />,
}));

vi.mock('@lexical/react/LexicalOnChangePlugin', () => ({
  LexicalOnChangePlugin: () => <div data-testid="onchange-plugin" />,
}));

vi.mock('@lexical/react/LexicalAutoFocusPlugin', () => ({
  LexicalAutoFocusPlugin: () => <div data-testid="autofocus-plugin" />,
}));

vi.mock('@lexical/react/LexicalErrorBoundary', () => ({
  LexicalErrorBoundary: ({ children }: { children: React.ReactNode }) => <div data-testid="error-boundary">{children}</div>,
}));

vi.mock('@lexical/react/LexicalPlainTextPlugin', () => ({
  LexicalPlainTextPlugin: ({ children }: { children: React.ReactNode }) => <div data-testid="plain-text-plugin">{children}</div>,
}));

vi.mock('@lexical/react/LexicalContentEditable', () => ({
  LexicalContentEditable: ({ children, ...props }: any) => (
    <div data-testid="content-editable" {...props}>
      {children}
    </div>
  ),
}));

vi.mock('@lexical/react/LexicalPlaceholder', () => ({
  LexicalPlaceholder: ({ children }: { children: React.ReactNode }) => <div data-testid="placeholder">{children}</div>,
}));

vi.mock('@lexical/react/LexicalToolbarPlugin', () => ({
  LexicalToolbarPlugin: () => <div data-testid="toolbar-plugin" />,
}));

vi.mock('@lexical/react/LexicalWordCountPlugin', () => ({
  LexicalWordCountPlugin: () => <div data-testid="word-count-plugin" />,
}));

vi.mock('@lexical/react/LexicalMentionsPlugin', () => ({
  LexicalMentionsPlugin: () => <div data-testid="mentions-plugin" />,
}));

describe('LexicalEditor', () => {
  it('renders editor with default props', () => {
    render(<LexicalEditor />);
    
    expect(screen.getByTestId('lexical-composer')).toBeInTheDocument();
    expect(screen.getByTestId('content-editable')).toBeInTheDocument();
  });

  it('renders with custom initial value', () => {
    render(<LexicalEditor initialValue="<p>Hello World</p>" />);
    
    expect(screen.getByTestId('lexical-composer')).toBeInTheDocument();
  });

  it('renders with custom placeholder', () => {
    render(<LexicalEditor placeholder="Custom placeholder" />);
    
    expect(screen.getByTestId('placeholder')).toBeInTheDocument();
  });

  it('renders with custom className', () => {
    render(<LexicalEditor className="custom-class" />);
    
    const editor = screen.getByTestId('lexical-composer');
    expect(editor).toHaveClass('custom-class');
  });

  it('renders with data-testid', () => {
    render(<LexicalEditor data-testid="custom-editor" />);
    
    expect(screen.getByTestId('custom-editor')).toBeInTheDocument();
  });

  it('includes all necessary plugins', () => {
    render(<LexicalEditor />);
    
    expect(screen.getByTestId('rich-text-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('list-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('format-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('auto-link-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('link-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('markdown-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('history-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('onchange-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('autofocus-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
    expect(screen.getByTestId('toolbar-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('word-count-plugin')).toBeInTheDocument();
    expect(screen.getByTestId('mentions-plugin')).toBeInTheDocument();
  });

  it('handles onChange callback', () => {
    const mockOnChange = vi.fn();
    render(<LexicalEditor onChange={mockOnChange} />);
    
    expect(screen.getByTestId('onchange-plugin')).toBeInTheDocument();
  });

  it('renders content editable with correct props', () => {
    render(<LexicalEditor data-testid="test-editor" />);
    
    const contentEditable = screen.getByTestId('content-editable');
    expect(contentEditable).toBeInTheDocument();
  });

  it('renders placeholder when provided', () => {
    render(<LexicalEditor placeholder="Enter text here..." />);
    
    expect(screen.getByTestId('placeholder')).toBeInTheDocument();
  });
});
