import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import FavoriteButton from '../FavoriteButton';

const mockToggleFavorite = vi.fn();
const mockUseToggleFavorite = vi.fn();

vi.mock('../../application/articleQueries', () => ({
  useToggleFavorite: mockUseToggleFavorite,
}));

describe('FavoriteButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseToggleFavorite.mockReturnValue({
      mutate: mockToggleFavorite,
      isPending: false,
    });
  });

  it('renders favorite button', () => {
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    expect(screen.getByTestId('favorite-button')).toBeInTheDocument();
  });

  it('shows unfilled heart when not favorite', () => {
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    expect(button).toHaveClass('text-gray-400');
    expect(button).not.toHaveClass('text-red-500');
  });

  it('shows filled heart when favorite', () => {
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={true}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    expect(button).toHaveClass('text-red-500');
    expect(button).not.toHaveClass('text-gray-400');
  });

  it('calls toggle mutation when clicked', async () => {
    const user = userEvent.setup();
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    await user.click(button);
    
    expect(mockToggleFavorite).toHaveBeenCalledWith({
      articleId: '1',
      isFavorite: true,
    });
  });

  it('toggles favorite state on click', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    await user.click(button);
    
    rerender(
      <FavoriteButton
        articleId="1"
        isFavorite={true}
      />
    );
    
    expect(button).toHaveClass('text-red-500');
  });

  it('shows loading state when mutation is pending', () => {

    mockUseToggleFavorite.mockReturnValue({
      mutate: mockToggleFavorite,
      isPending: true,
    });
    
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    expect(button).toBeDisabled();
    expect(button).toHaveClass('opacity-50');
  });

  it('has correct title attribute', () => {
    const { rerender } = render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    let button = screen.getByTestId('favorite-button');
    expect(button).toHaveAttribute('title', 'Add to favorites');
    
    rerender(
      <FavoriteButton
        articleId="1"
        isFavorite={true}
      />
    );
    
    button = screen.getByTestId('favorite-button');
    expect(button).toHaveAttribute('title', 'Remove from favorites');
  });

  it('handles multiple rapid clicks', async () => {
    const user = userEvent.setup();
    render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    await user.click(button);
    await user.click(button);
    await user.click(button);
    
    expect(mockToggleFavorite).toHaveBeenCalledTimes(3);
  });

  it('maintains optimistic UI updates', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <FavoriteButton
        articleId="1"
        isFavorite={false}
      />
    );
    
    const button = screen.getByTestId('favorite-button');
    await user.click(button);
    
    expect(button).toHaveClass('text-red-500');
    
    rerender(
      <FavoriteButton
        articleId="1"
        isFavorite={true}
      />
    );
    
    expect(button).toHaveClass('text-red-500');
  });
});
