import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { store } from '../../../../shared/application/store';
import ArticleEdit from '../ArticleEdit';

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

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
  };
});

vi.mock('../../../shared/presentation/components/LexicalEditor', () => ({
  default: function MockLexicalEditor({ 
    initialValue, 
    onChange 
  }: { 
    initialValue?: string; 
    onChange?: (value: string) => void 
  }) {
    return (
      <textarea
        data-testid="content-editor"
        defaultValue={initialValue}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="Write your article content here..."
      />
    );
  },
}));

const mockArticle = {
  id: '1',
  title: 'Test Article',
  content: '<p>Test content</p>',
  excerpt: 'Test excerpt',
  author: 'Test Author',
  category: {
    id: '1',
    name: 'Technology',
    description: 'Tech articles'
  },
  subcategory: {
    id: '1-1',
    name: 'Web Development',
    description: 'Web dev articles',
    categoryId: '1'
  },
  rating: 4.5,
  isFavorite: false,
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date('2024-01-15'),
  publishedAt: new Date('2024-01-15'),
  tags: ['react', 'javascript']
};

const mockUseArticle = vi.fn();
const mockUseUpdateArticle = vi.fn();

vi.mock('../../application/articleQueries', () => ({
  useArticle: mockUseArticle,
  useUpdateArticle: mockUseUpdateArticle,
}));

describe('ArticleEdit', () => {
  beforeEach(() => {
    queryClient.clear();
    mockUseArticle.mockReturnValue({
      data: mockArticle,
      isLoading: false,
      error: null,
    });
    mockUseUpdateArticle.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    });
  });

  it('renders form fields with article data', () => {
    renderWithProviders(<ArticleEdit />);
    
    expect(screen.getByTestId('title-input')).toHaveValue('Test Article');
    expect(screen.getByTestId('author-input')).toHaveValue('Test Author');
    expect(screen.getByTestId('excerpt-input')).toHaveValue('Test excerpt');
    expect(screen.getByTestId('content-editor')).toHaveValue('<p>Test content</p>');
  });

  it('displays existing tags', () => {
    renderWithProviders(<ArticleEdit />);
    
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('javascript')).toBeInTheDocument();
  });

  it('allows user to edit form fields', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleEdit />);
    
    const titleInput = screen.getByTestId('title-input');
    const authorInput = screen.getByTestId('author-input');
    
    await user.clear(titleInput);
    await user.type(titleInput, 'Updated Title');
    
    await user.clear(authorInput);
    await user.type(authorInput, 'Updated Author');
    
    expect(titleInput).toHaveValue('Updated Title');
    expect(authorInput).toHaveValue('Updated Author');
  });

  it('allows adding new tags', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleEdit />);
    
    const tagInput = screen.getByTestId('tag-input');
    const addTagButton = screen.getByTestId('add-tag-button');
    
    await user.type(tagInput, 'typescript');
    await user.click(addTagButton);
    
    expect(screen.getByText('typescript')).toBeInTheDocument();
    expect(tagInput).toHaveValue('');
  });

  it('allows removing existing tags', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ArticleEdit />);
    
    const removeButton = screen.getByRole('button', { name: /×/i });
    await user.click(removeButton);
    
    expect(screen.queryByText('react')).not.toBeInTheDocument();
  });

  it('shows category selection', () => {
    renderWithProviders(<ArticleEdit />);
    
    expect(screen.getByTestId('category-select')).toBeInTheDocument();
  });

  it('has correct form structure', () => {
    renderWithProviders(<ArticleEdit />);
    
    const form = screen.getByTestId('article-form');
    expect(form).toBeInTheDocument();
    
    const submitButton = screen.getByTestId('submit-button');
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });

  it('shows loading state when article is loading', () => {

    mockUseArticle.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });
    
    renderWithProviders(<ArticleEdit />);
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  it('shows error state when article fails to load', () => {

    mockUseArticle.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load article'),
    });
    
    renderWithProviders(<ArticleEdit />);
    
    expect(screen.getByText('Error loading article')).toBeInTheDocument();
  });
});
