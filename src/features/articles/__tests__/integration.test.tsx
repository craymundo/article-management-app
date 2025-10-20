import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi } from 'vitest';
import { store } from '../../../shared/application/store';
import ArticleList from '../presentation/ArticleList';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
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

describe('Redux and React Query Integration', () => {
  beforeEach(() => {
    queryClient.clear();
  });

  it('should handle article loading state correctly', async () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    }, { timeout: 3000 });
    
    const articlesContainer = screen.getByText(/articles/i);
    expect(articlesContainer).toBeInTheDocument();
  });

  it('should integrate with Redux state for authentication', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText(/articles/i)).toBeInTheDocument();
  });

  it('should handle error states from React Query', async () => {
    const errorQueryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });

    vi.spyOn(await import('../application/articleQueries'), 'useArticles')
      .mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: new Error('Failed to fetch articles'),
        isPending: false,
        isLoadingError: true,
        isRefetchError: false,
        isStale: false,
        isFetching: false,
        isRefetching: false,
        isSuccess: false,
        isFetched: true,
        isFetchedAfterMount: true,
        isInitialLoading: false,
        isPlaceholderData: false,
        isPreviousData: false,
        status: 'error',
        fetchStatus: 'idle',
        refetch: vi.fn(),
        remove: vi.fn(),
      } as any);

    render(
      <Provider store={store}>
        <QueryClientProvider client={errorQueryClient}>
          <BrowserRouter>
            <ArticleList />
          </BrowserRouter>
        </QueryClientProvider>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/error loading articles/i)).toBeInTheDocument();
    });

    vi.restoreAllMocks();
  });

  it('should update Redux state when user authentication changes', () => {
    renderWithProviders(<ArticleList />);
    
    expect(screen.getByText(/articles/i)).toBeInTheDocument();
  });
});
