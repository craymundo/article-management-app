import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi } from 'vitest';
import { store } from '../../../../shared/application/store';
import ArticleList from '../ArticleList';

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

const mockArticles = [
  {
    id: '1',
    title: 'Test Article 1',
    content: '<p>Test content 1</p>',
    excerpt: 'Test excerpt 1',
    author: 'Test Author 1',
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
  },
  {
    id: '2',
    title: 'Test Article 2',
    content: '<p>Test content 2</p>',
    excerpt: 'Test excerpt 2',
    author: 'Test Author 2',
    category: {
      id: '2',
      name: 'Science',
      description: 'Science articles'
    },
    subcategory: undefined,
    rating: 3.8,
    isFavorite: true,
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
    publishedAt: new Date('2024-01-16'),
    tags: ['science', 'research']
  }
];

// Mock the articles query
const mockUseArticles = vi.fn();

vi.mock('../../application/articleQueries', () => ({
  useArticles: mockUseArticles,
}));

describe('ArticleList', () => {
  beforeEach(() => {
    mockUseArticles.mockReturnValue({
      data: {
        articles: mockArticles,
        totalCount: 2,
        totalPages: 1,
        currentPage: 1,
      },
      isLoading: false,
      error: null,
    });
  });

  it('renders articles correctly', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('Test Article 1')).toBeInTheDocument();
    expect(screen.getByText('Test Article 2')).toBeInTheDocument();
    expect(screen.getByText('Test Author 1')).toBeInTheDocument();
    expect(screen.getByText('Test Author 2')).toBeInTheDocument();
  });

  it('displays article cards', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getAllByTestId('article-card')).toHaveLength(2);
  });

  it('shows loading state when articles are loading', () => {
    // Mock loading state
    mockUseArticles.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });
    
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  it('shows error state when articles fail to load', () => {
    // Mock error state
    mockUseArticles.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load articles'),
    });
    
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('Error loading articles')).toBeInTheDocument();
  });

  it('shows empty state when no articles', () => {
    // Mock empty state
    mockUseArticles.mockReturnValue({
      data: {
        articles: [],
        totalCount: 0,
        totalPages: 0,
        currentPage: 1,
      },
      isLoading: false,
      error: null,
    });
    
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('No articles found')).toBeInTheDocument();
  });

  it('displays article excerpts', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('Test excerpt 1')).toBeInTheDocument();
    expect(screen.getByText('Test excerpt 2')).toBeInTheDocument();
  });

  it('displays article ratings', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('3.8')).toBeInTheDocument();
  });

  it('displays article tags', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('#javascript')).toBeInTheDocument();
    expect(screen.getByText('#science')).toBeInTheDocument();
    expect(screen.getByText('#research')).toBeInTheDocument();
  });

  it('shows favorite buttons', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getAllByTestId('favorite-button')).toHaveLength(2);
  });

  it('displays article dates', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText('Jan 15, 2024')).toBeInTheDocument();
    expect(screen.getByText('Jan 16, 2024')).toBeInTheDocument();
  });
});
