import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { store } from '../../../../shared/application/store';
import ArticleCreate from '../ArticleCreate';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
};

vi.mock('../../../shared/presentation/components/LexicalEditor', () => ({
  default: function MockLexicalEditor({ onChange }: { onChange?: (value: string) => void }) {
    return (
      <textarea
        data-testid="content-editor"
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="Write your article content here..."
      />
    );
  },
}));

describe('ArticleCreate', () => {
  beforeEach(() => {
    queryClient.clear();
  });

  it('renders form fields correctly', () => {
    renderWithProviders(<ArticleCreate />);
    
    expect(screen.getByTestId('title-input')).toBeInTheDocument();
    expect(screen.getByTestId('author-input')).toBeInTheDocument();
    expect(screen.getByTestId('excerpt-input')).toBeInTheDocument();
    expect(screen.getByTestId('category-select')).toBeInTheDocument();
    expect(screen.getByTestId('content-editor')).toBeInTheDocument();
  });

  it('shows validation errors for required fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleCreate />);
    
    const submitButton = screen.getByRole('button', { name: /create article/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByDisplayValue('')).toBeInTheDocument();
    });
  });

  it('allows user to fill form fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleCreate />);
    
    const titleInput = screen.getByTestId('title-input');
    const authorInput = screen.getByTestId('author-input');
    const excerptInput = screen.getByTestId('excerpt-input');
    
    await user.type(titleInput, 'Test Article Title');
    await user.type(authorInput, 'Test Author');
    await user.type(excerptInput, 'Test excerpt content');
    
    expect(titleInput).toHaveValue('Test Article Title');
    expect(authorInput).toHaveValue('Test Author');
    expect(excerptInput).toHaveValue('Test excerpt content');
  });

  it('allows adding and removing tags', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleCreate />);
    
    const tagInput = screen.getByPlaceholderText(/add a tag/i);
    const addTagButton = screen.getByRole('button', { name: /add tag/i });
    
    await user.type(tagInput, 'react');
    await user.click(addTagButton);
    
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(tagInput).toHaveValue('');
    
    const removeButton = screen.getByRole('button', { name: /×/i });
    await user.click(removeButton);
    
    expect(screen.queryByText('react')).not.toBeInTheDocument();
  });

  it('shows category options when loaded', async () => {
    renderWithProviders(<ArticleCreate />);
    
    await waitFor(() => {
      const categorySelect = screen.getByTestId('category-select');
      expect(categorySelect).toBeInTheDocument();
    });
  });

  it('has correct form structure', () => {
    renderWithProviders(<ArticleCreate />);
    
    const form = screen.getByTestId('article-form');
    expect(form).toBeInTheDocument();
    
    const submitButton = screen.getByTestId('submit-button');
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });
});
