import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { store } from '../../../../shared/application/store';
import ArticleDetail from '../ArticleDetail';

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

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
  };
});

const mockUseArticle = vi.fn();
const mockUseRateArticle = vi.fn();
const mockUseToggleFavorite = vi.fn();

vi.mock('../../application/articleQueries', () => ({
  useArticle: mockUseArticle,
  useRateArticle: mockUseRateArticle,
  useToggleFavorite: mockUseToggleFavorite,
}));

describe('ArticleDetail', () => {
  beforeEach(() => {
    mockUseArticle.mockReturnValue({
      data: mockArticle,
      isLoading: false,
      error: null,
    });
    mockUseRateArticle.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    });
    mockUseToggleFavorite.mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    });
  });

  it('renders article information correctly', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('Test Article')).toBeInTheDocument();
    expect(screen.getByText('Test Author')).toBeInTheDocument();
    expect(screen.getByText('Test excerpt')).toBeInTheDocument();
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.getByText('Web Development')).toBeInTheDocument();
  });

  it('displays rating correctly', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('4.5 out of 5 stars')).toBeInTheDocument();
  });

  it('displays tags correctly', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('#javascript')).toBeInTheDocument();
  });

  it('shows favorite button', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByTestId('favorite-button')).toBeInTheDocument();
  });

  it('shows star rating component', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByTestId('star-rating')).toBeInTheDocument();
  });

  it('shows back to articles link', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('Back to Articles')).toBeInTheDocument();
  });

  it('formats date correctly', () => {
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('Jan 15, 2024')).toBeInTheDocument();
  });

  it('handles article without subcategory', () => {
    const articleWithoutSubcategory = {
      ...mockArticle,
      subcategory: undefined
    };
    
    mockUseArticle.mockReturnValue({
      data: articleWithoutSubcategory,
      isLoading: false,
      error: null,
    });
    
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.queryByText('Web Development')).not.toBeInTheDocument();
  });

  it('handles article without tags', () => {
    const articleWithoutTags = {
      ...mockArticle,
      tags: []
    };
    
    mockUseArticle.mockReturnValue({
      data: articleWithoutTags,
      isLoading: false,
      error: null,
    });
    
    renderWithProviders(<ArticleDetail />);
    
    expect(screen.queryByText('#react')).not.toBeInTheDocument();
  });
});
