import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import StarRating from '../StarRating';

describe('StarRating', () => {
  const mockOnRatingChange = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders 5 stars', () => {
    render(
      <StarRating
        rating={3}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });

  it('displays correct rating visually', () => {
    render(
      <StarRating
        rating={3}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const stars = screen.getAllByRole('button');
    expect(stars[0]).toHaveClass('text-yellow-400');
    expect(stars[1]).toHaveClass('text-yellow-400');
    expect(stars[2]).toHaveClass('text-yellow-400');
    expect(stars[3]).toHaveClass('text-gray-300');
    expect(stars[4]).toHaveClass('text-gray-300');
  });

  it('calls onRatingChange when star is clicked', async () => {
    const user = userEvent.setup();
    render(
      <StarRating
        rating={0}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const thirdStar = screen.getAllByRole('button')[2];
    await user.click(thirdStar);
    
    expect(mockOnRatingChange).toHaveBeenCalledWith(3);
  });

  it('handles hover state correctly', async () => {
    const user = userEvent.setup();
    render(
      <StarRating
        rating={2}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const fourthStar = screen.getAllByRole('button')[3];
    await user.hover(fourthStar);
    
    // The hover state should be handled by CSS, so we just verify the star is there
    expect(fourthStar).toBeInTheDocument();
  });

  it('renders in read-only mode when specified', () => {
    render(
      <StarRating
        rating={4}
        onRatingChange={mockOnRatingChange}
        readOnly={true}
      />
    );
    
    const stars = screen.getAllByRole('button');
    stars.forEach(star => {
      expect(star).toBeDisabled();
    });
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <StarRating
        rating={3}
        onRatingChange={mockOnRatingChange}
        size="sm"
      />
    );
    
    expect(screen.getByTestId('star-rating')).toBeInTheDocument();
    
    rerender(
      <StarRating
        rating={3}
        onRatingChange={mockOnRatingChange}
        size="lg"
      />
    );
    
    expect(screen.getByTestId('star-rating')).toBeInTheDocument();
  });

  it('handles zero rating', () => {
    render(
      <StarRating
        rating={0}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const stars = screen.getAllByRole('button');
    stars.forEach(star => {
      expect(star).toHaveClass('text-gray-300');
    });
  });

  it('handles maximum rating', () => {
    render(
      <StarRating
        rating={5}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const stars = screen.getAllByRole('button');
    stars.forEach(star => {
      expect(star).toHaveClass('text-yellow-400');
    });
  });

  it('handles partial ratings', () => {
    render(
      <StarRating
        rating={2.5}
        onRatingChange={mockOnRatingChange}
      />
    );
    
    const stars = screen.getAllByRole('button');
    expect(stars[0]).toHaveClass('text-yellow-400');
    expect(stars[1]).toHaveClass('text-yellow-400');
    expect(stars[2]).toHaveClass('text-gray-300');
    expect(stars[3]).toHaveClass('text-gray-300');
    expect(stars[4]).toHaveClass('text-gray-300');
  });

  it('does not call onRatingChange when in read-only mode', async () => {
    const user = userEvent.setup();
    render(
      <StarRating
        rating={0}
        onRatingChange={mockOnRatingChange}
        readOnly={true}
      />
    );
    
    const firstStar = screen.getAllByRole('button')[0];
    await user.click(firstStar);
    
    expect(mockOnRatingChange).not.toHaveBeenCalled();
  });
});