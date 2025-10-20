import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import ArticleFilters from '../ArticleFilters';

const mockCategories = [
  { id: '1', name: 'Technology', description: 'Tech articles' },
  { id: '2', name: 'Science', description: 'Science articles' },
  { id: '3', name: 'Business', description: 'Business articles' },
];

const mockUseCategories = vi.fn();

vi.mock('../../application/categoryQueries', () => ({
  useCategories: mockUseCategories,
}));

describe('ArticleFilters', () => {
  const mockOnFiltersChange = vi.fn();
  const defaultFilters = {
    search: undefined,
    category: undefined,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseCategories.mockReturnValue({
      data: mockCategories,
      isLoading: false,
      error: null,
    });
  });

  it('renders search input', () => {
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search articles...')).toBeInTheDocument();
  });

  it('renders category filter', () => {
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    expect(screen.getByTestId('category-filter')).toBeInTheDocument();
    expect(screen.getByText('All Categories')).toBeInTheDocument();
  });

  it('displays category options', () => {
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.getByText('Science')).toBeInTheDocument();
    expect(screen.getByText('Business')).toBeInTheDocument();
  });

  it('calls onFiltersChange when search input changes', async () => {
    const user = userEvent.setup();
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'react');
    
    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      search: 'react',
      category: undefined,
    });
  });

  it('calls onFiltersChange when category changes', async () => {
    const user = userEvent.setup();
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    const categorySelect = screen.getByTestId('category-filter');
    await user.selectOptions(categorySelect, '1');
    
    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      search: undefined,
      category: '1',
    });
  });

  it('calls onFiltersChange when category is cleared', async () => {
    const user = userEvent.setup();
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    const categorySelect = screen.getByTestId('category-filter');
    await user.selectOptions(categorySelect, '1');
    await user.selectOptions(categorySelect, '');
    
    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      search: undefined,
      category: undefined,
    });
  });

  it('handles multiple filter changes', async () => {
    const user = userEvent.setup();
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    const searchInput = screen.getByTestId('search-input');
    const categorySelect = screen.getByTestId('category-filter');
    
    await user.type(searchInput, 'react');
    await user.selectOptions(categorySelect, '1');
    
    expect(mockOnFiltersChange).toHaveBeenCalledWith({
      search: 'react',
      category: '1',
    });
  });

  it('shows loading state when categories are loading', () => {
    mockUseCategories.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });
    
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    expect(screen.getByText('Loading categories...')).toBeInTheDocument();
  });

  it('shows error state when categories fail to load', () => {
    mockUseCategories.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load categories'),
    });
    
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    expect(screen.getByText('Error loading categories')).toBeInTheDocument();
  });

  it('clears search input when clear button is clicked', async () => {
    const user = userEvent.setup();
    render(<ArticleFilters filters={defaultFilters} onFiltersChange={mockOnFiltersChange} />);
    
    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'react');
    
    await user.clear(searchInput);
    
    expect(searchInput).toHaveValue('');
  });
});
